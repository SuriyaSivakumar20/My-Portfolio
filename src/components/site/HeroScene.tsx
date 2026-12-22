import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/anim/reduced';

/** Drifting monochrome dust behind the hero portrait. Time + scroll driven, never pointer-driven. */
export default function HeroScene() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let dispose = () => {};
    let cancelled = false;

    import('three').then((THREE) => {
      const el = host.current;
      if (cancelled || !el) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      camera.position.z = 9;

      const pts = new Float32Array(900 * 3).map(() => (Math.random() - 0.5) * 14);
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
      const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.025, transparent: true, opacity: 0.45 }));
      scene.add(dust);

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = el;
        renderer.setSize(w, h, false);
        camera.aspect = w / Math.max(h, 1);
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      const still = prefersReducedMotion();
      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(el);

      let raf = 0;
      const t0 = performance.now();
      const frame = () => {
        raf = requestAnimationFrame(frame);
        if (!visible) return;
        const t = (performance.now() - t0) / 1000;
        const scroll = Math.min(window.scrollY / innerHeight, 1.5);
        dust.rotation.set(t * 0.01, t * 0.025 + scroll * 0.6, 0);
        dust.position.y = scroll * 1.5;
        renderer.render(scene, camera);
      };
      if (still) renderer.render(scene, camera);
      else frame();

      dispose = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        dustGeo.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      cancelled = true;
      dispose();
    };
  }, []);

  return <div ref={host} className="hero__scene" aria-hidden="true" />;
}
