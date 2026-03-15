const UNITS: Record<string, number> = {
  ms: 1,
  s: 1000,
  m: 60 * 1000,
  h: 60 * 60 * 1000,
  d: 24 * 60 * 60 * 1000,
  w: 7 * 24 * 60 * 60 * 1000,
  mo: 30 * 24 * 60 * 60 * 1000,
  y: 365 * 24 * 60 * 60 * 1000,
};

const LONG_NAMES: Record<string, string> = {
  ms: 'millisecond',
  s: 'second',
  m: 'minute',
  h: 'hour',
  d: 'day',
  w: 'week',
  mo: 'month',
  y: 'year',
};

export function toMs(input: string): number {
  const regex = /(\d+(?:\.\d+)?)\s*(ms|mo|[smhdwy])/gi;
  let total = 0;
  let match: RegExpExecArray | null;
  let found = false;

  while ((match = regex.exec(input)) !== null) {
    found = true;
    const value = parseFloat(match[1]);
    const unit = match[2].toLowerCase();
    const multiplier = UNITS[unit];
    if (multiplier === undefined) continue;
    total += value * multiplier;
  }

  if (!found) {
    throw new Error(`Invalid time string: "${input}"`);
  }

  return Math.round(total);
}

export interface ToHumanOptions {
  short?: boolean;
  long?: boolean;
}

export function toHuman(ms: number, options?: ToHumanOptions): string {
  if (ms < 0) ms = -ms;

  const units: Array<[string, number]> = [
    ['y', UNITS.y],
    ['mo', UNITS.mo],
    ['w', UNITS.w],
    ['d', UNITS.d],
    ['h', UNITS.h],
    ['m', UNITS.m],
    ['s', UNITS.s],
    ['ms', UNITS.ms],
  ];

  if (ms === 0) return options?.long ? '0 milliseconds' : '0ms';

  const parts: string[] = [];

  for (const [unit, value] of units) {
    if (ms >= value) {
      const count = Math.floor(ms / value);
      ms %= value;

      if (options?.long) {
        const name = LONG_NAMES[unit];
        parts.push(`${count} ${name}${count !== 1 ? 's' : ''}`);
      } else {
        parts.push(`${count}${unit}`);
      }

      if (options?.short) return parts[0];
    }
  }

  return parts.join(' ');
}
