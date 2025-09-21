# tree-path-cli

A tiny CLI tool to print a folder tree structure, excluding common directories like `node_modules`, `.git`, `.next`, and `dist`.

## Installation

Install globally via npm:

```bash
npm install -g tree-path-cli
```

## Usage

Run the command in your terminal:

```bash
tree-path [directory] [options]
```

Or use the alias:

```bash
treepath [directory] [options]
```

### Examples

Print the tree of the current directory:

```bash
tree-path
```

Print the tree of a specific directory:

```bash
tree-path /path/to/directory
```

## Options

- `-e, --exclude <list>`: Comma-separated list of additional directories to exclude (e.g., `-e .vscode,.cache`).

## Features

- Excludes common directories by default: `node_modules`, `.git`, `.next`, `dist`.
- Supports custom exclusions via the `--exclude` flag.
- Prints a clean, indented tree structure.
- Works recursively on directories.

## License

MIT

## Repository

[GitHub](https://github.com/datodia/tree-path-cli)

## Issues

Report bugs or request features [here](https://github.com/datodia/tree-path-cli/issues).