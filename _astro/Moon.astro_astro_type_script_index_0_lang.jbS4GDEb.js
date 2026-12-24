import{i as e,n as t,r as n}from"./film.Ds-LEsJf.js";import{n as r,t as i}from"./page.Bq1C76mk.js";var a=760,o=`attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`,s=`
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
  vec3 col = texture2D(table, vec2(clamp(film / ${a}., 0., 1.), .5)).rgb;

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
}`;function c(e,{nm:n,still:i=!1,leaving:c}){let l=e.getContext(`webgl`,{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!l)return null;let u=(e,t)=>{let n=l.createShader(e);return l.shaderSource(n,t),l.compileShader(n),n},d=l.createProgram();if(l.attachShader(d,u(l.VERTEX_SHADER,o)),l.attachShader(d,u(l.FRAGMENT_SHADER,s)),l.linkProgram(d),!l.getProgramParameter(d,l.LINK_STATUS))return null;l.useProgram(d),l.bindBuffer(l.ARRAY_BUFFER,l.createBuffer()),l.bufferData(l.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),l.STATIC_DRAW),l.enableVertexAttribArray(0),l.bindAttribLocation(d,0,`a`),l.vertexAttribPointer(l.getAttribLocation(d,`a`),2,l.FLOAT,!1,0,0),l.bindTexture(l.TEXTURE_2D,l.createTexture()),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,1024,1,0,l.RGBA,l.UNSIGNED_BYTE,t(1024,a));for(let[e,t]of[[l.TEXTURE_MIN_FILTER,l.LINEAR],[l.TEXTURE_MAG_FILTER,l.LINEAR],[l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE],[l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE]])l.texParameteri(l.TEXTURE_2D,e,t);let f=Object.fromEntries([`size`,`nm`,`time`,`bump`,`ptr`].map(e=>[e,l.getUniformLocation(d,e)])),p={nm:n,bump:0,x:.4,y:.2},m={...p},h=0,g=!0,_=6,v=0;function y(t){if(h=0,c.aborted)return;let n=Math.min(.05,(t-v)/1e3||0);v=t,i||(_+=n);let r=!1;for(let e of Object.keys(p)){let t=m[e]-p[e];p[e]=i||Math.abs(t)<.002?m[e]:p[e]+t*Math.min(1,n*7),r||=p[e]!==m[e]}let a=Math.round(e.clientWidth*Math.min(2,devicePixelRatio||1));e.width!==a&&(e.width=e.height=a),l.viewport(0,0,a,a),l.uniform2f(f.size,a,a),l.uniform1f(f.nm,p.nm),l.uniform1f(f.time,_),l.uniform1f(f.bump,p.bump),l.uniform2f(f.ptr,p.x,p.y),l.drawArrays(l.TRIANGLES,0,3),g&&(!i||r)&&b()}let b=()=>{h||=requestAnimationFrame(y)};return r(c,new IntersectionObserver(([e])=>{(g=e.isIntersecting)&&b()})).observe(e),r(c,new ResizeObserver(b)).observe(e),c.addEventListener(`abort`,()=>l.getExtension(`WEBGL_lose_context`)?.loseContext()),b(),{setThickness(e){m.nm=e,b()},setPointer(e,t,n){Object.assign(m,{x:e,y:t,bump:n}),b()}}}i(t=>{let r=matchMedia(`(prefers-reduced-motion: reduce)`).matches;for(let i of document.querySelectorAll(`.moon`)){let a=i.querySelector(`canvas`),o=Number(i.dataset.nm),s=c(a,{nm:o,still:r,leaving:t});if(s&&i.classList.add(`ready`),i.dataset.interactive===void 0)continue;let l=document.querySelector(`#thickness`),u=document.documentElement.style,d=o,f=t=>{d=Math.min(560,Math.max(60,t));let r=Math.round(d);l&&(l.textContent=`${r} nm`),u.setProperty(`--film`,n(r)),u.setProperty(`--film-ink`,e(r)),u.setProperty(`--film-core`,n(r-40)),u.setProperty(`--film-rim`,n(r+55)),s?.setThickness(r),document.dispatchEvent(new CustomEvent(`filmchange`,{detail:r}))};document.addEventListener(`film`,e=>f(e.detail),{signal:t});let p=null;a.addEventListener(`pointerdown`,e=>{p={x:e.clientX,v:d},a.setPointerCapture(e.pointerId)}),a.addEventListener(`pointermove`,e=>{let t=a.getBoundingClientRect();s?.setPointer((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2,1),p&&f(p.v+(e.clientX-p.x)*.55)});for(let e of[`pointerup`,`pointercancel`])a.addEventListener(e,()=>{p=null});a.addEventListener(`pointerleave`,()=>s?.setPointer(.4,.2,0))}});