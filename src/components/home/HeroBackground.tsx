import { Suspense, lazy, useEffect, useState } from 'react';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

/**
 * Hero background.
 *
 * The brief's hard rule: no WebGL on mobile. This enforces it three ways —
 *
 *   1. Aurora is behind React.lazy, so `ogl` never enters the initial bundle.
 *   2. It only mounts above 1024px, so a phone never downloads the chunk at all.
 *   3. It only mounts if the device can actually create a WebGL context.
 *
 * Everything else — mobile, reduced motion, no WebGL — gets the CSS fallback
 * below, which is a static layered gradient costing zero JavaScript.
 *
 * Opacity is 0.10. At full strength Aurora is a purple-and-blue light show that
 * would fight the whole palette; at a tenth it reads as depth behind the hero.
 */

const Aurora = lazy(() => import('@/components/reactbits/Aurora'));

/**
 * Detect a *hardware-accelerated* WebGL context, once, not on every render.
 *
 * Checking only for a context is not enough: Chromium and Firefox both fall
 * back to a software rasteriser (SwiftShader, llvmpipe) when there is no usable
 * GPU. That path renders every Aurora frame on the CPU, which is precisely the
 * device class where a decorative background must not run. So we read the
 * unmasked renderer string and refuse the software ones.
 */
function useHardwareWebGL(): boolean | null {
  const [supported, setSupported] = useState<boolean | null>(null);

  /*
   * This deliberately sets state from an effect. Creating a canvas and asking
   * it for a WebGL context is a side effect, so it cannot run during render,
   * and the answer is not knowable any earlier. The result is one extra render
   * on mount, once — the correct trade for never shipping a WebGL canvas to a
   * machine that would rasterise it on the CPU.
   */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = (canvas.getContext('webgl2') ??
        canvas.getContext('webgl')) as WebGLRenderingContext | null;

      if (!gl) {
        setSupported(false);
        return;
      }

      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      const renderer = debugInfo ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)) : '';

      const isSoftware = /swiftshader|llvmpipe|software|basic render/i.test(renderer);
      setSupported(!isSoftware);

      // Release the probe context rather than leaving it to the GC — browsers
      // cap the number of live WebGL contexts per page.
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      setSupported(false);
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  return supported;
}

export function HeroBackground() {
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 64rem)');
  const hasWebGL = useHardwareWebGL();

  const useAurora = isDesktop && !reducedMotion && hasWebGL === true;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/*
        One element, one paint.
        This was four stacked full-viewport gradient layers — two radial
        washes, a bottom vignette and a left fade. Each is a separate large
        paint the compositor has to finish before the hero text lands, and at
        4x CPU throttling that is measurable. Collapsing them into a single
        multi-layer background costs nothing visually and paints once.
      */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            'linear-gradient(to right, var(--color-ink) 0%, transparent 45%)',
            'linear-gradient(to bottom, transparent 55%, var(--color-ink) 100%)',
            'radial-gradient(120% 90% at 15% 0%, #181d2b 0%, transparent 55%)',
            'radial-gradient(90% 70% at 85% 20%, #1a1526 0%, transparent 60%)',
          ].join(','),
        }}
      />

      {useAurora && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 opacity-10">
            {/* Palette pulled from the token set, not Aurora's defaults:
                accent gold, holo violet, edge blue. */}
            <Aurora
              colorStops={['#E5A94E', '#C77DFF', '#232A38']}
              amplitude={0.9}
              blend={0.55}
              speed={0.4}
            />
          </div>
        </Suspense>
      )}
    </div>
  );
}
