(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,29953,e=>{"use strict";var t=e.i(38725);let a=["Я тебя люблю","Я тебе кохаю","Я цябе кахаю","Kocham cię","Miluji tě","Ľúbim ťa","Ljubim te","Volim te","Волим те","Те сакам","Обичам те","Te iubesc","Szeretlek","Ma armastan sind","Es tevi mīlu","Aš tave myliu","Minä rakastan sinua","Jag älskar dig","Jeg elsker deg","Jeg elsker dig","Ég elska þig","Ich liebe dich","Ik hou van jou","Ek is lief vir jou","Ech hunn dech gär","I love you","Tá grá agam duit","Tha gaol agam ort","Rwy'n dy garu di","Je t'aime","T'estimo","Maite zaitut","Quérote","Te quiero","Te amo","Eu te amo","Amo-te","Ti amo","Ti tengu caru","Inħobbok","Σ'αγαπώ","Të dua","Mi amas vin","Ես քեզ սիրում եմ","მიყვარხარ","Səni sevirəm","Seni seviyorum","Men seni sevaman","Мен сені сүйемін","Мен сени сүйөм","Men seni söýýärin","Мин сине яратам","Мин һине яратам","Ман туро дӯст медорам","Со хьуна везаш ву","Би чамд хайртай","Men seni sevem","أحبك","أنا أحبك","دوستت دارم","אני אוהב אותך","Ez te hez dikim","我爱你","愛してる","사랑해","Anh yêu em","Aku cinta kamu","Saya cintakan awak","Mahal kita","Aloha au iā ʻoe","Aroha ahau ki a koe","Ou te alofa ia te oe","Nakupenda","Ngiyakuthanda","Ndiyakuthanda","Ina son ka","Waan ku jeclahay","Tiako ianao","Ndinokuda","Ndagukunda","Nalingi yo","Munakuyki","Rohayhu","Mwen renmen ou"],i=[{th:0,w:1,spread:.13},{th:Math.PI,w:1,spread:.13},{th:Math.PI/2,w:.55,spread:.2},{th:-Math.PI/2,w:.55,spread:.2}],o=(e,t)=>e.th+4.3*Math.log(t/.85);function n(e,t){let a=document.createElement("canvas").getContext("2d");if(!a)return t;a.fillStyle="#000",a.fillStyle=e;let i=a.fillStyle;if(i.startsWith("#"))return[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255);let o=i.match(/[\d.]+/g);return o?[o[0]/255,o[1]/255,o[2]/255]:t}let l=(e,t,a)=>[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a],r=`
  uniform vec3 uE1, uE2, uN;
  uniform float uTime, uIntro, uStand;
  // внутри перемычки галактика крутится как целое, снаружи — плоская кривая вращения
  vec3 galaxy(vec3 g) {
    float w = 0.034 * (g.x < 1.1 ? 1.0 : 1.1 / g.x);
    float th = g.y + uTime * w;
    // вставая к ней, галактика сжимается: воронка идёт в кадре, а не по всему небу
    float r = g.x * mix(0.45, 1.0, uIntro) * mix(1.0, 0.58, uStand);
    return uE1 * (cos(th) * r) + uE2 * (sin(th) * r) + uN * g.z;
  }`;async function s(e){var s;let u,h,c,{canvas:d,palette:m}=e,v=(s=0x135283c,()=>{s|=0;let e=Math.imul((s=s+0x6d2b79f5|0)^s>>>15,1|s);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/0x100000000}),p=()=>Math.sqrt(-2*Math.log(v()+1e-9))*Math.cos(6.283*v()),g={core:l(n(m.core,[1,.85,.6]),[1,1,1],.35),arm:l(n(m.arm,[.74,.84,1]),[1,1,1],.2),accent:n(m.accent,[1,.5,.7])};g.core=l(g.core,[1,.86,.66],.35);let f=l(g.arm,[1,1,1],.45),M=()=>{let e=3.1*v();return e<1?i[0]:e<2?i[1]:e<2.55?i[2]:i[3]},x=(e=!1)=>{let t=v();if(t<(e?.1:.16)){let e=.34*Math.abs(p());return{g:[e,6.283*v(),.16*p()*Math.exp(-(1.5*e))],c:g.core,a:.5}}if(t<(e?.2:.3)){let e=.5*p(),t=.13*p();return{g:[Math.hypot(e,t),Math.atan2(t,e),.07*p()],c:g.core,a:.55}}let a=.85+2.35*Math.pow(v(),.85);if(!e&&.28>v())return{g:[a,6.283*v(),.05*p()],c:f,a:.35};let i=M(),n=o(i,a)+p()*i.spread*(.6+.25*a);return{g:[a,n,.045*p()],c:g.arm,a:.55+.45*i.w}},y=new t.WebGLRenderer({canvas:d,antialias:!0,alpha:!0,powerPreference:"high-performance"});y.setPixelRatio(Math.min(window.devicePixelRatio,2)),y.setClearColor(0,0);let w=y.getPixelRatio().toFixed(2),A=new t.Scene,b=new t.PerspectiveCamera(40,1,.02,400),P=13;function S(){let e=d.clientWidth||1,a=d.clientHeight||1;b.aspect=e/a;let i=Math.max(.31428571428571433,.23571428571428574/b.aspect);b.fov=t.MathUtils.radToDeg(2*Math.atan(i)),b.updateProjectionMatrix(),y.setSize(e,a,!1),P=Math.min(20,Math.max(11,3.2/(i*b.aspect)))}S();let I=`${e.fontFamily}, system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif`,C=[...a,e.name||"♥"],E=C.length-1,k=document.createElement("canvas").getContext("2d");k.font=`700 72px ${I}`;let F=[],z=0;{let e=0;for(let t of C){let a=Math.min(1800,Math.ceil(k.measureText(t).width)+16);e+a>4096&&(e=0,z+=96),F.push({x:e,y:z,w:a}),e+=a}}let T=1<<Math.ceil(Math.log2(z+96)),U=document.createElement("canvas");U.width=4096,U.height=T;{let e=U.getContext("2d");e.font=`700 72px ${I}`,e.fillStyle="#fff",e.textBaseline="middle",C.forEach((t,a)=>e.fillText(t,F[a].x+8,F[a].y+48,F[a].w-16))}let B=new t.CanvasTexture(U);B.flipY=!1,B.anisotropy=y.capabilities.getMaxAnisotropy();let G=document.createElement("canvas");G.width=540,G.height=720;let L=G.getContext("2d",{willReadFrequently:!0});L.fillStyle="#000",L.fillRect(0,0,G.width,G.height);let R=new t.CanvasTexture(G);R.generateMipmaps=!0,R.minFilter=t.LinearMipmapLinearFilter,await new Promise(t=>{let a=new Image;a.crossOrigin="anonymous",a.onload=()=>{!function(e){let t=e,a=e.width,i=e.height,o=null;for(;a>180||!o;){let e=document.createElement("canvas");e.width=Math.max(1,Math.round(a/2)),e.height=Math.max(1,Math.round(i/2));let n=e.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,e.width,e.height),n.imageSmoothingQuality="high",n.drawImage(t,0,0,e.width,e.height),t=o=e,a=e.width,i=e.height}let n=o.getContext("2d",{willReadFrequently:!0});try{let e=n.getImageData(0,0,o.width,o.height),t=e.data,a=[];for(let e=0;e<t.length;e+=4)a.push(.299*t[e]+.587*t[e+1]+.114*t[e+2]);let i=[...a].sort((e,t)=>e-t),l=i[Math.floor(.02*i.length)],r=i[Math.floor(.985*i.length)],s=1/Math.max(1,r-l),u=o.width,h=o.height,c=new Float32Array(u*h);for(let e=0;e<c.length;e++)c[e]=Math.min(1,Math.max(0,(a[e]-l)*s));let d=new Float32Array(c.length);for(let e=0;e<h;e++)for(let t=0;t<u;t++){let a=0,i=0;for(let o=-1;o<=1;o++)for(let n=-1;n<=1;n++){let l=t+n,r=e+o;l<0||r<0||l>=u||r>=h||(a+=c[r*u+l],i++)}let o=c[e*u+t],n=Math.min(1,Math.max(0,o+.5*(o-a/i))),l=.5*n+.5*n*n*(3-2*n);d[e*u+t]=Math.pow(l,.85)}for(let e=0,a=0;e<t.length;e+=4,a++){let i=Math.max(1,t[e],t[e+1],t[e+2]);for(let o=0;o<3;o++)t[e+o]=Math.min(255,t[e+o]/i*255*d[a])}n.putImageData(e,0,0)}catch{}let l=Math.min(G.width/o.width,G.height/o.height);L.fillStyle="#000",L.fillRect(0,0,G.width,G.height),L.imageSmoothingQuality="high",L.drawImage(o,(G.width-o.width*l)/2,(G.height-o.height*l)/2,o.width*l,o.height*l),R.needsUpdate=!0}(a),t()},a.onerror=()=>t(),a.src=e.portraitUrl});let D=new t.Vector3(0,1,0),V=new t.Vector3(1,0,0),N=new t.Vector3(0,0,-1),j=[];{let e=4/142;for(let t=0;t<142;t++){let i=2-(t+.5)*e,o=-1.5-v()*e*5;for(;o<1.5;){let t=.03>v(),n=t?E:Math.floor(v()*a.length),l=e*(F[n].w/96),r=o+l/2,s=Math.hypot(r/3,i/4-.06)/.62,u=x(!0);j.push({id:n,kind:2*!!t,g:u.g,c:t?g.accent:u.c,a:u.a,p:[r,i,(v()-.5)*.03],ps:[l,e],gh:.026+.026*v(),delay:.2*Math.min(1,s)+.04*v()}),o+=l+.08*e}}for(let e=0;e<360;e++){let e=.06>v(),t=x(!0);j.push({id:e?E:Math.floor(v()*a.length),kind:e?3:1,g:t.g,c:e?g.accent:t.c,a:t.a,p:[0,0,0],ps:[0,0],gh:(.028+.03*v())*(e?1.6:1),delay:.25*v()})}}let W=j.length,K=new t.PlaneGeometry(1,1),_=new t.InstancedBufferGeometry;_.index=K.index,_.setAttribute("position",K.getAttribute("position")),_.instanceCount=W;let q=(e,t)=>new Float32Array(e*t),X=q(W,3),Y=q(W,2),$=q(W,4),J=q(W,4),O=q(W,1),Q=q(W,4),H=q(W,4),Z=q(W,3);for(let[e,a,i]of(j.forEach((e,t)=>{let a=F[e.id];X.set(e.p,3*t),Y.set(e.ps,2*t),$.set([...e.g,e.gh],4*t),J.set([a.x/4096,a.y/T,(a.x+a.w)/4096,(a.y+96)/T],4*t),O[t]=a.w/96,Q.set([e.p[0]/3+.5,e.p[1]/4+.5,e.ps[0]/3,e.ps[1]/4],4*t),H.set([e.delay,6.283*v(),e.kind,e.a],4*t),Z.set(e.c,3*t)}),[["aP",X,3],["aPS",Y,2],["aG",$,4],["aUV",J,4],["aAsp",O,1],["aImg",Q,4],["aMisc",H,4],["aCol",Z,3]]))_.setAttribute(e,new t.InstancedBufferAttribute(a,i));let ee={uAtlas:{value:B},uPhoto:{value:R},uTime:{value:0},uF:{value:0},uPulse:{value:0},uIntro:{value:+!!e.reducedMotion},uBeat:{value:0},uStand:{value:0},uE1:{value:V},uE2:{value:N},uN:{value:D}},et=new t.ShaderMaterial({uniforms:ee,transparent:!0,depthWrite:!1,blending:t.AdditiveBlending,vertexShader:r+`
      uniform float uF, uBeat;
      attribute vec3 aP, aCol; attribute vec2 aPS; attribute vec4 aG, aUV, aImg, aMisc; attribute float aAsp;
      varying vec2 vUv, vImg; varying float vE, vKind, vPhase, vA, vFly; varying vec3 vCol;
      void main() {
        float dust = mod(aMisc.z, 2.0);
        // первые 0.24 сборки галактика встаёт, потом слова летят
        float k = clamp((uF - 0.24 - aMisc.x) / 0.52, 0.0, 1.0);
        float e = k * k * (3.0 - 2.0 * k);
        e = e * e * (3.0 - 2.0 * e);
        vec3 G = galaxy(aG.xyz);
        vec3 P = aP * (1.0 + 0.014 * uBeat);
        /*
         * Воронка: слово продолжает кружить в ту же сторону, что и галактика,
         * и по спирали сходится к своему месту. Одно направление у всех —
         * поэтому видно не рой, а одну галактику, которая стягивается в лицо.
         */
        float aGa = atan(G.y, G.x), aPa = atan(P.y, P.x);
        float dA = mod(aPa - aGa, 6.2831853);
        float ang = aGa + dA * e;
        float rad = mix(length(G.xy), length(P.xy), e);
        vec3 swirl = vec3(cos(ang) * rad, sin(ang) * rad, mix(G.z, P.z, e));
        // слова, которым нет места в портрете, тихо гаснут на своей орбите
        vec3 pos = mix(swirl, G * (1.0 + 0.2 * uF), dust);
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        vec2 sizeG = vec2(aG.w * aAsp, aG.w);
        vec2 size = mix(sizeG, aPS, e * (1.0 - dust));
        mv.xy += position.xy * size;
        gl_Position = projectionMatrix * mv;
        vUv = vec2(mix(aUV.x, aUV.z, position.x + 0.5), mix(aUV.w, aUV.y, position.y + 0.5));
        vImg = aImg.xy + position.xy * aImg.zw;
        vE = e; vKind = aMisc.z; vPhase = aMisc.y; vA = aMisc.w; vCol = aCol;
        vFly = sin(3.14159 * k);
      }`,fragmentShader:`
      uniform sampler2D uAtlas, uPhoto;
      uniform float uPulse, uIntro, uTime, uF;
      varying vec2 vUv, vImg; varying float vE, vKind, vPhase, vA, vFly; varying vec3 vCol;
      void main() {
        float glyph = texture2D(uAtlas, vUv).a;
        if (glyph < 0.03) discard;
        float isName = step(1.5, vKind);
        float dust = mod(vKind, 2.0);

        float tw = 0.78 + 0.22 * sin(uTime * 1.2 + vPhase * 5.0);
        float ga = mix(0.55 * vA, 0.85, isName) * tw;

        vec3 c = texture2D(uPhoto, vImg).rgb;
        float lum = dot(c, vec3(0.299, 0.587, 0.114));
        float m = length((vImg - vec2(0.5, 0.52)) * 2.0 * vec2(1.0, 0.86));
        /*
         * Свет — яркие буквы, тень — тусклые, но не пустота: пустые глаза
         * и чёрные волосы складывались в череп в капюшоне. Фото целиком,
         * не вырезом под лицо: мягкая виньетка гасит только края кадра
         * и чуть-чуть углы, как у снимка в рамке. Низ гаснет дольше:
         * там от руки пишутся имя и строка, буквы под ними мешали бы читать.
         */
        float edge = smoothstep(0.0, 0.16, vImg.x) * smoothstep(1.0, 0.84, vImg.x)
                   * smoothstep(0.0, 0.3, vImg.y) * smoothstep(1.0, 0.88, vImg.y);
        float vig = edge * (1.0 - 0.3 * smoothstep(0.7, 1.3, m));
        float pa = 1.5 * vig * (0.14 + 0.86 * smoothstep(0.1, 0.85, lum));
        // оттенок — краска темы из портрета, яркость — тон лица
        vec3 pcol = mix(vec3(1.0), c / max(0.2, max(c.r, max(c.g, c.b))), 0.55) * (0.5 + 0.9 * lum);
        // серое фото галактики берёт оттенок у звёзд темы, а не остаётся бесцветным
        pcol = mix(pcol, vCol * (0.5 + 0.9 * lum) * 1.3, 0.3);

        float t = vE * (1.0 - dust);
        vec3 col = mix(vCol, pcol, t);
        float a = mix(ga, pa, t) * mix(1.0, 1.0 - smoothstep(0.0, 0.6, uF), dust);
        // в полёте слово чуть теплеет и светится — без вспышек
        col = mix(col, vec3(1.0, 0.9, 0.74), 0.22 * vFly * (1.0 - dust));
        a *= 1.0 + 0.4 * vFly * (1.0 - dust);
        a *= uIntro * (1.0 + 0.8 * uPulse);
        gl_FragColor = vec4(col, a * glyph);
      }`}),ea=new t.Mesh(_,et);ea.frustumCulled=!1,A.add(ea);let ei=[_,K,et,B,R];function eo(e,a,i,o){let n=q(e,3),l=q(e,3),s=q(e,1),u=q(e,1);for(let t=0;t<e;t++){let e=a(t);n.set(e.g,3*t),l.set(e.c,3*t),s[t]=e.s,u[t]=e.a}let h=new t.BufferGeometry;h.setAttribute("position",new t.BufferAttribute(n,3)),h.setAttribute("color",new t.BufferAttribute(l,3)),h.setAttribute("size",new t.BufferAttribute(s,1)),h.setAttribute("alpha",new t.BufferAttribute(u,1));let c=new t.ShaderMaterial({uniforms:ee,transparent:!0,depthWrite:!1,blending:t.AdditiveBlending,vertexShader:r+`
        uniform float uF;
        attribute vec3 color; attribute float size, alpha; varying vec3 vC; varying float vA;
        void main() {
          vec3 p = galaxy(position) * (1.0 + ${o} * uF);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = size * ${w} * (7.0 / -mv.z);
          vC = color; vA = alpha * uIntro * (1.0 - smoothstep(0.12, 0.6, uF));
        }`,fragmentShader:`varying vec3 vC; varying float vA;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vC, vA * ${i}); }`}),d=new t.Points(h,c);d.frustumCulled=!1,A.add(d),ei.push(h,c)}eo(15e3,()=>{let e=x();return{...e,s:1.4+3.8*Math.pow(v(),5),a:e.a*(.55+.7*v())}},"exp(-d * d * 4.5)","0.25");let en=[1,0];eo(900,e=>{if(e%18==0){let e=M(),t=1.15+v()*(2.35-.4);en=[t,o(e,t)+.06]}let[t,a]=en;return{g:[t+.035*p(),a+.035*p()/t,.02*p()],c:g.accent,s:2+3*v(),a:.5}},"exp(-d * d * 3.0)","0.25"),eo(2200,()=>{let e=x();return{...e,s:9+12*v(),a:.045*e.a}},"exp(-d * d * 2.5)","0.2");{let e=q(1400,3);for(let t=0;t<1400;t++){let a=40+50*v(),i=6.283*v(),o=Math.acos(2*v()-1);e.set([a*Math.sin(o)*Math.cos(i),a*Math.cos(o),a*Math.sin(o)*Math.sin(i)],3*t)}let a=new t.BufferGeometry;a.setAttribute("position",new t.BufferAttribute(e,3));let i=new t.PointsMaterial({color:0xfff1f8,size:.14,transparent:!0,opacity:.3,depthWrite:!1});A.add(new t.Points(a,i)),ei.push(a,i)}let el=((u=document.createElement("canvas")).width=u.height=128,(c=(h=u.getContext("2d")).createRadialGradient(64,64,0,64,64,64)).addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.2,"rgba(255,255,255,.4)"),c.addColorStop(.55,"rgba(255,255,255,.08)"),c.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=c,h.fillRect(0,0,128,128),new t.CanvasTexture(u));ei.push(el);let er=[[g.core,1,.32],[l(g.core,g.accent,.4),2.4,.18],[g.arm,7.5,.12]].map(([e,a,i])=>{let o=new t.SpriteMaterial({map:el,color:new t.Color(e[0],e[1],e[2]),transparent:!0,opacity:0,depthWrite:!1,blending:t.AdditiveBlending}),n=new t.Sprite(o);return n.scale.setScalar(a),n.userData.o=i,A.add(n),ei.push(o),n}),es=new t.ShaderMaterial({uniforms:{uPhoto:{value:R},uA:{value:0},uBeat:ee.uBeat},transparent:!0,depthWrite:!1,blending:t.AdditiveBlending,vertexShader:`uniform float uBeat; varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position * (1.0 + 0.014 * uBeat), 1.0); }`,fragmentShader:`
      uniform sampler2D uPhoto; uniform float uA; varying vec2 vUv;
      void main() {
        vec3 c = texture2D(uPhoto, vUv).rgb;
        float lum = dot(c, vec3(0.299, 0.587, 0.114));
        float m = length((vUv - vec2(0.5, 0.52)) * 2.0 * vec2(1.0, 0.86));
        float a = uA * smoothstep(1.0, 0.6, m) * smoothstep(0.25, 0.95, lum);
        gl_FragColor = vec4(c, a);
      }`}),eu=new t.PlaneGeometry(3,4),eh=new t.Mesh(eu,es);eh.position.z=-.02,A.add(eh),ei.push(es,eu);let ec=2,ed=.12,em=e.reducedMotion?P:34,ev=ec,ep=ed,eg=em,ef=0,eM=!1,ex=0,ey=!1,ew="galaxy",eA=!0,eb=()=>{d.style.touchAction="galaxy"===ew?"none":"pan-y"},eP=-10,eS=null,eI=e=>Math.max(3.6,Math.min(22,e)),eC=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;function eE(e,t,a=eC){eS={a:[ec,em],b:[e.az??ec,e.d??em],t0:performance.now(),dur:t,ease:a},ef=0}let ek=new Map,eF=null,ez=0,eT=!1,eU=e=>{if(eT&&("touch"!==e.pointerType||!(e.clientX<26)&&!(e.clientX>window.innerWidth-26))&&(eM=!0,ek.set(e.pointerId,{x:e.clientX,y:e.clientY}),ez=0,ef=0,2===ek.size)){let[e,t]=[...ek.values()];eF={d:Math.hypot(e.x-t.x,e.y-t.y),dist:em}}},eB=t=>{let a=ek.get(t.pointerId);if(!a)return;let i=t.clientX-a.x,o=t.clientY-a.y;if(a.x=t.clientX,a.y=t.clientY,ek.size>=2&&eF){let[e,t]=[...ek.values()];eS=null,em=eI(eF.dist*eF.d/Math.max(1,Math.hypot(e.x-t.x,e.y-t.y)));return}if(1!==ek.size)return;if("portrait"===ew){if(Math.abs(o)>Math.abs(i)||(ez+=Math.abs(i))<18)return;ew="galaxy",eA=!0,eb(),eE({d:P},2600),e.onScatter();return}eS=null;let n=Math.max(-.06,Math.min(.06,-(.0045*i)));ec+=n,ef=n,Math.abs(o)>.5&&(eA=!1,ed=Math.max(.18,Math.min(1.1,ed+.0045*o)))},eG=e=>{eT&&e.ctrlKey&&(e.preventDefault(),eS=null,em=eI(em*Math.exp(.01*e.deltaY)))},eL=e=>{ek.delete(e.pointerId),ek.size<2&&(eF=null)},eR=null,eD=e=>{let t=e.touches[0];eR=t?{x:t.clientX,y:t.clientY}:null,eT&&"galaxy"===ew&&e.preventDefault()},eV=e=>{if(!eT)return;if("galaxy"===ew||e.touches.length>1)return void e.preventDefault();let t=e.touches[0];t&&eR&&Math.abs(t.clientX-eR.x)>Math.abs(t.clientY-eR.y)&&e.preventDefault()};eb(),d.addEventListener("pointerdown",eU),d.addEventListener("wheel",eG,{passive:!1}),d.addEventListener("pointermove",eB),d.addEventListener("pointerup",eL),d.addEventListener("pointercancel",eL),d.addEventListener("touchstart",eD,{passive:!1}),d.addEventListener("touchmove",eV,{passive:!1});let eN=0,ej=!0,eW=performance.now(),eK=0;function e_(a){let i=Math.min(.12,(a-eW)/1e3);if(eW=a,eK+=i,ee.uTime.value=eK,ee.uIntro.value=Math.min(1,ee.uIntro.value+i/4.5),eS){let e=Math.min(1,(performance.now()-eS.t0)/eS.dur),t=eS.ease(e);ec=eS.a[0]+(eS.b[0]-eS.a[0])*t,em=eS.a[1]+(eS.b[1]-eS.a[1])*t,e>=1&&(eS=null)}else ek.size||"galaxy"!==ew||(eM?(ec+=ef,ef*=Math.exp(-(4.5*i))):ec+=.05*i);("portrait"===ew||eA)&&(ed+=(.42*("portrait"!==ew)-ed)*(1-Math.exp(-(1.8*i))));let o=1-Math.exp(-(9*i));ev+=(ec-ev)*o,ep+=(ed-ep)*o,eg+=(em-eg)*o,ex="portrait"===ew?Math.min(1,ex+i/5.2):Math.max(0,ex-i/3.4),ee.uF.value=ex,ee.uPulse.value*=Math.exp(-(1.1*i)),ee.uStand.value=t.MathUtils.smoothstep(ex,0,.28);let n=ee.uStand.value*Math.PI/2;N.set(0,Math.sin(n),-Math.cos(n)),D.set(0,Math.cos(n),Math.sin(n));let l=eK-eP;for(let e of(ee.uBeat.value=l<0?0:Math.exp(-(((l-.12)/.09)**2))+.7*Math.exp(-(((l-.42)/.1)**2)),er))e.material.opacity=e.userData.o*ee.uIntro.value*(1-t.MathUtils.smoothstep(ex,.12,.5));es.uniforms.uA.value=.16*t.MathUtils.smoothstep(ex,.82,1);let r=-.3*t.MathUtils.smoothstep(ex,.3,1);b.position.set(eg*Math.cos(ep)*Math.sin(ev),eg*Math.sin(ep)+r,eg*Math.cos(ep)*Math.cos(ev)),b.lookAt(0,r,0);let s="portrait"===ew&&ex>=1;s!==ey&&((ey=s)&&(ee.uPulse.value=1,eP=eK),e.onFound(ey)),y.render(A,b),ej&&(eN=requestAnimationFrame(e_))}eE({az:.6,d:P},e.reducedMotion?1:6500,e=>1-Math.pow(1-e,4)),eN=requestAnimationFrame(e_);let eq=window.setTimeout(()=>{eT=!0,e.onReady()},5200*!e.reducedMotion);return{assemble(){let e;eM=!0,ew="portrait",eb(),eE({az:ec-Math.atan2(Math.sin(e=ec),Math.cos(e)),d:7},3800)},resize:S,setActive(e){e!==ej&&((ej=e)?(eW=performance.now(),eN=requestAnimationFrame(e_)):cancelAnimationFrame(eN))},dispose(){for(let e of(ej=!1,cancelAnimationFrame(eN),window.clearTimeout(eq),d.removeEventListener("pointerdown",eU),d.removeEventListener("pointermove",eB),d.removeEventListener("pointerup",eL),d.removeEventListener("pointercancel",eL),d.removeEventListener("wheel",eG),d.removeEventListener("touchstart",eD),d.removeEventListener("touchmove",eV),ei))e.dispose();y.dispose(),y.forceContextLoss()}}}e.s(["createGalaxyScene",0,s])}]);