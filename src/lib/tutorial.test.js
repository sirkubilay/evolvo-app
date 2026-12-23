import { describe, it, expect } from 'vitest';
import { shouldStartTutorial, markTutorialStarted, isTutorialPuzzle, tutorialStep } from './tutorial';

const mem = (init = {}) => {
  const m = { ...init };
  return { getItem: (k) => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); } };
};

describe('shouldStartTutorial', () => {
  it('yeni cihazda başlar, bir kez başladıktan sonra başlamaz', () => {
    const s = mem();
    expect(shouldStartTutorial({ played: 0 }, s)).toBe(true);
    markTutorialStarted(s);
    expect(shouldStartTutorial({ played: 0 }, s)).toBe(false);
  });
  it('mevcut oyuncuyu öğreticiye zorlamaz', () => {
    expect(shouldStartTutorial({ played: 3 }, mem())).toBe(false);
    expect(shouldStartTutorial({ played: 0 }, mem({ evolvo_offline_progress: '{"4":3}' }))).toBe(false);
    expect(shouldStartTutorial({ played: 0 }, mem({ evolvo_offline_scores: '{}' }))).toBe(false);
  });
});

describe('isTutorialPuzzle', () => {
  const p = { type: 'unlimited', length: 4, level: 1 };
  it('4 harf 1. bölüm bitirilmemişse öğretici', () => {
    expect(isTutorialPuzzle(p, {})).toBe(true);
    expect(isTutorialPuzzle(p, { 4: { 1: { score: 900 } } })).toBe(false);
    expect(isTutorialPuzzle({ ...p, level: 2 }, {})).toBe(false);
    expect(isTutorialPuzzle({ ...p, type: 'daily' }, {})).toBe(false);
  });
});

describe('tutorialStep', () => {
  const sol = ['AİLE', 'HİLE', 'HELE'];
  it('değişen harfi ve basılacak tuşu verir', () => {
    expect(tutorialStep(['AİLE'], '', sol)).toMatchObject({ kind: 'type', key: 'H', pos: 0, from: 'A', to: 'H', word: 'HİLE' });
    expect(tutorialStep(['AİLE'], 'HİL', sol)).toMatchObject({ kind: 'type', key: 'E' });
  });
  it('kelime tamamsa ENTER, yanlış harfte sil', () => {
    expect(tutorialStep(['AİLE'], 'HİLE', sol).kind).toBe('enter');
    expect(tutorialStep(['AİLE'], 'HA', sol).kind).toBe('fix');
  });
  it('ikinci adımda 2. harfi gösterir', () => {
    expect(tutorialStep(['AİLE', 'HİLE'], 'H', sol)).toMatchObject({ kind: 'type', key: 'E', pos: 1, from: 'İ', to: 'E' });
  });
  it('oyuncu başka yola saparsa off', () => {
    expect(tutorialStep(['AİLE', 'AİLE'], '', sol).kind).toBe('off');
  });
});
