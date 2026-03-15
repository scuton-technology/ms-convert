<div align="center">

# ms-convert

**Convert between human-readable time strings and milliseconds. Bidirectional.**

[![npm](https://img.shields.io/npm/v/@scuton/ms-convert?style=flat-square)](https://www.npmjs.com/package/@scuton/ms-convert)
[![License: MIT](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?style=flat-square)](https://www.typescriptlang.org/)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?style=flat-square)](package.json)

</div>

---

## Install

```bash
npm install @scuton/ms-convert
```

## Usage

```typescript
import { toMs, toHuman } from '@scuton/ms-convert';

toMs('2h 30m');         // 9_000_000
toMs('1d 12h');         // 129_600_000
toMs('1.5h');           // 5_400_000
toMs('500ms');          // 500

toHuman(9000000);                         // '2h 30m'
toHuman(90061000);                        // '1d 1h 1m 1s'
toHuman(3600000, { short: true });        // '1h'
toHuman(3600000, { long: true });         // '1 hour'
```

## Supported Units

| Unit | Key | Milliseconds |
|------|-----|-------------|
| Millisecond | `ms` | 1 |
| Second | `s` | 1,000 |
| Minute | `m` | 60,000 |
| Hour | `h` | 3,600,000 |
| Day | `d` | 86,400,000 |
| Week | `w` | 604,800,000 |
| Month | `mo` | 2,592,000,000 |
| Year | `y` | 31,536,000,000 |

## License

MIT — [Scuton Technology](https://scuton.com)
