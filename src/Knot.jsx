import { useEffect, useRef, useState } from "react";

// Studio strip lights reflected in the surface, in view space.
const vertexShader = `
varying vec3 n;
varying vec3 p;
void main(){
  n = normalMatrix * normal;
  p = (modelViewMatrix * vec4(position,1.)).xyz;
  gl_Position = projectionMatrix * vec4(p,1.);
}`;
const fragmentShader = `
varying vec3 n;
varying vec3 p;
float band(float t,float w,float blur){
  return 1.-smoothstep(w,w+blur,abs(t));
}
void main(){
  vec3 N=normalize(n);
  vec3 v=normalize(-p);
  vec3 r=reflect(-v,N);
  float t=r.y+.32*r.x-.15*r.z;
  float sky=smoothstep(-.08,.36,t);
  vec3 c=mix(vec3(.065,.07,.08),vec3(.87,.89,.93),sky);
  c+=vec3(.71,.70,.67)*smoothstep(.02,.68,-t);
  c+=.4*band(t-.42,.06,.19);
  c*=1.-.94*band(t+.44,.08,.24);
  c+=.64*band(t+.66,.018,.12);
  c*=1.-.85*band(r.x+.55*r.z-.5,.06,.28);
  c+=.85*band(r.x+.55*r.z-.33,.018,.057);
  c+=.68*band(t+.13,.012,.034);
  c*=1.-.66*band(r.x-.35*r.z+.68,.02,.22);
  c+=.7*band(r.x-.35*r.z+.78,.015,.09);
  c=mix(c,vec3(1.,.26,.05),.83*band(t+.23,.025,.065)*smoothstep(-.3,.65,r.x));
  c*=.64+.36*smoothstep(-1.,.9,p.z+6.);
  c+=.18*pow(1.-max(dot(N,v),0.),4.);
  gl_FragColor=vec4(c,1.);
}`;

export default function Knot() {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [ready, setReady] = useState(false);
  const motion = useRef(playing);
  useEffect(() => {
    motion.current = playing;
  }, [playing]);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const pause = () => {
      if (preference.matches) setPlaying(false);
    };
    preference.addEventListener("change", pause);
    return () => preference.removeEventListener("change", pause);
  }, []);
  useEffect(() => {
    const canvas = ref.current;
    let disposed = false,
      cleanup;
    async function mount() {
      const THREE = await import("./studio");
      if (
        disposed ||
        !canvas.getContext("webgl2", { alpha: true, antialias: true })
      )
        return;
      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
      const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 20);
      camera.position.z = 6;
      const scene = new THREE.Scene();
      const mesh = new THREE.Mesh(
        new THREE.TorusKnotGeometry(1, 0.42, 320, 64, 2, 3),
        new THREE.ShaderMaterial({ vertexShader, fragmentShader }),
      );
      scene.add(mesh);
      mesh.rotation.set(0.34, -0.24, 0.57, "YXZ");
      let last = 0,
        drag,
        visible = false;
      const render = () => renderer.render(scene, camera);
      function tick(now) {
        if (!visible || !motion.current || drag) return;
        if (now - last < 32) return;
        mesh.rotation.z += Math.min(now - last, 50) * 0.00012;
        last = now;
        render();
      }
      const resize = new ResizeObserver(() => {
        const s = Math.min(1200, canvas.clientWidth * devicePixelRatio);
        renderer.setSize(s, s, false);
        render();
        setReady(true);
      });
      resize.observe(canvas);
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      observer.observe(canvas);
      renderer.setAnimationLoop(tick);
      canvas.onpointerdown = (e) => {
        canvas.setPointerCapture(e.pointerId);
        drag = e;
      };
      canvas.onlostpointercapture = () => {
        drag = null;
      };
      canvas.onpointermove = (e) => {
        if (!drag || drag.pointerId !== e.pointerId) return;
        mesh.rotation.y += (e.clientX - drag.clientX) * 0.009;
        mesh.rotation.x += (e.clientY - drag.clientY) * 0.009;
        drag = e;
        render();
      };
      cleanup = () => {
        resize.disconnect();
        observer.disconnect();
        renderer.setAnimationLoop(null);
        mesh.geometry.dispose();
        mesh.material.dispose();
        renderer.dispose();
        canvas.onpointerdown =
          canvas.onpointermove =
          canvas.onlostpointercapture =
            null;
      };
    }
    mount().catch(() => setReady(false));
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);
  return (
    <figure>
      <canvas
        style={
          ready
            ? undefined
            : {
                background: "url(./chrome.webp) center/contain no-repeat",
                cursor: "auto",
              }
        }
        ref={ref}
        aria-label="Polished chrome trefoil sculpture"
      />
      {ready && (
        <figcaption>
          <button
            aria-label={playing ? "Pause rotation" : "Play rotation"}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? (
              <svg width="12" height="12" viewBox="0 0 12 12">
                <path
                  stroke="currentColor"
                  strokeWidth="2"
                  d="M4 1v10M8 1v10"
                />
              </svg>
            ) : (
              "▶"
            )}
          </button>{" "}
          Drag to rotate
        </figcaption>
      )}
    </figure>
  );
}
