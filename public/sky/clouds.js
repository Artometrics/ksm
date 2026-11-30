/* KSM sky: slow rococo cloud field (coral, salmon, peach, dusky teal). Plain WebGL, no deps.
   window.KSMSky.mount(canvas, {dark, loopSeconds, phase, scale}) -> {stop, setDark, render(phase)} */
(function () {
  var FRAG = [
    "precision highp float;",
    "uniform vec2 uRes; uniform float uPhase; uniform float uDark;",
    "float h(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}",
    "float n(vec3 x){vec3 i=floor(x);vec3 f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);",
    " return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),",
    "            mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}",
    "const mat3 R=mat3(.00,.80,.60,-.80,.36,-.48,-.60,-.48,.64);",
    "float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=R*p*2.02;a*=.5;}return s;}",
    "float field(vec2 q,float a){",
    " vec2 c=vec2(cos(a),sin(a));",
    " vec3 p=vec3(q.x+.45*c.x,q.y*1.25+.22*c.y,.55*c.y+.3*c.x);",
    " float w=fbm(p*.6+vec3(3.1,.7,1.9));",
    " float big=fbm(vec3(q*.45,.2*c.x)+vec3(9.,2.,0.));",
    " float d=fbm(p*1.1+vec3(w*.9,w*.5,0.))*.75+big*.55;",
    " return d-.08*(q.y-1.);}",
"void main(){",
    " vec2 uv=gl_FragCoord.xy/uRes; float asp=uRes.x/uRes.y;",
    " vec2 q=vec2((uv.x-.5)*max(asp,.75),uv.y)*3.3;",
    " float a=6.2831853*uPhase;",
    " float r=field(q,a);",
    " float ru=field(q+vec2(-.02,.045),a);",
    " float d=smoothstep(.50,.76,r);",
    " float lit=clamp(.5+(r-ru)*7.0,0.,1.);",
    " float th=smoothstep(.6,1.05,r);",
    " float rim=d*(1.-d)*4.;",
    " vec3 skyTop=mix(vec3(.45,.57,.63),vec3(.07,.12,.17),uDark);",
    " vec3 skyLow=mix(vec3(.98,.82,.70),vec3(.36,.20,.24),uDark);",
    " vec3 sky=mix(skyLow,skyTop,smoothstep(.05,.95,uv.y));",
    " vec3 shade=mix(vec3(.38,.52,.56),vec3(.10,.17,.21),uDark);",
    " vec3 coral=mix(vec3(.93,.53,.45),vec3(.60,.28,.30),uDark);",
    " vec3 pink=mix(vec3(.97,.69,.66),vec3(.76,.42,.42),uDark);",
    " vec3 peach=mix(vec3(1.0,.89,.78),vec3(.95,.62,.50),uDark);",
    " vec3 cl=mix(pink,coral,th*.8);",
    " cl=mix(cl,shade,smoothstep(.5,.0,lit)*.85);",
    " cl=mix(cl,peach,smoothstep(.55,1.,lit));",
    " cl=mix(cl,peach,rim*.35);",
" vec3 col=mix(sky,cl,d);",
    " col+=.006*(h(vec3(gl_FragCoord.xy,uPhase*50.))-.5);",
    " gl_FragColor=vec4(col,1.);}"
  ].join("\n");
  var VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  function mount(canvas, opts) {
    opts = opts || {};
    var gl = canvas.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: !!opts.preserve, powerPreference: "low-power" });
    if (!gl) return null;
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr); gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var uRes = gl.getUniformLocation(pr, "uRes"), uPhase = gl.getUniformLocation(pr, "uPhase"), uDark = gl.getUniformLocation(pr, "uDark");
    var dark = opts.dark ? 1 : 0, scale = opts.scale || 0.5, loop = opts.loopSeconds || 240, raf = 0, last = 0, t0 = performance.now(), running = false;
    function size() {
      if (opts.fixedSize) return;
      var w = Math.max(1, Math.round(canvas.clientWidth * scale)), hh = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== hh) { canvas.width = w; canvas.height = hh; }
    }
    function render(phase) { size(); gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(uRes, canvas.width, canvas.height); gl.uniform1f(uPhase, phase); gl.uniform1f(uDark, dark); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    function frame(now) { raf = requestAnimationFrame(frame); if (now - last < 1000 / 24) return; last = now; render((((now - t0) / 1000) / loop + (opts.phase || 0)) % 1); }
    function start() { if (!running) { running = true; raf = requestAnimationFrame(frame); } }
    function stop() { running = false; cancelAnimationFrame(raf); }
    function vis() { document.hidden ? stop() : start(); }
    if (!opts.manual) { document.addEventListener("visibilitychange", vis); window.addEventListener("resize", function () { if (!running) render(opts.phase || 0); }); start(); }
    return { stop: function () { stop(); document.removeEventListener("visibilitychange", vis); }, setDark: function (v) { dark = v ? 1 : 0; if (!running) render(opts.phase || 0); }, render: render, gl: gl };
  }
  window.KSMSky = { mount: mount };
})();
