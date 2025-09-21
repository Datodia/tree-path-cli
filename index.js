#!/usr/bin/env node
import fs from "fs";
import path from "path";

const DEFAULT_EXCLUDES = new Set(["node_modules", ".git", ".next", "dist"]);

const args = process.argv.slice(2);
let targetDir = process.cwd();
let extraExcludes = new Set();

args.forEach((arg, i) => {
  if (arg === "-e" || arg === "--exclude") {
    const list = args[i + 1] ? args[i + 1].split(",") : [];
    list.forEach(item => extraExcludes.add(item.trim()));
  } else if (!arg.startsWith("-")) {
    targetDir = arg;
  }
});

const EXCLUDE_DIRS = new Set([...DEFAULT_EXCLUDES, ...extraExcludes]);

function printTree(dir, prefix = "") {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
    .map(d => d.name)
    .filter(name => !EXCLUDE_DIRS.has(name))
    .sort((a, b) => a.localeCompare(b));

  entries.forEach((name, i) => {
    const filepath = path.join(dir, name);
    const isDir = fs.statSync(filepath).isDirectory();
    const isLast = i === entries.length - 1;

    const branch = isLast ? "└── " : "├── ";
    console.log(prefix + branch + name);

    if (isDir) {
      const nextPrefix = prefix + (isLast ? "    " : "│   ");
      printTree(filepath, nextPrefix);
    }
  });
}

printTree(path.resolve(targetDir));