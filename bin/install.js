#!/usr/bin/env node
/**
 * GSD Claude Pack Installation Script
 * Installs the GSD Claude Pack development workflow pack into Claude Code
 *
 * Usage:
 *   node install.js [--global | --local] [--uninstall]
 *
 * Options:
 *   --global     Install to ~/.claude/ (default)
 *   --local      Install to ./.claude/
 *   --uninstall  Remove GSD Claude Pack installation
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

// Parse arguments
const args = process.argv.slice(2);
const isGlobal = args.includes("--global") || !args.includes("--local");
const isLocal = args.includes("--local");
const isUninstall = args.includes("--uninstall");

// Resolve target directory
let targetDir;
if (isLocal) {
  targetDir = path.join(process.cwd(), ".claude");
} else {
  // Global installation to ~/.claude/
  const homeDir = process.env.HOME || process.env.USERPROFILE;
  targetDir = path.join(homeDir, ".claude");
}

const sourceDir = path.dirname(path.dirname(__filename)); // shipflow root
const manifest = {
  timestamp: new Date().toISOString(),
  version: "1.0.0",
  installedFiles: [],
  installedDirs: [],
};

/**
 * Log with formatting
 */
function log(message, type = "info") {
  const prefixes = {
    info: "ℹ",
    success: "✓",
    error: "✗",
    warning: "⚠",
  };
  console.log(`${prefixes[type]} ${message}`);
}

/**
 * Ensure directory exists
 */
function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    return true;
  }
  return false;
}

/**
 * Copy file with mkdir
 */
function copyFile(src, dest) {
  ensureDir(path.dirname(dest));
  fs.copyFileSync(src, dest);
}

/**
 * Copy directory recursively
 */
function copyDir(src, dest) {
  ensureDir(dest);

  const files = fs.readdirSync(src);
  for (const file of files) {
    const srcPath = path.join(src, file);
    const destPath = path.join(dest, file);

    if (fs.statSync(srcPath).isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      copyFile(srcPath, destPath);
      manifest.installedFiles.push(destPath);
    }
  }

  manifest.installedDirs.push(dest);
}

/**
 * Load or initialize Claude Code settings.json
 */
function loadSettings() {
  const settingsPath = path.join(targetDir, "settings.json");

  let settings = {
    version: "1.0.0",
    hooks: {},
    commands: {},
  };

  if (fs.existsSync(settingsPath)) {
    try {
      settings = JSON.parse(fs.readFileSync(settingsPath, "utf-8"));
    } catch (e) {
      log(
        `Warning: Could not parse existing settings.json, will overwrite`,
        "warning"
      );
    }
  }

  return settings;
}

/**
 * Save Claude Code settings.json
 */
function saveSettings(settings) {
  const settingsPath = path.join(targetDir, "settings.json");
  ensureDir(path.dirname(settingsPath));
  fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2));
}

/**
 * Register hooks in settings
 */
function registerHooks(settings) {
  const hooksDir = path.join(targetDir, "hooks");
  const hookFiles = [
    "sf-context-monitor.js",
    "sf-statusline.js",
  ];

  for (const hookFile of hookFiles) {
    const hookPath = path.join(hooksDir, hookFile);
    const hookName = hookFile.replace(".js", "");

    // Determine event type from hook name
    let eventType = "PostToolUse";
    if (hookFile.includes("statusline")) {
      eventType = "Statusline";
    }

    if (!settings.hooks) {
      settings.hooks = {};
    }

    settings.hooks[hookName] = {
      path: hookPath,
      event: eventType,
      enabled: true,
    };

    log(`Registered hook: ${hookName}`, "success");
  }
}

/**
 * Install GSD Claude Pack
 */
function install() {
  log("\nGSD Claude Pack Installation", "info");
  log(`Target directory: ${targetDir}\n`, "info");

  try {
    // Ensure target directory exists
    ensureDir(targetDir);

    // Install hooks
    log("Installing hooks...", "info");
    const hooksDir = path.join(targetDir, "hooks");
    const sourceHooksDir = path.join(sourceDir, "hooks");

    if (fs.existsSync(sourceHooksDir)) {
      copyDir(sourceHooksDir, hooksDir);
      log("Hooks installed", "success");
    }

    // Install commands
    log("Installing commands...", "info");
    const commandsDir = path.join(targetDir, "commands", "sf");
    const sourceCommandsDir = path.join(sourceDir, "commands", "sf");

    if (fs.existsSync(sourceCommandsDir)) {
      copyDir(sourceCommandsDir, commandsDir);
      log("Commands installed", "success");
    } else {
      log("No commands directory found (optional)", "warning");
    }

    // Install agents
    log("Installing agents...", "info");
    const agentsDir = path.join(targetDir, "agents");
    const sourceAgentsDir = path.join(sourceDir, "agents");

    if (fs.existsSync(sourceAgentsDir)) {
      copyDir(sourceAgentsDir, agentsDir);
      log("Agents installed", "success");
    } else {
      log("No agents directory found (optional)", "warning");
    }

    // Register hooks in settings
    log("Registering hooks...", "info");
    const settings = loadSettings();
    registerHooks(settings);
    saveSettings(settings);

    // Create manifest file
    const manifestPath = path.join(targetDir, ".shipflow-manifest.json");
    manifest.installDir = targetDir;
    manifest.sourceDir = sourceDir;
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
    manifest.installedFiles.push(manifestPath);

    log("\nInstallation complete!", "success");
    log(`GSD Claude Pack is ready to use in Claude Code`, "success");
    log(`Configuration saved to: ${path.join(targetDir, "settings.json")}`, "info");

    return true;
  } catch (error) {
    log(`Installation failed: ${error.message}`, "error");
    return false;
  }
}

/**
 * Uninstall GSD Claude Pack
 */
function uninstall() {
  log("\nGSD Claude Pack Uninstallation", "info");
  log(`Target directory: ${targetDir}\n`, "info");

  try {
    // Load manifest
    const manifestPath = path.join(targetDir, ".shipflow-manifest.json");

    if (!fs.existsSync(manifestPath)) {
      log("GSD Claude Pack not found in target directory", "warning");
      return false;
    }

    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));

    // Remove installed files
    log("Removing files...", "info");
    for (const file of manifest.installedFiles || []) {
      if (fs.existsSync(file)) {
        fs.unlinkSync(file);
        log(`Removed: ${file}`, "success");
      }
    }

    // Remove installed directories (in reverse order for safety)
    log("Removing directories...", "info");
    const dirs = (manifest.installedDirs || []).sort().reverse();
    for (const dir of dirs) {
      if (fs.existsSync(dir) && fs.readdirSync(dir).length === 0) {
        fs.rmdirSync(dir);
        log(`Removed: ${dir}`, "success");
      }
    }

    // Clean up settings.json
    const settingsPath = path.join(targetDir, "settings.json");
    if (fs.existsSync(settingsPath)) {
      const settings = JSON.parse(fs.readFileSync(settingsPath, "utf-8"));

      // Remove GSD Claude Pack hooks from settings
      const hooksToRemove = ["sf-context-monitor", "sf-statusline"];
      for (const hookName of hooksToRemove) {
        if (settings.hooks && settings.hooks[hookName]) {
          delete settings.hooks[hookName];
          log(`Removed hook: ${hookName}`, "success");
        }
      }

      fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2));
    }

    log("\nUninstallation complete!", "success");
    return true;
  } catch (error) {
    log(`Uninstallation failed: ${error.message}`, "error");
    return false;
  }
}

/**
 * Print usage information
 */
function printUsage() {
  console.log(`
GSD Claude Pack Installation Script

Usage:
  node install.js [options]

Options:
  --global     Install to ~/.claude/ (default)
  --local      Install to ./.claude/
  --uninstall  Remove GSD Claude Pack installation

Examples:
  node install.js --global
  node install.js --local
  node install.js --uninstall
`);
}

/**
 * Main entry point
 */
function main() {
  if (args.includes("--help") || args.includes("-h")) {
    printUsage();
    process.exit(0);
  }

  const success = isUninstall ? uninstall() : install();
  process.exit(success ? 0 : 1);
}

main();
