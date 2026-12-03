/**
 * Native bridge shim for iOS / Android webview embedding.
 *
 * The native shell is expected to expose a `window.NativeBridge` object with
 * `postMessage(json)`. On both platforms we fall back to a no-op with a
 * console log so the web build runs standalone in a browser (for design review).
 *
 * Message contract (kept intentionally tiny — extend as native contract evolves):
 *   { type: 'close' }              close the webview / pop nav
 *   { type: 'share', payload: {...}}
 *   { type: 'openExternal', url }  open a URL in the OS browser
 *   { type: 'auth' }               request native login flow
 *   { type: 'cartCount', count }   sync badge with native tab bar
 *   { type: 'analytics', name, props }
 */

type Msg =
  | { type: 'close' }
  | { type: 'share'; payload: { title: string; text?: string; url?: string } }
  | { type: 'openExternal'; url: string }
  | { type: 'auth' }
  | { type: 'cartCount'; count: number }
  | { type: 'analytics'; name: string; props?: Record<string, unknown> };

type Bridge = { postMessage: (msg: string) => void };

const getBridge = (): Bridge | null => {
  const w = window as any;
  // iOS: WKWebView message handlers land under webkit.messageHandlers.<name>
  if (w.webkit?.messageHandlers?.NativeBridge) return w.webkit.messageHandlers.NativeBridge;
  // Android: injected object (JavascriptInterface)
  if (w.NativeBridge && typeof w.NativeBridge.postMessage === 'function') return w.NativeBridge;
  return null;
};

const send = (msg: Msg) => {
  const bridge = getBridge();
  const payload = JSON.stringify(msg);
  if (bridge) bridge.postMessage(payload);
  else if (import.meta.env.DEV) console.info('[NativeBridge]', msg);
};

export const native = {
  isEmbedded: () => getBridge() !== null,
  close: () => send({ type: 'close' }),
  share: (payload: { title: string; text?: string; url?: string }) => send({ type: 'share', payload }),
  openExternal: (url: string) => send({ type: 'openExternal', url }),
  requestAuth: () => send({ type: 'auth' }),
  syncCartCount: (count: number) => send({ type: 'cartCount', count }),
  track: (name: string, props?: Record<string, unknown>) => send({ type: 'analytics', name, props }),
};
