import { useCallback, useEffect, useRef } from 'react';

/**
 * Déplace un élément (transform: translate) avec une vraie physique de ressort,
 * comme le useSpring de Framer Motion utilisé sur le site de référence.
 * Retourne { set(x, y), jump(x, y) }.
 */
export function useSpringTranslate(ref, { stiffness = 200, damping = 20, mass = 1 } = {}) {
  const s = useRef({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, raf: 0, last: 0 });

  const apply = useCallback(() => {
    const el = ref.current;
    if (el) el.style.transform = `translate3d(${s.current.x}px, ${s.current.y}px, 0)`;
  }, [ref]);

  const step = useCallback(
    (now) => {
      const st = s.current;
      const dt = Math.min((now - st.last) / 1000, 1 / 30);
      st.last = now;
      const ax = (stiffness * (st.tx - st.x) - damping * st.vx) / mass;
      const ay = (stiffness * (st.ty - st.y) - damping * st.vy) / mass;
      st.vx += ax * dt;
      st.vy += ay * dt;
      st.x += st.vx * dt;
      st.y += st.vy * dt;
      const rest =
        Math.abs(st.vx) < 0.01 &&
        Math.abs(st.vy) < 0.01 &&
        Math.abs(st.tx - st.x) < 0.01 &&
        Math.abs(st.ty - st.y) < 0.01;
      if (rest) {
        st.x = st.tx;
        st.y = st.ty;
        st.raf = 0;
      } else {
        st.raf = requestAnimationFrame(step);
      }
      apply();
    },
    [stiffness, damping, mass, apply],
  );

  const set = useCallback(
    (x, y) => {
      const st = s.current;
      st.tx = x;
      st.ty = y;
      if (!st.raf) {
        st.last = performance.now();
        st.raf = requestAnimationFrame(step);
      }
    },
    [step],
  );

  const jump = useCallback(
    (x, y) => {
      const st = s.current;
      st.x = st.tx = x;
      st.y = st.ty = y;
      st.vx = st.vy = 0;
      apply();
    },
    [apply],
  );

  useEffect(() => {
    const st = s.current;
    return () => cancelAnimationFrame(st.raf);
  }, []);

  return { set, jump };
}
