# VYNTRIX-Documentation-Agent

[![VYNTRIX Ecosystem](https://img.shields.io/badge/VYNTRIX-Autonomous%20Agent-22D3EE)](https://github.com/Gowthamkumar09/VYNTRIX)
[![CI](https://github.com/Gowthamkumar09/VYNTRIX-Documentation-Agent/actions/workflows/ci.yml/badge.svg)](https://github.com/Gowthamkumar09/VYNTRIX-Documentation-Agent/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

> **Developed and maintained by VYNTRIX AI.**  
> Part of the [VYNTRIX Autonomous Engineering Ecosystem](https://github.com/Gowthamkumar09/VYNTRIX).

## Overview

Audits Markdown documentation quality, computes README completeness scores, and checks local file links.

## Capabilities

- Scores README.md across installation, usage, testing, and licensing criteria
- Detects broken relative Markdown links on disk

## Architecture

```text
VYNTRIX-Documentation-Agent/
├── src/
│   ├── agent.mjs          # Core autonomous agent implementation
│   └── cli.mjs            # CLI execution runner
├── test/
│   └── agent.test.mjs     # Automated verification suite (node:test)
├── .github/workflows/ci.yml
├── .env.example
└── package.json
```

## Installation

```bash
git clone https://github.com/Gowthamkumar09/VYNTRIX-Documentation-Agent.git
cd VYNTRIX-Documentation-Agent
cp .env.example .env
npm test
```

## Usage Example

```javascript
import { runAgent } from './src/agent.mjs';
console.log(await runAgent({ readmePath: 'README.md' }));
```

CLI execution:

```bash
node src/cli.mjs '{}'
```

## Technologies

- Node.js 24
- ESM
- Markdown
- node:test

## License

MIT License — Developed and maintained by VYNTRIX AI.
