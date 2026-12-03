// Lays out the Explorer's map off the main thread (src/lib/graphLayout.ts), so the page stays responsive.
import { computeLayout, type LayoutInput } from './graphLayout.ts';

self.onmessage = (e: MessageEvent<{ key: string; input: LayoutInput }>) => {
  // The DOM typings describe `self` as a window; in a dedicated worker it posts back to its creator.
  (self as unknown as Worker).postMessage({ key: e.data.key, layout: computeLayout(e.data.input) });
};
