"use client";

import { useEffect, useRef } from "react";
import { voice } from "@/voice";

// Draws the portrait as horizontal lines. Tone sets each line's thickness, a
// depth map bends it around the face, and when the voice plays, its waveform
// travels outward from the mouth one line per frame.

const ROWS = 64;

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const FRAG = `
precision highp float;
uniform vec2 uRes,uPtr,uTilt,uFade;
uniform vec4 uRect;
uniform float uTime,uPitch,uPx,uScan,uLens,uNight,uHead,uEdge;
uniform vec3 uInk;
uniform sampler2D uAtlas,uPhoto,uHist;

// The photo stops at the near sleeve; there the jacket thins into plain lines.
float edge(float x){return smoothstep(uRect.x-1.,uRect.x+uEdge,x);}

vec3 look(vec2 p){
  vec2 uv=(p-uRect.xy)/uRect.zw;
  if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.06)return vec3(0.); // relief lifts rows from just below the edge
  uv.y=min(uv.y,.995);
  float x=clamp(uv.x,.002,.998)/3.;
  return vec3(texture2D(uAtlas,vec2(x,uv.y)).r,texture2D(uAtlas,vec2(x+.33333,uv.y)).r,texture2D(uAtlas,vec2(x+.66667,uv.y)).r*edge(p.x));
}

void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  vec2 mouth=uRect.xy+uRect.zw*vec2(.623,.433);
  float i0=floor(p.y/uPitch);
  float ink=0.;
  float side=smoothstep(uFade.x,uFade.y,p.x);
  float top=smoothstep(uRect.y+uRect.w*.0,uRect.y+uRect.w*.2,p.y);
  // Tone read at the pixel itself keeps detail finer than one line apart.
  vec3 here=look(p);
  here=look(p-(here.y-.45)*uTilt*here.z+vec2(0.,here.y*here.z*uPitch*.9));
  for(int k=-3;k<=3;k++){
    float i=i0+float(k);
    float yc=(i+.5)*uPitch;
    vec3 s=look(vec2(p.x,yc));
    s=look(vec2(p.x-(s.y-.45)*uTilt.x*s.z,yc-(s.y-.45)*uTilt.y*s.z));
    float m=s.z;
    float far=abs(yc-mouth.y)/uPitch;
    float u=.5+(p.x-mouth.x)/(uRect.z*2.6);
    float w=texture2D(uHist,vec2(u,(uHead-min(far,60.)+.5)/${ROWS}.)).r*2.-1.;
    float env=exp(-far/30.)*mix(1.,.2,m);
    float y=yc-s.y*m*uPitch*.9;
    w=w*2.6/(1.+abs(w)*1.6);
    y+=w*env*uPitch*9.;
    y+=sin(p.x/uPx*.011+i*.42+uTime*.7)*uPitch*.16*(1.-m);
    float lum=mix(s.x,here.x,.72*here.z);
    float tone=mix(pow(1.-lum,1.3),pow(lum,1.5),uNight);
    float body=mix(.05,1.02,tone)*uPitch;
    float hair=.9*uPx*side*top;
    float th=mix(hair,max(body,.55*uPx),smoothstep(.35,.75,m));
    float d=abs(p.y-y);
    float a=smoothstep(th*.5+.6,th*.5-.6,d)*min(1.,th/uPx*1.4);
    ink=max(ink,a);
  }
  vec4 col=vec4(uInk*ink,ink);

  // The photograph itself: under the lens, and below the scan line on arrival.
  vec2 uv=(p-uRect.xy)/uRect.zw;
  float inside=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
  vec4 ph=texture2D(uPhoto,uv)*inside*edge(p.x);
  float lens=smoothstep(uLens+.8,uLens-.8,distance(p,uPtr))*step(1.,uLens);
  float show=max(lens,smoothstep(uScan-1.,uScan+1.,p.y));
  gl_FragColor=mix(col,ph,show);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
}

function image(src: string) {
  return new Promise<HTMLImageElement>((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = no;
    i.src = src;
  });
}

type Props = { night?: boolean; eager?: boolean; alt: string };

export default function LinePortrait({ night = false, eager = false, alt }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const photo = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const box = wrap.current!;
    const cv = canvas.current!;
    const img = photo.current!;
    const gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return;

    let dead = false;
    let raf = 0;
    let visible = false;
    let ready = false;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const u = {
      res: U("uRes"), ptr: U("uPtr"), tilt: U("uTilt"), fade: U("uFade"), rect: U("uRect"),
      time: U("uTime"), pitch: U("uPitch"), px: U("uPx"), scan: U("uScan"), lens: U("uLens"),
      night: U("uNight"), head: U("uHead"), edge: U("uEdge"), ink: U("uInk"),
      atlas: U("uAtlas"), photo: U("uPhoto"), hist: U("uHist"),
    };
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(prog, 0, "a");
    gl.vertexAttribPointer(gl.getAttribLocation(prog, "a"), 2, gl.FLOAT, false, 0, 0);

    const tex = (unit: number, wrapT: number) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrapT);
    };
    tex(2, gl.REPEAT);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 256, ROWS, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, new Uint8Array(256 * ROWS).fill(128));

    // Layout: CSS places the photo; the shader draws exactly where it sits.
    let dpr = 1;
    let rect = [0, 0, 1, 1];
    const measure = () => {
      const b = box.getBoundingClientRect();
      const r = img.getBoundingClientRect();
      // Six million pixels at most, so a 4K screen stays smooth.
      dpr = Math.min(devicePixelRatio || 1, b.width > 1000 ? 1.75 : 2, Math.sqrt(6e6 / Math.max(1, b.width * b.height)));
      const w = Math.round(b.width * dpr);
      const h = Math.round(b.height * dpr);
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
        gl.viewport(0, 0, w, h);
      }
      rect = [(r.left - b.left) * dpr, (r.top - b.top) * dpr, r.width * dpr, r.height * dpr];
    };

    const ptr = { x: 0, y: 0, tx: 0, ty: 0, lens: 0, on: false };
    const tilt = { x: 0, y: 0 };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const b = box.getBoundingClientRect();
      const r = img.getBoundingClientRect();
      ptr.tx = (e.clientX - b.left) * dpr;
      ptr.ty = (e.clientY - b.top) * dpr;
      const ux = (e.clientX - r.left) / r.width;
      const uy = (e.clientY - r.top) / r.height;
      const on = ux > 0.08 && ux < 1 && uy > 0.04 && uy < 1;
      if (on && ptr.lens < 1) [ptr.x, ptr.y] = [ptr.tx, ptr.ty];
      ptr.on = on;
    };
    const leave = () => (ptr.on = false);

    let head = 0;
    let started = 0;
    let last = 0;
    const draw = (now: number) => {
      if (dead) return;
      raf = visible && ready ? requestAnimationFrame(draw) : 0;
      const talking = voice.playing;
      const busy = talking || ptr.on || ptr.lens > 1 || now - started < 2600;
      if (!busy && now - last < 40) return; // idle drift needs no more than ~25fps
      last = now;
      if (!started) started = now;

      const still = calm.matches;
      ptr.x += (ptr.tx - ptr.x) * 0.22;
      ptr.y += (ptr.ty - ptr.y) * 0.22;
      const lensTo = ptr.on ? rect[2] * 0.19 : 0;
      ptr.lens += (lensTo - ptr.lens) * 0.16;
      const nx = still ? 0 : (ptr.tx - rect[0] - rect[2] / 2) / cv.width;
      const ny = still ? 0 : (ptr.ty - rect[1] - rect[3] / 2) / cv.height;
      tilt.x += (nx * rect[2] * 0.06 - tilt.x) * 0.08;
      tilt.y += (ny * rect[3] * 0.03 - tilt.y) * 0.08;

      head = (head + 1) % ROWS;
      gl.activeTexture(gl.TEXTURE2);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, head, 256, 1, gl.LUMINANCE, gl.UNSIGNED_BYTE, still ? new Uint8Array(256).fill(128) : voice.wave());

      const t = Math.min(1, Math.max(0, (now - started - 450) / 1500));
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const scan = still || night ? cv.height + 9 : rect[1] + e * (cv.height - rect[1] + 9);
      const wide = box.clientWidth > 860;

      gl.uniform2f(u.res, cv.width, cv.height);
      gl.uniform4f(u.rect, rect[0], rect[1], rect[2], rect[3]);
      gl.uniform2f(u.ptr, ptr.x, ptr.y);
      gl.uniform2f(u.tilt, tilt.x, tilt.y);
      gl.uniform2f(u.fade, wide ? rect[0] - rect[2] * 0.1 : -2, wide ? rect[0] + rect[2] * 0.16 : -1);
      gl.uniform1f(u.edge, wide ? rect[2] * 0.3 : 0);
      gl.uniform1f(u.time, still ? 0 : now / 1000);
      gl.uniform1f(u.pitch, Math.max(3.4, img.clientHeight / 205) * dpr);
      gl.uniform1f(u.px, dpr);
      gl.uniform1f(u.scan, scan);
      gl.uniform1f(u.lens, ptr.lens);
      gl.uniform1f(u.night, night ? 1 : 0);
      gl.uniform1f(u.head, head);
      const ink = night ? [1, 0.77, 0.08] : [0.102, 0.071, 0.024];
      gl.uniform3f(u.ink, ink[0], ink[1], ink[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!cv.dataset.on) cv.dataset.on = box.dataset.live = "1";
    };
    const wake = () => {
      if (visible && ready && !raf) raf = requestAnimationFrame(draw);
    };

    const load = async () => {
      const [atlas, pic] = await Promise.all([image("/media/portrait.webp"), image("/media/sayantan.webp")]);
      if (dead) return;
      tex(0, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, atlas);
      tex(1, gl.CLAMP_TO_EDGE);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pic);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0);
      gl.uniform1i(u.atlas, 0);
      gl.uniform1i(u.photo, 1);
      gl.uniform1i(u.hist, 2);
      measure();
      ready = true;
      wake();
    };

    let asked = false;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !asked) {
          asked = true;
          load().catch(() => {});
        }
        wake();
      },
      { rootMargin: "200px" },
    );
    io.observe(box);
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    ro.observe(img);
    const lost = (e: Event) => {
      e.preventDefault();
      ready = false;
      delete box.dataset.live; // the plain photo shows again
    };
    cv.addEventListener("webglcontextlost", lost);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      cv.removeEventListener("webglcontextlost", lost);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [night]);

  return (
    <div ref={wrap} className={night ? "art art-night" : "art"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={photo}
        src="/media/sayantan.webp"
        width={1024}
        height={1384}
        alt={alt}
        fetchPriority={eager ? "high" : "auto"}
        loading={eager ? "eager" : "lazy"}
      />
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}
