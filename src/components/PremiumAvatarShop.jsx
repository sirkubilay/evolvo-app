import { useEffect, useState } from 'react';
import { Lock, Loader2, Check, Sparkles } from 'lucide-react';
import { PREMIUM_AVATARS, AVATAR_PACK_PRODUCT_ID } from '../data/constants';
import { getStorePrices, purchaseAvatarPack } from '../lib/monetization';
import { useOwnedAvatars } from '../lib/useOwnedAvatars';
import { isNative } from '../lib/native';
import { PremiumAvatarArt } from './PremiumAvatar';

/**
 * Hareketli karakterler: tek tek satılmaz, hepsi tek bir paketle açılır (Google Play).
 * Kilitli bir karaktere dokunmak da paketi satın alır.
 * onSelect verilirse (profil) sahip olunan karakter seçilebilir; verilmezse (mağaza) sadece satış.
 */
export const PremiumAvatarShop = ({ selectedId, onSelect, showFeedback, className = '' }) => {
  const owned = useOwnedAvatars();
  const [prices, setPrices] = useState({});
  const [busy, setBusy] = useState(null);
  const native = isNative();

  useEffect(() => {
    let alive = true;
    getStorePrices().then((p) => { if (alive) setPrices(p); });
    return () => { alive = false; };
  }, []);

  const allOwned = PREMIUM_AVATARS.every((a) => owned.includes(a.id));

  const buy = async (av) => {
    if (busy) return;
    if (!native) {
      showFeedback?.('Hareketli karakterler Android uygulamasında satın alınabilir.', 'info');
      return;
    }
    setBusy(av?.id || AVATAR_PACK_PRODUCT_ID);
    const r = await purchaseAvatarPack();
    setBusy(null);
    if (r === 'ok') {
      showFeedback?.('Tüm hareketli karakterler açıldı! ✨', 'success');
      if (av && onSelect) onSelect(av);
    } else if (r === 'pending') showFeedback?.('Ödeme onay bekliyor; onaylanınca karakter açılacak.', 'info');
    else if (r === 'error') showFeedback?.('Satın alma tamamlanamadı.', 'error');
  };

  return (
    <div className={className}>
      <div className="grid grid-cols-4 gap-2">
        {PREMIUM_AVATARS.map((av) => {
          const has = owned.includes(av.id);
          const active = has && selectedId === av.id;
          return (
            <button
              key={av.id}
              onClick={() => (has ? onSelect?.(av) : buy(av))}
              disabled={!!busy || (has && !onSelect)}
              aria-label={has ? av.label : `${av.label}: karakter paketini satın al`}
              aria-pressed={active}
              className={`relative rounded-2xl p-1.5 pb-1 flex flex-col items-center gap-0.5 border transition-all active:scale-95 disabled:active:scale-100
                ${active ? 'border-yellow-400 bg-yellow-400/15 ring-2 ring-yellow-400' : has ? 'border-white/15 bg-white/5' : 'border-fuchsia-400/30 bg-gradient-to-b from-fuchsia-500/10 to-indigo-500/10'}`}
            >
              <PremiumAvatarArt id={av.id} className="w-full aspect-square" />
              <span className="text-[9px] font-bold leading-tight text-center truncate w-full">{av.label}</span>
              <span className={`text-[10px] font-black leading-none min-h-[12px] flex items-center gap-0.5 ${has ? 'text-green-300' : 'text-yellow-300'}`}>
                {busy === av.id ? <Loader2 size={11} className="animate-spin" />
                  : has ? (active ? <><Check size={10} strokeWidth={3} /> Seçili</> : onSelect ? 'Seç' : <><Check size={10} strokeWidth={3} /> Senin</>)
                  : <Lock size={10} />}
              </span>
            </button>
          );
        })}
      </div>

      {!allOwned && (
        <button
          onClick={() => buy()}
          disabled={!!busy}
          className="mt-3 w-full rounded-2xl p-3 flex items-center gap-3 text-left border border-yellow-400/50 bg-gradient-to-r from-fuchsia-600/25 via-indigo-600/20 to-yellow-500/20 active:scale-[.98] transition-transform disabled:opacity-60"
        >
          <div className="flex -space-x-3 flex-none">
            {PREMIUM_AVATARS.slice(0, 3).map((a) => <PremiumAvatarArt key={a.id} id={a.id} className="w-9 h-9" />)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-black text-sm flex items-center gap-1"><Sparkles size={14} className="text-yellow-300" /> Tüm Karakterler</p>
            <p className="text-[11px] opacity-70">{PREMIUM_AVATARS.length} hareketli karakterin hepsi, tek seferlik ödeme</p>
          </div>
          <span className="flex-none bg-yellow-400 text-black text-xs font-black px-3 py-2 rounded-xl">
            {busy === AVATAR_PACK_PRODUCT_ID ? <Loader2 size={14} className="animate-spin" /> : native ? (prices[AVATAR_PACK_PRODUCT_ID] || 'AL') : <Lock size={14} />}
          </span>
        </button>
      )}
      {!native && (
        <p className="mt-2 text-[11px] opacity-50 text-center">Hareketli karakterler Android uygulamasında satın alınabilir.</p>
      )}
    </div>
  );
};
