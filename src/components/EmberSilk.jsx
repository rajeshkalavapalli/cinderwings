import { useEffect, useRef } from 'react';

/*
  Molten "ember silk": a domain-warped noise field lit like a glossy liquid surface.
  Plain WebGL, no libraries. Rendered at reduced resolution (the field is soft) and paused offscreen.
*/
const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FRAG = `
precision highp float;
uniform vec2 u_res; uniform float u_time; uniform vec2 u_mouse; uniform float u_intensity; uniform vec2 u_focus;
vec2 hash(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return -1.+2.*fract(sin(p)*43758.5453123);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
 return mix(mix(dot(hash(i),f),dot(hash(i+vec2(1,0)),f-vec2(1,0)),u.x),mix(dot(hash(i+vec2(0,1)),f-vec2(0,1)),dot(hash(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<4;i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}
float field(vec2 p){float t=u_time*.05;
 vec2 q=vec2(fbm(p+vec2(0.,t)),fbm(p+vec2(5.2,1.3)-t));
 vec2 r=vec2(fbm(p+2.6*q+vec2(1.7,9.2)+t*1.4),fbm(p+2.6*q+vec2(8.3,2.8)-t*1.1));
 return fbm(p+2.2*r);}
void main(){
 vec2 uv=gl_FragCoord.xy/u_res;
 vec2 p=(gl_FragCoord.xy-.5*u_res)/u_res.y*1.5+(u_mouse-.5)*.18;
 float h=field(p); float e=.003;
 float hx=field(p+vec2(e,0.)); float hy=field(p+vec2(0.,e));
 vec3 n=normalize(vec3((h-hx)/e*.55,(h-hy)/e*.55,1.));
 vec3 L=normalize(vec3(-.45,.55,.7)); vec3 H=normalize(L+vec3(0,0,1));
 float diff=clamp(dot(n,L),0.,1.); float spec=pow(clamp(dot(n,H),0.,1.),48.); float rim=pow(1.-n.z,2.);
 float d=length((uv-u_focus)*vec2(u_res.x/u_res.y,1.));
 float k=smoothstep(-.35,.65,h)*u_intensity*smoothstep(1.25,.05,d);
 vec3 ink=vec3(.059,.051,.047);
 vec3 col=mix(ink,vec3(.30,.07,.035),smoothstep(.02,.35,k));
 col=mix(col,vec3(.72,.21,.11),smoothstep(.3,.62,k));
 col=mix(col,vec3(.88,.42,.17),smoothstep(.58,.85,k));
 col=mix(col,vec3(.96,.68,.30),smoothstep(.85,1.05,k));
 col*=.5+.7*diff;
 col+=spec*vec3(1.,.86,.66)*.75*smoothstep(.15,.7,k);
 col+=rim*vec3(.9,.4,.15)*.25*k;
 gl_FragColor=vec4(col,1.);
}`;

export default function EmberSilk({ intensity = 1, focus = [0.62, 0.42], scale = 0.5, style }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
    if (!gl) { canvas.style.background = 'radial-gradient(60% 60% at 60% 40%, #B8351C, #0F0D0C 70%)'; return; }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n) => gl.getUniformLocation(prog, n);
    const uRes = U('u_res'), uTime = U('u_time'), uMouse = U('u_mouse'), uInt = U('u_intensity'), uFocus = U('u_focus');

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let raf = 0, visible = true;
    const t0 = performance.now() - 20000;

    const resize = () => {
      const r = Math.min(window.devicePixelRatio || 1, 2) * scale;
      canvas.width = Math.max(1, canvas.clientWidth * r);
      canvas.height = Math.max(1, canvas.clientHeight * r);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const draw = (now) => {
      mouse.x += (mouse.tx - mouse.x) * 0.04; mouse.y += (mouse.ty - mouse.y) * 0.04;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (now - t0) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uInt, intensity);
      gl.uniform2f(uFocus, focus[0], focus[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now) => { draw(now); if (visible && !reduce) raf = requestAnimationFrame(loop); };
    const onMove = (e) => { mouse.tx = e.clientX / window.innerWidth; mouse.ty = 1 - e.clientY / window.innerHeight; };

    resize();
    raf = requestAnimationFrame(loop);
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(performance.now()); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting; cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    window.addEventListener('pointermove', onMove);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', onMove); };
  }, [intensity, focus[0], focus[1], scale]);

  return <canvas ref={ref} aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', ...style }} />;
}
