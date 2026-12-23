// İlk açılış öğreticisi: yeni oyuncu doğrudan Evrim Yolu 4 harf 1. bölüme (2 adımlık) götürülür
// ve oyun ekranında hangi harfe / tuşa basacağı adım adım gösterilir.

export const TUTORIAL_LENGTH = 4;
export const TUTORIAL_LEVEL = 1;
const DONE_KEY = 'evolvo_tutorial_started';

const pref = {
  get: (k, s) => { try { return s.getItem(k); } catch { return null; } },
  set: (k, v, s) => { try { s.setItem(k, v); } catch { /* yok say */ } },
};

/**
 * Bu cihazda daha önce hiç oynanmamışsa (öğretici başlamamış, Evrim Yolu ilerlemesi ve
 * oyun istatistiği yok) true. Mevcut oyuncular öğreticiye zorlanmaz.
 */
export const shouldStartTutorial = (stats, storage = globalThis.localStorage) => {
  if (pref.get(DONE_KEY, storage)) return false;
  if (pref.get('evolvo_offline_progress', storage) || pref.get('evolvo_offline_scores', storage)) return false;
  return !(stats?.played > 0);
};

export const markTutorialStarted = (storage = globalThis.localStorage) => pref.set(DONE_KEY, '1', storage);

/** Bu bulmaca öğretici bölüm mü (4 harf, 1. bölüm, henüz bitirilmemiş)? */
export const isTutorialPuzzle = (puzzleData, offlineScores) =>
  puzzleData?.type === 'unlimited' &&
  Number(puzzleData.length) === TUTORIAL_LENGTH &&
  Number(puzzleData.level) === TUTORIAL_LEVEL &&
  !offlineScores?.[TUTORIAL_LENGTH]?.[TUTORIAL_LEVEL];

/**
 * Oyuncunun o anki durumuna göre bir sonraki yönlendirme.
 * history: girilmiş kelimeler (ilki başlangıç), guess: yazılmakta olan, solution: çözüm yolu.
 * Döner: { kind, key?, pos?, from?, to?, word? }
 *  - kind 'type'  : `key` harfine bas (yazılacak kelime `word`, değişen harf `pos`: from → to)
 *  - kind 'enter' : kelime tamam, ENTER'a bas
 *  - kind 'fix'   : yanlış harf yazıldı, sil tuşuna bas
 *  - kind 'off'   : oyuncu çözüm yolundan çıktı (kendi yolunu deniyor) → genel ipucu
 */
export const tutorialStep = (history, guess, solution) => {
  if (!Array.isArray(solution) || !solution.length) return { kind: 'off' };
  const step = history.length;
  if (history.some((w, i) => solution[i] !== w) || step >= solution.length) return { kind: 'off' };
  const word = solution[step];
  const prev = solution[step - 1];
  const pos = [...word].findIndex((c, i) => c !== prev[i]);
  const base = { word, pos, from: prev[pos], to: word[pos] };
  if (!word.startsWith(guess)) return { ...base, kind: 'fix' };
  if (guess.length === word.length) return { ...base, kind: 'enter' };
  return { ...base, kind: 'type', key: word[guess.length] };
};
