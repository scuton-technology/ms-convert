import { describe, it, expect } from 'vitest';
import { toMs, toHuman } from '../src/index';

describe('toMs', () => {
  it('should convert simple units', () => {
    expect(toMs('500ms')).toBe(500);
    expect(toMs('1s')).toBe(1000);
    expect(toMs('1m')).toBe(60000);
    expect(toMs('1h')).toBe(3600000);
    expect(toMs('1d')).toBe(86400000);
    expect(toMs('1w')).toBe(604800000);
  });

  it('should convert compound strings', () => {
    expect(toMs('2h 30m')).toBe(9000000);
    expect(toMs('1d 12h')).toBe(129600000);
  });

  it('should handle decimal values', () => {
    expect(toMs('1.5h')).toBe(5400000);
    expect(toMs('0.5s')).toBe(500);
  });

  it('should handle months and years', () => {
    expect(toMs('1mo')).toBe(30 * 24 * 60 * 60 * 1000);
    expect(toMs('1y')).toBe(365 * 24 * 60 * 60 * 1000);
  });

  it('should throw on invalid input', () => {
    expect(() => toMs('invalid')).toThrow('Invalid time string');
    expect(() => toMs('')).toThrow('Invalid time string');
  });

  it('should be case insensitive', () => {
    expect(toMs('2H 30M')).toBe(9000000);
  });
});

describe('toHuman', () => {
  it('should convert ms to human readable', () => {
    expect(toHuman(9000000)).toBe('2h 30m');
    expect(toHuman(129600000)).toBe('1d 12h');
    expect(toHuman(500)).toBe('500ms');
  });

  it('should show full breakdown', () => {
    expect(toHuman(90061000)).toBe('1d 1h 1m 1s');
  });

  it('should support short option', () => {
    expect(toHuman(3600000, { short: true })).toBe('1h');
    expect(toHuman(90061000, { short: true })).toBe('1d');
  });

  it('should support long option', () => {
    expect(toHuman(3600000, { long: true })).toBe('1 hour');
    expect(toHuman(7200000, { long: true })).toBe('2 hours');
    expect(toHuman(60000, { long: true })).toBe('1 minute');
  });

  it('should handle zero', () => {
    expect(toHuman(0)).toBe('0ms');
    expect(toHuman(0, { long: true })).toBe('0 milliseconds');
  });
});
