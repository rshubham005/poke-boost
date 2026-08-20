import { describe, it, expect } from 'vitest';
import { cn } from './cn';

/**
 * Regression tests for the custom tailwind-merge configuration.
 *
 * Without the custom theme registration, tailwind-merge reads our font-size
 * names (text-body-s, text-title, ...) as colours and drops the real colour
 * class. That silently turned every primary Button's label the wrong colour
 * and failed a contrast audit, so it is worth pinning.
 */
describe('cn', () => {
  it('keeps a text colour alongside a custom font size', () => {
    const result = cn('bg-accent text-ink font-semibold', 'h-11 px-5 text-body-s gap-2');
    expect(result).toContain('text-ink');
    expect(result).toContain('text-body-s');
  });

  it.each([
    ['text-bone', 'text-title'],
    ['text-mute', 'text-mono-s'],
    ['text-accent', 'text-display-l'],
    ['text-faint', 'text-price'],
  ])('keeps %s alongside %s', (colour, size) => {
    const result = cn(colour, size);
    expect(result).toContain(colour);
    expect(result).toContain(size);
  });

  it('still lets a later colour override an earlier one', () => {
    expect(cn('text-mute', 'text-bone')).toBe('text-bone');
  });

  it('still lets a later font size override an earlier one', () => {
    expect(cn('text-body', 'text-body-s')).toBe('text-body-s');
  });

  it('dedupes custom radii and shadows', () => {
    expect(cn('rounded-slab', 'rounded-pill')).toBe('rounded-pill');
    expect(cn('shadow-card', 'shadow-lift')).toBe('shadow-lift');
  });

  it('dedupes the named duration utilities', () => {
    expect(cn('duration-quick', 'duration-slow')).toBe('duration-slow');
  });
});
