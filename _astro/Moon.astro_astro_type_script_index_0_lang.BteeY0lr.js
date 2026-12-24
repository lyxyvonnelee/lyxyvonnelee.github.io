import{i as e,n as t,r as n}from"./film.Ds-LEsJf.js";var r=760,i=`attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`,a=`
precision highp float;
uniform vec2 size; uniform float nm, time, bump; uniform vec2 ptr; uniform sampler2D table;
float dots(float r, float a, float ring, float count) {
  float step = 6.2831853 / count;
  float da = (fract(a / step + .5) - .5) * step;
  vec2 d = vec2(r - ring, da * ring);
  return 1. - smoothstep(.0045, .0085, length(d));
}
void main() {
  vec2 p = (gl_FragCoord.xy / size * 2. - 1.) / .97;
  float r = length(p), px = 2.2 / size.x;
  float mask = 1. - smoothstep(1. - px * 1.5, 1., r);
  mask *= smoothstep(.022, .022 + px * 1.5, length(p - vec2(.0, -1.004)));
  if (mask <= 0.) { gl_FragColor = vec4(0.); return; }

  // Film is a little thicker toward the edge, ripples slowly, and swells under the pointer.
  float film = nm + 95. * (r * r - .45)
    + 13. * sin(p.x * 2.3 + p.y * 1.4 + time * .22)
    + 10. * sin(p.y * 3.4 - p.x * 1.1 - time * .17)
    + bump * 60. * exp(-dot(p - ptr, p - ptr) * 9.);
  vec3 col = texture2D(table, vec2(clamp(film / ${r}., 0., 1.), .5)).rgb;

  // Lit from the right, so the left side falls away like a waxing moon.
  float lit = smoothstep(.42, 1.32, length(p - vec2(-.72, -.3)));
  float glow = exp(-dot(p - vec2(.42, .5), p - vec2(.42, .5)) * 3.2);
  col = mix(col, vec3(1.), glow * .34);
  col += .22 * smoothstep(.975, .998, r) * lit;

  float a = atan(p.y, p.x);
  float site = dots(r, a, .3, 8.) + dots(r, a, .61, 16.) + dots(r, a, .9, 24.)
    + (1. - smoothstep(.0045, .0085, r));
  col = mix(col, vec3(1.), min(site, 1.) * .8);

  float alpha = mask * mix(.05, 1., lit);
  gl_FragColor = vec4(min(col, 1.) * alpha, alpha);
}`;function o(e,{nm:n,still:o=!1}){let s=e.getContext(`webgl`,{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!s)return null;let c=(e,t)=>{let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n},l=s.createProgram();if(s.attachShader(l,c(s.VERTEX_SHADER,i)),s.attachShader(l,c(s.FRAGMENT_SHADER,a)),s.linkProgram(l),!s.getProgramParameter(l,s.LINK_STATUS))return null;s.useProgram(l),s.bindBuffer(s.ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW),s.enableVertexAttribArray(0),s.bindAttribLocation(l,0,`a`),s.vertexAttribPointer(s.getAttribLocation(l,`a`),2,s.FLOAT,!1,0,0),s.bindTexture(s.TEXTURE_2D,s.createTexture()),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,1024,1,0,s.RGBA,s.UNSIGNED_BYTE,t(1024,r));for(let[e,t]of[[s.TEXTURE_MIN_FILTER,s.LINEAR],[s.TEXTURE_MAG_FILTER,s.LINEAR],[s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE],[s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE]])s.texParameteri(s.TEXTURE_2D,e,t);let u=Object.fromEntries([`size`,`nm`,`time`,`bump`,`ptr`].map(e=>[e,s.getUniformLocation(l,e)])),d={nm:n,bump:0,x:.4,y:.2},f={...d},p=0,m=!0,h=6,g=0;function _(t){p=0;let n=Math.min(.05,(t-g)/1e3||0);g=t,o||(h+=n);let r=!1;for(let e of Object.keys(d)){let t=f[e]-d[e];d[e]=o||Math.abs(t)<.002?f[e]:d[e]+t*Math.min(1,n*7),r||=d[e]!==f[e]}let i=Math.round(e.clientWidth*Math.min(2,devicePixelRatio||1));e.width!==i&&(e.width=e.height=i),s.viewport(0,0,i,i),s.uniform2f(u.size,i,i),s.uniform1f(u.nm,d.nm),s.uniform1f(u.time,h),s.uniform1f(u.bump,d.bump),s.uniform2f(u.ptr,d.x,d.y),s.drawArrays(s.TRIANGLES,0,3),m&&(!o||r)&&v()}let v=()=>{p||=requestAnimationFrame(_)};return new IntersectionObserver(([e])=>{(m=e.isIntersecting)&&v()}).observe(e),new ResizeObserver(v).observe(e),v(),{setThickness(e){f.nm=e,v()},setPointer(e,t,n){Object.assign(f,{x:e,y:t,bump:n}),v()}}}var s=matchMedia(`(prefers-reduced-motion: reduce)`).matches;for(let t of document.querySelectorAll(`.moon`)){let r=t.querySelector(`canvas`),i=Number(t.dataset.nm),a=o(r,{nm:i,still:s});if(a&&t.classList.add(`ready`),t.dataset.interactive===void 0)continue;let c=document.querySelector(`#thickness`),l=document.documentElement.style,u=i,d=t=>{u=Math.min(560,Math.max(60,t));let r=Math.round(u);c&&(c.textContent=`${r} nm`),l.setProperty(`--film`,n(r)),l.setProperty(`--film-ink`,e(r)),l.setProperty(`--film-core`,n(r-40)),l.setProperty(`--film-rim`,n(r+55)),a?.setThickness(r),document.dispatchEvent(new CustomEvent(`filmchange`,{detail:r}))};document.addEventListener(`film`,e=>d(e.detail));let f=null;r.addEventListener(`pointerdown`,e=>{f={x:e.clientX,v:u},r.setPointerCapture(e.pointerId)}),r.addEventListener(`pointermove`,e=>{let t=r.getBoundingClientRect();a?.setPointer((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2,1),f&&d(f.v+(e.clientX-f.x)*.55)});for(let e of[`pointerup`,`pointercancel`])r.addEventListener(e,()=>{f=null});r.addEventListener(`pointerleave`,()=>a?.setPointer(.4,.2,0))}