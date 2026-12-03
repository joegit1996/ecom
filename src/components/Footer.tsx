/**
 * WEBVIEW FOOTER — minimal end-of-scroll reassurance strip.
 * Native shell handles legal/about/help. Provides safe-area bottom padding
 * so content clears the native tab bar.
 */
export function Footer() {
  return (
    <footer className="mt-6 pb-safe">
      <div className="px-4 py-4 flex flex-col items-center gap-2 text-center">
        <div className="flex items-center gap-2 text-[11px] text-gray-500">
          <span className="w-1.5 h-1.5 rounded-full bg-success-500 animate-pulse" />
          <span className="tabular">1,204 orders shipping today</span>
        </div>
        <div className="flex items-center gap-2 text-[10px]  text-gray-400">
          <span>KNET</span><span>·</span><span>Visa</span><span>·</span><span>Apple Pay</span><span>·</span><span>Tabby</span>
        </div>
        <div className="text-[10px] text-gray-400">Fulfilled by 4Sale · Guaranteed authentic</div>
      </div>
    </footer>
  );
}
