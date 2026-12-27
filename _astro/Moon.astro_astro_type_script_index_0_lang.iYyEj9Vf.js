import{a as e,i as t,n,r}from"./film.DXaN-hXj.js";import{n as i,t as a}from"./page.Bq1C76mk.js";import{n as o,t as s}from"./night.BMZmOJFd.js";var c=760,l=`attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`,u=`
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
  vec3 col = texture2D(table, vec2(clamp(film / ${c}., 0., 1.), .5)).rgb;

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
}`;function d(e,{nm:t,still:r=!1,leaving:a}){let o=e.getContext(`webgl`,{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!o)return null;let s=(e,t)=>{let n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),n},d=o.createProgram();if(o.attachShader(d,s(o.VERTEX_SHADER,l)),o.attachShader(d,s(o.FRAGMENT_SHADER,u)),o.linkProgram(d),!o.getProgramParameter(d,o.LINK_STATUS))return null;o.useProgram(d),o.bindBuffer(o.ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.bindAttribLocation(d,0,`a`),o.vertexAttribPointer(o.getAttribLocation(d,`a`),2,o.FLOAT,!1,0,0),o.bindTexture(o.TEXTURE_2D,o.createTexture()),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,1024,1,0,o.RGBA,o.UNSIGNED_BYTE,n(1024,c));for(let[e,t]of[[o.TEXTURE_MIN_FILTER,o.LINEAR],[o.TEXTURE_MAG_FILTER,o.LINEAR],[o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE],[o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE]])o.texParameteri(o.TEXTURE_2D,e,t);let f=Object.fromEntries([`size`,`nm`,`time`,`bump`,`ptr`].map(e=>[e,o.getUniformLocation(d,e)])),p={nm:t,bump:0,x:.4,y:.2},m={...p},h=0,g=!0,_=6,v=0;function y(t){if(h=0,a.aborted)return;let n=Math.min(.05,(t-v)/1e3||0);v=t,r||(_+=n);let i=!1;for(let e of Object.keys(p)){let t=m[e]-p[e];p[e]=r||Math.abs(t)<.002?m[e]:p[e]+t*Math.min(1,n*7),i||=p[e]!==m[e]}let s=Math.round(e.clientWidth*Math.min(2,devicePixelRatio||1));e.width!==s&&(e.width=e.height=s),o.viewport(0,0,s,s),o.uniform2f(f.size,s,s),o.uniform1f(f.nm,p.nm),o.uniform1f(f.time,_),o.uniform1f(f.bump,p.bump),o.uniform2f(f.ptr,p.x,p.y),o.drawArrays(o.TRIANGLES,0,3),g&&(!r||i)&&b()}let b=()=>{h||=requestAnimationFrame(y)};return i(a,new IntersectionObserver(([e])=>{(g=e.isIntersecting)&&b()})).observe(e),i(a,new ResizeObserver(b)).observe(e),a.addEventListener(`abort`,()=>o.getExtension(`WEBGL_lose_context`)?.loseContext()),b(),{setThickness(e){m.nm=e,b()},setPointer(e,t,n){Object.assign(m,{x:e,y:t,bump:n}),b()}}}a(n=>{let i=matchMedia(`(prefers-reduced-motion: reduce)`).matches;for(let a of document.querySelectorAll(`.moon`)){let c=a.querySelector(`canvas`),l=Number(a.dataset.nm),u=d(c,{nm:l,still:i,leaving:n});if(u&&a.classList.add(`ready`),a.dataset.interactive===void 0)continue;let f=document.querySelector(`#thickness`),p=document.documentElement.style,m=l,h=n=>{m=Math.min(560,Math.max(60,n));let i=Math.round(m);f&&(f.textContent=`${i} nm`),p.setProperty(`--film`,r(i)),p.setProperty(`--film-day`,e(i)),p.setProperty(`--film-night`,t(i)),p.setProperty(`--film-core`,r(i-40)),p.setProperty(`--film-rim`,r(i+55)),u?.setThickness(i),document.dispatchEvent(new CustomEvent(`filmchange`,{detail:i}))};document.addEventListener(`film`,e=>h(e.detail),{signal:n});let g=null;c.addEventListener(`pointerdown`,e=>{g={x:e.clientX,y:e.clientY,v:m},c.setPointerCapture(e.pointerId)}),c.addEventListener(`pointermove`,e=>{let t=c.getBoundingClientRect();u?.setPointer((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2,1),g&&h(g.v+(e.clientX-g.x)*.55)}),c.addEventListener(`pointerup`,e=>{let t=c.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*2-1,r=(e.clientY-t.top)/t.height*2-1;g&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<6&&Math.hypot(n,r)<.97&&n>-.35&&o(!s()),g=null}),c.addEventListener(`pointercancel`,()=>{g=null}),c.addEventListener(`pointerleave`,()=>u?.setPointer(.4,.2,0))}});