#!/usr/bin/env node
/**
 * Hook: sf-context-monitor
 * Event: PostToolUse
 * Purpose: Warn when context window is getting full
 *
 * Monitors context usage after each tool invocation and warns when
 * remaining context falls below configured thresholds. Debounces
 * warnings to avoid spam.
 */

const readline = require("readline");

// Configuration
const CONFIG = {
  WARNING_THRESHOLD: 0.35, // Warn at 35% remaining
  CRITICAL_THRESHOLD: 0.25, // Critical at 25% remaining
  DEBOUNCE_INTERVAL: 5, // Only warn every N tool uses
  STDIN_TIMEOUT: 3000, // 3 second timeout for reading stdin
};

// State tracking
let toolUseCount = 0;
let lastWarningCount = 0;
let sessionState = new Map(); // Track per-session

/**
 * Read JSON from stdin with timeout
 */
function readStdin() {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      reject(new Error("stdin read timeout"));
    }, CONFIG.STDIN_TIMEOUT);

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: false,
    });

    let data = "";
    rl.on("line", (line) => {
      clearTimeout(timeout);
      data += line;
    });

    rl.on("close", () => {
      clearTimeout(timeout);
      try {
        resolve(JSON.parse(data));
      } catch (e) {
        reject(e);
      }
    });

    rl.on("error", (err) => {
      clearTimeout(timeout);
      reject(err);
    });
  });
}

/**
 * Generate context warning message
 */
function generateWarning(remaining, level) {
  const percentage = Math.round(remaining * 100);
  if (level === "CRITICAL") {
    return `⚠️  CRITICAL: Context at ${percentage}% - consider saving progress and starting fresh`;
  }
  return `⚠️  WARNING: Context at ${percentage}% - monitor usage`;
}

/**
 * Main hook logic
 */
async function main() {
  try {
    const input = await readStdin();
    const { session_id, tool_name, context_info } = input;

    if (!session_id) {
      // No session info, pass through
      return outputResult({});
    }

    // Track tool uses per session
    if (!sessionState.has(session_id)) {
      sessionState.set(session_id, {
        toolUseCount: 0,
        lastWarningCount: 0,
      });
    }

    const state = sessionState.get(session_id);
    state.toolUseCount += 1;

    // Only check if we have context info
    if (!context_info || !context_info.remaining_percentage) {
      return outputResult({});
    }

    const remaining = context_info.remaining_percentage;
    const shouldWarn =
      state.toolUseCount - state.lastWarningCount >= CONFIG.DEBOUNCE_INTERVAL;

    let warning = null;

    if (remaining <= CONFIG.CRITICAL_THRESHOLD && shouldWarn) {
      warning = generateWarning(remaining, "CRITICAL");
      state.lastWarningCount = state.toolUseCount;
    } else if (remaining <= CONFIG.WARNING_THRESHOLD && shouldWarn) {
      warning = generateWarning(remaining, "WARNING");
      state.lastWarningCount = state.toolUseCount;
    }

    const result = {};
    if (warning) {
      result.additionalContext = warning;
    }

    outputResult(result);
  } catch (error) {
    // Gracefully handle errors - never block execution
    // Just output empty result
    outputResult({});
  }
}

/**
 * Output JSON result to stdout
 */
function outputResult(result) {
  try {
    console.log(JSON.stringify(result));
  } catch (e) {
    // Silent fail
  }
}

main();
