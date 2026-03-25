#!/usr/bin/env node
/**
 * Hook: sf-statusline
 * Event: Statusline
 * Purpose: Show GSD Claude Pack progress in Claude Code statusline
 *
 * Displays current project phase and progress as a statusline indicator.
 * Reads STATE.md to determine current phase and status.
 */

const readline = require("readline");
const fs = require("fs");
const path = require("path");

// Configuration
const CONFIG = {
  STDIN_TIMEOUT: 3000,
  STATE_FILE: ".project/STATE.md",
};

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
 * Parse STATE.md file
 */
function parseStateFile(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      return null;
    }

    const content = fs.readFileSync(filePath, "utf-8");

    // Extract phase and status from markdown
    // Expected format:
    // # Phase: Planning (2/5)
    // Status: [x] Research
    const phaseMatch = content.match(/#\s*Phase:\s*([^(]+)\s*\((\d+)\/(\d+)\)/);
    const statusMatch = content.match(/Status:\s*(.+?)(?:\n|$)/);

    if (!phaseMatch) {
      return null;
    }

    return {
      phase: phaseMatch[1].trim(),
      current: parseInt(phaseMatch[2]),
      total: parseInt(phaseMatch[3]),
      status: statusMatch ? statusMatch[1].trim() : "",
    };
  } catch (e) {
    return null;
  }
}

/**
 * Generate progress bar
 */
function generateProgressBar(current, total, phase, status) {
  const barLength = 8;
  const filled = Math.round((current / total) * barLength);
  const empty = barLength - filled;

  const bar = "█".repeat(filled) + "░".repeat(empty);
  const progress = `${current}/${total}`;

  let display = `SF ${bar} Phase ${progress} | ${phase}`;

  if (status) {
    display += ` • ${status}`;
  }

  return display;
}

/**
 * Main hook logic
 */
async function main() {
  try {
    const input = await readStdin();
    const { session_id, working_dir } = input;

    let statusText = "";

    // Try to find STATE.md in current directory or session directory
    const possiblePaths = [
      CONFIG.STATE_FILE,
      path.join(process.cwd(), CONFIG.STATE_FILE),
      working_dir ? path.join(working_dir, CONFIG.STATE_FILE) : null,
    ].filter(Boolean);

    let stateInfo = null;
    for (const filePath of possiblePaths) {
      stateInfo = parseStateFile(filePath);
      if (stateInfo) break;
    }

    if (stateInfo) {
      statusText = generateProgressBar(
        stateInfo.current,
        stateInfo.total,
        stateInfo.phase,
        stateInfo.status
      );
    } else {
      // Default statusline if no state file found
      statusText = "SF | Ready";
    }

    outputResult(statusText);
  } catch (error) {
    // Gracefully handle errors - output default statusline
    outputResult("SF | Ready");
  }
}

/**
 * Output plain text result to stdout
 */
function outputResult(text) {
  try {
    console.log(text);
  } catch (e) {
    // Silent fail
  }
}

main();
