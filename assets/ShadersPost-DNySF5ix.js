import{C as X}from"./CodeBlock-Cfmhnk7z.js";import{d as I,r as $,o as ee,I as te,J as Q,b as u,c as p,e as t,j as Y,t as b,p as C,_ as P,l as V,F as J,i as K,n as G,f as k,s as M,k as le,x as ce,y as de,v as W,w as U,A as ae,z as y,u as N,h as g,K as he,g as ue}from"./index-Cuo7jVYu.js";const fe={class:"shader-canvas"},pe={key:1,class:"error"},ve=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`,me=`attribute vec2 aPosition;
void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }`,ge=I({__name:"ShaderCanvas",props:{fragment:{},animated:{type:Boolean,default:!1},ratio:{default:2}},setup(r,{expose:o}){const n=r,a=$(null),s=$(""),d=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=$(n.animated&&!d);let e=null,l=null,_=null,f=null,v=null,A=!1,m=0,w=0,S=null,R=null;function L(c,x){const D=e.createShader(c);if(e.shaderSource(D,x),e.compileShader(D),!e.getShaderParameter(D,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(D)??"");return D}function F(){if(e)try{const c=e.createProgram();if(e.attachShader(c,L(e.VERTEX_SHADER,me)),e.attachShader(c,L(e.FRAGMENT_SHADER,ve+n.fragment)),e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(c)??"");l&&e.deleteProgram(l),l=c,e.useProgram(c),_=e.getUniformLocation(c,"uResolution"),f=e.getUniformLocation(c,"uTime");const x=e.getAttribLocation(c,"aPosition");e.enableVertexAttribArray(x),e.vertexAttribPointer(x,2,e.FLOAT,!1,0,0),s.value=""}catch(c){s.value=c.message}}function E(){!e||!l||!a.value||(e.viewport(0,0,a.value.width,a.value.height),e.uniform2f(_,a.value.width,a.value.height),e.uniform1f(f,m),e.drawArrays(e.TRIANGLES,0,6))}function O(){if(!e)return NaN;const c=new Uint8Array(4),x=performance.now();return E(),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,c),performance.now()-x}function z(c){m+=Math.min(c-w,100)/1e3,w=c,E(),v=requestAnimationFrame(z)}function T(){const c=n.animated&&i.value&&A;c&&v==null?(w=performance.now(),v=requestAnimationFrame(z)):!c&&v!=null&&(cancelAnimationFrame(v),v=null)}function B(){if(!a.value)return;const c=Math.min(window.devicePixelRatio,2),x=Math.round(a.value.clientWidth*c);a.value.width=x,a.value.height=Math.round(x/n.ratio),E()}return ee(()=>{if(a.value){if(e=a.value.getContext("webgl",{preserveDrawingBuffer:!0}),!e){s.value="This browser can't run WebGL, so the shader can't be shown.";return}e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),e.STATIC_DRAW),F(),S=new ResizeObserver(B),S.observe(a.value),R=new IntersectionObserver(([c])=>{A=c.isIntersecting,T()}),R.observe(a.value)}}),te(()=>{v!=null&&cancelAnimationFrame(v),S?.disconnect(),R?.disconnect(),e?.getExtension("WEBGL_lose_context")?.loseContext()}),Q(()=>n.fragment,()=>{F(),E()}),Q(i,T),o({timedDraw:O,size:()=>[a.value?.width??0,a.value?.height??0]}),(c,x)=>(u(),p("div",fe,[t("canvas",{ref_key:"canvas",ref:a,style:Y({aspectRatio:String(c.ratio)})},null,4),c.animated&&!s.value?(u(),p("button",{key:0,class:"play",type:"button",onClick:x[0]||(x[0]=D=>i.value=!i.value)},b(i.value?"Pause":"Play"),1)):C("",!0),s.value?(u(),p("pre",pe,b(s.value),1)):C("",!0)]))}}),oe=P(ge,[["__scopeId","data-v-95bdbb52"]]),_e={class:"diagram"},we={key:0,class:"tabs",role:"tablist"},be=["aria-selected","onClick"],ye={key:1},q=I({__name:"ShaderDemo",props:{variants:{},animated:{type:Boolean,default:!1},ratio:{default:2}},setup(r){const o=r,n=$(0),a=V(()=>o.variants[n.value].code.trim());return(s,d)=>(u(),p("figure",_e,[s.variants.length>1?(u(),p("div",we,[(u(!0),p(J,null,K(s.variants,(i,e)=>(u(),p("button",{key:i.label,type:"button",role:"tab",class:G(["tab",{active:e===n.value}]),"aria-selected":e===n.value,onClick:l=>n.value=e},b(i.label),11,be))),128))])):C("",!0),k(oe,{fragment:a.value,animated:s.animated,ratio:s.ratio},null,8,["fragment","animated","ratio"]),k(X,{code:a.value,lang:"glsl"},null,8,["code"]),s.$slots.default?(u(),p("figcaption",ye,[M(s.$slots,"default")])):C("",!0)]))}}),xe=r=>(W("data-v-184d5556"),r=r(),U(),r),ke={class:"diagram"},$e={class:"layout"},Se={class:"sliders"},Ce={class:"name"},Te=["onUpdate:modelValue"],Ie={class:"value tabular-nums"},Ae={class:"channel"},Re=xe(()=>t("span",{class:"name"},"Pick",-1)),Fe=["value"],Me=["aria-label"],Pe={class:"line"},Ee={key:0},ze=I({__name:"ColorVector",setup(r){const o=le({r:1,g:.75,b:.2,a:1}),n=[{key:"r",name:"Red"},{key:"g",name:"Green"},{key:"b",name:"Blue"},{key:"a",name:"Alpha"}],a=l=>Math.round(l*255),s=V(()=>`rgba(${a(o.r)}, ${a(o.g)}, ${a(o.b)}, ${o.a})`),d=V(()=>`gl_FragColor = vec4(${[o.r,o.g,o.b,o.a].map(l=>l.toFixed(2)).join(", ")});`),i=V(()=>"#"+[o.r,o.g,o.b].map(l=>a(l).toString(16).padStart(2,"0")).join(""));function e(l){const _=parseInt(l.slice(1),16);o.r=(_>>16&255)/255,o.g=(_>>8&255)/255,o.b=(_&255)/255}return(l,_)=>(u(),p("figure",ke,[t("div",$e,[t("div",Se,[(u(),p(J,null,K(n,f=>t("label",{key:f.key,class:"channel"},[t("span",Ce,b(f.name),1),ce(t("input",{"onUpdate:modelValue":v=>o[f.key]=v,type:"range",min:"0",max:"1",step:"0.01",class:G(f.key)},null,10,Te),[[de,o[f.key],void 0,{number:!0}]]),t("span",Ie,b(o[f.key].toFixed(2)),1)])),64)),t("label",Ae,[Re,t("input",{type:"color",value:i.value,onInput:_[0]||(_[0]=f=>e(f.target.value))},null,40,Fe)])]),t("div",{class:"swatch",role:"img","aria-label":`The color ${d.value}`},[t("div",{class:"fill",style:Y({background:s.value})},null,4)],8,Me)]),t("code",Pe,b(d.value),1),l.$slots.default?(u(),p("figcaption",Ee,[M(l.$slots,"default",{},void 0,!0)])):C("",!0)]))}}),De=P(ze,[["__scopeId","data-v-184d5556"]]),Le={class:"diagram"},Be={class:"tabs",role:"tablist"},Ne=["aria-selected","onClick"],Ve={class:"result"},Ge={key:0},We=I({__name:"CodeTabs",props:{tabs:{}},setup(r){const o=r,n=$(0),a=V(()=>o.tabs[n.value]);return(s,d)=>(u(),p("figure",Le,[t("div",Be,[(u(!0),p(J,null,K(s.tabs,(i,e)=>(u(),p("button",{key:i.id,type:"button",role:"tab",class:G(["tab",{active:e===n.value}]),"aria-selected":e===n.value,onClick:l=>n.value=e},b(i.label),11,Ne))),128))]),t("div",Ve,[M(s.$slots,a.value.id,{},void 0,!0)]),k(X,{code:a.value.code,lang:a.value.lang},null,8,["code","lang"]),s.$slots.default?(u(),p("figcaption",Ge,[M(s.$slots,"default",{},void 0,!0)])):C("",!0)]))}}),se=P(We,[["__scopeId","data-v-d21c1802"]]),ne=r=>(W("data-v-21ebdcd8"),r=r(),U(),r),Ue=ne(()=>t("svg",{width:"240",height:"120",role:"img","aria-label":"A gold circle drawn with SVG"},[t("rect",{width:"240",height:"120",fill:"#141a33"}),t("circle",{cx:"120",cy:"60",r:"36",fill:"#ffbf33"})],-1)),Oe=ne(()=>t("div",{class:"box",role:"img","aria-label":"A gold circle drawn with CSS"},[t("div",{class:"circle"})],-1)),qe=I({__name:"CircleWays",setup(r){const o=[{id:"canvas",label:"Canvas 2D",lang:"javascript",code:`
const ctx = canvas.getContext("2d");
ctx.fillStyle = "#141a33";
ctx.fillRect(0, 0, 240, 120);

ctx.fillStyle = "#ffbf33";
ctx.beginPath();
ctx.arc(120, 60, 36, 0, 2 * Math.PI);
ctx.fill();`},{id:"svg",label:"SVG",lang:"markup",code:`
<svg width="240" height="120">
  <rect width="240" height="120" fill="#141a33" />
  <circle cx="120" cy="60" r="36" fill="#ffbf33" />
</svg>`},{id:"css",label:"CSS",lang:"css",code:`
.box {
  width: 240px;
  height: 120px;
  display: grid;
  place-items: center;
  background: #141a33;
}

.circle {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #ffbf33;
}`}],n=$(null);function a(d){const i=d.getContext("2d");i.fillStyle="#141a33",i.fillRect(0,0,240,120),i.fillStyle="#ffbf33",i.beginPath(),i.arc(120,60,36,0,2*Math.PI),i.fill()}function s(d){d instanceof HTMLCanvasElement&&d!==n.value&&(n.value=d,a(d))}return ee(()=>n.value&&a(n.value)),(d,i)=>(u(),ae(se,{tabs:o},{canvas:y(()=>[t("canvas",{ref:s,width:"240",height:"120",role:"img","aria-label":"A gold circle drawn with Canvas 2D"})]),svg:y(()=>[Ue]),css:y(()=>[Oe]),default:y(()=>[M(d.$slots,"default",{},void 0,!0)]),_:3}))}}),je=P(qe,[["__scopeId","data-v-21ebdcd8"]]),He={class:"stage"},Xe={class:"box",role:"img","aria-label":"A gold circle pulsing, animated with CSS"},Ye={class:"stage"},Je=I({__name:"AnimateWays",setup(r){const o=[{id:"css",label:"CSS animation",lang:"css",code:`
.circle {
  animation: pulse 1.57s ease-in-out infinite alternate;
}

@keyframes pulse {
  from { transform: scale(0.78); }
  to   { transform: scale(1.22); }
}`},{id:"canvas",label:"requestAnimationFrame",lang:"javascript",code:`
const ctx = canvas.getContext("2d");

function frame(time) {
  const seconds = time / 1000;
  const radius = 36 + 8 * Math.sin(seconds * 2);

  ctx.fillStyle = "#141a33";
  ctx.fillRect(0, 0, 240, 120);
  ctx.fillStyle = "#ffbf33";
  ctx.beginPath();
  ctx.arc(120, 60, radius, 0, 2 * Math.PI);
  ctx.fill();

  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);`}],n=$(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);let a=null,s=null,d=0,i=0;function e(){if(!s)return;const m=s.getContext("2d"),w=36+8*Math.sin(d*2);m.fillStyle="#141a33",m.fillRect(0,0,240,120),m.fillStyle="#ffbf33",m.beginPath(),m.arc(120,60,w,0,2*Math.PI),m.fill()}function l(m){d+=Math.min(m-i,100)/1e3,i=m,e(),a=requestAnimationFrame(l)}function _(){a!=null&&cancelAnimationFrame(a),a=null}function f(){_(),!(!s||!n.value)&&(i=performance.now(),a=requestAnimationFrame(l))}function v(m){const w=m instanceof HTMLCanvasElement?m:null;w!==s&&(s=w,e(),f())}function A(){n.value=!n.value,f()}return te(_),(m,w)=>(u(),ae(se,{tabs:o},{css:y(()=>[t("div",He,[t("div",Xe,[t("div",{class:G(["circle",{paused:!n.value}])},null,2)]),t("button",{class:"play",type:"button",onClick:A},b(n.value?"Pause":"Play"),1)])]),canvas:y(()=>[t("div",Ye,[t("canvas",{ref:v,width:"240",height:"120",role:"img","aria-label":"A gold circle pulsing, redrawn each frame on a canvas"}),t("button",{class:"play",type:"button",onClick:A},b(n.value?"Pause":"Play"),1)])]),default:y(()=>[M(m.$slots,"default",{},void 0,!0)]),_:3}))}}),Ke=P(Je,[["__scopeId","data-v-d0a1dfc0"]]),Qe={center:[-.65,0],height:2.6,maxIter:200},j={center:[-.7435,.1314],height:.012,maxIter:1e3},H=r=>Number.isInteger(r)?r.toFixed(1):String(r),ie=({center:r,height:o,maxIter:n})=>`
uniform vec2 uResolution;

const int MAX_ITER = ${n};

void main() {
  // This pixel's point c in the complex plane:
  // x is the real part, y the imaginary part
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  vec2 c = vec2(${H(r[0])}, ${H(r[1])}) + uv * ${H(o)};

  // Start z at 0 and apply z = z² + c over and over,
  // counting the steps until it escapes
  vec2 z = vec2(0.0);
  float n = 0.0;
  for (int i = 0; i < MAX_ITER; i++) {
    z = vec2(z.x * z.x - z.y * z.y, 2.0 * z.x * z.y) + c;
    if (dot(z, z) > 4.0) break;
    n += 1.0;
  }

  // Color by how long it took to escape, fading to navy for
  // the points that escaped at once. Never escaped: black.
  float t = sqrt(n / float(MAX_ITER));
  vec3 phase = vec3(0.0, 0.15, 0.3);
  vec3 color = 0.5 + 0.5 * cos(6.2831853 * (t * 3.0 + phase));
  color = mix(vec3(0.03, 0.04, 0.1), color, min(t * 4.0, 1.0));
  if (n == float(MAX_ITER)) color = vec3(0.0);
  gl_FragColor = vec4(color, 1.0);
}`;function Ze(r,{center:o,height:n,maxIter:a}){const s=performance.now(),{width:d,height:i}=r,e=r.getContext("2d"),l=e.createImageData(d,i),_=6.2831853;for(let f=0;f<i;f++)for(let v=0;v<d;v++){const A=o[0]+(v+.5-.5*d)/i*n,m=o[1]+(i-f-.5-.5*i)/i*n;let w=0,S=0,R=0;for(let T=0;T<a;T++){const B=w*w-S*S+A;if(S=2*w*S+m,w=B,w*w+S*S>4)break;R++}const L=Math.sqrt(R/a),F=(f*d+v)*4,E=Math.min(L*4,1),O=R===a?0:1,z=(T,B)=>255*O*(T+(.5+.5*Math.cos(_*(L*3+B))-T)*E);l.data[F]=z(.03,0),l.data[F+1]=z(.04,.15),l.data[F+2]=z(.1,.3),l.data[F+3]=255}return e.putImageData(l,0,0),performance.now()-s}const et=`
const image = ctx.createImageData(width, height);

// One pixel after another, every row and every column
for (let row = 0; row < height; row++) {
  for (let col = 0; col < width; col++) {
    const [cx, cy] = pointFor(col, row);

    let x = 0, y = 0, n = 0;
    for (let i = 0; i < MAX_ITER; i++) {
      const nx = x * x - y * y + cx;
      y = 2 * x * y + cy;
      x = nx;
      if (x * x + y * y > 4) break;
      n++;
    }
    setPixel(image, col, row, colorFor(n));
  }
}
ctx.putImageData(image, 0, 0);`,re=r=>(W("data-v-fefa263e"),r=r(),U(),r),tt={class:"diagram"},at={class:"pair"},ot=re(()=>t("p",{class:"label"},"Fragment shader",-1)),st=re(()=>t("p",{class:"label"},"Canvas 2D",-1)),nt={class:"controls"},it=["disabled"],rt={key:0,class:"readout tabular-nums","aria-live":"polite"},lt={key:0},ct={class:"note"},dt={key:0},Z=1.5,ht=I({__name:"MandelbrotRace",setup(r){const o=$(null),n=$(null),a=$(!1),s=$(null),d=e=>e<10?e.toFixed(1):Math.round(e).toLocaleString();async function i(){if(!o.value||!n.value||a.value)return;a.value=!0,s.value=null,o.value.timedDraw();const e=Math.min(o.value.timedDraw(),o.value.timedDraw(),o.value.timedDraw()),[l,_]=o.value.size();n.value.width=l,n.value.height=_,await he(),await new Promise(v=>setTimeout(v,50));const f=Ze(n.value,j);s.value={gpu:e,cpu:f,pixels:l*_},a.value=!1}return(e,l)=>(u(),p("figure",tt,[t("div",at,[t("div",null,[ot,k(oe,{ref_key:"shader",ref:o,fragment:N(ie)(N(j)),ratio:Z},null,8,["fragment"])]),t("div",null,[st,t("canvas",{ref_key:"cpuCanvas",ref:n,class:"cpu",style:Y({aspectRatio:String(Z)}),role:"img","aria-label":"The same view, drawn by Canvas 2D once you start the race"},null,4)])]),t("div",nt,[t("button",{type:"button",class:"tab active",disabled:a.value,onClick:i},b(a.value?"Drawing…":s.value?"Race again":"Start the race"),9,it),s.value?(u(),p("p",rt,[g(" Shader: "),t("b",null,b(d(s.value.gpu))+" ms",1),g(" · Canvas 2D: "),t("b",null,b(d(s.value.cpu))+" ms",1),s.value.gpu>0?(u(),p("span",lt,[g(" · about "),t("b",null,b(Math.round(s.value.cpu/s.value.gpu).toLocaleString())+"×",1),g(" faster")])):C("",!0),t("span",ct,b(s.value.pixels.toLocaleString())+" pixels, up to "+b(N(j).maxIter.toLocaleString())+" steps each",1)])):C("",!0)]),k(X,{code:N(et),lang:"javascript"},null,8,["code"]),e.$slots.default?(u(),p("figcaption",dt,[M(e.$slots,"default",{},void 0,!0)])):C("",!0)]))}}),ut=P(ht,[["__scopeId","data-v-fefa263e"]]),h=r=>(W("data-v-f85a8d12"),r=r(),U(),r),ft={class:"sh flex flex-col space-y-8 mb-8"},pt=h(()=>t("p",null,"Let's talk about shaders. They open up graphical possibilities that feel unbelievable from the perspective of the more common ways of drawing on the web. They feel like a superpower.",-1)),vt=h(()=>t("p",null,"Shaders typically arise in the context of 3D graphics. The basic mental model is that you have shapes (3D objects with 2D surfaces) that are positioned in an ambient 3D space. Think of their surfaces like their skins.",-1)),mt=h(()=>t("p",null,'There are two types of shaders, straddling this distinction: vertex shaders operate on the underlying shape or model, and fragment shaders operate on the "skins" that wrap their bodies.',-1)),gt=h(()=>t("p",null,"Both are deeply interesting, but I have gravitated toward fragment shaders. Many of my experiments involve a simple plane sitting in space, wrapped with a surface that is controlled by my fragment shader, with a camera positioned to view it from above. (That's how the background behind this page is drawn, too.)",-1)),_t=h(()=>t("h3",null,"One job: pick a color",-1)),wt=h(()=>t("p",null,'How does a fragment shader work? It has a single job: for every "fragment" within the skin, determine what color it should render with. Color is represented with a 4-dimensional vector, containing values between 0 and 1 representing the Red, Green, Blue, and Alpha channels.',-1)),bt=h(()=>t("code",null,"vec4",-1)),yt=h(()=>t("p",null,`Think of a fragment as basically being a very small piece of the surface or skin you're "drawing" onto. If the camera is facing a flat plane head-on, this will basically end up being a pixel on the screen, which is another helpful way to think about it.`,-1)),xt=h(()=>t("p",null,"The strange conceptual leap you have to make is that you are now operating from the perspective of a single piece within the whole. You're going to end up drawing the whole thing, but you have to think from a more local perspective.",-1)),kt=h(()=>t("p",null,"Inside a fragment shader, the principal info that you receive and can operate with is a set of coordinates that tell you where you are, within the overall surface.",-1)),$t=h(()=>t("h3",null,"Drawing a circle",-1)),St=h(()=>t("p",null,"Think about how you would draw a circle using the more common and familiar APIs of web graphics.",-1)),Ct=h(()=>t("p",null,`Now think about how we would draw a circle using a fragment shader. What does each individual "fragment" need to care about? Its distance from the circle's center, of course.`,-1)),Tt=h(()=>t("p",null,[g("How does that look in the language of the fragment shader? It's written in GLSL, a small language that looks a lot like C. The code below runs once for every pixel in the picture above it. "),t("code",null,"gl_FragCoord"),g(" is the pixel it's running for, and "),t("code",null,"uResolution"),g(" is the size of the canvas, which the page passes in.")],-1)),It=h(()=>t("p",null,[g("Well, that's pretty strange. And there's "),t("b",null,"plenty more"),g(" to explore in terms of the purely spatial effects that we can achieve.")],-1)),At=h(()=>t("h3",null,"Moving it",-1)),Rt=h(()=>t("p",null,"But what about temporal effects? How do we animate anything in this new paradigm?",-1)),Ft=h(()=>t("p",null,'Similarly to the spatial case, we have to adopt a more local perspective than we are accustomed to. The pattern is that, as a fragment shader receives info about which coordinate is being represented, it can also receive info about the current "time", represented as a single number.',-1)),Mt=h(()=>t("p",null,"Within the shader, we operate on this number to advance the graphical state. This can end up looking and feeling kind of strange, similar to the spatial case.",-1)),Pt=h(()=>t("p",null,"Let's think about the traditional APIs for animating something on the web.",-1)),Et=h(()=>t("code",null,"requestAnimationFrame",-1)),zt=h(()=>t("p",null,"Now let's look at how to accomplish some of those effects with a fragment shader.",-1)),Dt=h(()=>t("code",null,"uTime",-1)),Lt=ue('<h3 data-v-f85a8d12>Why bother?</h3><p data-v-f85a8d12>So... that&#39;s also kind of weird. Why would we subject ourselves to this shift in perspective?</p><p data-v-f85a8d12>Because we can do <a href="https://github.com/zackstout/three-shaders" data-v-f85a8d12>weird and cool stuff</a> that we couldn&#39;t otherwise do. And because it&#39;s fast. Really, really fast.</p><p data-v-f85a8d12>The first thing I rendered on my own when I was starting out with fragment shaders (beyond following tutorials) was the <a href="https://en.wikipedia.org/wiki/Mandelbrot_set" data-v-f85a8d12>Mandelbrot set</a>. Its structure lends itself superbly to highlighting the advantages of fragment shaders.</p><p data-v-f85a8d12>Here&#39;s how it&#39;s built. Every point on the plane stands for a complex number, <i data-v-f85a8d12>c</i>. Start with <i data-v-f85a8d12>z</i> = 0, and apply one step over and over: <i data-v-f85a8d12>z</i> becomes <i data-v-f85a8d12>z</i><sup data-v-f85a8d12>2</sup> + <i data-v-f85a8d12>c</i>. For some points, <i data-v-f85a8d12>z</i> stays small forever. For others, it eventually races off toward infinity (once it&#39;s more than 2 away from zero, it never comes back). The points that stay small are the Mandelbrot set. Color the rest by how many steps they took to escape, and the edge of the set lights up with endless detail.</p><p data-v-f85a8d12>Now look at that recipe from one pixel&#39;s point of view. It needs to know where it is, and nothing else: not its neighbors, not what was drawn before. It runs the same short loop as every other pixel, and picks a color. That&#39;s exactly the shape of problem a fragment shader is built for. And a graphics card has thousands of small processors, so it can work on thousands of pixels at once.</p>',6),Bt=h(()=>t("p",null,"Years ago, I implemented the Mandelbrot set with the Canvas 2D API. The performance was... not good. I think it took seven seconds to render one laptop-size frame.",-1)),Nt=h(()=>t("p",null,"Computers and browsers have gotten a lot faster since then, so let's race them fairly, on your machine. Below is a deep zoom into the set's edge, where most pixels need hundreds of steps. On the left, the shader draws it. On the right, the same math in plain JavaScript draws it for Canvas 2D, one pixel at a time.",-1)),Vt=h(()=>t("p",null,"That's the superpower: the same arithmetic, spread across the whole graphics card at once. Every page on this site has a fragment shader behind it, and the button in the header switches between them.",-1)),Gt=`
uniform vec2 uResolution;

void main() {
  // Where this pixel is, in canvas heights
  // from the bottom left corner
  vec2 p = gl_FragCoord.xy / uResolution.y;
  vec2 center = vec2(0.5 * uResolution.x / uResolution.y, 0.5);

  // The one question this pixel asks:
  // how far am I from the center?
  float d = distance(p, center);

  vec3 gold = vec3(1.0, 0.75, 0.2);
  vec3 navy = vec3(0.08, 0.1, 0.2);
  gl_FragColor = vec4(d < 0.3 ? gold : navy, 1.0);
}`,Wt=I({__name:"ShadersPost",setup(r){const o=(i,e)=>`
uniform vec2 uResolution;

void main() {
  vec2 p = gl_FragCoord.xy / uResolution.y;
  vec2 center = vec2(0.5 * uResolution.x / uResolution.y, 0.5);
  float d = distance(p, center);

  vec3 gold = vec3(1.0, 0.75, 0.2);
  vec3 navy = vec3(0.08, 0.1, 0.2);
  // ${e}
  ${i}
  gl_FragColor = vec4(mix(navy, gold, k), 1.0);
}`,n=[{label:"Circle",code:Gt},{label:"Soft edge",code:o("float k = 1.0 - smoothstep(0.25, 0.35, d);","Fade to navy between 0.25 and 0.35 away")},{label:"Glow",code:o("float k = clamp(0.03 / d, 0.0, 1.0);","Brightest at the center, falling off with distance")},{label:"Rings",code:o("float k = step(0.0, sin(d * 60.0));","Gold wherever sin(distance) is above 0")}],a=i=>`
uniform vec2 uResolution;
uniform float uTime;

void main() {
  vec2 p = gl_FragCoord.xy / uResolution.y;
  vec2 center = vec2(0.5 * uResolution.x / uResolution.y, 0.5);
  vec3 gold = vec3(1.0, 0.75, 0.2);
  vec3 navy = vec3(0.08, 0.1, 0.2);
${i}
}`,s=[{label:"Pulse",code:a(`
  // The radius depends on the time, so every
  // pixel's answer changes from frame to frame
  float radius = 0.3 + 0.067 * sin(uTime * 2.0);
  float d = distance(p, center);
  gl_FragColor = vec4(d < radius ? gold : navy, 1.0);`)},{label:"Orbit",code:a(`
  // Move the center instead: around a circle, once every π seconds
  center += 0.25 * vec2(cos(uTime * 2.0), sin(uTime * 2.0));
  float d = distance(p, center);
  gl_FragColor = vec4(d < 0.15 ? gold : navy, 1.0);`)},{label:"Ripples",code:a(`
  // Rings that travel outward: subtract the time
  // from the distance before taking the sine
  float d = distance(p, center);
  float wave = 0.5 + 0.5 * sin(d * 40.0 - uTime * 4.0);
  // Fade the ripples out toward the edges
  wave *= 1.0 - smoothstep(0.1, 0.9, d);
  gl_FragColor = vec4(mix(navy, gold, wave), 1.0);`)}],d=ie(Qe);return(i,e)=>(u(),p("div",ft,[pt,vt,mt,gt,_t,wt,k(De,null,{default:y(()=>[g(" A color as a shader writes it: a "),bt,g(" of red, green, blue and alpha, each from 0 to 1. Alpha is opacity: lower it and the checkerboard behind shows through. A color picker says the same thing in hex, with each channel from 0 to 255. ")]),_:1}),yt,xt,kt,$t,St,k(je,null,{default:y(()=>[g(" Three familiar ways to draw the same circle. Each one describes the circle as a whole: its center, its radius, its color. The browser works out which pixels that covers. ")]),_:1}),Ct,Tt,k(q,{variants:n},{default:y(()=>[g(" There's no circle anywhere in this code: no center and radius handed to a drawing function. Each pixel measures its own distance from a point and picks gold or navy. The circle is what all of those separate decisions add up to. The other tabs change one line: what the pixel does with its distance. ")]),_:1}),It,At,Rt,Ft,Mt,Pt,k(Ke,null,{default:y(()=>[g(" CSS describes the change and lets the browser play it. With "),Et,g(", our code redraws the whole circle each frame at its new size. Either way, we're still thinking about the circle as one thing that changes. ")]),_:1}),zt,k(q,{variants:s,animated:""},{default:y(()=>[g(" The page passes in one more number, "),Dt,g(', the seconds since the shader started. Every pixel gets the same time, and reworks its answer from it, every frame. The pulse is the same one as above, but nothing "grows": each pixel just finds a different answer to the same question. The ripples would be hard to draw any other way, and here they take one line. ')]),_:1}),Lt,k(q,{variants:[{label:"Mandelbrot",code:N(d)}],ratio:1.5},{default:y(()=>[g(" Each pixel runs this loop up to 200 times. The black region is the set itself: the points that never escaped. ")]),_:1},8,["variants"]),Bt,Nt,k(ut,null,{default:y(()=>[g(" Both sides draw the same view, at the same size, with the same 1,000-step limit and the same colors. The page freezes while the Canvas 2D version runs, because it's using the same thread the page needs to respond. ")]),_:1}),Vt]))}}),jt=P(Wt,[["__scopeId","data-v-f85a8d12"]]);export{jt as default};
