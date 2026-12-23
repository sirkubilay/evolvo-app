import { getAnalytics, isSupported, logEvent, setUserProperties, setUserId } from 'firebase/analytics';
import { Capacitor } from '@capacitor/core';
import { FirebaseAnalytics } from '@capacitor-firebase/analytics';

// Firebase Analytics (GA4).
// - Android: yerel Firebase SDK'sı (google-services.json). Veriler GA4'teki Android uygulama akışına
//   düşer; AdMob'un "kullanıcı metrikleri" (aktif kullanıcı, ARPU, ARPDAU) yalnızca bu akışı okur.
//   Web SDK'sı WebView içinde web akışına yazdığı için AdMob'da kullanıcı metrikleri 0 görünüyordu.
// - Web: Firebase JS SDK'sı (web akışı).
// Her iki tarafta `platform` kullanıcı özelliği ('android' | 'web') ayrıca ayarlanır.
let analyticsPromise = null;

const nativeAnalytics = {
  log: (name, params) => FirebaseAnalytics.logEvent({ name, params: params || {} }),
  setUser: (uid) => FirebaseAnalytics.setUserId({ userId: uid || null }),
};

const webAnalytics = (a) => ({
  log: (name, params) => logEvent(a, name, params),
  setUser: (uid) => setUserId(a, uid || null),
});

export function initAnalytics(app) {
  if (analyticsPromise) return analyticsPromise;
  if (import.meta.env.DEV) {
    analyticsPromise = Promise.resolve(null);
    return analyticsPromise;
  }

  if (Capacitor.isNativePlatform()) {
    const platform = Capacitor.getPlatform();
    analyticsPromise = FirebaseAnalytics.setUserProperty({ key: 'platform', value: platform })
      .then(() => nativeAnalytics.log('app_launch', { platform }))
      .then(() => nativeAnalytics)
      .catch(() => null);
    return analyticsPromise;
  }

  if (!app?.options?.measurementId) {
    analyticsPromise = Promise.resolve(null);
    return analyticsPromise;
  }
  analyticsPromise = isSupported()
    .then((ok) => {
      if (!ok) return null;
      const a = getAnalytics(app);
      setUserProperties(a, { platform: 'web' });
      logEvent(a, 'app_launch', { platform: 'web' });
      return webAnalytics(a);
    })
    .catch(() => null);
  return analyticsPromise;
}

export function trackEvent(name, params) {
  if (!analyticsPromise) return;
  analyticsPromise.then((t) => {
    if (t) {
      try { Promise.resolve(t.log(name, params)).catch(() => {}); } catch { /* yoksay */ }
    }
  });
}

export function setAnalyticsUser(uid) {
  if (!analyticsPromise) return;
  analyticsPromise.then((t) => {
    if (t) {
      try { Promise.resolve(t.setUser(uid)).catch(() => {}); } catch { /* yoksay */ }
    }
  });
}
