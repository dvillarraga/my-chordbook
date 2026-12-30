import { describe, expect, it } from 'vitest';
import { definedGuitarFrets, normalizeChordForLookup } from './chordLookup';

describe('normalizeChordForLookup', () => {
  it('drops the bass note and normalizes enharmonic roots', () => {
    expect(normalizeChordForLookup('Db')).toBe('C#');
    expect(normalizeChordForLookup('Bb/D')).toBe('A#');
  });

  it('collapses major aliases and canonicalizes minor / maj7', () => {
    expect(normalizeChordForLookup('CM')).toBe('C');
    expect(normalizeChordForLookup('Amin')).toBe('Am');
    expect(normalizeChordForLookup('GMaj7')).toBe('Gmaj7');
  });

  it('is stable for names already canonical', () => {
    expect(normalizeChordForLookup('F#m')).toBe('F#m');
    expect(normalizeChordForLookup('Dsus4')).toBe('Dsus4');
  });
});

describe('definedGuitarFrets', () => {
  it('keeps capo-relative shapes specific to the named slash chord', () => {
    const chart = '{capo: 2}\n{define: Am7/D base-fret 1 frets x 0 2 0 1 4}';
    expect(definedGuitarFrets(chart, 'Am7/D')).toEqual([-1, 0, 2, 0, 1, 4]);
    expect(definedGuitarFrets(chart, 'Am7')).toBeUndefined();
    expect(definedGuitarFrets('', 'Am7/D')).toBeUndefined();
  });

  it('offsets only fretted strings and ignores incomplete diagrams', () => {
    expect(definedGuitarFrets('{define: C base-fret 3 frets x 1 3 3 3 0}', 'C')).toEqual([-1, 3, 5, 5, 5, 0]);
    expect(definedGuitarFrets('{define: C frets x 1 3}', 'C')).toBeUndefined();
  });
});
