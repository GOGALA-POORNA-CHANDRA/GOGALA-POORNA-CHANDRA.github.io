// A shaded, procedural torus knot. The mesh and lighting are local to the page.
(() => {
  const canvas = document.querySelector("#orbit-canvas");
  if (!canvas) return;
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl) { canvas.hidden = true; return; }

  const vertex = `
    attribute vec3 position;
    attribute vec3 normal;
    uniform vec3 angles;
    uniform float aspect;
    varying vec3 N;
    varying vec3 P;
    void main() {
      vec3 c = cos(angles), s = sin(angles);
      mat3 rx = mat3(1.,0.,0., 0.,c.x,s.x, 0.,-s.x,c.x);
      mat3 ry = mat3(c.y,0.,-s.y, 0.,1.,0., s.y,0.,c.y);
      mat3 rz = mat3(c.z,s.z,0., -s.z,c.z,0., 0.,0.,1.);
      mat3 rot = rz * ry * rx;
      vec3 p = rot * position;
      N = rot * normal;
      P = p;
      float z = p.z - 5.8;
      float f = 2.55;
      gl_Position = vec4(p.x * f / aspect, p.y * f, -1.002 * z - .2, -z);
    }`;
  const fragment = `
    precision mediump float;
    varying vec3 N;
    varying vec3 P;
    void main() {
      vec3 n = normalize(N);
      vec3 v = normalize(vec3(0.,0.,5.8) - P);
      vec3 r = reflect(-v,n);
      float fres = pow(1. - max(dot(n,v),0.), 2.5);
      float key = max(dot(n,normalize(vec3(-.7,1.,1.3))),0.);
      float fill = max(dot(n,normalize(vec3(1.,-.4,.5))),0.);
      float band = pow(max(0., 1. - abs(r.y * 1.6 + r.x * .45 - .28)), 9.);
      float strip = pow(max(0., 1. - abs(r.x + .55)), 18.);
      float rim = pow(max(dot(n,normalize(vec3(-1.,.3,-.6))),0.), 3.);
      vec3 dark = vec3(.105,.045,.025);
      vec3 copper = vec3(.91,.34,.115);
      vec3 gold = vec3(1.,.71,.39);
      vec3 col = dark + copper * (.12 + .63 * key + .24 * fill);
      col += gold * band * 1.25 + vec3(1.,.87,.67) * strip * .85;
      col += vec3(1.,.37,.12) * (fres * .65 + rim * .7);
      gl_FragColor = vec4(pow(col,vec3(.82)),1.);
    }`;
  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
  }
  const vs = compile(gl.VERTEX_SHADER, vertex), fs = compile(gl.FRAGMENT_SHADER, fragment);
  if (!vs || !fs) { canvas.hidden = true; return; }
  const program = gl.createProgram();
  gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { canvas.hidden = true; return; }
  gl.useProgram(program);
  const add = (a,b) => a.map((v,i) => v+b[i]);
  const sub = (a,b) => a.map((v,i) => v-b[i]);
  const mul = (a,k) => a.map(v => v*k);
  const norm = a => mul(a,1/Math.hypot(...a));
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  function center(t) {
    const r = .58 * (2 + Math.cos(3*t));
    return [r*Math.cos(2*t), r*Math.sin(2*t), .58*Math.sin(3*t)];
  }
  const vertices = [], indices = [], rings = 280, sides = 28;
  for (let i=0; i<=rings; i++) {
    const t = i/rings*Math.PI*2, c = center(t);
    const tangent = norm(sub(center(t+.001),center(t-.001)));
    const binormal = norm(cross(tangent,[0,0,1]));
    const normal = norm(cross(binormal,tangent));
    for (let j=0; j<=sides; j++) {
      const a = j/sides*Math.PI*2;
      const n = add(mul(normal,Math.cos(a)),mul(binormal,Math.sin(a)));
      const p = add(c,mul(n,.235));
      vertices.push(...p,...n);
      if (i<rings && j<sides) {
        const k = i*(sides+1)+j;
        indices.push(k,k+sides+1,k+1,k+1,k+sides+1,k+sides+2);
      }
    }
  }
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
  for (const [name, offset] of [["position",0],["normal",12]]) {
    const loc = gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc,3,gl.FLOAT,false,24,offset);
  }
  const ib = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
  const angles = gl.getUniformLocation(program,"angles"), aspect = gl.getUniformLocation(program,"aspect");
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0,0,0,0);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let targetX=0, targetY=0, x=0, y=0, phase=0, last=0, frame=0, visible=true;
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.max(1,Math.round(canvas.clientWidth*dpr));
    const h = Math.max(1,Math.round(canvas.clientHeight*dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width=w; canvas.height=h; }
    gl.viewport(0,0,w,h);
    if (reduced.matches) draw(0);
  };
  function draw(now) {
    const dt = last ? Math.min(now-last,50) : 0;
    last=now;
    if (!reduced.matches) phase += dt*.00019;
    x += (targetX-x)*.065; y += (targetY-y)*.065;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform3f(angles,.55+x, -.3+phase+y, -.35+Math.sin(phase*.7)*.18);
    gl.uniform1f(aspect,canvas.width/canvas.height);
    gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
    canvas.parentElement.classList.add("webgl-ready");
  }
  function tick(now) {
    if (!visible || document.hidden) { frame=0; last=0; return; }
    draw(now);
    frame = reduced.matches ? 0 : requestAnimationFrame(tick);
  }
  function start() { if (!frame && visible && !document.hidden) frame=requestAnimationFrame(tick); }
  const observer = new IntersectionObserver(entries => {
    visible=entries[0].isIntersecting;
    if (visible) start();
  });
  observer.observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  const stage = canvas.parentElement;
  stage.addEventListener("pointermove",e => {
    if (reduced.matches || e.pointerType === "touch") return;
    const r=stage.getBoundingClientRect();
    targetY=((e.clientX-r.left)/r.width-.5)*1.1;
    targetX=((e.clientY-r.top)/r.height-.5)*.8;
  });
  stage.addEventListener("pointerleave",() => { targetX=0; targetY=0; });
  document.addEventListener("visibilitychange",start);
  reduced.addEventListener("change",start);
  resize(); start();
  canvas.addEventListener("webglcontextlost",e => {
    e.preventDefault();
    visible=false;
    canvas.hidden=true;
    canvas.parentElement.classList.remove("webgl-ready");
  });
})();
