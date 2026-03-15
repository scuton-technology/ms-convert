<div align="center">
  <br>
  <h1>ms-convert</h1>
  <p><strong>Convert between human-readable time strings and milliseconds</strong></p>
  <br>
  <p>
    <a href="https://www.npmjs.com/package/@scuton/ms-convert"><img src="https://img.shields.io/npm/v/@scuton/ms-convert?color=2563eb&label=npm" alt="npm"></a>
    <a href="https://www.npmjs.com/package/@scuton/ms-convert"><img src="https://img.shields.io/npm/dm/@scuton/ms-convert?color=gray&label=downloads" alt="downloads"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="license"></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/types-TypeScript-3178c6" alt="typescript"></a>
  </p>
  <br>
</div>

> Convert between human-readable time strings and milliseconds. `"2h 30m"` ↔ `9000000`.

## Highlights

- ✅ Bidirectional — string → ms and ms → string
- ✅ Compound strings — `"1d 2h 30m"` works out of the box
- ✅ Decimal values — `"1.5h"` → 5,400,000
- ✅ Short & long formats — `"1h"` or `"1 hour"`
- ✅ Case insensitive — `"2H 30M"` is fine
- ✅ Zero dependencies

## Install

```sh
npm install @scuton/ms-convert
```

## Usage

### String to milliseconds

```typescript
import { toMs } from '@scuton/ms-convert';

toMs('500ms');       // 500
toMs('30s');         // 30_000
toMs('5m');          // 300_000
toMs('2h 30m');      // 9_000_000
toMs('1d 12h');      // 129_600_000
toMs('1.5h');        // 5_400_000
toMs('1w');          // 604_800_000
```

### Milliseconds to string

```typescript
import { toHuman } from '@scuton/ms-convert';

toHuman(500);                             // '500ms'
toHuman(9_000_000);                       // '2h 30m'
toHuman(90_061_000);                      // '1d 1h 1m 1s'

// Short — largest unit only
toHuman(90_061_000, { short: true });     // '1d'

// Long — full words
toHuman(3_600_000, { long: true });       // '1 hour'
toHuman(7_200_000, { long: true });       // '2 hours'
```

### Real-world examples

```typescript
// Cache TTL
const CACHE_TTL = toMs('15m');  // 900_000

// Rate limit window
const RATE_LIMIT = toMs('1h');  // 3_600_000

// Human-readable uptime
const uptime = toHuman(process.uptime() * 1000);
console.log(`Server uptime: ${uptime}`); // "2d 5h 30m"
```

## API

### toMs(input)

Convert a human-readable time string to milliseconds.

Returns: `number`

Throws if no valid time units are found.

#### input

Type: `string`

A time string like `"1d 2h 30m"`. Case insensitive. Supports decimals.

### toHuman(ms, options?)

Convert milliseconds to a human-readable string.

Returns: `string`

#### ms

Type: `number`

Milliseconds to convert.

#### options.short

Type: `boolean`\
Default: `false`

Return only the largest unit. `toHuman(90061000, { short: true })` → `"1d"`.

#### options.long

Type: `boolean`\
Default: `false`

Use full unit names. `toHuman(3600000, { long: true })` → `"1 hour"`.

## Supported Units

| Unit | Key | Value |
|------|-----|-------|
| Millisecond | `ms` | 1 |
| Second | `s` | 1,000 |
| Minute | `m` | 60,000 |
| Hour | `h` | 3,600,000 |
| Day | `d` | 86,400,000 |
| Week | `w` | 604,800,000 |
| Month | `mo` | 2,592,000,000 (~30d) |
| Year | `y` | 31,536,000,000 (~365d) |

## FAQ

### Why not `ms`?

The `ms` package only handles single units (`"2h"`, not `"2h 30m"`) and only converts in one direction. `ms-convert` supports compound strings and is fully bidirectional — `toMs` and `toHuman`.

### Are months/years exact?

Months are approximated as 30 days and years as 365 days. For calendar-precise calculations, use a date library.

## Related

- [@scuton/retry-fn](https://github.com/scuton-technology/retry-fn) — Retry async functions with backoff
- [@scuton/cron-explain](https://github.com/scuton-technology/cron-explain) — Explain cron expressions in plain English

## License

MIT © [Scuton Technology](https://scuton.com)
