var jl=Object.defineProperty;var Bs=t=>{throw TypeError(t)};var Hl=(t,e,n)=>e in t?jl(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var B=(t,e,n)=>Hl(t,typeof e!="symbol"?e+"":e,n),Sa=(t,e,n)=>e.has(t)||Bs("Cannot "+n);var P=(t,e,n)=>(Sa(t,e,"read from private field"),n?n.call(t):e.get(t)),oe=(t,e,n)=>e.has(t)?Bs("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,n),ye=(t,e,n,r)=>(Sa(t,e,"write to private field"),r?r.call(t,n):e.set(t,n),n),V=(t,e,n)=>(Sa(t,e,"access private method"),n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=n(i);fetch(i.href,a)}})();function Kl(t,e){const n=t.length,r=Math.max(2,Math.floor(e/1e3)),i=Math.min(n>>1,Math.ceil(e/55)),a=n-i;if(a<64||i<=r)return{pitch:0,clarity:0};const o=new Float32Array(i+1);for(let f=r;f<=i;f++){let g=0;for(let v=0;v<a;v++){const M=t[v]-t[v+f];g+=M*M}o[f]=g}let c=0;const l=new Float32Array(i+1).fill(1);for(let f=r;f<=i;f++)c+=o[f],l[f]=c>0?o[f]*(f-r+1)/c:1;let d=-1;for(let f=r+1;f<i;f++)if(l[f]<.18){for(;f+1<i&&l[f+1]<l[f];)f++;d=f;break}if(d<0){let f=1;for(let g=r+1;g<i;g++)l[g]<f&&(f=l[g],d=g);if(d<0)return{pitch:0,clarity:0}}let u=d;if(d>r&&d<i){const f=l[d-1],g=l[d],v=l[d+1],M=f-2*g+v;Math.abs(M)>1e-9&&(u=d+(f-v)/(2*M))}return{pitch:e/u,clarity:Math.max(0,Math.min(1,1-l[d]))}}async function Yl(t=""){var T,O;if(!((T=navigator.mediaDevices)!=null&&T.getUserMedia))throw new Error("getUserMedia indisponible dans ce navigateur.");const e={echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1},n=y=>navigator.mediaDevices.getUserMedia({video:!1,audio:y});let r;try{r=await n(t?{deviceId:{exact:t},...e}:e)}catch(y){if(!t)throw y;r=await n(e)}const i=new AudioContext;await i.resume();const a=i.createMediaStreamSource(r),o=i.createAnalyser();o.fftSize=2048,o.smoothingTimeConstant=.55,o.minDecibels=-72,o.maxDecibels=-22,a.connect(o);const c=o.frequencyBinCount,l=new Uint8Array(c),d=new Uint8Array(c),u=new Float32Array(o.fftSize),f=i.sampleRate/o.fftSize,g=(y,E)=>{const A=Math.max(1,Math.floor(y/f)),R=Math.min(c-1,Math.ceil(E/f));let j=0;for(let Z=A;Z<=R;Z++)j+=l[Z];return j/((R-A+1)*255)};let v=.02,M=0;const k=new Float32Array(o.fftSize>>1),m=70,S=.35,C=.04;let G=0;const L={bass:0,lowMid:0,mid:0,treble:0,level:0},D=(y,E)=>Math.max(0,(y-E)/Math.max(.2,1-E));return{deviceId:((O=r.getAudioTracks()[0])==null?void 0:O.getSettings().deviceId)??"",update(y){o.getByteFrequencyData(l),o.getFloatTimeDomainData(u);let E=0;for(let be=0;be<u.length;be++)E+=u[be]*u[be];const A=Math.sqrt(E/u.length);let R=0;for(let be=1;be<c;be++){const H=l[be]-d[be];H>0&&(R+=H)}R/=c*255,d.set(l),v+=(R-v)*Math.min(1,y*2);const j=Math.max(0,R-v*1.6-.004);M=Math.max(M*Math.exp(-y*7),Math.min(1,j*28));let Z=0,ee=0;if(A>.004){for(let H=0;H<k.length;H++)k[H]=(u[H*2]+u[H*2+1])*.5;const be=Kl(k,i.sampleRate/2);Z=be.pitch,ee=be.clarity}const ue=Math.min(1,g(40,250)*1.4),q=Math.min(1,g(250,700)*1.6),Ne=Math.min(1,g(700,2e3)*1.8),z=Math.min(1,g(2e3,1e4)*2.2);return G<m?(G++,L.bass=Math.min(S,Math.max(L.bass,ue*1.25)),L.lowMid=Math.min(S,Math.max(L.lowMid,q*1.25)),L.mid=Math.min(S,Math.max(L.mid,Ne*1.25)),L.treble=Math.min(S,Math.max(L.treble,z*1.25)),L.level=Math.min(C,Math.max(L.level,A*1.15)),{bass:0,lowMid:0,mid:0,treble:0,level:0,transient:0,pitch:0,tonality:0}):{bass:D(ue,L.bass),lowMid:D(q,L.lowMid),mid:D(Ne,L.mid),treble:D(z,L.treble),level:Math.max(0,A-L.level),transient:M,pitch:Z,tonality:ee}},dispose(){try{a.disconnect()}catch{}for(const y of r.getTracks())y.stop();i.close().catch(()=>{})}}}async function Os(t){var e;if(!((e=navigator.mediaDevices)!=null&&e.enumerateDevices))return[];try{return(await navigator.mediaDevices.enumerateDevices()).filter(r=>r.kind===t&&r.deviceId).map(r=>({id:r.deviceId,label:r.label}))}catch{return[]}}async function Xl(t="user",e=""){var u,f;if(!((u=navigator.mediaDevices)!=null&&u.getUserMedia))throw new Error("getUserMedia indisponible dans ce navigateur.");const n={width:{ideal:1280},height:{ideal:720}},r=g=>navigator.mediaDevices.getUserMedia({audio:!1,video:g});let i;try{i=await r(e?{deviceId:{exact:e},...n}:{facingMode:{ideal:t},...n})}catch(g){if(!e)throw g;i=await r({facingMode:{ideal:t},...n})}const a=document.createElement("video");a.muted=!0,a.playsInline=!0,a.autoplay=!0,a.srcObject=i;try{await new Promise((g,v)=>{if(a.readyState>=1&&a.videoWidth>0)return g();a.addEventListener("loadedmetadata",()=>g(),{once:!0}),a.addEventListener("error",()=>v(new Error("Le flux caméra n'a pas démarré.")),{once:!0})}),await a.play().catch(()=>{})}catch(g){for(const v of i.getTracks())v.stop();throw a.srcObject=null,g}let o=!1,c=!1;const l=a,d=()=>{c||(o=!0,l.requestVideoFrameCallback&&l.requestVideoFrameCallback(d))};return l.requestVideoFrameCallback&&l.requestVideoFrameCallback(d),{video:a,width:a.videoWidth||1280,height:a.videoHeight||720,deviceId:((f=i.getVideoTracks()[0])==null?void 0:f.getSettings().deviceId)??"",consumeDirty(){if(!l.requestVideoFrameCallback)return a.readyState>=2;const g=o;return o=!1,g&&a.readyState>=2},dispose(){c=!0;try{a.pause()}catch{}a.srcObject=null;for(const g of i.getTracks())g.stop()}}}const Jl="/cinerae/assets/Ephesis-Regular-vu1OflEo.ttf",Ji=4096,zs="ci",Ql="neræ",Zl=88,ed=8*Math.PI/180,td=1.1,nd=4,ka=3;async function rd(){const t=new FontFace("Ephesis",`url(${Jl})`);await t.load(),document.fonts.add(t);const e=Zl*ka,n=document.createElement("canvas");n.width=Math.ceil(e*6),n.height=Math.ceil(e*3);const r=n.getContext("2d",{willReadFrequently:!0});r.font=`${e}px Ephesis`,r.fillStyle="#fff",r.strokeStyle="#fff",r.lineWidth=td*ka,r.lineJoin="round",r.lineCap="round",r.setTransform(1,0,Math.tan(ed),1,0,0);const i=e*.6,a=e*1.7,o=i+r.measureText(zs).width-nd*ka;for(const[L,D]of[[zs,i],[Ql,o]])r.fillText(L,D,a),r.strokeText(L,D,a);const{width:c,height:l}=n,d=new Uint8Array(c*l);{const L=r.getImageData(0,0,c,l).data;for(let D=0;D<d.length;D++)d[D]=L[D*4+3]}let u=c,f=0,g=l,v=0;const M=[];for(let L=0;L<l;L++)for(let D=0;D<c;D++)d[L*c+D]<16||(D<u&&(u=D),D>f&&(f=D),L<g&&(g=L),L>v&&(v=L),M.push(L*c+D));if(M.length<Ji/4)throw new Error("Le lettrage Ephesis n'a pas produit d'encre exploitable.");const k=(u+f)/2,m=(g+v)/2,S=Math.max(1,v-g),C=(L,D)=>L<0||D<0||L>=c||D>=l?0:d[D*c+L],G=new Float32Array(Ji*4);for(let L=0;L<Ji;L++){let D=0,T=0;for(;;){const Z=M[Math.random()*M.length|0];if(Math.random()*255<d[Z]){D=Z%c,T=Z/c|0;break}}const O=C(D+2,T)-C(D-2,T),y=C(D,T+2)-C(D,T-2),E=Math.hypot(O,y);let A,R;if(E>24)A=O/E,R=y/E;else{const Z=Math.random()*Math.PI*2;A=Math.cos(Z),R=Math.sin(Z)}const j=L*4;G[j]=(D+Math.random()-.5-k)/S,G[j+1]=(T+Math.random()-.5-m)/S,G[j+2]=A,G[j+3]=R}return{data:G,aspect:(f-u)/S}}const cc=16384,Us={family:"fond",variant:"",random:!1,text:"lumière",wave:{shape:"sinus",freq:2.5,amp:.09,thickness:.004,waves:3,drift:.6},multi:{n:4,size:.2},spin:1,lissa:{a:3,b:2}},Ga={volume:["sphere","cube","cone","tore"],forme:["cercle","anneau","carre","croix","spirale","etoile"],math:["lissajous","attracteur","chladni","arbre"],fractale:["julia"],ondes:["sinus","triangle","carre","melange"],camera:["gelee","silhouette"]};function ps(t){return{phase:t*.35,spin:t*.12,tilt:Math.sin(t*.21)*.3,wind:Math.sin(t*.17)*.25,windPhase:t*.5,amp:0,mid:0,hi:0,kick:0,fold:.93+Math.sin(t*.3)*.03,breath:Math.sin(t*.3),chladni:{mA:3,nA:5,mB:3,nB:5,blend:0}}}const Xe=Math.PI*2;function $e(t){let e=(t^2654435769)>>>0;return e=Math.imul(e^e>>>16,73244475)>>>0,e=Math.imul(e^e>>>16,73244475)>>>0,((e^e>>>16)>>>0)/4294967296}function ht(t,e,n={}){return{data:new Float32Array(t*4),count:t,space:e,aspect:n.aspect??1,coverage:n.coverage??.55,offsetY:n.offsetY??.5,stagger:n.stagger??0}}function st(t,e,n,r,i,a){const o=e*4;t.data[o]=n,t.data[o+1]=r,t.data[o+2]=i,t.data[o+3]=a}function id(t){return{data:t.data,count:Ji,space:"shape",aspect:t.aspect,coverage:0,offsetY:.42,stagger:0}}function ad(){return ht(0,"shape")}function lc(t,e,n,r,i){const a=ht(t,"shape",{stagger:i}),o=e.spin*.55,c=.5+e.breath*.25+e.tilt,l=Math.cos(o),d=Math.cos(c);for(let u=0;u<t;u++){const f=(u/t+$e(u)*.004)*Xe-Math.PI/2,g=n===r?n:Math.sqrt(n*n+(r*r-n*n)*$e(u*7+3)),v=Math.cos(f)*g*l,M=Math.sin(f)*g*d;st(a,u,v,M,Math.cos(f)*(l||.2),Math.sin(f)*(d||.2))}return a}const dc=(t,e)=>lc(t,e,.5,.5,.5),sd=(t,e)=>lc(t,e,.36,.5,.35);function od(t,e){const n=ht(t,"shape",{stagger:.5}),r=Math.sin(e.spin*.45)*.1,i=Math.cos(r),a=Math.sin(r),o=e.breath*.02+e.amp*.08-e.kick*.05;for(let c=0;c<t;c++){const l=c/t*4,d=Math.floor(l)%4,u=l%1-.5,f=Math.cos(u*Math.PI)*o;let g=0,v=0,M=0,k=0;d===0?(g=u,v=-.5-f,k=-1):d===1?(g=.5+f,v=u,M=1):d===2?(g=-u,v=.5+f,k=1):(g=-.5-f,v=-u,M=-1),st(n,c,g*i-v*a,g*a+v*i,M*i-k*a,M*a+k*i)}return n}function cd(t,e){const n=ht(t,"shape",{stagger:.25}),r=Math.sin(e.spin*.4)*.11,i=Math.cos(r),a=Math.sin(r),o=1+(e.breath*.04+e.amp*.14)*Math.sin(e.phase*.9),c=2-o;for(let l=0;l<t;l++){const d=$e(l*3+1)-.5,u=($e(l*3+2)+$e(l*5+4)-1)*.085,f=$e(l*7+5)*Xe,[g,v]=l%2===0?[d*o,u]:[u,d*c];st(n,l,g*i-v*a,g*a+v*i,Math.cos(f),Math.sin(f))}return n}function ld(t,e){const n=ht(t,"shape",{stagger:.6}),r=3.25+e.breath*.3+e.amp*.9,i=e.spin*.35;for(let a=0;a<t;a++){const o=Math.sqrt((a+$e(a*3+1))/t),c=o*r*Xe+i,l=.5*o;st(n,a,Math.cos(c)*l,Math.sin(c)*l,Math.cos(c),Math.sin(c))}return n}function dd(t,e){const n=ht(t,"shape",{stagger:.5}),r=.5-e.kick*.04,i=Math.min(.42,.2*(1+e.kick*.6+e.breath*.1+e.amp*.2)),a=Math.sin(e.spin*.4)*.08,o=[];for(let d=0;d<10;d++){const u=-Math.PI/2+d*Math.PI/5+a,f=d%2===0?r:i;o.push([Math.cos(u)*f,Math.sin(u)*f])}const c=[];let l=0;for(let d=0;d<10;d++){const[u,f]=o[d],[g,v]=o[(d+1)%10];l+=Math.hypot(g-u,v-f),c.push(l)}for(let d=0;d<t;d++){const u=(d+$e(d*5+2))/t*l;let f=0;for(;f<9&&c[f]<u;)f++;const g=f===0?0:c[f-1],v=(u-g)/(c[f]-g),[M,k]=o[f],[m,S]=o[(f+1)%10],C=m-M,G=S-k,L=Math.hypot(C,G)||1;st(n,d,M+C*v,k+G*v,G/L,-C/L)}return n}const Na={cercle:dc,anneau:sd,carre:od,croix:cd,spirale:ld,etoile:dd};function ud(t,e){const n=$e(e*3+1),r=$e(e*3+2),i=$e(e*3+3);if(t==="cube"){const d=Math.floor(n*12)%12,u=r*2-1,f=d>>2,g=(d&1)===0?-1:1,v=(d&2)===0?-1:1;return f===0?[u*.36,g*.36,v*.36]:f===1?[g*.36,u*.36,v*.36]:[g*.36,v*.36,u*.36]}if(t==="cone"){if(n<.45){const u=r*Xe;return[Math.cos(u)*.42,.38,Math.sin(u)*.42]}if(n<.85){const f=Math.floor(r*10)%10/10*Xe,g=i;return[Math.cos(f)*.42*g,.38*g-.5*(1-g),Math.sin(f)*.42*g]}const l=r*Xe,d=.35+.3*Math.round(i);return[Math.cos(l)*.42*d,.38*d-.5*(1-d),Math.sin(l)*.42*d]}if(t==="tore"){const u=n*Xe,f=r*Xe+.145/.34*Math.sin(r*Xe)*.5,g=.34+.145*Math.cos(f);return[Math.cos(u)*g,Math.sin(f)*.145,Math.sin(u)*g]}if(n<.55){const d=Math.floor(r*8)%8/8*Math.PI,u=i*Xe,f=Math.cos(u)*.5,g=Math.sin(u)*.5;return[g*Math.cos(d),f,g*Math.sin(d)]}const o=(1+Math.floor(r*5)%5)/6*Math.PI,c=i*Xe;return[Math.sin(o)*.5*Math.cos(c),Math.cos(o)*.5,Math.sin(o)*.5*Math.sin(c)]}function fd(t,e,n){const i=ht(6144,"shape",{stagger:.3,coverage:.6}),a=.5+e.spin*1.75*n+e.tilt*.5,o=.7+e.spin*2.8*n,c=Math.cos(a),l=Math.sin(a),d=Math.cos(o),u=Math.sin(o);for(let f=0;f<6144;f++){const[g,v,M]=ud(t,f),k=g*d+M*u,m=-g*u+M*d,S=v*c-m*l,C=$e(f*5+4)*Xe;st(i,f,k,S,Math.cos(C),Math.sin(C))}return i}function hd(t,e,n){const i=ht(6144,"shape",{stagger:.55,aspect:1.24,coverage:.6}),a=n.phase*.3,o=.62*(1+(n.breath*.03+n.amp*.1)*Math.sin(n.phase*.5));for(let c=0;c<6144;c++){const l=(c+$e(c))/6144*Xe,d=Math.sin(t*l+a)*o,u=Math.sin(e*l)*.5,f=t*Math.cos(t*l+a)*o,g=e*Math.cos(e*l)*.5,v=Math.hypot(f,g)||1;st(i,c,d,u,g/v,-f/v)}return i}const wn={a:-2.24,b:.43,c:-.65,d:-2.43};let zi;function md(t){if(zi&&zi.length>=t*2)return zi;const e=new Float32Array(t*2);let n=.1,r=.1;for(let i=0;i<24;i++){const a=Math.sin(wn.a*r)-Math.cos(wn.b*n);r=Math.sin(wn.c*n)-Math.cos(wn.d*r),n=a}for(let i=0;i<t;i++){const a=Math.sin(wn.a*r)-Math.cos(wn.b*n);r=Math.sin(wn.c*n)-Math.cos(wn.d*r),n=a,e[i*2]=n,e[i*2+1]=r}return zi=e,e}function pd(t){const n=ht(8192,"shape",{stagger:.3,coverage:.62}),r=md(8192),i=t.spin*.5,a=.35+t.breath*.2+t.tilt*.6,o=(.55+t.mid*.9)*.3,c=Math.cos(i),l=Math.sin(i),d=Math.cos(a),u=Math.sin(a),f=new Float32Array(8192*2);let g=1/0,v=-1/0,M=1/0,k=-1/0;for(let G=0;G<8192;G++){const L=r[G*2],D=r[G*2+1],T=(Math.sin(wn.c*L*1.4)-Math.cos(wn.d*D*1.1))*o,O=L*c+T*l,y=-L*l+T*c,E=D*d-y*u;f[G*2]=O,f[G*2+1]=E,O<g&&(g=O),O>v&&(v=O),E<M&&(M=E),E>k&&(k=E)}const m=Math.max(1e-4,k-M);n.aspect=(v-g)/m;const S=(g+v)/2,C=(M+k)/2;for(let G=0;G<8192;G++){const L=$e(G*19+11)*Xe;st(n,G,(f[G*2]-S)/m,(f[G*2+1]-C)/m,Math.cos(L)*.7,Math.sin(L)*.7)}return n}function gd(t){const n=ht(8192,"uv",{stagger:.25}),r=Math.PI,{mA:i,nA:a,mB:o,nB:c,blend:l}=t.chladni,d=Math.min(1,Math.max(0,l)),u=(f,g,v,M)=>{const k=Math.cos(g*r*v),m=Math.cos(f*r*M),S=Math.cos(f*r*v),C=Math.cos(g*r*M);return[k*m-S*C,(-g*Math.sin(g*r*v)*m+f*Math.sin(f*r*v)*C)*r,(-f*k*Math.sin(f*r*M)+g*S*Math.sin(g*r*M))*r]};for(let f=0;f<8192;f++){let g=.03+$e(f*2+1)*.94,v=.03+$e(f*2+2)*.94,M=0,k=0;for(let S=0;S<9;S++){const[C,G,L]=u(i,a,g,v),[D,T,O]=u(o,c,g,v),y=C+(D-C)*d;M=G+(T-G)*d,k=L+(O-L)*d;const E=M*M+k*k+1e-5;let A=y*M/E,R=y*k/E;const j=Math.hypot(A,R);j>.08&&(A*=.08/j,R*=.08/j),g=Math.min(.985,Math.max(.015,g-A*.9)),v=Math.min(.985,Math.max(.015,v-R*.9))}const m=Math.hypot(M,k);if(m>1e-4)st(n,f,g,v,M/m*.3,k/m*.3);else{const S=$e(f*5+3)*Xe;st(n,f,g,v,Math.cos(S)*.3,Math.sin(S)*.3)}}return n}let Ba,Oa=[],Qi=0,$n={minX:0,maxX:0,minY:0,maxY:0};function bd(){if(Ba)return;const t=[];let e=305441741;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296),r=(l,d,u,f,g)=>{const v=l+Math.cos(u)*f,M=d+Math.sin(u)*f;if(t.push({x0:l,y0:d,x1:v,y1:M,w:f*Math.sqrt(g+1)}),g<=0)return;const k=g>4?2:n()<.35?3:2;for(let m=0;m<k;m++){const S=.32+n()*.3,C=k===2?m===0?-S:S:(m-1)*S;r(v,M,u+C+(n()-.5)*.12,f*(.68+n()*.1),g-1)}};r(0,.5,-Math.PI/2,.3,7),Ba=t,Oa=[],Qi=0;let i=1/0,a=-1/0,o=1/0,c=-1/0;for(const l of t)Qi+=l.w,Oa.push(Qi),i=Math.min(i,l.x0,l.x1),a=Math.max(a,l.x0,l.x1),o=Math.min(o,l.y0,l.y1),c=Math.max(c,l.y0,l.y1);$n={minX:i,maxX:a,minY:o,maxY:c}}function vd(t){bd();const e=6144,n=Ba,r=Math.max(1e-4,$n.maxY-$n.minY),i=($n.minX+$n.maxX)/2,a=($n.minY+$n.maxY)/2,o=ht(e,"shape",{stagger:.55,aspect:($n.maxX-$n.minX)/r,coverage:.62});let c=0;for(let l=0;l<e;l++){const d=(l+$e(l*3+1))/e*Qi;for(;c<n.length-1&&Oa[c]<d;)c++;const u=n[c],f=$e(l*3+2),g=u.x1-u.x0,v=u.y1-u.y0,M=Math.hypot(g,v)||1;let k=(u.x0+g*f-i)/r;const m=(u.y0+v*f-a)/r,S=Math.min(1,Math.max(0,.5-m));k+=t.wind*(.2*S*S+.05*S*Math.sin(S*3.1-t.windPhase)),st(o,l,k,m,v/M,-g/M)}return o}function yd(t,e){const r=t*.045,i=.7885*(.965+e.mid*.085),a=i*Math.cos(r),o=i*Math.sin(r),c=new Float32Array(8192*2);let l=1/0,d=-1/0,u=1/0,f=-1/0;for(let G=0;G<8192;G++){const L=$e(G*11+1)*Xe;let D=Math.cos(L)*1.2,T=Math.sin(L)*1.2;for(let O=0;O<26;O++){const y=D-a,E=T-o,A=Math.hypot(y,E),R=Math.atan2(E,y)/2,j=Math.sqrt(A);D=j*Math.cos(R),T=j*Math.sin(R),$e(G*37+O*5+2)<.5&&(D=-D,T=-T)}c[G*2]=D,c[G*2+1]=T,D<l&&(l=D),D>d&&(d=D),T<u&&(u=T),T>f&&(f=T)}const g=Math.max(1e-4,f-u),v=ht(8192,"shape",{stagger:.3,coverage:.62,aspect:(d-l)/g}),M=(l+d)/2,k=(u+f)/2,m=1+e.breath*.04+e.amp*.07,S=Math.sin(t*.13)*.05,C=Math.cos(t*.11)*.04;for(let G=0;G<8192;G++){const L=$e(G*13+5)*Xe;st(v,G,(c[G*2]-M)/g*m+S,(c[G*2+1]-k)/g*m+C,Math.cos(L)*.6,Math.sin(L)*.6)}return v}function wd(t,e){return t==="triangle"?2/Math.PI*Math.asin(Math.sin(e)):t==="carre"?Math.tanh(Math.sin(e)*3.5):t==="melange"?(Math.sin(e)+.5*Math.sin(2*e+.8)+.33*Math.sin(3*e+2.4))/1.4:Math.sin(e)}function xd(t,e){const r=ht(8192,"uv",{stagger:.45}),i=Math.max(1,Math.round(t.waves)),a=8192/i,o=1+e.amp*.8+e.breath*.06;for(let c=0;c<8192;c++){const l=Math.floor(c/a),d=c%a/a+$e(c)*.002,u=i===1?.5:.18+.64*l/(i-1);let f=d*t.freq*Xe+e.phase*(.4+t.drift*.6)+l*1.9;f+=e.mid*1.5*Math.sin(d*3.1*Xe*.5+e.phase*.7+l);const g=$e(c*7+1)+$e(c*7+2)-1;let v=u+wd(t.shape,f)*t.amp*o+g*t.thickness;v+=e.hi*.3*t.amp*Math.sin(3*f+e.phase),st(r,c,d,v,0,.28)}return r}function Md(t,e){const n=Math.max(2,Math.round(t.n)),r=Math.min(cc,2048*n),i=ht(r,"uv",{stagger:.5}),a=Object.keys(Na),o=Math.floor(r/n),c=[];let l=0;for(let d=0;d<n;d++){const u=t.size*(.75+.5*Math.random());let f=.5,g=.5;for(let M=0;M<14;M++){const k=u*.55/e+.03,m=u*.55+.05;if(f=k+Math.random()*(1-2*k),g=m+Math.random()*(1-2*m),c.every(S=>Math.hypot((S.x-f)*e,S.y-g)>(S.s+u)*.62))break}c.push({x:f,y:g,s:u});const v=Na[a[Math.floor(Math.random()*a.length)]](o,ps(0));for(let M=0;M<o&&l<r;M++,l++){const k=M*4;st(i,l,f+v.data[k]*u/e,g+v.data[k+1]*u,v.data[k+2]*.35,v.data[k+3]*.35)}}return i.count=l,i}async function Sd(t){const e=t.trim();if(!e)return null;await document.fonts.load("88px Ephesis").catch(()=>{});const n=3,r=88*n,i=Math.tan(8*Math.PI/180),a=document.createElement("canvas").getContext("2d");a.font=`${r}px Ephesis`;const o=a.measureText(e).width,c=document.createElement("canvas");c.width=Math.ceil(o+r*1.8),c.height=Math.ceil(r*3);const l=c.getContext("2d",{willReadFrequently:!0});l.font=`${r}px Ephesis`,l.fillStyle="#fff",l.strokeStyle="#fff",l.lineWidth=1.1*n,l.lineJoin="round",l.lineCap="round",l.setTransform(1,0,i,1,0,0),l.fillText(e,r*.4,r*1.7),l.strokeText(e,r*.4,r*1.7);const{width:d,height:u}=c,f=l.getImageData(0,0,d,u).data,g=new Uint8Array(d*u);for(let E=0;E<g.length;E++)g[E]=f[E*4+3];const v=[];let M=d,k=0,m=u,S=0;for(let E=0;E<u;E++)for(let A=0;A<d;A++)g[E*d+A]<16||(A<M&&(M=A),A>k&&(k=A),E<m&&(m=E),E>S&&(S=E),v.push(E*d+A));const C=6144;if(v.length<C/8)return null;const G=Math.max(1,S-m),L=(M+k)/2,D=(m+S)/2,T=(E,A)=>E<0||A<0||E>=d||A>=u?0:g[A*d+E],O=[];for(let E=0;E<C;E++)for(;;){const A=v[Math.random()*v.length|0];if(Math.random()*255<g[A]){O.push({x:A%d,y:A/d|0});break}}O.sort((E,A)=>E.x-A.x);const y=ht(C,"shape",{stagger:.85,aspect:(k-M)/G,coverage:0,offsetY:.5});return O.forEach(({x:E,y:A},R)=>{const j=T(E+2,A)-T(E-2,A),Z=T(E,A+2)-T(E,A-2),ee=Math.hypot(j,Z);let ue,q;if(ee>24)ue=j/ee,q=Z/ee;else{const Ne=Math.random()*Xe;ue=Math.cos(Ne),q=Math.sin(Ne)}st(y,R,(E+Math.random()-.5-L)/G,(A+Math.random()-.5-D)/G,ue,q)}),y}async function kd(t){const e=URL.createObjectURL(t);try{const n=new Image;await new Promise((A,R)=>{n.onload=()=>A(),n.onerror=()=>R(new Error("image illisible")),n.src=e});const r=n.naturalWidth||480,i=n.naturalHeight||480,a=Math.min(1,480/Math.max(r,i)),o=Math.max(2,Math.round(r*a)),c=Math.max(2,Math.round(i*a)),l=document.createElement("canvas");l.width=o,l.height=c;const d=l.getContext("2d",{willReadFrequently:!0});d.drawImage(n,0,0,o,c);const u=d.getImageData(0,0,o,c).data,f=new Float32Array(o*c);let g=0,v=0;for(let A=0;A<o*c;A++){const R=u[A*4+3]/255,j=(.2126*u[A*4]+.7152*u[A*4+1]+.0722*u[A*4+2])/255;f[A]=R*j,g+=j*R,v+=R}if(v>.985*o*c&&g/Math.max(1,v)>.5)for(let A=0;A<o*c;A++)f[A]=1-f[A];for(let A=0;A<o*c;A++)f[A]<.08&&(f[A]=0);let k=o,m=0,S=c,C=0;const G=[];for(let A=0;A<c;A++)for(let R=0;R<o;R++)f[A*o+R]<=0||(R<k&&(k=R),R>m&&(m=R),A<S&&(S=A),A>C&&(C=A),G.push(A*o+R));const L=8192;if(G.length<64)return null;const D=Math.max(1,C-S),T=(k+m)/2,O=(S+C)/2,y=(A,R)=>A<0||R<0||A>=o||R>=c?0:f[R*o+A],E=ht(L,"shape",{stagger:.3,aspect:(m-k)/D,coverage:.66,offsetY:.5});for(let A=0;A<L;A++){let R=0,j=0;for(;;){const q=G[Math.random()*G.length|0];if(Math.random()<f[q]){R=q%o,j=q/o|0;break}}const Z=y(R+2,j)-y(R-2,j),ee=y(R,j+2)-y(R,j-2),ue=Math.hypot(Z,ee);if(ue>.12)st(E,A,(R+Math.random()-.5-T)/D,(j+Math.random()-.5-O)/D,Z/ue,ee/ue);else{const q=Math.random()*Xe;st(E,A,(R+Math.random()-.5-T)/D,(j+Math.random()-.5-O)/D,Math.cos(q),Math.sin(q))}}return E}finally{URL.revokeObjectURL(e)}}function _d(t,e,n){const r=new Float32Array(e*n),i=(d,u)=>t[Math.min(n-1,Math.max(0,u))*e+Math.min(e-1,Math.max(0,d))];let a=0,o=0;for(let d=0;d<n;d++)for(let u=0;u<e;u++){const f=i(u+1,d)-i(u-1,d),g=i(u,d+1)-i(u,d-1),v=Math.hypot(f,g)*2.4+i(u,d)*.22;r[d*e+u]=v,a+=v,v>o&&(o=v)}if(a<1||o<.05)return null;const c=8192,l=ht(c,"uv",{stagger:.3});for(let d=0;d<c;d++){let u=0,f=0;for(;u=Math.random()*e|0,f=Math.random()*n|0,!(Math.random()*o<r[f*e+u]););const g=i(u+1,f)-i(u-1,f),v=i(u,f+1)-i(u,f-1),M=Math.hypot(g,v);if(M>.001)st(l,d,(u+Math.random())/e,(f+Math.random())/n,g/M*.3,v/M*.3);else{const k=Math.random()*Xe;st(l,d,(u+Math.random())/e,(f+Math.random())/n,Math.cos(k)*.3,Math.sin(k)*.3)}}return l}function Ed(t){return["volume","forme","math","fractale","ondes"].includes(t.family)}function Ui(t,e){const n=e.life??ps(e.time);switch(t.family){case"fond":return ad();case"volume":return fd(t.variant||"sphere",n,t.spin);case"forme":return(Na[t.variant]??dc)(4096,n);case"math":return t.variant==="attracteur"?pd(n):t.variant==="chladni"?gd(n):t.variant==="arbre"?vd(n):hd(Math.round(t.lissa.a),Math.round(t.lissa.b),n);case"fractale":return yd(e.time,n);case"ondes":return xd({...t.wave,shape:t.variant||t.wave.shape},n);case"multi":return Md(t.multi,e.screenAspect);default:return null}}const uc=()=>new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");function fc(t,e){const n=document.createElement("a");n.href=URL.createObjectURL(t),n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),6e4)}function Vs(t){return new Promise(e=>{try{t.toBlob(n=>{n&&fc(n,`cinerae-${uc()}.png`),e(!!n)},"image/png")}catch{e(!1)}})}function Cd(t){let e,n=[];return{get recording(){return(e==null?void 0:e.state)==="recording"},toggle(){if((e==null?void 0:e.state)==="recording")return e.stop(),!1;try{const r=t.captureStream(60),i=["video/webm;codecs=vp9","video/webm"].find(a=>MediaRecorder.isTypeSupported(a));return e=new MediaRecorder(r,{mimeType:i,videoBitsPerSecond:14e6}),n=[],e.ondataavailable=a=>{a.data.size>0&&n.push(a.data)},e.onstop=()=>{n.length&&fc(new Blob(n,{type:"video/webm"}),`cinerae-${uc()}.webm`),n=[],e=void 0},e.start(1e3),!0}catch(r){return console.warn("[cinerae] enregistrement impossible:",r),e=void 0,!1}}}}function Td(t){let n,r=!1;const i=o=>{r!==o&&(r=o,document.body.classList.toggle("cinerae-idle",o))},a=()=>{i(!1),window.clearTimeout(n),document.fullscreenElement&&(n=window.setTimeout(()=>i(!0),3200))};for(const o of["pointermove","pointerdown","keydown"])window.addEventListener(o,a,{passive:!0});return document.addEventListener("fullscreenchange",a),{async toggleFullscreen(){try{return document.fullscreenElement?(await document.exitFullscreen(),!1):(await document.documentElement.requestFullscreen(),!0)}catch{return!!document.fullscreenElement}}}}const za=()=>{var t;return(t=navigator.language)!=null&&t.toLowerCase().startsWith("fr")?"fr":"en"};let gs=za();function li(){return gs}function Id(t){gs=t}const Ad={"mode.demo":["Démo","Demo"],"hint.demo":["un seul curseur et les gestes sur l'image ; relâché, tous les réglages","one slider and the gestures on the image; released, every setting"],"btn.aide":["Aide","Help"],"hint.aide":["comment ça marche, en cinq pages","how it works, in five pages"],"btn.garder":["Garder","Keep"],"btn.voir":["Voir","View"],"hint.voir":["montre ce que voit la caméra, pour régler (jamais en Démo)","shows what the camera sees, for tuning (never in Demo)"],"hint.garder":["fige l'image et fabrique ton souvenir à emporter","freezes the image and makes your souvenir to take home"],"hint.chaos":["tire tous les réglages au hasard","draws every setting at random"],"hint.reset":["remet tout comme au départ","puts everything back as it started"],"ui.infoIdle":["Survole ou touche un réglage : son rôle s'affiche ici.","Hover or touch a setting: what it does shows here."],"ui.dockOff":["éteinte","off"],"ui.dockMicOff":["éteint","off"],"ui.midiNoneShort":["aucun","none"],"ui.more":["réglages fins caméra","fine camera settings"],"hint.more":["vignette, sens du geste, caméra brute, fond appris, fantôme","thumbnail, gesture direction, raw camera, learned background, ghost"],"hint.micChip":["l'état du micro ; toucher l'allume ou choisit sa source","the microphone state; tap to turn it on or pick its source"],"ui.sourceOf":["source","source"],"ui.langFr":["Français","French"],"ui.langEn":["Anglais","English"],"end.fondu":["fondu","dissolved"],"end.net":["net","crisp"],"btn.resume":["Reprendre","Resume"],"keep.recording":["Boucle de 4 s en cours…","Recording the 4 s loop…"],"keep.saving":["Enregistrement…","Saving…"],"keep.saved":["Image et boucle 4 s enregistrées","Picture and 4 s loop saved"],"keep.savedPng":["Image enregistrée, boucle impossible ici","Picture saved, no loop on this browser"],"keep.failed":["Enregistrement impossible","Saving failed"],"meta.regarder":["regarder","look"],"meta.composer":["composer","compose"],"meta.reglages":["réglages","settings"],"ui.midiChipOff":["midi non relié","midi unbound"],"ui.midiChipOn":["midi relié","midi linked"],"hint.midiChip":["l'état midi, relié ou non ; toucher ouvre l'activation et l'apprentissage","the midi state, linked or not; tap to enable it and learn bindings"],"ui.camChipOn":["caméra allumée","camera on"],"ui.camChipOff":["caméra éteinte","camera off"],"hint.camChip":["l'état de la caméra ; toucher l'allume ou choisit sa source","the camera state; tap to turn it on or pick its source"],"ui.camMenu":["réglages caméra","camera settings"],"ui.camVignette":["vignette en direct de la caméra, locale, jamais enregistrée","live camera thumbnail, local, never recorded"],"sec.corps":["corps","body"],"sec.empreinte":["empreinte","imprint"],"sec.son":["son","sound"],"sec.scenes":["scènes","scenes"],"sec.modulation":["modulation","modulation"],"sec.midi":["midi","midi"],"sec.camera":["caméra","camera"],"sec.reglages":["réglages","settings"],"ctl.matiere":["matière","matter"],"hint.matiere":["de quoi ton corps est fait : grains libres, fumée, encre, ou cristal bien net","what your body is made of: loose grains, smoke, ink, or sharp crystal"],"end.poussiere":["poussière","dust"],"end.fumee":["fumée","smoke"],"end.encre":["encre","ink"],"end.cristal":["cristal","crystal"],"end.nuit":["nuit","night"],"end.jour":["jour","day"],"end.aucun":["aucun","none"],"end.axes8":["8 axes","8 axes"],"end.instantane":["instantané","instant"],"end.sediment":["sédiment","sediment"],"ctl.memoire":["mémoire","memory"],"hint.memoire":["la lumière s'attarde, la cendre se souvient et se dépose","light lingers, ash remembers and settles"],"ui.sceneNone":["aucune","none"],"ui.midiNone":["non relié","unbound"],"ui.bindings":["liaisons","bindings"],"ui.yes":["oui","yes"],"ui.no":["non","no"],"cam.user":["avant","front"],"cam.environment":["arrière","rear"],"ui.camDevice":["quelle caméra","which camera"],"ui.micDevice":["quel micro","which microphone"],"ui.deviceAuto":["automatique","automatic"],"hint.camDevice":["les caméras de cette machine ; le choix reste en local","the cameras of this machine; the choice stays local"],"hint.micDevice":["les micros de cette machine ; le choix reste en local","the microphones of this machine; the choice stays local"],"hint.facing":["quelle caméra : avant pour se voir, arrière pour filmer la salle","which camera: front to see yourself, rear to film the room"],"sw.vitrine":["vitrine après 20 s","showcase after 20 s"],"hint.vitrine":["sans toucher pendant 20 s, les scènes défilent sous le titre, avec le QR","untouched for 20 s, the scenes cycle under the title, with the QR"],"grp.geste":["geste","gesture"],"grp.systeme":["système","system"],"aide.tab.demo":["démo","demo"],"aide.tab.gestes":["gestes","touch"],"aide.tab.garder":["garder","keep"],"aide.tab.pro":["régie","booth"],"aide.tab.liens":["liens","links"],"aide.demo.intro":["Un seul curseur : la matière du corps. Le reste se joue sur l'image, au doigt. Le trait clair est la valeur jouée.","One slider: what the body is made of. The rest is played on the image, by touch. The bright line is the value played."],"aide.demo.matiere":["de la poussière libre à la fumée, à l'encre, au cristal","from free dust to smoke, to ink, to crystal"],"aide.demo.lumiere":["de la nuit au plein jour, comme une exposition","from night to full day, like an exposure"],"aide.demo.miroir":["replie l'image, d'aucun axe à huit","folds the image, from no axis to eight"],"aide.demo.memoire":["de l'instantané au sédiment : traînées et cendre","from instant to sediment: trails and ash"],"aide.demo.chaos":["tire tous les réglages au hasard","draws every setting at random"],"aide.demo.undo":["recule d'un geste, jusqu'à vingt","steps one gesture back, up to twenty"],"aide.demo.garder":["fige l'image et fabrique le souvenir","freezes the image and makes the souvenir"],"aide.gestes.intro":["L'image elle-même se joue au doigt.","The image itself is played by finger."],"aide.gestes.toucherT":["toucher","touch"],"aide.gestes.toucher":["la main écarte la poussière comme dans la cendre","the hand parts the dust like ash"],"aide.gestes.pincerT":["pincer","pinch"],"aide.gestes.pincer":["deux doigts écartés plient le miroir","two fingers spread fold the mirror"],"aide.gestes.glisserT":["glisser","drag"],"aide.gestes.glisser":["un doigt de bas en haut règle la lumière","one finger bottom to top sets the light"],"aide.gestes.panneauT":["panneau","panel"],"aide.gestes.panneau":["balayer depuis le bord droit l'ouvre ; balayer vers la droite ou toucher l'image le ferme","swipe from the right edge to open it; swipe right or touch the image to close it"],"aide.gestes.vitrineT":["vitrine","showcase"],"aide.gestes.vitrine":["sans toucher pendant 20 s, les scènes défilent ; toucher en sort","untouched for 20 s, the scenes cycle; a touch leaves it"],"aide.garder.intro":["Garder fige l'image et fabrique un souvenir à emporter.","Keep freezes the image and makes a souvenir to take away."],"aide.garder.png":["l'image figée, avec le lettrage et le QR","the frozen picture, with the mark and the QR"],"aide.garder.webm":["4 secondes de poussière vivante, mêmes marques","4 seconds of living dust, same marks"],"aide.garder.qr":["mène à linktr.ee/thomasmaury","leads to linktr.ee/thomasmaury"],"aide.garder.local":["Les deux fichiers tombent dans les téléchargements de l'appareil. Rien n'est envoyé.","Both files land in the device's downloads. Nothing is sent."],"aide.pro.intro":["Démo relâché, tout est là : les appareils en haut, trois onglets, chaque curseur dans la section où il agit.","Demo released, everything is here: the devices on top, three tabs, each slider in the section where it acts."],"aide.pro.regarder":["corps, empreinte, son : ce qui se voit","body, imprint, sound: what shows"],"aide.pro.composer":["scènes et modulation : ce qui se prépare","scenes and modulation: what is prepared"],"aide.pro.reglages":["grains, temps, teintes, lumière, espace, système","grains, time, tints, light, space, system"],"aide.pro.dockT":["appareils","devices"],"aide.pro.dock":["caméra, micro, midi : le point dit allumé ou non, toucher choisit la source ; ··· ouvre la vignette et les réglages fins","camera, microphone, midi: the dot says on or off, tap to pick the source; ··· opens the thumbnail and the fine settings"],"aide.pro.voir":["montre ce que voit la caméra, jamais en Démo","shows what the camera sees, never in Demo"],"aide.pro.infoT":["ligne d'aide","help line"],"aide.pro.info":["au-dessus de Chaos, le rôle du dernier réglage survolé ou touché","above Chaos, what the last hovered or touched setting does"],"aide.perf":["sur PC, mettre Chrome en haute performance dans les réglages graphiques Windows, sinon la caméra est lente","on PC, set Chrome to high performance in the Windows graphics settings, otherwise the camera is slow"],"aide.liens.intro":["Tout reste local : caméra jamais affichée, rien n'est enregistré ni envoyé.","Everything stays local: the camera is never shown, nothing is recorded or sent."],"ctl.maree":["mouvement","motion"],"hint.maree":["tout ce qui bouge : vitesse, turbulence, poids, tailles","everything that moves: speed, turbulence, weight, sizes"],"ctl.eclipse":["lumière","light"],"hint.eclipse":["0 = nuit, 100 = plein jour, comme une exposition","0 = night, 100 = full day, like an exposure"],"ctl.prisme":["couleur","colour"],"hint.prisme":["ne fait que colorer : la teinte tourne, le pilote change","only colors: the hue turns, the driver changes"],"ctl.miroir":["miroir","mirror"],"hint.miroir":["l'image se replie, 1 axe, 2, jusqu'au mandala à 12","the image folds, 1 axis, 2, up to the 12-axis mandala"],"val.mirNone":["aucun","none"],"val.axe":["axe","axis"],"val.axes":["axes","axes"],"ctl.presenceShare":["part du corps","body share"],"hint.presenceShare":["combien de grains quittent le fond pour former la personne","how many grains leave the field to form the person"],"ctl.bodyMat":["texture","texture"],"ctl.corpsNet":["corps net","crisp body"],"hint.corpsNet":["à 0, on ne te voit que dans ta traînée ; plus haut, ta silhouette reste nette par-dessus","at 0 you only show in your trail; higher, your outline stays sharp on top"],"hint.bodyMat":["la texture exacte de ton corps ; le curseur passe de l'une à l'autre, un clic en fixe une","the exact texture of your body; the slider moves through them, a click fixes one"],"ctl.presenceSize":["taille","size"],"hint.presenceSize":["des grains plus gros, un portrait plus charnu","bigger grains, a fleshier portrait"],"ctl.presenceHold":["serrage","grip"],"hint.presenceHold":["ce qui tient le portrait serré, parler le desserre","what holds the portrait together, speaking loosens it"],"ctl.elastic":["élastique","stretch"],"hint.elastic":["le bras écarte les grains, ils reviennent, voilà jusqu'où","an arm scatters the grains, they come back, this is how far"],"ctl.presenceTrail":["traînée","wake"],"hint.presenceTrail":["chaque mouvement laisse un sillage qui s'efface en quelques secondes","every move leaves a wake that fades over a few seconds"],"ctl.presenceSense":["sensibilité","sensitivity"],"hint.presenceSense":["haut : la pièce me voit vite et me garde ; bas : il faut bouger","high: the piece sees and keeps me easily; low: you must move"],"ctl.corpsTint":["lumière / ombre","light / shadow"],"hint.corpsTint":["les deux couleurs qui peignent le corps","the two colors that paint the body"],"ctl.eclatsHue":["teinte éclats","shard tint"],"hint.eclatsHue":["éclats : 0 = teinte fixe de la scène, 100 = couleur tirée du sens du déplacement","shards: 0 = the scene's fixed tint, 100 = a color drawn from the direction of the shove"],"ctl.push":["poussée","push"],"hint.push":["mon bras repousse les grains devant lui, ils roulent en sillage derrière","my arm shoves the grains ahead of it, they roll off in a wake behind"],"ctl.gesture":["vent","wind"],"hint.gesture":["un même geste souffle plus fort ou plus doux sur la poussière","the same gesture blows harder or softer on the dust"],"ctl.bodyMargin":["marge","margin"],"hint.bodyMargin":["la poussière libre laisse une marge d'ombre autour du corps","the free dust leaves a shadow margin around the body"],"ctl.comet":["comètes","comets"],"hint.comet":["un geste rapide arrache des grains qui filent en traits de feu","a fast sweep tears grains off into streaks of fire"],"ctl.force":["force","strength"],"hint.force":["le poids du courant que le mouvement crée","the weight of the current a movement creates"],"ctl.viscosity":["viscosité","viscosity"],"hint.viscosity":["un air épais freine tout, un air fin laisse tout filer","thick air slows everything, thin air lets everything fly"],"ctl.mirror":["miroir","mirror"],"hint.mirror":["mon geste à droite pousse la poussière à droite","my move to the right pushes the dust to the right"],"ctl.bassGain":["graves","bass"],"hint.bassGain":["les basses poussent la matière comme une pression sourde","bass pushes the matter like a deep pressure"],"ctl.trebleGain":["aigus","highs"],"hint.trebleGain":["les sons clairs agitent la poussière en fines étincelles","bright sounds stir the dust into fine sparks"],"ctl.transientGain":["attaques","attacks"],"hint.transientGain":["un claquement ou un beat disperse tout d'un coup","a clap or a beat scatters everything at once"],"ctl.balance":["partage","share"],"hint.balance":["à gauche le corps prend les grains, à droite l'empreinte les prend","left, the body takes the grains, right, the imprint does"],"ctl.soundFx":["intensité son","sound intensity"],"hint.soundFx":["chaque bande se voit : masse, ampleur, couleur, scintillement, choc","every band shows: mass, breadth, color, sparkle, shock"],"ctl.voiceEase":["voix","voice"],"hint.voiceEase":["parler relâche le portrait ; se taire le resserre","speaking relaxes the portrait; going quiet tightens it"],"ctl.cymatic":["cymatique","cymatics"],"hint.cymatic":["une note tenue aligne la poussière en figures de sable","a held note aligns the dust into sand figures"],"ctl.ember":["braises","embers"],"hint.ember":["chaque attaque sonore fait naître quelques braises oranges","each sonic attack births a few orange embers"],"ctl.silence":["seuil micro","mic floor"],"hint.silence":["sous ce niveau, le micro entend le silence","below this level, the microphone hears silence"],"ctl.tonal":["seuil de note","note floor"],"hint.tonal":["plus c'est haut, plus il faut une note franche pour dessiner","the higher, the cleaner the note must be to draw"],"ctl.count":["grains","grains"],"hint.count":["toute la réserve, jusqu'au million, la qualité auto veille","the whole reserve, up to a million, auto quality watches over it"],"ctl.countCap":["plafond grains","grain ceiling"],"hint.countCap":["la qualité auto grimpe palier par palier, jamais au-delà","auto quality climbs tier by tier, never beyond this"],"ctl.size":["taille","size"],"hint.size":["du sable fin aux flocons","from fine sand to flakes"],"ctl.turbulence":["turbulence","turbulence"],"hint.turbulence":["le fourmillement permanent de la poussière","the constant swarming of the dust"],"ctl.breath":["rafales","gusts"],"hint.breath":["au repos, un vent se lève parfois et couche tout du même côté","at rest, a wind sometimes rises and bends everything one way"],"ctl.filament":["filaments","filaments"],"hint.filament":["au calme, la poussière se peigne en fibres lentes","in stillness, the dust combs itself into slow fibers"],"ctl.ashShare":["cendre","ash"],"hint.ashShare":["la fraction de grains qui vit éteinte, en lit sombre","the fraction of grains living dark, as a bed"],"ctl.sediment":["sédiment","sediment"],"hint.sediment":["la cendre glisse vers les bords et s'y dépose","ash slides to the edges and settles there"],"ctl.lifeCycle":["cycle de vie","life cycle"],"hint.lifeCycle":["braise, blanc, cendre, retour, la durée d'une vie de grain","ember, white, ash, return, the length of a grain's life"],"ctl.timeScale":["temps","time"],"hint.timeScale":["du gel au retour arrière, le temps de la matière","from freeze to rewind, the matter's time"],"ctl.trails":["traînées","trails"],"hint.trails":["la lumière s'attarde derrière chaque grain, plus ou moins longtemps","light lingers behind each grain, for longer or shorter"],"ctl.memoryGain":["lit de cendre","ash bed"],"hint.memoryGain":["là où l'on a bougé, un lit de cendre se souvient, un claquement l'efface","where things moved, a bed of ash remembers, a clap wipes it"],"ctl.memorySeconds":["durée mémoire","memory length"],"hint.memorySeconds":["le temps que la cendre met à oublier","the time the ash takes to forget"],"ctl.silenceDelay":["délai","delay"],"hint.silenceDelay":["le temps de silence complet avant qu'une nouvelle empreinte se tire","the stretch of full silence before a new imprint is drawn"],"ctl.fondMat":["matière","matter"],"hint.fondMat":["la texture du fond : fumée, lignes, moiré…","the texture of the field: smoke, lines, moiré…"],"ctl.fondVisible":["visibilité","visibility"],"hint.fondVisible":["quand quelqu'un est là, le fond s'efface jusqu'à ce niveau","while someone is there, the field dims down to this level"],"ctl.fondReact":["suit le geste","follows gestures"],"hint.fondReact":["le vent du geste traverse aussi le fond, ou pas","the gesture's wind also sweeps the field, or not"],"ctl.ghost":["fantôme","ghost"],"ctl.bgLearn":["fond appris","learned background"],"hint.ghost":["un voile à peine visible de l'image caméra, coupé par défaut","a barely-there veil of the camera image, off by default"],"ctl.colorDriver":["la couleur suit","color follows"],"hint.colorDriver":["ce qui décide de la couleur d'un grain","what decides a grain's color"],"ctl.blendMode":["fusion","blend"],"hint.blendMode":["comment les grains s'additionnent, jusqu'à l'encre sur papier","how grains add up, all the way to ink on paper"],"ctl.halo":["halo","halo"],"hint.halo":["un souffle lumineux autour des zones denses","a luminous breath around the dense areas"],"ctl.paperGrain":["grain papier","paper grain"],"hint.paperGrain":["la surface respire comme une feuille","the surface breathes like a sheet"],"ctl.strobe":["strobe","strobe"],"hint.strobe":["les attaques sonores pincent la lumière, brièvement","sonic attacks pinch the light, briefly"],"ctl.fringe":["frange","fringe"],"hint.fringe":["la couleur qui déborde sur les attaques sonores","the color that bleeds on sonic attacks"],"ctl.exposure":["exposition","exposure"],"hint.exposure":["toute l'image plus sombre ou plus lumineuse","the whole image, darker or brighter"],"ctl.compBright":["luminosité","brightness"],"hint.compBright":["toute l'image, après le grade, une poignée pour les LFO","the whole image, after the grade, a handle for the LFOs"],"ctl.contrast":["contraste","contrast"],"hint.contrast":["les sombres s'enfoncent, les clairs montent","darks sink, brights rise"],"ctl.compHue":["décalage teinte","hue shift"],"hint.compHue":["toutes les couleurs tournent d'un coup sur la roue","every color turns at once around the wheel"],"ctl.compZoom":["zoom","zoom"],"hint.compZoom":["toute la composition avance ou recule, les basses la pompent","the whole composition breathes in and out, the bass pumps it"],"ctl.compRot":["rotation cadre","frame rotation"],"hint.compRot":["toute la composition tourne autour du centre","the whole composition turns around the center"],"ctl.depthAmount":["profondeur","depth"],"hint.depthAmount":["trois couches de poussière, proches et lointaines","three layers of dust, near and far"],"ctl.focusLayer":["couche nette","focus layer"],"hint.focusLayer":["celle qui reste au point, les autres s'adoucissent","the one in focus, the others soften"],"ctl.dofBlur":["flou","blur"],"hint.dofBlur":["les couches hors point fondent en disques doux","out-of-focus layers melt into soft discs"],"ctl.xfade":["crossfade A ↔ B","crossfade A ↔ B"],"hint.xfade":["tout glisse d'un état à l'autre, sans à-coup, couleurs comprises","everything glides between two states, colors included, no jump"],"ctl.impMode":["où","where"],"hint.impMode":["à gauche l'empreinte vit dans le corps, à droite partout, au milieu, les deux","left, the imprint lives in the body, right, everywhere; middle, both"],"val.ouCorps":["corps","body"],"val.ouMix":["mélange","mixed"],"val.ouPartout":["partout","everywhere"],"ctl.impX":["position x","position x"],"hint.impX":["l'empreinte glisse à gauche ou à droite, la musique la balance aussi","the imprint slides left or right, the music sways it too"],"ctl.impY":["position y","position y"],"hint.impY":["l'empreinte monte ou descend","the imprint rises or sinks"],"ctl.impRot":["rotation","rotation"],"hint.impRot":["l'empreinte tourne sur elle-même, la danse s'y ajoute","the imprint turns on itself, the dance adds to it"],"ctl.impScale":["échelle","scale"],"hint.impScale":["l'empreinte grandit ou se resserre, les basses la pompent","the imprint grows or tightens, the bass pumps it"],"ctl.tempo":["tempo","tempo"],"hint.tempo":["le pouls partagé des LFO synchronisés, tap ou détection auto","the shared pulse of synced LFOs, tap it or let it listen"],"ctl.waveFreq":["fréquence","frequency"],"hint.waveFreq":["des ondulations plus serrées","tighter undulations"],"ctl.waveAmp":["amplitude","amplitude"],"hint.waveAmp":["des vagues plus hautes","taller waves"],"ctl.waveThick":["épaisseur","thickness"],"hint.waveThick":["le trait de l'onde","the wave's stroke"],"ctl.waveCount":["nombre","count"],"hint.waveCount":["combien d'ondes superposées","how many waves stacked"],"ctl.waveDrift":["dérive","drift"],"hint.waveDrift":["la phase glisse toute seule","the phase slides on its own"],"ctl.multiN":["nombre","count"],"hint.multiN":["combien de formes semées","how many shapes seeded"],"ctl.multiSize":["taille","size"],"hint.multiSize":["la taille de chaque forme","the size of each shape"],"ctl.spin":["rotation","spin"],"hint.spin":["le volume tourne sur lui-même","the volume turns on itself"],"ctl.lissaA":["rythme a","rhythm a"],"hint.lissaA":["le rythme horizontal de la courbe","the curve's horizontal rhythm"],"ctl.lissaB":["rythme b","rhythm b"],"hint.lissaB":["le rythme vertical de la courbe","the curve's vertical rhythm"],"mat.fumee":["fumée","smoke"],"mat.liquide":["liquide","liquid"],"mat.encre":["encre","ink"],"mat.points":["points","dots"],"mat.dither":["dither","dither"],"mat.lignes":["lignes","lines"],"mat.moire":["moiré","moiré"],"mat.contours":["contours","outlines"],"mat.eclats":["éclats","shards"],"opt.driverAge":["l'âge du grain","the grain's age"],"opt.driverSpeed":["la vitesse","speed"],"opt.driverDensity":["la densité","density"],"opt.driverDepth":["la profondeur","depth"],"opt.blendAdd":["additif","additive"],"opt.blendScreen":["écran","screen"],"opt.blendSoft":["lumière tamisée","soft light"],"opt.blendDodge":["dodge","dodge"],"opt.blendPaper":["encre sur papier","ink on paper"],"opt.layerFar":["lointaine","far"],"opt.layerMid":["moyenne","middle"],"opt.layerNear":["proche","near"],"val.holdFree":["poussière libre","free dust"],"val.holdSoft":["souple","loose"],"val.holdElastic":["élastique","springy"],"val.holdRigid":["portrait rigide","rigid portrait"],"val.timeFrozen":["gel","frozen"],"val.timeRewind":["retour","rewind"],"val.timeNormal":["normal","normal"],"val.timeSlow":["ralenti","slowed"],"val.warm":["chaude","warm"],"val.cool":["froide","cool"],"val.neutral":["neutre","neutral"],"sw.camera":["caméra","camera"],"hint.swCamera":["la caméra souffle sur la poussière et me dessine, jamais affichée","the camera blows on the dust and draws me, never displayed"],"sw.mic":["micro","microphone"],"hint.swMic":["le micro fait danser la matière, rien n'est enregistré","the microphone makes the matter dance, nothing is recorded"],"sw.auto":["qualité auto","auto quality"],"sw.mirror":["sens du geste","gesture direction"],"sw.randomImprint":["au silence","when silent"],"hint.randomImprint":["au long silence, la pièce tire une empreinte toute seule","after a long silence, the piece draws an imprint on its own"],"sw.lfoTempo":["suivre le tempo","follow the tempo"],"hint.lfoTempo":["la vitesse devient une division du tempo, du quart de temps à 4 mesures","the rate becomes a tempo division, from a quarter beat to 4 bars"],"sw.midiLearn":["apprentissage","learn"],"sw.bgLearn":["fond appris","learned background"],"hint.bgLearn":["la pièce apprend la salle vide et ne garde comme corps que ce qui en diffère","the piece learns the empty room and keeps as body only what differs from it"],"btn.bgReset":["reprendre le fond","relearn background"],"hint.bgReset":["réapprendre la salle depuis l'image du moment, à faire quand elle est vide","relearn the room from the current image, best done when it is empty"],"sw.rawCam":["caméra brute","raw camera"],"hint.rawCam":["l'image caméra sans effets, pour calibrer, jamais en Démo ni en public","the plain camera image, for calibration, never in Demo nor for the public"],"btn.chaos":["Chaos","Chaos"],"btn.undo":["Annuler le dernier geste","Undo the last gesture"],"hint.undo":["annule ton dernier geste, jusqu'à vingt","undoes your last gesture, up to twenty"],"btn.reset":["Reset","Reset"],"btn.save":["sauver","save"],"btn.load":["charger","load"],"btn.fullscreen":["plein écran","fullscreen"],"btn.midiOn":["activer le midi","enable midi"],"btn.tap":["tap","tap"],"hint.tap":["taper le rythme, la moyenne des frappes écrit le tempo","tap the beat, the mean of your taps writes the tempo"],"ui.modulated":["modulé","modulated"],"ui.color":["couleur","color"],"ui.bg":["fond","background"],"ui.light":["lumière","light"],"ui.shadow":["ombre","shadow"],"ui.lfoRate":["vitesse","rate"],"ui.lfoAmp":["ampleur","amount"],"ui.lfoTarget":["cible","target"],"ui.lfoNone":["aucune","none"],"ui.lfoDiv":["division","division"],"ui.lfoDepth":["profondeur","depth"],"hint.lfoShape":["la forme du mouvement répété","the shape of the repeated motion"],"hint.lfoTarget":["le réglage que ce LFO anime, tous les curseurs, cadre compris","the setting this LFO animates, every slider, frame included"],"lfo.sinus":["sinus","sine"],"lfo.triangle":["triangle","triangle"],"lfo.scie":["dent de scie","sawtooth"],"lfo.carre":["carré","square"],"lfo.aleatoire":["aléatoire","random"],"div.divQ":["1/4 temps","1/4 beat"],"div.divH":["1/2 temps","1/2 beat"],"div.divB1":["1 temps","1 beat"],"div.divB2":["2 temps","2 beats"],"div.divM1":["1 mesure","1 bar"],"div.divM2":["2 mesures","2 bars"],"div.divM4":["4 mesures","4 bars"],"band.bass":["graves","bass"],"band.lowMid":["bas-méd","lo-mid"],"band.mid":["médiums","mids"],"band.treble":["aigus","highs"],"band.hit":["coups","hits"],"hint.bands":["ce que le micro capte vraiment, bande par bande","what the microphone really hears, band by band"],"ui.links":["liens","links"],"ui.addLink":["+ lien","+ link"],"ui.midiTurn":["tourner un potard pour lier…","turn a knob to bind…"],"ui.midiTouch":["toucher le nom d'un réglage, puis tourner un potard","touch a setting's name, then turn a knob"],"ui.midiSaved":["liaisons enregistrées dans les scènes","bindings are saved with scenes"],"ui.freeText":["texte libre…","free text…"],"ui.balL":["corps","body"],"ui.balR":["empreinte","imprint"],"ui.ouL":["corps","body"],"ui.ouR":["partout","everywhere"],"hint.matter":["à qui vont les grains, en pourcentage du budget","who the grains go to, as a share of the budget"],"ui.matCorps":["corps","body"],"ui.matEmp":["empreinte","imprint"],"ui.matFond":["fond","field"],"ui.tempoMusic":["musique","music"],"hint.tempoMusic":["la pièce écoute les coups et cale le tempo toute seule","the piece listens to the hits and locks the tempo on its own"],"ui.tempoBeat":["le temps bat ici","the beat blinks here"],"ui.openPanel":["Ouvrir les réglages","Open the settings"],"ui.closePanel":["Replier les réglages","Collapse the settings"],"grp.forme":["forme","shape"],"grp.tenue":["tenue","hold"],"grp.grains":["grains","grains"],"grp.temps":["temps","time"],"grp.teinte":["teintes","tints"],"grp.degrade":["dégradé","gradient"],"grp.fond":["fond","field"],"grp.lumiere":["lumière","light"],"grp.espace":["espace","space"],"hint.teinte":["une teinte : la couleur de la poussière, de son fond à sa lumière","a tint: the dust's color, from its ground to its light"],"hint.scenes":["une scène change tout : matière, temps, teinte","a scene changes everything: matter, time, tint"],"hint.save":["enregistrer l'état complet dans un fichier local","save the full state to a local file"],"hint.load":["charger une scène depuis un fichier","load a scene from a file"],"hint.slotA":["capturer l'état courant dans A","capture the current state into A"],"hint.slotB":["capturer l'état courant dans B","capture the current state into B"],"hint.xfadeFlow":["capturer → A, changer, capturer → B, puis morpher","capture → A, change things, capture → B, then morph"],"hint.png":["une image PNG, enregistrée localement","a PNG image, saved locally"],"hint.rec":["une vidéo webm, enregistrée localement","a webm video, saved locally"],"hint.fullscreen":["le panneau et le curseur s'effacent tout seuls","the panel and cursor fade away on their own"],"hint.gradient":["le dégradé de la poussière, 2 à 5 couleurs","the dust's gradient, 2 to 5 colors"],"fam.fond":["fond","field"],"fam.volume":["volumes","volumes"],"fam.forme":["formes","shapes"],"fam.math":["math","math"],"fam.fractale":["fractales","fractals"],"fam.ondes":["ondes","waves"],"fam.texte":["texte","text"],"fam.camera":["caméra","camera"],"fam.multi":["multi","multi"],"fam.image":["image","image"],"var.sphere":["sphère","sphere"],"var.cube":["cube","cube"],"var.cone":["cône","cone"],"var.tore":["tore","torus"],"var.cercle":["cercle","circle"],"var.anneau":["anneau","ring"],"var.carre":["carré","square"],"var.croix":["croix","cross"],"var.spirale":["spirale","spiral"],"var.etoile":["étoile","star"],"var.lissajous":["lissajous","lissajous"],"var.attracteur":["attracteur","attractor"],"var.chladni":["chladni","chladni"],"var.arbre":["arbre","tree"],"var.julia":["julia","julia"],"var.sinus":["sinus","sine"],"var.triangle":["triangle","triangle"],"var.melange":["mélange","blend"],"var.gelee":["image gelée","frozen image"],"var.silhouette":["silhouette","silhouette"],"teinte.cendre":["Cendre","Ash"],"teinte.braise":["Braise","Ember"],"teinte.givre":["Givre","Frost"],"teinte.cuivre":["Cuivre","Copper"],"teinte.phosphore":["Phosphore","Phosphor"],"teinte.papier":["Papier","Paper"],"scene.veillee":["Veillée","Vigil"],"scene.givre-matin":["Givre du matin","Morning frost"],"scene.forge":["Forge","Forge"],"scene.maree":["Marée","Tide"],"scene.transe":["Transe","Trance"],"scene.encre":["Encre","Ink"],"scene.pulsar":["Pulsar","Pulsar"],"scene.canopee":["Canopée","Canopy"],"scene.eclats":["Éclats","Shards"],"st.camOff":["sans caméra","no camera"],"st.micOff":["sans micro","no microphone"],"st.camRefused":["caméra refusée, mode audio seul","camera refused, audio only"],"st.micRefused":["micro refusé, matière libre, non réactive","microphone refused, free, non-reactive matter"],"st.badPreset":["scène illisible","unreadable scene"],"st.captureFail":["capture impossible","capture failed"],"st.camInactive":["caméra inactive, silhouette indisponible","camera off, silhouette unavailable"],"st.noSilhouette":["silhouette introuvable, rien devant la caméra ?","no silhouette found, nothing in front of the camera?"],"st.emptyText":["texte vide, rien à cristalliser","empty text, nothing to crystallize"],"st.dropImage":["déposer une image sur la scène, ou passer par image…","drop an image on the stage, or use image…"],"st.badImage":["image sans matière exploitable","image with nothing usable"],"st.unreadableImage":["image illisible","unreadable image"],"overlay.intro":["Poussière de lumière pilotée par le mouvement et le son. La caméra n'est jamais affichée : seul son mouvement souffle sur les particules. La musique anime la matière, le corps la sculpte. Tout reste local, rien n'est enregistré ni envoyé.","Dust of light driven by movement and sound. The camera is never shown: only its motion blows on the particles. Music animates the matter, the body sculpts it. Everything stays local, nothing is recorded or sent."],"overlay.startFull":["Activer caméra + micro","Enable camera + microphone"],"overlay.startAudio":["Micro seul","Microphone only"],"overlay.drop":["déposer l'image, tout reste local","drop the image, everything stays local"],"aide.key.f":["plein écran","fullscreen"],"aide.key.c":["caméra brute, hors Démo","raw camera, outside Demo"],"aide.key.x":["chaos","chaos"],"aide.key.z":["annule le dernier geste","undoes the last gesture"],"aide.key.r":["reset","reset"],"aide.key.p":["image PNG","PNG image"],"aide.key.v":["vidéo webm","webm video"],"aide.key.space":["gèle le temps","freezes time"],"aide.key.esc":["ouvre ou ferme le panneau","opens or closes the panel"],"aide.kspace":["Espace","Space"],"aide.kesc":["Échap","Esc"],"aide.ndiTitle":["NDI, capture, OBS","NDI, capture, OBS"],"aide.ndi":[`Une caméra NDI ou un flux OBS peut jouer ici : installer <a href="https://ndi.video/tools/" target="_blank" rel="noopener">NDI Tools</a> (Windows), lancer l'outil <b>Webcam Input</b>, choisir la source, elle apparaît alors comme une webcam que la pièce peut ouvrir. Une carte de capture HDMI se présente déjà comme une webcam, rien à faire.`,'An NDI camera or an OBS feed can play here: install <a href="https://ndi.video/tools/" target="_blank" rel="noopener">NDI Tools</a> (Windows), run the <b>Webcam Input</b> tool, pick the source, it then shows up as a webcam the piece can open. An HDMI capture card already shows up as a webcam, nothing to do.']};function p(t){const e=Ad[t];return e?e[gs==="fr"?0:1]:t}const hc=[0,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],mc=[0,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],xi=new Uint8Array(512),Ua=new Uint8Array(256);{let t=1;for(let e=0;e<255;e++)xi[e]=t,Ua[t]=e,t<<=1,t&256&&(t^=285);for(let e=255;e<512;e++)xi[e]=xi[e-255]}const pc=(t,e)=>t===0||e===0?0:xi[Ua[t]+Ua[e]];function Ld(t){let e=new Uint8Array([1]);for(let n=0;n<t;n++){const r=new Uint8Array(e.length+1),i=xi[n];for(let a=0;a<e.length;a++)r[a]^=e[a],r[a+1]^=pc(e[a],i);e=r}return e}function Pd(t,e){const n=e.length-1,r=new Uint8Array(n);for(let i=0;i<t.length;i++){const a=t[i]^r[0];r.copyWithin(0,1),r[n-1]=0;for(let o=0;o<n;o++)r[o]^=pc(e[o+1],a)}return r}function Fd(t){let e=(16*t+128)*t+64;if(t>=2){const n=Math.floor(t/7)+2;e-=(25*n-10)*n-55,t>=7&&(e-=36)}return e}const gc=t=>Math.floor(Fd(t)/8),bc=t=>gc(t)-hc[t]*mc[t];function $d(t){if(t===1)return[];const e=Math.floor(t/7)+2,n=t*4+17,r=Math.floor((t*8+e*3+5)/(e*4-4))*2,i=[6];for(let a=n-7;i.length<e;a-=r)i.splice(1,0,a);return i}class Dd{constructor(){B(this,"bits",[])}push(e,n){for(let r=n-1;r>=0;r--)this.bits.push(e>>>r&1)}}function Rd(t,e){const n=bc(e)*8,r=new Dd;r.push(4,4),r.push(t.length,e>=10?16:8);for(const a of t)r.push(a,8);for(r.push(0,Math.min(4,n-r.bits.length));r.bits.length%8!==0;)r.bits.push(0);for(let a=236;r.bits.length<n;a^=253)r.push(a,8);const i=new Uint8Array(r.bits.length/8);for(let a=0;a<r.bits.length;a++)i[a>>>3]=i[a>>>3]|r.bits[a]<<7-(a&7);return i}function Gd(t,e){const n=mc[e],r=hc[e],i=gc(e),a=n-i%n,o=Math.floor(i/n),c=Ld(r),l=[];for(let f=0,g=0;f<n;f++){const v=o-r+(f<a?0:1),M=t.subarray(g,g+v);g+=v;const k=new Uint8Array(o+1);k.set(M,0),k.set(Pd(M,c),o+1-r),l.push(k)}const d=new Uint8Array(i);let u=0;for(let f=0;f<o+1;f++)for(let g=0;g<n;g++)f===o-r&&g<a||(d[u++]=l[g][f]);return d}const Nd=[(t,e)=>(t+e)%2===0,(t,e)=>e%2===0,t=>t%3===0,(t,e)=>(t+e)%3===0,(t,e)=>(Math.floor(t/3)+Math.floor(e/2))%2===0,(t,e)=>t*e%2+t*e%3===0,(t,e)=>(t*e%2+t*e%3)%2===0,(t,e)=>((t+e)%2+t*e%3)%2===0];class Bd{constructor(e){B(this,"size");B(this,"modules");B(this,"isFunction");this.ver=e,this.size=e*4+17,this.modules=Array.from({length:this.size},()=>new Array(this.size).fill(!1)),this.isFunction=Array.from({length:this.size},()=>new Array(this.size).fill(!1))}setFn(e,n,r){this.modules[n][e]=r,this.isFunction[n][e]=!0}finder(e,n){for(let r=-4;r<=4;r++)for(let i=-4;i<=4;i++){const a=e+i,o=n+r;if(a<0||o<0||a>=this.size||o>=this.size)continue;const c=Math.max(Math.abs(i),Math.abs(r));this.setFn(a,o,c!==2&&c!==4)}}alignment(e,n){for(let r=-2;r<=2;r++)for(let i=-2;i<=2;i++)this.setFn(e+i,n+r,Math.max(Math.abs(i),Math.abs(r))!==1)}drawFunctionPatterns(){const e=this.size;for(let r=0;r<e;r++)this.setFn(6,r,r%2===0),this.setFn(r,6,r%2===0);this.finder(3,3),this.finder(e-4,3),this.finder(3,e-4);const n=$d(this.ver);for(let r=0;r<n.length;r++)for(let i=0;i<n.length;i++)r===0&&i===0||r===0&&i===n.length-1||r===n.length-1&&i===0||this.alignment(n[r],n[i]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){const n=0|e;let r=n;for(let c=0;c<10;c++)r=r<<1^(r>>>9)*1335;const i=(n<<10|r)^21522,a=c=>(i>>>c&1)!==0,o=this.size;for(let c=0;c<=5;c++)this.setFn(8,c,a(c));this.setFn(8,7,a(6)),this.setFn(8,8,a(7)),this.setFn(7,8,a(8));for(let c=9;c<15;c++)this.setFn(14-c,8,a(c));for(let c=0;c<8;c++)this.setFn(o-1-c,8,a(c));for(let c=8;c<15;c++)this.setFn(8,o-15+c,a(c));this.setFn(8,o-8,!0)}drawVersion(){if(this.ver<7)return;let e=this.ver;for(let i=0;i<12;i++)e=e<<1^(e>>>11)*7973;const n=this.ver<<12|e,r=this.size;for(let i=0;i<18;i++){const a=(n>>>i&1)!==0,o=r-11+i%3,c=Math.floor(i/3);this.setFn(o,c,a),this.setFn(c,o,a)}}drawCodewords(e){const n=this.size;let r=0;for(let i=n-1;i>=1;i-=2){i===6&&(i=5);for(let a=0;a<n;a++)for(let o=0;o<2;o++){const c=i-o,d=(i+1&2)===0?n-1-a:a;!this.isFunction[d][c]&&r<e.length*8&&(this.modules[d][c]=(e[r>>>3]>>>7-(r&7)&1)!==0,r++)}}}applyMask(e){const n=Nd[e];for(let r=0;r<this.size;r++)for(let i=0;i<this.size;i++)!this.isFunction[r][i]&&n(i,r)&&(this.modules[r][i]=!this.modules[r][i])}penalty(){const e=this.size,n=this.modules;let r=0;const i=(l,d)=>n[d][l];for(let l=0;l<2;l++){const d=l===0?i:(u,f)=>i(f,u);for(let u=0;u<e;u++){let f=d(0,u),g=1;for(let v=1;v<=e;v++){const M=v<e?d(v,u):!f;if(v<e&&M===f){g++;continue}g>=5&&(r+=3+(g-5)),f=M,g=1}for(let v=0;v+7<=e;v++)if(d(v,u)&&!d(v+1,u)&&d(v+2,u)&&d(v+3,u)&&d(v+4,u)&&!d(v+5,u)&&d(v+6,u)){let M=v>=4;for(let m=1;M&&m<=4;m++)d(v-m,u)&&(M=!1);let k=v+10<e;for(let m=7;k&&m<=10;m++)d(v+m,u)&&(k=!1);(M||k)&&(r+=40)}}}for(let l=0;l+1<e;l++)for(let d=0;d+1<e;d++){const u=i(d,l);u===i(d+1,l)&&u===i(d,l+1)&&u===i(d+1,l+1)&&(r+=3)}let a=0;for(const l of n)for(const d of l)d&&a++;const o=e*e,c=Math.ceil(Math.abs(a*20-o*10)/o)-1;return r+=c*10,r}}function Od(t){const e=new TextEncoder().encode(t);let n=1;for(;n<=40&&!(4+(n>=10?16:8)+e.length*8<=bc(n)*8);n++);if(n>40)throw new Error("QR: contenu trop long pour la version 40.");const r=Gd(Rd(e,n),n),i=new Bd(n);i.drawFunctionPatterns(),i.drawCodewords(r);let a=0,o=1/0;for(let c=0;c<8;c++){i.applyMask(c),i.drawFormatBits(c);const l=i.penalty();l<o&&(o=l,a=c),i.applyMask(c)}return i.applyMask(a),i.drawFormatBits(a),{version:n,mask:a,matrix:i.modules.map(c=>[...c])}}function zd(t){const e=t.length,n=[];for(let r=0;r<e;r++){const i=t[r];for(let a=0;a<e;){if(!i[a]){a++;continue}let o=1;for(;a+o<e&&i[a+o];)o++;n.push(`<rect x="${a}" y="${r}" width="${o}" height="1"/>`),a+=o}}return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${e}" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">`+n.join("")+"</svg>"}const qs=()=>new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");function Ws(t,e){const n=document.createElement("a");n.href=URL.createObjectURL(t),n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),6e4)}const _a=()=>new Promise(t=>requestAnimationFrame(t)),Ud="#161412",di=2;function Vd(t,e){let n;const r=()=>n??(n=Od(e.url));let i;const a=(c,l,d)=>{const u=d*.03;c.save();const f=d*.035;c.font=`${f.toFixed(1)}px Ephesis, system-ui`,c.textBaseline="alphabetic",c.textAlign="left",c.shadowColor="rgba(0, 0, 0, 0.55)",c.shadowBlur=f*.18,c.shadowOffsetY=f*.04,c.fillStyle="rgba(232, 226, 214, 0.75)",c.fillText(e.mark,u,d-u-f*.28);const g=r().matrix,v=g.length,M=d*.11,k=M/(v+di*2),m=l-u-M,S=d-u-M;c.shadowColor="rgba(0, 0, 0, 0.35)",c.shadowBlur=M*.06,c.shadowOffsetY=M*.015,c.fillStyle="rgba(232, 226, 214, 0.9)",c.fillRect(m,S,M,M),c.shadowColor="transparent",c.shadowBlur=0,c.shadowOffsetY=0,c.fillStyle=Ud;for(let C=0;C<v;C++){const G=g[C];for(let L=0;L<v;){if(!G[L]){L++;continue}let D=1;for(;L+D<v&&G[L+D];)D++;const T=Math.round(m+(di+L)*k),O=Math.round(S+(di+C)*k),y=Math.round(m+(di+L+D)*k)-T,E=Math.round(S+(di+C+1)*k)-O;c.fillRect(T,O,Math.max(1,y),Math.max(1,E)),L+=D}}c.restore()},o=async c=>{const l={png:!1,webm:!1},d=T=>{try{c==null||c(T)}catch(O){console.warn("[cinerae] garder: onPhase a levé",O)}},u=t.width,f=t.height;if(!(u>0&&f>0))return console.warn("[cinerae] garder: canvas source vide"),d("done"),l;const g=document.createElement("canvas");g.width=u,g.height=f;const v=g.getContext("2d");if(!v)return console.warn("[cinerae] garder: contexte 2D indisponible"),d("done"),l;const M=document.createElement("canvas");M.width=48,M.height=27;const k=M.getContext("2d",{willReadFrequently:!0}),m=()=>{if(!k)return!1;try{k.drawImage(t,0,0,M.width,M.height);const T=k.getImageData(0,0,M.width,M.height).data;let O=0;for(let y=0;y<T.length;y+=4)O+=T[y]+T[y+1]+T[y+2];return O===0}catch{return!1}},S=()=>{v.clearRect(0,0,u,f),v.drawImage(t,0,0,u,f),a(v,u,f)};d("recording");let C;const G=[];let L=Promise.resolve();try{if(typeof MediaRecorder>"u")throw new Error("MediaRecorder indisponible");const T=g.captureStream(30),O=["video/webm;codecs=vp9","video/webm"].find(E=>MediaRecorder.isTypeSupported(E));C=new MediaRecorder(T,{mimeType:O,videoBitsPerSecond:8e6});const y=C;L=new Promise(E=>{y.onstop=()=>E(),y.onerror=A=>{console.warn("[cinerae] garder: enregistrement en erreur",A),E()}}),y.ondataavailable=E=>{E.data.size>0&&G.push(E.data)},await _a(),S(),y.start(1e3)}catch(T){console.warn("[cinerae] garder: enregistrement impossible",T),C=void 0}const D=Math.max(0,e.loopSeconds)*1e3;if(C){const T=performance.now();for(;;){const O=await _a();if(S(),O-T>=D)break}try{C.state!=="inactive"&&C.stop(),await Promise.race([L,new Promise(O=>setTimeout(O,5e3))])}catch(O){console.warn("[cinerae] garder: arrêt de l'enregistrement",O)}}if(d("saving"),C&&G.length)try{Ws(new Blob(G,{type:"video/webm"}),`cinerae-${qs()}.webm`),l.webm=!0}catch(T){console.warn("[cinerae] garder: téléchargement webm",T)}else C&&console.warn("[cinerae] garder: aucune donnée vidéo produite");try{for(let O=0;O<5;O++){await _a();const y=m();if(S(),!y)break}const T=await new Promise(O=>{try{g.toBlob(y=>O(y),"image/png")}catch(y){console.warn("[cinerae] garder: toBlob",y),O(null)}});T?(Ws(T,`cinerae-${qs()}.png`),l.png=!0):console.warn("[cinerae] garder: PNG vide")}catch(T){console.warn("[cinerae] garder: image finale impossible",T)}return d("done"),l};return{capture(c){return i||(i=o(c).catch(l=>{console.warn("[cinerae] garder: échec",l);try{c==null||c("done")}catch{}return{png:!1,webm:!1}}).finally(()=>{i=void 0}),i)},qrSvg(){return zd(r().matrix)},qrMatrix(){return r().matrix.map(c=>[...c])}}}const he=t=>[parseInt(t.slice(1,3),16)/255,parseInt(t.slice(3,5),16)/255,parseInt(t.slice(5,7),16)/255],Cr=[{name:"cendre",colors:{stops:[he("#ffffff"),he("#ffffff")],bg:he("#050403"),grade:[1,.92,.8],ink:he("#1c1712"),corpsShadow:he("#4a4036"),corpsLight:he("#fff2dd")},blend:0},{name:"braise",colors:{stops:[he("#e63c10"),he("#ff9d3c"),he("#ffe0a8")],bg:he("#070302"),grade:[1,.9,.78],ink:he("#33130a"),corpsShadow:he("#7c2410"),corpsLight:he("#ffe0a8")},blend:0},{name:"givre",colors:{stops:[he("#7fb2ff"),he("#c8e4ff"),he("#f2fbff")],bg:he("#030408"),grade:[.85,.93,1],ink:he("#12203a"),corpsShadow:he("#27406a"),corpsLight:he("#f2fbff")},blend:0},{name:"cuivre",colors:{stops:[he("#a04818"),he("#e08a3c"),he("#ffd9a0")],bg:he("#060403"),grade:[1,.88,.76],ink:he("#2e1a0c"),corpsShadow:he("#5c2f12"),corpsLight:he("#ffd9a0")},blend:0},{name:"phosphore",colors:{stops:[he("#1aff66"),he("#b8ffd0")],bg:he("#020503"),grade:[.82,1,.88],ink:he("#0c2916"),corpsShadow:he("#0e5c2c"),corpsLight:he("#d8ffe6")},blend:0},{name:"papier",colors:{stops:[he("#241f18"),he("#5a4f40")],bg:he("#cfc8ba"),grade:[1,1,1],ink:he("#241f18"),corpsShadow:he("#16130e"),corpsLight:he("#6e6557")},blend:4,light:!0}];function qd(){const t=Cr[0];return{...vc(t),name:t.name}}function vc(t){return{stops:t.colors.stops.map(e=>[...e]),bg:[...t.colors.bg],grade:[...t.colors.grade],ink:[...t.colors.ink],corpsLight:[...t.colors.corpsLight],corpsShadow:[...t.colors.corpsShadow]}}function Va(t,e){Object.assign(t,vc(e)),t.name=e.name}function Wd(t){const[e,n,r]=t.bg;return .2126*e+.7152*n+.0722*r>.5}function js(t,e){const n=t.length;if(n===1)return[...t[0]];const r=Math.min(Math.max(e,0),1)*(n-1),i=Math.min(Math.floor(r),n-2),a=r-i,o=t[i],c=t[i+1];return[o[0]+(c[0]-o[0])*a,o[1]+(c[1]-o[1])*a,o[2]+(c[2]-o[2])*a]}const Gr=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n];function jd(t,e,n){const r=Math.max(t.stops.length,e.stops.length),i=[];for(let a=0;a<r;a++){const o=r>1?a/(r-1):0;i.push(Gr(js(t.stops,o),js(e.stops,o),n))}return{stops:i,bg:Gr(t.bg,e.bg,n),grade:Gr(t.grade,e.grade,n),ink:Gr(t.ink,e.ink,n),corpsLight:Gr(t.corpsLight,e.corpsLight,n),corpsShadow:Gr(t.corpsShadow,e.corpsShadow,n),name:n<.5?t.name:e.name}}function yc(t){return{stops:t.stops.map(e=>[...e]),bg:[...t.bg],grade:[...t.grade],ink:[...t.ink],corpsLight:[...t.corpsLight??[1,1,1]],corpsShadow:[...t.corpsShadow??[.2,.2,.2]],name:t.name}}function Hd(t,e){const n=new Map(t.map(u=>[u.key,u]));let r,i="inactif",a;const o=new Map,c=()=>r?r.inputs.size:0;function l(){if(r)for(const u of r.inputs.values())u.onmidimessage=d}function d(u){const f=u.data;if(!f||f.length<3||(f[0]&240)!==176)return;const v=`${f[0]&15}:${f[1]}`,M=f[2]/127;if(a){o.set(v,a),a=void 0,e.onChange();return}const k=o.get(v),m=k?n.get(k):void 0;if(!m)return;let S=m.min+M*(m.max-m.min);m.step>=1&&(S=Math.round(S/m.step)*m.step),m.set(Math.min(m.max,Math.max(m.min,S))),e.onWrite(m.key,S)}return{get status(){return i==="actif"?`actif · ${c()} entrée(s)`:i},get enabled(){return i==="actif"},get inputs(){return r?[...r.inputs.values()].map(u=>u.name||u.id):[]},get armedKey(){return a},async enable(){if(!r){if(!navigator.requestMIDIAccess){i="indisponible",e.onChange();return}try{r=await navigator.requestMIDIAccess({sysex:!1}),i="actif",l(),r.onstatechange=()=>{l(),e.onChange()}}catch{i="refusé"}e.onChange()}},arm(u){a=a===u?void 0:u,e.onChange()},disarm(){a=void 0},bindingFor(u){for(const[f,g]of o)if(g===u)return`cc ${f.split(":")[1]}`},unbind(u){for(const[f,g]of[...o])g===u&&o.delete(f);e.onChange()},serialize(){return Object.fromEntries(o)},load(u){o.clear();for(const[f,g]of Object.entries(u??{}))n.has(g)&&o.set(f,g);e.onChange()}}}const Kd=["sinus","triangle","scie","carre","aleatoire"],Vi=[.25,.5,1,2,4,8,16],ui=4,Hs=()=>({shape:"sinus",rate:.25,amp:.5,phase:0,sync:!1,useTempo:!1,div:4,target:""});function Yd(t){const e=new Map(t.map(m=>[m.key,m])),n=Array.from({length:ui},Hs),r=[],i=new Map;let a=120;const o=Array.from({length:ui},()=>Math.random()),c=Array.from({length:ui},()=>0),l=Array.from({length:ui},()=>Math.random()*2-1);let d=0;const u=m=>r.filter(S=>S.target===m).length+n.filter(S=>S.target===m).length;function f(m){var S;i.has(m)||i.set(m,((S=e.get(m))==null?void 0:S.get())??0)}function g(m){if(u(m)>0)return;const S=i.get(m);i.delete(m);const C=e.get(m);C&&S!==void 0&&C.set(Math.min(C.max,Math.max(C.min,S)))}function v(m){return m.useTempo?a/60/Math.max(.25,m.div):Math.max(0,m.rate)}function M(m){const S=n[m];if(!S)return 0;const C=(o[m]+S.phase)%1;let G;switch(S.shape){case"sinus":G=Math.sin(C*Math.PI*2);break;case"triangle":G=1-4*Math.abs(C-.5);break;case"scie":G=C*2-1;break;case"carre":G=C<.5?1:-1;break;case"aleatoire":{const L=C*C*(3-2*C);G=c[m]+(l[m]-c[m])*L;break}}return G*S.amp}function k(m,S){if(m.startsWith("lfo")){const C=Number(m.slice(3))-1;return C>=0&&C<n.length?M(C):0}switch(m){case"basses":return Math.min(1,S.bass);case"aigus":return Math.min(1,S.treble);case"transitoires":return Math.min(1,S.transient);case"geste":return Math.min(1,S.gesture);default:return 0}}return{lfos:n,links:r,get tempo(){return a},set tempo(m){a=Math.min(220,Math.max(40,m))},get sourceNames(){return[...n.map((m,S)=>`lfo${S+1}`),"basses","aigus","transitoires","geste"]},setLfoTarget(m,S){const C=n[m];if(!C||S&&!e.has(S))return;const G=C.target;C.target=S,G&&G!==S&&g(G),S&&f(S)},addLink(m,S){if(!e.has(S))return;f(S);const C={source:m,target:S,depth:.3};return r.push(C),C},removeLink(m){const S=r.indexOf(m);S<0||(r.splice(S,1),g(m.target))},retarget(m,S){if(!e.has(S))return;const C=m.target;m.target=S,g(C),f(S)},isModulated(m){return i.has(m)},centerOf(m){return i.get(m)},onAuthored(m,S){i.has(m)&&i.set(m,S)},activeTargets(){return[...i.keys()]},update(m,S){const C=S.transient>.55&&d<=.55;d=S.transient;for(let T=0;T<n.length;T++){const O=n[T];C&&O.sync&&(o[T]=0),o[T]=o[T]+m*v(O),o[T]>=1&&(o[T]=o[T]%1,c[T]=l[T],l[T]=Math.random()*2-1)}const G=new Map;for(let T=0;T<n.length;T++){const O=n[T].target;O&&G.set(O,(G.get(O)??0)+M(T))}for(const T of r)G.set(T.target,(G.get(T.target)??0)+T.depth*k(T.source,S));if(G.size===0)return!1;const L=[...G.keys()].sort((T,O)=>T==="xfade"?-1:O==="xfade"?1:0);let D=!1;for(const T of L){const O=e.get(T);if(!O)continue;f(T);const y=(O.max-O.min)*.5,E=i.get(T)+G.get(T)*y;O.set(Math.min(O.max,Math.max(O.min,E))),O.imprint&&(D=!0)}return D},serialize(){return{lfos:n.map(m=>({...m})),links:r.map(m=>({...m})),tempo:a}},load(m){var S;for(const C of[...i.keys()])i.delete(C);r.length=0,a=Math.min(220,Math.max(40,(m==null?void 0:m.tempo)??120));for(let C=0;C<ui;C++){const G=(S=m==null?void 0:m.lfos)==null?void 0:S[C];n[C]={...Hs(),...G},n[C].target&&!e.has(n[C].target)&&(n[C].target=""),n[C].target&&f(n[C].target),o[C]=Math.random()}for(const C of(m==null?void 0:m.links)??[])e.has(C.target)&&(f(C.target),r.push({source:C.source,target:C.target,depth:C.depth??.3}))}}}const ge=t=>`${Math.round(t*100)} %`,Xd=t=>String(Math.round(t*100)),Ks=t=>t>=999500?`${(t/1e6).toFixed(1).replace(/\.0$/,"")} M`:`${Math.round(t/1e3)} k`,Et=t=>Number(t).toFixed(3).replace(/0+$/,"").replace(/\.$/,""),fi=t=>"#"+t.map(e=>Math.round(Math.min(1,Math.max(0,e))*255).toString(16).padStart(2,"0")).join(""),Ys=t=>[parseInt(t.slice(1,3),16)/255,parseInt(t.slice(3,5),16)/255,parseInt(t.slice(5,7),16)/255],Jd={poussiere:'<circle cx="5" cy="7" r="1"/><circle cx="11" cy="4" r=".7"/><circle cx="17" cy="8" r="1.1"/><circle cx="8" cy="13" r=".8"/><circle cx="15" cy="15" r="1"/><circle cx="20" cy="13" r=".7"/><circle cx="5" cy="19" r=".8"/><circle cx="12" cy="20" r="1.1"/><circle cx="19" cy="20" r=".7"/>',fumee:'<path d="M3 15c3-4 6 2 9-2s6 2 9-2"/><path d="M3 9c3-4 6 2 9-2s6 2 9-2" opacity=".55"/><path d="M5 20c2-2 4 1 7-1" opacity=".35"/>',liquide:'<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/><path d="M9 15a3 3 0 0 0 3 3" opacity=".6"/>',encre:'<path d="M5 12c0-4 3-7 7-6 4 1 7 3 6 7-1 3-4 6-8 5-3 0-5-2-5-6z" fill="currentColor" stroke="none" opacity=".85"/><circle cx="20" cy="19" r="1.3" fill="currentColor" stroke="none"/><circle cx="4" cy="20" r=".8" fill="currentColor" stroke="none"/>',cristal:'<path d="M12 3l7 7-7 11-7-11z"/><path d="M5 10h14M12 3l-3 7 3 11 3-11z" opacity=".6"/>',points:'<g fill="currentColor" stroke="none"><circle cx="6" cy="6" r="1.6"/><circle cx="12" cy="6" r="1.6"/><circle cx="18" cy="6" r="1.6"/><circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/><circle cx="6" cy="18" r="1.6"/><circle cx="12" cy="18" r="1.6"/><circle cx="18" cy="18" r="1.6"/></g>',dither:'<g fill="currentColor" stroke="none"><rect x="4" y="4" width="3" height="3"/><rect x="10" y="4" width="3" height="3"/><rect x="16" y="4" width="3" height="3"/><rect x="7" y="7" width="3" height="3"/><rect x="13" y="7" width="3" height="3"/><rect x="4" y="10" width="3" height="3"/><rect x="16" y="10" width="3" height="3"/><rect x="7" y="13" width="3" height="3"/><rect x="10" y="16" width="3" height="3"/><rect x="4" y="16" width="3" height="3"/><rect x="16" y="16" width="3" height="3"/></g>',lignes:'<path d="M4 5h16M4 9.5h16M4 14h16M4 18.5h16"/>',moire:'<path d="M4 5h16M4 9h16M4 13h16M4 17h16" opacity=".7"/><path d="M5 20L19 4M3 15L13 4M11 20l10-11" opacity=".7"/>',contours:'<ellipse cx="12" cy="12" rx="8.5" ry="7"/><ellipse cx="12" cy="12" rx="5.5" ry="4.3"/><ellipse cx="12" cy="12" rx="2.3" ry="1.8"/>',eclats:'<path d="M4 18l5-12 3 9z"/><path d="M13 5l7 4-5 3z"/><path d="M14 16l6 3-5 2z"/>',"corps-net":'<circle cx="12" cy="7.5" r="3.4" fill="currentColor" stroke="none"/><path d="M4.5 21c1-5 4-7.5 7.5-7.5s6.5 2.5 7.5 7.5z" fill="currentColor" stroke="none"/>',"corps-fondu":'<g fill="currentColor" stroke="none"><circle cx="12" cy="7.5" r="1.3"/><circle cx="9.3" cy="5.8" r="1"/><circle cx="14.6" cy="8.8" r="1"/><circle cx="10.2" cy="10" r=".8"/><circle cx="13.8" cy="4.8" r=".8"/><circle cx="7" cy="18" r="1.2"/><circle cx="12" cy="15.5" r="1.2"/><circle cx="16.5" cy="17.5" r="1.2"/><circle cx="9.5" cy="20.3" r="1"/><circle cx="14.5" cy="20.6" r="1"/><circle cx="5.3" cy="21" r=".8"/><circle cx="19.2" cy="20.8" r=".8"/><circle cx="18.5" cy="12" r=".7"/><circle cx="4.8" cy="13.4" r=".7"/></g>'},Xs=t=>`<svg class="cinerae-ico" viewBox="0 0 24 24" aria-hidden="true">${Jd[t]??""}</svg>`,Qd='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M8 1.5v7M8 8.5 3.2 4.9M8 8.5l4.8-3.6M2.4 8.5h11.2M8 8.5v6"/></svg>',Js=["fumee","liquide","encre","points","dither","lignes","moire","contours","eclats"],Zd={corps:["forme","tenue","geste"],reglages:["grains","temps","teinte","degrade","fond","lumiere","espace","systeme"]},Qs=["regarder","composer","reglages"],eu={regarder:["corps","empreinte","son"],composer:["scenes","modulation"],reglages:["reglages"]},tu=["demo","gestes","garder","pro","liens"],nu=(t,e)=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++){const[r,i]=e[n];if(t<=r){const[a,o]=e[n-1],c=(t-a)/Math.max(1e-6,r-a),l=c*c*(3-2*c);return o+(i-o)*l}}return e[e.length-1][1]},ru=20;function iu(t,e,n){let r="demo",i=!1,a="demo",o=!1,c={camera:!1,mic:!1},l=!1,d="",u="regarder";const f={regarder:"corps",composer:"scenes",reglages:"reglages"},g=()=>r==="pro"&&!i?f[u]:void 0,v={};let M,k=!1;const m=(s,h,b,w,x,I,$,U={})=>({key:s,section:h,min:b,max:w,step:x,get:I,set:$,get label(){return p(`ctl.${s}`)},...U}),S=()=>Js.map((s,h)=>({value:h,label:p(`mat.${s}`)})),C={matiere:.35,eclipse:.65,memoire:.2,maree:.42,prisme:0},G={matiere:{bodyMat:[[0,0],[.35,0],[.66,2],[1,3]],presenceHold:[[0,0],[.35,.6],[.66,.75],[1,1]],elastic:[[0,1],[.35,.6],[1,.15]],presenceShare:[[0,.45],[.35,.7],[1,.85]],presenceTrail:[[0,1],[.35,2.5],[.66,3.5],[1,1.2]],push:[[0,.2],[.35,1],[1,1.4]]},eclipse:{exposure:[[0,.55],[.3,1.1],[.65,1.6],[1,2.7]],compBright:[[0,.38],[.38,1.15],[.65,1],[1,1.5]],halo:[[0,.35],[.38,.9],[.65,0],[1,0]],contrast:[[0,.85],[.3,.45],[.65,0],[1,0]],ashShare:[[0,.33],[.65,.15],[1,.07]],paperGrain:[[0,.65],[.65,0],[1,0]],fondVisible:[[0,.06],[.65,.35],[1,.75]],bodyMargin:[[0,1.9],[.65,1],[1,.4]]},memoire:{trails:[[0,.55],[.2,.9],[1,.985]],memoryGain:[[0,0],[.2,0],[.6,.25],[1,.6]],memorySeconds:[[0,4],[.2,12],[1,45]],sediment:[[0,.1],[.2,.6],[1,1.8]]},maree:{force:[[0,.25],[.42,1.2],[.75,2.7],[1,2.4]],viscosity:[[0,6.8],[.42,2.2],[.75,1.1],[1,.7]],turbulence:[[0,.05],[.42,.55],[.8,1.2],[1,1.95]],size:[[0,3.6],[.42,1.55],[1,1]],breath:[[0,.1],[.42,1],[1,1.95]],filament:[[0,1.6],[.42,1],[1,.15]],timeScale:[[0,.3],[.42,1],[1,1]]},prisme:{compHue:[[0,0],[.5,.35],[1,.85]],colorDriver:[[0,0],[.45,1],[1,1.9]]}},L=(s,h)=>{C[s]=h;const b=G[s];for(const[w,x]of Object.entries(b))le(w,nu(h,x));gn(Object.keys(b))},D=(s,h,b,w={})=>m(s,h,0,1,.005,()=>C[s],x=>L(s,x),{format:Xd,chaos:b,...w}),T=[D("matiere","corps",[.05,.95],{ends:["end.poussiere","end.fumee","end.encre","end.cristal"],icons:["poussiere","fumee","encre","cristal"],group:"forme"}),D("eclipse","reglages",[.15,.85],{ends:["end.nuit","end.jour"],group:"lumiere"}),D("memoire","reglages",[0,.8],{ends:["end.instantane","end.sediment"],group:"temps"}),D("maree","corps",[.1,.95],{group:"geste"}),D("prisme","reglages",[0,.9],{group:"teinte"}),m("miroir","reglages",0,8,1,()=>{const s=e.tuning.symMode;return s>=4?Math.max(3,e.tuning.symN):s>3?2+(s-3):s>1?1+(s-1)/2:s},s=>{s<=1?e.tuning.symMode=s:s<=2?e.tuning.symMode=1+(s-1)*2:s<=3?(e.tuning.symMode=3+(s-2),e.tuning.symN=3):(e.tuning.symMode=4,e.tuning.symN=Math.min(12,s))},{chaos:[0,8],chaosSnap:!0,group:"espace",ends:["end.aucun","end.axes8"],format:s=>s<.5?p("val.mirNone"):`${Math.round(s)} ${Math.round(s)>1?p("val.axes"):p("val.axe")}`}),m("symMode","reglages",0,4,.01,()=>e.tuning.symMode,s=>e.tuning.symMode=s,{hidden:!0}),m("symN","reglages",3,12,.01,()=>e.tuning.symN,s=>e.tuning.symN=s,{hidden:!0}),m("presenceShare","corps",.1,1,.01,()=>e.tuning.presenceShare,s=>e.tuning.presenceShare=s,{format:ge,chaos:[.35,1],group:"forme"}),m("bodyMat","corps",0,8,1,()=>e.tuning.bodyMat,s=>{e.tuning.bodyMat=s,e.tuning.matBlend=0},{discrete:!0,options:S,chaos:[0,8],chaosSnap:!0,group:"forme"}),m("corpsNet","corps",0,1,.01,()=>e.tuning.corpsNet,s=>e.tuning.corpsNet=s,{format:ge,chaos:[.25,.7],group:"forme",ends:["end.fondu","end.net"],icons:["corps-fondu","corps-net"]}),m("eclatsHue","corps",0,1,.01,()=>e.tuning.eclatsHue,s=>e.tuning.eclatsHue=s,{format:ge,chaos:[.4,1],group:"forme",visible:()=>{const s=e.tuning;return[s.bodyMat,s.fondMat,s.bodyMatA,s.bodyMatB,s.fondMatA,s.fondMatB].some(h=>h>7.5)}}),m("presenceSize","corps",.6,3,.05,()=>e.tuning.presenceSize,s=>e.tuning.presenceSize=s,{format:s=>`×${Et(s)}`,chaos:[.8,2.4],group:"forme"}),m("presenceHold","corps",0,1,.01,()=>e.tuning.presenceHold,s=>e.tuning.presenceHold=s,{format:s=>s<.05?p("val.holdFree"):s<.4?p("val.holdSoft"):s<.8?p("val.holdElastic"):p("val.holdRigid"),chaos:[.2,1],group:"tenue"}),m("elastic","corps",0,1,.01,()=>e.tuning.elastic,s=>e.tuning.elastic=s,{format:ge,chaos:[.2,1],group:"tenue"}),m("presenceTrail","corps",0,5,.1,()=>e.tuning.presenceTrail,s=>e.tuning.presenceTrail=s,{format:s=>`${Et(s)} s`,chaos:[.5,4],group:"tenue"}),m("presenceSense","corps",0,1,.01,()=>e.behavior.presenceSense,s=>e.behavior.presenceSense=s,{format:ge,group:"tenue"}),m("push","corps",0,2,.05,()=>e.tuning.push,s=>e.tuning.push=s,{format:s=>ge(s/2),chaos:[.3,1.8],group:"geste"}),m("gesture","corps",.3,3,.05,()=>e.tuning.gestureGain,s=>e.tuning.gestureGain=s,{format:s=>`×${Et(s)}`,group:"geste"}),m("bodyMargin","corps",0,2,.05,()=>e.tuning.bodyMargin,s=>e.tuning.bodyMargin=s,{format:s=>ge(s/2),chaos:[.3,1.6],group:"geste"}),m("comet","corps",0,2,.05,()=>e.tuning.cometGain,s=>e.tuning.cometGain=s,{format:s=>ge(s/2),chaos:[.4,1.6],group:"geste"}),m("force","corps",0,3,.05,()=>e.tuning.force,s=>e.tuning.force=s,{chaos:[.6,2.6],group:"geste"}),m("viscosity","corps",0,8,.1,()=>e.tuning.viscosity,s=>e.tuning.viscosity=s,{chaos:[.8,5.5],group:"geste"}),m("mirror","camera",0,1,1,()=>e.tuning.mirror,s=>e.tuning.mirror=s,{hidden:!0}),m("bassGain","son",0,2,.05,()=>e.audio.bassGain,s=>e.audio.bassGain=s,{format:s=>ge(s/2)}),m("trebleGain","son",0,2,.05,()=>e.audio.trebleGain,s=>e.audio.trebleGain=s,{format:s=>ge(s/2)}),m("transientGain","son",0,2,.05,()=>e.audio.transientGain,s=>e.audio.transientGain=s,{format:s=>ge(s/2)}),m("soundFx","son",0,2,.05,()=>e.tuning.soundFx,s=>e.tuning.soundFx=s,{format:s=>ge(s/2),chaos:[.5,1.8]}),m("voiceEase","son",0,1,.01,()=>e.tuning.voiceEase,s=>e.tuning.voiceEase=s,{format:ge}),m("cymatic","son",0,2,.05,()=>e.tuning.cymGain,s=>e.tuning.cymGain=s,{format:s=>ge(s/2)}),m("ember","son",0,2,.05,()=>e.tuning.emberGain,s=>e.tuning.emberGain=s,{format:s=>ge(s/2),chaos:[.4,1.6]}),m("tonal","son",.5,.95,.01,()=>e.audio.tonalThreshold,s=>e.audio.tonalThreshold=s),m("silence","son",.001,.15,.001,()=>e.audio.silenceThreshold,s=>e.audio.silenceThreshold=s),m("count","reglages",1e4,1e6,1e4,()=>e.tuning.count,s=>e.tuning.count=s,{format:Ks,group:"grains"}),m("countCap","reglages",4e5,1e6,5e4,()=>e.quality.cap,s=>e.quality.cap=s,{format:Ks,group:"grains"}),m("size","reglages",.8,5,.1,()=>e.tuning.pointSize,s=>e.tuning.pointSize=s,{format:s=>`${Et(s)} px`,group:"grains"}),m("turbulence","reglages",0,2,.05,()=>e.tuning.turbulence,s=>e.tuning.turbulence=s,{format:s=>ge(s/2),chaos:[.3,1.5],group:"grains"}),m("breath","reglages",0,2,.05,()=>e.tuning.gustStrength,s=>e.tuning.gustStrength=s,{format:s=>ge(s/2),chaos:[.3,1.8],group:"grains"}),m("filament","reglages",0,2,.05,()=>e.tuning.filament,s=>e.tuning.filament=s,{chaos:[0,2],group:"grains"}),m("ashShare","reglages",.05,.35,.01,()=>e.tuning.ashShare,s=>e.tuning.ashShare=s,{format:ge,group:"grains"}),m("sediment","reglages",0,2,.05,()=>e.tuning.sediment,s=>e.tuning.sediment=s,{group:"grains"}),m("lifeCycle","reglages",15,120,1,()=>e.tuning.lifeSeconds,s=>e.tuning.lifeSeconds=s,{format:s=>`${Math.round(s)} s`,group:"grains"}),m("timeScale","reglages",-1,1,.01,()=>e.tuning.timeScale,s=>e.tuning.timeScale=s,{group:"temps",format:s=>Math.abs(s)<.02?p("val.timeFrozen"):s<0?`${p("val.timeRewind")} ×${Et(-s)}`:s>.95?p("val.timeNormal"):`${p("val.timeSlow")} ×${Et(s)}`}),m("trails","reglages",.4,.995,.005,()=>e.tuning.trailDecay,s=>e.tuning.trailDecay=s,{format:s=>ge((s-.4)/.595),chaos:[.7,.95],group:"temps"}),m("memoryGain","reglages",0,1,.01,()=>e.tuning.memoryGain,s=>e.tuning.memoryGain=s,{format:ge,reveals:!0,chaos:[0,.5],group:"temps"}),m("memorySeconds","reglages",2,60,1,()=>e.tuning.memorySeconds,s=>e.tuning.memorySeconds=s,{format:s=>`${Math.round(s)} s`,visible:()=>e.tuning.memoryGain>.001,group:"temps"}),m("silenceDelay","scenes",5,120,1,()=>e.behavior.silenceDelay,s=>e.behavior.silenceDelay=s,{format:s=>`${Math.round(s)} s`}),m("compHue","reglages",0,1,.005,()=>e.tuning.compHue,s=>e.tuning.compHue=s,{format:s=>`${Math.round(s*360)}°`,chaos:[0,1],group:"teinte"}),m("colorDriver","reglages",0,3,1,()=>e.tuning.colorDriver,s=>e.tuning.colorDriver=s,{discrete:!0,chaos:[0,3],chaosSnap:!0,group:"teinte",options:()=>[{value:0,label:p("opt.driverAge")},{value:1,label:p("opt.driverSpeed")},{value:2,label:p("opt.driverDensity")},{value:3,label:p("opt.driverDepth")}]}),m("blendMode","reglages",0,4,1,()=>e.tuning.blendMode,s=>e.tuning.blendMode=s,{discrete:!0,chaos:[0,3],chaosSnap:!0,group:"teinte",options:()=>[{value:0,label:p("opt.blendAdd")},{value:1,label:p("opt.blendScreen")},{value:2,label:p("opt.blendSoft")},{value:3,label:p("opt.blendDodge")},{value:4,label:p("opt.blendPaper")}]}),m("fondMat","reglages",0,8,1,()=>e.tuning.fondMat,s=>{e.tuning.fondMat=s,e.tuning.matBlend=0},{discrete:!0,options:S,chaos:[0,8],chaosSnap:!0,group:"fond"}),m("fondVisible","reglages",0,1,.01,()=>e.tuning.fondVisible,s=>e.tuning.fondVisible=s,{format:ge,chaos:[.15,.8],group:"fond"}),m("fondReact","reglages",0,2,.05,()=>e.tuning.fondReact,s=>e.tuning.fondReact=s,{format:s=>ge(s/2),chaos:[.4,1.6],group:"fond"}),m("ghost","camera",0,.35,.005,()=>e.tuning.ghost,s=>e.tuning.ghost=s,{format:s=>ge(s/.35)}),m("rawCam","camera",0,1,1,()=>e.tuning.rawCam,s=>e.tuning.rawCam=s,{transient:!0,hidden:!0}),m("bgLearn","camera",0,1,1,()=>e.tuning.bgLearn,s=>e.tuning.bgLearn=s,{transient:!0,hidden:!0}),m("halo","reglages",0,1,.01,()=>e.tuning.halo,s=>e.tuning.halo=s,{format:ge,chaos:[0,.5],group:"lumiere"}),m("compBright","reglages",.25,2,.01,()=>e.tuning.compBright,s=>e.tuning.compBright=s,{format:s=>`×${Et(s)}`,chaos:[.6,1.5],group:"lumiere"}),m("contrast","reglages",0,1,.01,()=>e.tuning.contrast,s=>e.tuning.contrast=s,{format:ge,chaos:[0,.7],group:"lumiere"}),m("paperGrain","reglages",0,1,.01,()=>e.tuning.paperGrain,s=>e.tuning.paperGrain=s,{format:ge,group:"lumiere"}),m("strobe","reglages",0,1,.01,()=>e.tuning.strobe,s=>e.tuning.strobe=s,{format:ge,chaos:[0,.3],group:"lumiere"}),m("fringe","reglages",0,1,.01,()=>e.tuning.fringeTint,s=>e.tuning.fringeTint=s,{format:s=>s<.4?p("val.warm"):s>.6?p("val.cool"):p("val.neutral"),group:"lumiere"}),m("exposure","reglages",.5,3,.05,()=>e.tuning.exposure,s=>e.tuning.exposure=s,{group:"lumiere"}),m("depthAmount","reglages",0,1,.01,()=>e.tuning.depthAmount,s=>e.tuning.depthAmount=s,{format:ge,reveals:!0,chaos:[0,.8],group:"espace"}),m("focusLayer","reglages",0,2,1,()=>e.tuning.focusLayer,s=>e.tuning.focusLayer=s,{discrete:!0,visible:()=>e.tuning.depthAmount>.001,group:"espace",options:()=>[{value:0,label:p("opt.layerFar")},{value:1,label:p("opt.layerMid")},{value:2,label:p("opt.layerNear")}]}),m("dofBlur","reglages",0,1,.01,()=>e.tuning.dofBlur,s=>e.tuning.dofBlur=s,{format:ge,visible:()=>e.tuning.depthAmount>.001,group:"espace"}),m("compZoom","reglages",.6,1.8,.01,()=>e.tuning.compZoom,s=>e.tuning.compZoom=s,{format:s=>`×${Et(s)}`,chaos:[.85,1.4],group:"espace"}),m("compRot","reglages",-3.1416,3.1416,.01,()=>e.tuning.compRot,s=>e.tuning.compRot=s,{format:s=>`${Math.round(s*180/Math.PI)}°`,chaos:[-.8,.8],group:"espace"}),m("xfade","scenes",0,1,.005,()=>n.getXfade(),s=>n.onCrossfade(s),{format:ge,reveals:!0,transient:!0}),m("bodyMatA","scenes",0,8,.01,()=>e.tuning.bodyMatA,s=>e.tuning.bodyMatA=s,{transient:!0,hidden:!0}),m("bodyMatB","scenes",0,8,.01,()=>e.tuning.bodyMatB,s=>e.tuning.bodyMatB=s,{transient:!0,hidden:!0}),m("fondMatA","scenes",0,8,.01,()=>e.tuning.fondMatA,s=>e.tuning.fondMatA=s,{transient:!0,hidden:!0}),m("fondMatB","scenes",0,8,.01,()=>e.tuning.fondMatB,s=>e.tuning.fondMatB=s,{transient:!0,hidden:!0}),m("matBlend","scenes",0,1,.001,()=>e.tuning.matBlend,s=>e.tuning.matBlend=s,{transient:!0,hidden:!0}),m("balance","empreinte",0,1,.01,()=>e.tuning.balance,s=>e.tuning.balance=s,{format:ge,chaos:[.15,.85],ends:["ui.balL","ui.balR"]}),m("impMode","empreinte",0,2,.01,()=>e.tuning.impMode,s=>e.tuning.impMode=s,{chaos:[0,2],ends:["ui.ouL","ui.ouR"],format:s=>s<.25?p("val.ouCorps"):s>1.75?p("val.ouPartout"):Math.abs(s-1)<.25?p("val.ouMix"):ge(s/2)}),m("impX","empreinte",-.4,.4,.005,()=>e.tuning.impX,s=>e.tuning.impX=s,{format:s=>ge((s+.4)/.8),chaos:[-.22,.22]}),m("impY","empreinte",-.35,.35,.005,()=>e.tuning.impY,s=>e.tuning.impY=s,{format:s=>ge((s+.35)/.7),chaos:[-.18,.18]}),m("impRot","empreinte",-3.1416,3.1416,.01,()=>e.tuning.impRot,s=>e.tuning.impRot=s,{format:s=>`${Math.round(s*180/Math.PI)}°`,chaos:[-1.6,1.6]}),m("impScale","empreinte",.35,2.4,.01,()=>e.tuning.impScale,s=>e.tuning.impScale=s,{format:s=>`×${Et(s)}`,chaos:[.6,1.9]}),m("tempo","son",40,220,1,()=>{var s;return((s=n.getMod())==null?void 0:s.tempo)??120},s=>{const h=n.getMod();h&&(h.tempo=s)},{format:s=>`${Math.round(s)} bpm`,hidden:!0}),m("waveFreq","empreinte",.5,8,.1,()=>e.imprint.wave.freq,s=>e.imprint.wave.freq=s,{visible:()=>e.imprint.family==="ondes",imprint:!0}),m("waveAmp","empreinte",.02,.25,.005,()=>e.imprint.wave.amp,s=>e.imprint.wave.amp=s,{visible:()=>e.imprint.family==="ondes",imprint:!0}),m("waveThick","empreinte",.001,.02,.001,()=>e.imprint.wave.thickness,s=>e.imprint.wave.thickness=s,{visible:()=>e.imprint.family==="ondes",imprint:!0}),m("waveCount","empreinte",1,7,1,()=>e.imprint.wave.waves,s=>e.imprint.wave.waves=s,{visible:()=>e.imprint.family==="ondes",imprint:!0,format:s=>String(Math.round(s))}),m("waveDrift","empreinte",0,2,.05,()=>e.imprint.wave.drift,s=>e.imprint.wave.drift=s,{visible:()=>e.imprint.family==="ondes",imprint:!0}),m("multiN","empreinte",2,9,1,()=>e.imprint.multi.n,s=>e.imprint.multi.n=s,{visible:()=>e.imprint.family==="multi",imprint:!0,format:s=>String(Math.round(s))}),m("multiSize","empreinte",.08,.4,.01,()=>e.imprint.multi.size,s=>e.imprint.multi.size=s,{visible:()=>e.imprint.family==="multi",imprint:!0}),m("spin","empreinte",0,2,.05,()=>e.imprint.spin,s=>e.imprint.spin=s,{visible:()=>e.imprint.family==="volume",imprint:!0}),m("lissaA","empreinte",1,7,1,()=>e.imprint.lissa.a,s=>e.imprint.lissa.a=s,{visible:()=>e.imprint.family==="math"&&e.imprint.variant==="lissajous",imprint:!0,format:s=>String(Math.round(s))}),m("lissaB","empreinte",1,7,1,()=>e.imprint.lissa.b,s=>e.imprint.lissa.b=s,{visible:()=>e.imprint.family==="math"&&e.imprint.variant==="lissajous",imprint:!0,format:s=>String(Math.round(s))})],O=new Map(T.map(s=>[s.key,s])),y=s=>O.get(s),E=new Map(T.map(s=>[s,s.get()])),A=new Map(T.map(s=>[s.key,s.get()])),R=document.createElement("aside");R.className="cinerae-panel",R.setAttribute("aria-label","Cineræ"),t.appendChild(R);const j=document.createElement("button");j.type="button",j.className="cinerae-edge",j.innerHTML='<span class="cinerae-grip-bar" aria-hidden="true"></span>',t.appendChild(j);const Z=document.createElement("button");Z.type="button",Z.className="cinerae-grip",Z.innerHTML='<span class="cinerae-grip-bar" aria-hidden="true"></span>',R.appendChild(Z);const ee=document.createElement("header");ee.className="cinerae-head",R.appendChild(ee);const ue=document.createElement("button");ue.type="button",ue.className="cinerae-demo",ue.addEventListener("click",()=>{r=r==="demo"?"pro":"demo",i=!1,en=void 0,r!=="pro"&&e.tuning.rawCam>.5&&le("rawCam",0),n.onInteraction(),te()}),ee.appendChild(ue);const q=document.createElement("span");q.className="cinerae-grow";const Ne=document.createElement("span");Ne.className="cinerae-mono",Ne.setAttribute("aria-hidden","true"),Ne.textContent="cineræ",q.appendChild(Ne),ee.appendChild(q);const z=document.createElement("button");z.type="button",z.className="cinerae-help",z.addEventListener("click",()=>{i=!i,en=void 0,n.onInteraction(),te()}),ee.appendChild(z);const be=document.createElement("div");be.className="cinerae-lang",be.setAttribute("role","group"),t.appendChild(be);const H=["fr","en"].map(s=>{const h=document.createElement("button");return h.type="button",h.lang=s,h.textContent=s.toUpperCase(),h.addEventListener("click",()=>{li()!==s&&(Re(s),n.onInteraction())}),be.appendChild(h),h}),Re=s=>{Id(s),en=void 0,n.onLang(),te()},mt=()=>{be.setAttribute("aria-label",`${p("ui.langFr")} / ${p("ui.langEn")}`),H.forEach((s,h)=>{const b=h===0?"fr":"en";s.setAttribute("aria-pressed",String(li()===b)),s.setAttribute("aria-label",p(b==="fr"?"ui.langFr":"ui.langEn"))})},dt=document.createElement("div");dt.className="cinerae-dock",R.appendChild(dt);const pt=s=>{const h=document.createElement("div");h.className="cinerae-picker",h.dataset.kind=s;const b=document.createElement("button");b.type="button",b.className="cinerae-device",b.setAttribute("aria-haspopup","dialog"),b.setAttribute("aria-expanded","false"),b.innerHTML='<span class="cinerae-dot" aria-hidden="true"></span><span class="cinerae-device-txt"><span class="cinerae-device-kind"></span><span class="cinerae-device-name"></span></span>';const w=document.createElement("div");return w.className="cinerae-picker-list",w.setAttribute("role","dialog"),w.hidden=!0,h.append(b,w),dt.appendChild(h),b.addEventListener("click",()=>{n.onInteraction(),ln(M===s?void 0:s)}),{kind:s,chip:b,list:w,kindEl:b.querySelector(".cinerae-device-kind"),nameEl:b.querySelector(".cinerae-device-name")}},Qt={camera:pt("camera"),mic:pt("mic"),midi:pt("midi")},Be=document.createElement("button");Be.type="button",Be.className="cinerae-device-more",Be.textContent="···",Be.addEventListener("click",()=>{n.onInteraction(),k=!k,sr()}),dt.appendChild(Be);const rt=document.createElement("div");rt.className="cinerae-advanced",rt.hidden=!0,R.appendChild(rt);const It=document.createElement("nav");It.className="cinerae-tabs1",It.setAttribute("role","tablist"),R.appendChild(It);const xt=Qs.map(s=>{const h=document.createElement("button");return h.type="button",h.setAttribute("role","tab"),h.addEventListener("click",()=>{u!==s&&(u=s,n.onInteraction(),te())}),It.appendChild(h),h}),gt=document.createElement("div");gt.className="cinerae-body",R.appendChild(gt);const Dt=document.createElement("div");Dt.className="cinerae-sliders";const bt=document.createElement("div");bt.className="cinerae-pro";const Rt=document.createElement("div");Rt.className="cinerae-aide",gt.append(Dt,bt,Rt);const Zt=document.createElement("div");Zt.className="cinerae-info",Zt.setAttribute("aria-live","polite"),R.appendChild(Zt);let en;const ne=(s,h)=>{Zt.replaceChildren();const b=document.createElement("b");b.textContent=s,Zt.append(b,`${li()==="fr"?" : ":": "}${h}`)},fe=(s,h)=>{en={label:s,text:h},ne(s,h)},Q=(s,h,b)=>{b&&(s.dataset.hintLabel=h,s.dataset.hintText=b)},Ie=s=>{var b;const h=(b=s.target)==null?void 0:b.closest("[data-hint-text]");h&&fe(h.dataset.hintLabel??"",h.dataset.hintText??"")};R.addEventListener("pointerover",Ie),R.addEventListener("pointerdown",Ie),R.addEventListener("focusin",Ie);const Ze=()=>{en?ne(en.label,en.text):r==="demo"&&!i?ne(p("ctl.matiere"),p("hint.matiere")):Zt.textContent=p("ui.infoIdle")},_e=document.createElement("footer");_e.className="cinerae-foot",R.appendChild(_e);const Le=document.createElement("div");Le.className="cinerae-actions",_e.appendChild(Le);const le=(s,h)=>{var w;const b=O.get(s);b&&(b.set(Math.min(b.max,Math.max(b.min,h))),(w=n.getMod())==null||w.onAuthored(s,h))},Ve=[],Oe=()=>{tn.disabled=Ve.length===0},Ee=()=>({values:T.filter(s=>!s.transient).map(s=>[s,s.get()]),colors:yc(e.colors),imprint:{family:e.imprint.family,variant:e.imprint.variant}}),Ce=(s=Ee())=>{Ve.push(s),Ve.length>ru&&Ve.shift(),Oe()},fn=()=>{n.onInteraction(),Ce(),n.onChaos();const s=[];for(const h of T){if(!h.chaos||h.transient)continue;const b=Math.max(h.min,h.chaos[0]),w=Math.min(h.max,h.chaos[1]);let x=b+Math.random()*(w-b);h.chaosSnap&&(x=Math.round(x)),s.push({def:h,to:x})}if(wt(s),Math.random()<1/3){const h=Cr[Math.random()*Cr.length|0];n.onPaletteSelect(h.name)}Oe(),window.setTimeout(()=>te(),600)},hn=()=>{const s=Ve.pop();s&&(n.onInteraction(),wt(s.values.map(([h,b])=>({def:h,to:b}))),e.colors.stops=s.colors.stops.map(h=>[...h]),e.colors.bg=[...s.colors.bg],e.colors.grade=[...s.colors.grade],e.colors.ink=[...s.colors.ink],e.colors.corpsLight=[...s.colors.corpsLight],e.colors.corpsShadow=[...s.colors.corpsShadow],e.colors.name=s.colors.name,(s.imprint.family!==e.imprint.family||s.imprint.variant!==e.imprint.variant)&&n.onImprintSelect(s.imprint.family,s.imprint.variant),Oe(),window.setTimeout(()=>te(),600))},At=()=>{n.onInteraction(),n.onReset(),d="",te(),wt(T.filter(s=>!s.transient).map(s=>({def:s,to:E.get(s)})))},Mt=(s,h,b="")=>{const w=document.createElement("button");return w.type="button",w.className=`cinerae-btn-row ${b}`.trim(),w.textContent=s,w.addEventListener("click",h),w},et=Mt("",fn),tn=Mt("↶",hn,"cinerae-undo"),Gt=Mt("",()=>{n.onInteraction(),n.onKeep()}),ut=Mt("",At,"cinerae-reset"),Nt=Mt("",()=>{n.onInteraction(),mn()},"cinerae-voir");Le.append(et,tn,ut,Nt,Gt),Oe();const mn=()=>r!=="pro"?!1:(le("rawCam",e.tuning.rawCam>.5?0:1),_(),!0);let Sn=[],Bt=[],St;const Lt=()=>{if(!(St!=null&&St.isConnected))return;const s=Math.round(Math.min(8,Math.max(0,e.tuning.bodyMat)));St.querySelectorAll("button").forEach((h,b)=>{h.setAttribute("aria-pressed",String(b===s))})},kn=s=>{const h=b=>!s||(Array.isArray(s)?s.includes(b):s.has(b));for(const b of Bt){if(!h(b.def.key)||!b.select.isConnected)continue;const w=String(Math.round(b.def.get()));b.select.value!==w&&(b.select.value=w)}h("bodyMat")&&Lt()},pn=s=>{var x;if(!s.tick)return;const h=(x=s.authored)==null?void 0:x.call(s),b=Number(s.input.value),w=Math.max(1e-9,s.def.max-s.def.min);if(h===void 0||Math.abs(h-b)<w*.01){s.tick.style.display="none";return}s.tick.style.display="",s.tick.style.left=`${((h-s.def.min)/w*100).toFixed(1)}%`},nn=s=>{var U,J;const h=Number(s.min),b=Number(s.max),w=(Number(s.value)-h)/Math.max(1e-9,b-h);s.style.setProperty("--fill",`${(w*100).toFixed(1)}%`);const x=(J=(U=s.parentElement)==null?void 0:U.parentElement)==null?void 0:J.querySelector(".cinerae-ends-ico");if(!x)return;const I=x.childElementCount,$=Math.round(w*(I-1));for(let Y=0;Y<I;Y++)x.children[Y].dataset.near=String(Y===$)},gn=s=>{for(const h of Sn)s.includes(h.def.key)&&(h.input.value=String(h.def.get()),nn(h.input),h.readout.textContent=(h.def.format??Et)(h.def.get()),pn(h));kn(s),Ut()},_n=(s,h,b,w,x)=>{const I=document.createElement("label");I.className="cinerae-select-row";const $=document.createElement("span");$.className="cinerae-row-name",$.textContent=h;const U=document.createElement("select");U.className="cinerae-select";for(const J of b){const Y=document.createElement("option");Y.value=String(J.value),Y.textContent=J.label,U.appendChild(Y)}return U.value=String(Math.round(w())),U.addEventListener("change",()=>{n.onInteraction(),x(Number(U.value))}),I.append($,U),s.appendChild(I),{row:I,select:U,name:$}},Me=(s,h,b,w,x,I,$,U=Et,J=[],Y=[])=>{const re=document.createElement("div");re.className="cinerae-slider";const ze=document.createElement("div");ze.className="cinerae-bar";const we=document.createElement("input");we.type="range",we.min=String(b),we.max=String(w),we.step=String(x),we.value=String(I()),h&&we.setAttribute("aria-label",h);const yn=document.createElement("span");yn.className="cinerae-tick",yn.style.display="none";const or=document.createElement("div");or.className="cinerae-in";const Dr=document.createElement("span");Dr.className="cinerae-row-name",Dr.textContent=h;const cr=document.createElement("span");if(cr.className="cinerae-value",or.append(Dr,cr),ze.append(we,yn,or),re.appendChild(ze),J.length){const xa=document.createElement("div");xa.className=Y.length?"cinerae-ends cinerae-ends-ico":"cinerae-ends",J.forEach((Wl,Ns)=>{const Ma=document.createElement("span");Y[Ns]&&(Ma.innerHTML=Xs(Y[Ns])),Ma.append(p(Wl)),xa.appendChild(Ma)}),re.appendChild(xa)}const Rr=()=>{cr.textContent=U(I()),nn(we)};return Rr(),we.addEventListener("input",()=>{$(Number(we.value)),Rr(),n.onInteraction()}),s.appendChild(re),{row:re,input:we,readout:cr,name:Dr,show:Rr,tick:yn}},Ot=s=>{let h;const b=()=>{h={snap:Ee(),value:s.value}};s.addEventListener("pointerdown",b),s.addEventListener("keydown",w=>{!h&&!["Tab","Shift"].includes(w.key)&&b()}),s.addEventListener("change",()=>{h&&h.value!==s.value&&Ce(h.snap),h=void 0,Ut()}),s.addEventListener("blur",()=>{h&&h.value!==s.value&&Ce(h.snap),h=void 0})},qe=s=>{const h=`hint.${s}`,b=p(h);return b===h?"":b},Pt=(s,h,b=!1)=>{const w=n.getMod();if(s.options){const{row:re,name:ze,select:we}=_n(h,s.label,s.options(),s.get,yn=>{Ce(),s.set(yn),w==null||w.onAuthored(s.key,yn),s.imprint&&n.onImprintParams(),te()});return re.title=p(`hint.${s.key}`),Q(re,s.label,qe(s.key)),zt(re,ze,s),Bt.push({def:s,select:we}),re}const{row:x,input:I,readout:$,name:U,tick:J}=Me(h,s.label,s.min,s.max,s.step,s.get,re=>{Qe++,s.set(re),w==null||w.onAuthored(s.key,re),s.imprint&&n.onImprintParams()},s.format??Et,b?s.ends??[]:[],b?s.icons??[]:[]);x.title=p(`hint.${s.key}`),Q(x,s.label,qe(s.key)),s.reveals&&I.addEventListener("change",()=>te()),Ot(I),x.addEventListener("dblclick",()=>{const re=A.get(s.key);re===void 0||Math.abs(re-s.get())<1e-9||(Ce(),s.set(re),w==null||w.onAuthored(s.key,re),s.imprint&&n.onImprintParams(),gn([s.key]),n.onInteraction())}),zt(x,U,s);const Y={def:s,input:I,readout:$,row:x,tick:J,authored:()=>{var re;return(re=n.getMod())==null?void 0:re.centerOf(s.key)}};return Sn.push(Y),pn(Y),x},zt=(s,h,b)=>{const w=n.getMod(),x=n.getMidi();if(w!=null&&w.isModulated(b.key)){const $=document.createElement("span");$.className="cinerae-mod-dot",$.title=p("ui.modulated"),h.appendChild($)}const I=x==null?void 0:x.bindingFor(b.key);if(I){const $=document.createElement("span");$.className="cinerae-tag",$.textContent=I,h.appendChild($)}l&&(x!=null&&x.enabled)&&(s.classList.add("learnable"),x.armedKey===b.key&&s.classList.add("armed"),h.style.pointerEvents="auto",h.addEventListener("click",$=>{$.preventDefault(),$.stopPropagation(),x.arm(b.key),te()}))},rn=(s,h,b,w=[])=>{for(const x of T)x.section!==s||x.hidden||b!==void 0&&x.group!==b||x.visible&&!x.visible()||w.includes(x.key)||Pt(x,h,!!x.ends)},it=(s,h,b,w,x)=>{const I=document.createElement("button");I.type="button",I.className="cinerae-switch",I.setAttribute("role","switch"),x&&(I.title=p(x),Q(I,p(s),p(x)));const $=document.createElement("span"),U=document.createElement("span");U.className="cinerae-switch-track",U.innerHTML='<span class="cinerae-switch-thumb"></span>',I.append($,U);const J=()=>{$.textContent=p(s),I.setAttribute("aria-checked",String(h()))};return I.addEventListener("click",()=>{n.onInteraction(),b(!h()),J(),Ut()}),w.appendChild(I),J(),{row:I,sync:J}},me=(s,h,b,w)=>{const x=document.createElement("button");return x.type="button",x.className="cinerae-chip",x.setAttribute("aria-pressed",String(b)),x.textContent=h,x.addEventListener("click",()=>{n.onInteraction(),w()}),s.appendChild(x),x},W=(s,h,b,w="")=>{const x=document.createElement("button");return x.type="button",x.className="cinerae-chip",x.textContent=h,w&&(x.title=w,Q(x,h,w)),x.addEventListener("click",()=>{n.onInteraction(),b()}),s.appendChild(x),x},We=(s,h,b="cinerae-line")=>{const w=document.createElement("p");return w.className=b,w.textContent=h,s.appendChild(w),w},ft=(s,h,b,w=!1)=>{let x=v[s]??h[0].key;if(h.some(I=>I.key===x)||(x=h[0].key),v[s]=x,h.length>1){const I=document.createElement("div");I.className=w?"cinerae-subtabs cinerae-meta-tabs":"cinerae-chips cinerae-pages";for(const $ of h){const U=me(I,$.label,$.key===x,()=>{v[s]=$.key,te()});w&&(U.className="")}b.appendChild(I)}return x},ot=(s,h,b,w,x,I)=>{if(!w.some(Y=>Y.label))return!1;const $=We(s,p(h),"cinerae-picker-title");$.title=p(b),Q($,p(h),p(b));const U=[{id:"",label:p("ui.deviceAuto")},...w.map((Y,re)=>({id:Y.id,label:Y.label||`${p(h)} ${re+1}`}))],J=w.some(Y=>Y.id===x)?x:"";for(const Y of U){const re=document.createElement("button");re.type="button",re.className="cinerae-picker-item",re.textContent=Y.label,re.title=Y.label,re.setAttribute("aria-pressed",String(Y.id===J)),re.addEventListener("click",()=>{n.onInteraction(),Y.id!==J&&I(Y.id),ln(void 0),te()}),s.appendChild(re)}return!0},En=(s,h=[])=>(Zd[s]??[]).filter(b=>h.includes(b)||T.some(w=>w.section===s&&w.group===b&&!w.hidden&&(!w.visible||w.visible()))).map(b=>({key:b,label:p(`grp.${b}`)})),ri=s=>{const h=document.createElement("div");h.className="cinerae-teintes",h.title=p("hint.teinte"),Q(h,p("grp.teinte"),p("hint.teinte")),s.appendChild(h);for(const b of Cr){const w=document.createElement("button");w.type="button",w.className="cinerae-teinte",w.setAttribute("aria-pressed",String(e.colors.name===b.name));const x=document.createElement("span");x.className="cinerae-teinte-band";const I=[fi(b.colors.bg),fi(b.colors.bg),...b.colors.stops.map(J=>fi(J))],$=I.length-1;x.style.background=`linear-gradient(90deg, ${I.map((J,Y)=>`${J} ${Math.round(Y/$*100)}%`).join(", ")})`;const U=document.createElement("span");U.className="cinerae-teinte-name",U.textContent=p(`teinte.${b.name}`),w.append(x,U),w.addEventListener("click",()=>{n.onInteraction(),Ce(),n.onPaletteSelect(b.name)}),h.appendChild(w)}},an=document.createElement("input");an.type="file",an.accept="application/json,.json",an.style.display="none",R.appendChild(an),an.addEventListener("change",()=>{var h,b;const s=(h=an.files)==null?void 0:h[0];s&&((b=n.getPresets())==null||b.loadFile(s).then(w=>{w&&_t(p("st.badPreset")),te()})),an.value=""});const sn=s=>{var h;Ce(),(h=n.getPresets())==null||h.apply(structuredClone(s)),d=s.name;for(const b of T)A.set(b.key,b.get());te()};function Di(s){const h=n.getPresets(),b=document.createElement("div");b.className="cinerae-chips",b.title=p("hint.scenes"),Q(b,p("sec.scenes"),p("hint.scenes")),s.appendChild(b);for(const I of(h==null?void 0:h.builtIns)??[])me(b,p(`scene.${I.name}`),d===I.name,()=>sn(I));it("sw.randomImprint",()=>e.imprint.random,I=>{e.imprint.random=I,n.onImprintParams(),te()},s,"hint.randomImprint"),e.imprint.random&&Pt(y("silenceDelay"),s);const w=document.createElement("div");w.className="cinerae-chips",s.appendChild(w),W(w,p("btn.save"),()=>h==null?void 0:h.saveFile(),p("hint.save")),W(w,p("btn.load"),()=>an.click(),p("hint.load")),W(w,"→ A",()=>{h==null||h.setSlot("A"),te()},p("hint.slotA")),W(w,"→ B",()=>{h==null||h.setSlot("B"),te()},p("hint.slotB"));const x=(h==null?void 0:h.slotNames)??[void 0,void 0];We(s,h!=null&&h.hasSlots?`A · ${x[0]}  ↔  B · ${x[1]}`:p("hint.xfadeFlow")),Pt(y("xfade"),s)}const Ri=(s,h,b,w)=>{const x=document.createElement("div");x.className="cinerae-colors",x.title=p(b),Q(x,p(h),p(b));const I=document.createElement("span");I.className="cinerae-row-name",I.textContent=p(h),x.appendChild(I);for(const $ of w){const U=document.createElement("input");U.type="color",U.value=fi($.value),U.title=$.title,U.setAttribute("aria-label",$.title),U.addEventListener("input",()=>{$.set(Ys(U.value)),e.colors.name="",n.onInteraction()}),x.appendChild(U)}return s.appendChild(x),x};function Lr(s){const h=document.createElement("div");h.className="cinerae-colors",h.title=p("hint.gradient"),Q(h,p("grp.degrade"),p("hint.gradient")),s.appendChild(h);const b=(I,$,U)=>{const J=document.createElement("input");return J.type="color",J.value=fi(I),J.title=U,J.setAttribute("aria-label",U),J.addEventListener("input",()=>{$(Ys(J.value)),e.colors.name="",n.onInteraction()}),h.appendChild(J),J};e.colors.stops.forEach((I,$)=>{b(I,U=>e.colors.stops[$]=U,`${p("ui.color")} ${$+1}`)});const w=(I,$,U)=>{const J=document.createElement("button");J.type="button",J.className="cinerae-chip",J.textContent=I,J.disabled=!$,J.addEventListener("click",()=>{n.onInteraction(),U(),te()}),h.appendChild(J)};w("+",e.colors.stops.length<5,()=>{const I=e.colors.stops[e.colors.stops.length-1];e.colors.stops.push([...I]),e.colors.name=""}),w("−",e.colors.stops.length>2,()=>{e.colors.stops.pop(),e.colors.name=""});const x=document.createElement("span");x.className="cinerae-row-name",x.textContent=p("ui.bg"),h.appendChild(x),b(e.colors.bg,I=>e.colors.bg=I,p("ui.bg"))}let On;function ii(s){it("sw.auto",()=>e.quality.auto,x=>e.quality.auto=x,s),it("sw.vitrine",()=>e.behavior.vitrine,x=>e.behavior.vitrine=x,s,"hint.vitrine");const h=document.createElement("div");h.className="cinerae-chips",s.appendChild(h),W(h,"png",()=>n.onCapturePng(),p("hint.png")),On=W(h,"● rec",()=>{const x=n.onToggleRecord();On.classList.toggle("recording",x),On.textContent=x?"■ stop":"● rec"},p("hint.rec")),W(h,p("btn.fullscreen"),()=>n.onFullscreen(),p("hint.fullscreen"));const b=document.createElement("div");b.className="cinerae-actions";const w=Mt(p("btn.reset"),At);w.title=p("hint.reset"),Q(w,p("btn.reset"),p("hint.reset")),b.appendChild(w),s.appendChild(b)}function ai(s){const h=ft("reglages",En("reglages",["teinte","degrade","systeme"]),s,!0);h==="teinte"?(ri(s),rn("reglages",s,"teinte")):h==="degrade"?Lr(s):h==="systeme"?ii(s):rn("reglages",s,h)}const Cn=[];function wa(s){Pt(y("matiere"),s,!0);const h=document.createElement("div");h.className="cinerae-textures",h.setAttribute("role","group"),h.setAttribute("aria-label",y("bodyMat").label),Js.forEach((b,w)=>{const x=document.createElement("button");x.type="button";const I=p(`mat.${b}`);x.title=I,x.setAttribute("aria-label",I),x.innerHTML=Xs(b),Q(x,`${y("bodyMat").label} · ${I}`,qe("bodyMat")),x.addEventListener("click",()=>{if(n.onInteraction(),Math.round(e.tuning.bodyMat)===w)return;Ce();const $=Math.round(e.tuning.bodyMat)===8;le("bodyMat",w),Lt(),(w===8||$)&&te()}),h.appendChild(x)}),s.appendChild(h),St=h,Lt()}function Gi(s){const h=ft("corps",En("corps"),s);if(h==="forme"&&wa(s),rn("corps",s,h,["matiere","bodyMat"]),h==="forme"){Ri(s,"ctl.corpsTint","hint.corpsTint",[{value:e.colors.corpsLight,set:w=>e.colors.corpsLight=w,title:p("ui.light")},{value:e.colors.corpsShadow,set:w=>e.colors.corpsShadow=w,title:p("ui.shadow")}]);const b=document.createElement("div");b.className="cinerae-matter",b.title=p("hint.matter"),Q(b,p("sec.corps"),p("hint.matter")),Cn.length=0;for(const w of["matCorps","matEmp","matFond"]){const x=document.createElement("span");x.className="cinerae-matter-item";const I=document.createElement("span");I.textContent=p(`ui.${w}`);const $=document.createElement("span");$.className="cinerae-matter-val",$.textContent="—",x.append(I,$),b.appendChild(x),Cn.push($)}s.appendChild(b)}}const si=["bass","lowMid","mid","treble","hit"],vt=[];let ct=[];const zn=()=>{const s=performance.now();if(ct.length&&s-ct[ct.length-1]>2200&&(ct=[]),ct.push(s),ct.length<2)return;ct.length>7&&ct.shift();let h=0;for(let w=1;w<ct.length;w++)h+=ct[w]-ct[w-1];const b=6e4/(h/(ct.length-1));le("tempo",Math.min(220,Math.max(40,b))),Vn()};let on,Un,Pr=[];const Vn=()=>{var h,b;const s=Math.round(y("tempo").get());on&&(on.textContent=`${s} bpm`),Un&&(Un.style.animationDuration=`${(60/s).toFixed(3)}s`),(h=Pr[0])==null||h.setAttribute("aria-pressed",String(e.behavior.tempoAuto)),(b=Pr[1])==null||b.setAttribute("aria-pressed",String(!e.behavior.tempoAuto)),Ut()};window.setInterval(()=>{g()==="son"&&Vn()},500);function Ni(s){c.mic||We(s,p("st.micOff"));const h=document.createElement("div");h.className="cinerae-bands",h.title=p("hint.bands"),Q(h,p("sw.mic"),p("hint.bands")),vt.length=0;for(const $ of si){const U=document.createElement("div");U.className="cinerae-band";const J=document.createElement("i"),Y=document.createElement("span");Y.textContent=p(`band.${$}`),U.append(J,Y),h.appendChild(U),vt.push(J)}h.style.display=c.mic?"":"none",s.appendChild(h);const b=document.createElement("div");b.className="cinerae-tempo";const w=document.createElement("div");w.className="cinerae-seg";const x=document.createElement("button");x.type="button",x.textContent=p("ui.tempoMusic"),x.title=p("hint.tempoMusic"),x.addEventListener("click",()=>{n.onInteraction(),e.behavior.tempoAuto=!e.behavior.tempoAuto,Vn()}),Q(x,p("ui.tempoMusic"),p("hint.tempoMusic"));const I=document.createElement("button");I.type="button",I.textContent=p("btn.tap"),I.title=p("hint.tap"),Q(I,p("btn.tap"),p("hint.tap")),I.addEventListener("click",()=>{n.onInteraction(),e.behavior.tempoAuto=!1,zn()}),w.append(x,I),Pr=[x,I],Un=document.createElement("span"),Un.className="cinerae-tempo-dot",Un.setAttribute("aria-label",p("ui.tempoBeat")),on=document.createElement("span"),on.className="cinerae-line",b.append(w,Un,on),s.appendChild(b),Vn(),rn("son",s)}let cn=[];function Bi(s){if(cn.push(it("sw.camera",()=>c.camera,b=>n.onSensor("camera",b),s,"hint.swCamera")),!ot(s,"ui.camDevice","hint.camDevice",e.devices.cameras,e.behavior.cameraId,b=>{e.behavior.cameraId=b,n.onCameraDevice(b)})){const b=document.createElement("div");b.className="cinerae-chips",b.title=p("hint.facing"),s.appendChild(b);for(const w of["user","environment"]){const x=me(b,p(`cam.${w}`),e.behavior.cameraFacing===w,()=>{e.behavior.cameraFacing!==w&&(e.behavior.cameraFacing=w,n.onCameraFacing(w),ln(void 0),te())});Q(x,p(`cam.${w}`),p("hint.facing"))}}}function oi(s){it("sw.mic",()=>c.mic,h=>n.onSensor("mic",h),s,"hint.swMic"),ot(s,"ui.micDevice","hint.micDevice",e.devices.mics,e.behavior.micId,h=>{e.behavior.micId=h,n.onMicDevice(h)})}function sr(){const s=k&&r==="pro"&&!i,h=s&&c.camera?n.getCameraStream():null;let b;for(const $ of rt.querySelectorAll("video")){if(h&&$.srcObject===h&&!b){b=$;continue}$.pause(),$.srcObject=null}if(rt.replaceChildren(...b?[b]:[]),rt.hidden=!s,Be.setAttribute("aria-pressed",String(s)),!s)return;if(b)b.classList.toggle("mirrored",e.tuning.mirror>.5);else if(h){const $=document.createElement("video");$.className="cinerae-cam-vignette",$.muted=!0,$.playsInline=!0,$.autoplay=!0,$.setAttribute("aria-label",p("ui.camVignette")),$.title=p("ui.camVignette"),$.classList.toggle("mirrored",e.tuning.mirror>.5),$.srcObject=h,rt.appendChild($),$.play().catch(()=>{})}else We(rt,p("st.camOff"));const w=rt;cn.push(it("sw.mirror",()=>e.tuning.mirror>.5,$=>{le("mirror",$?1:0),_()},w,"hint.mirror")),cn.push(it("sw.rawCam",()=>e.tuning.rawCam>.5,$=>{le("rawCam",$?1:0),_()},w,"hint.rawCam")),cn.push(it("sw.bgLearn",()=>e.tuning.bgLearn>.5,$=>{le("bgLearn",$?1:0),_()},w,"hint.bgLearn"));const x=document.createElement("div");x.className="cinerae-actions";const I=Mt(p("btn.bgReset"),()=>{n.onInteraction(),n.onBgReset()},"cinerae-bg-reset");I.title=p("hint.bgReset"),Q(I,p("btn.bgReset"),p("hint.bgReset")),x.appendChild(I),w.appendChild(x),rn("camera",w),We(w,p("aide.perf"))}function Pe(s){const h=n.getMidi();if(h){if(We(s,`midi : ${h.status}`),!h.enabled){const b=document.createElement("div");b.className="cinerae-chips",s.appendChild(b),W(b,p("btn.midiOn"),()=>{h.enable().then(()=>te())});return}it("sw.midiLearn",()=>l,b=>{l=b,b||h.disarm(),te()},s),We(s,l?h.armedKey?p("ui.midiTurn"):p("ui.midiTouch"):p("ui.midiSaved"));for(const b of T){const w=h.bindingFor(b.key);if(!w)continue;const x=document.createElement("div");x.className="cinerae-binding";const I=document.createElement("span");I.textContent=`${b.label} · ${w}`;const $=document.createElement("button");$.type="button",$.className="cinerae-chip",$.textContent="×",$.addEventListener("click",()=>{h.unbind(b.key),te()}),x.append(I,$),s.appendChild(x)}}}const Fr=s=>{const h=s.replace(/\(.*$/,"").trim().split(/\s+/).filter(Boolean),b=h.filter(w=>w.length<=8);return h[0]&&h[0].length<=8?h[0]:b.sort((w,x)=>x.length-w.length)[0]??(h[0]??"").slice(0,8)},Oi=()=>{var h,b;const s=c.camera?(h=n.getCameraStream())==null?void 0:h.getVideoTracks()[0]:void 0;return(s==null?void 0:s.label)||((b=e.devices.cameras.find(w=>w.id===e.behavior.cameraId))==null?void 0:b.label)||""},Ut=()=>{var h;const s=e.tuning;{const b=Qt.camera,w=c.camera;b.chip.dataset.on=String(w),b.kindEl.textContent=p("sw.camera");const x=Oi(),I=p(`cam.${e.behavior.cameraFacing}`);b.nameEl.textContent=w?Fr(x)||I:p("ui.dockOff");const $=w?`${p("ui.camChipOn")} · ${x||I} · ${p("sw.rawCam")} ${s.rawCam>.5?p("ui.yes"):p("ui.no")} · ${p("ctl.ghost")} ${ge(s.ghost/.35)}`:p("ui.camChipOff");b.chip.title=`${$} · ${p("hint.camChip")}`,b.chip.setAttribute("aria-label",$),Q(b.chip,p("sw.camera"),p("hint.camChip"))}{const b=Qt.mic,w=c.mic;b.chip.dataset.on=String(w),b.kindEl.textContent=p("sw.mic");const x=((h=e.devices.mics.find($=>$.id===e.behavior.micId))==null?void 0:h.label)??"";b.nameEl.textContent=w?Fr(x)||p("ui.deviceAuto"):p("ui.dockMicOff");const I=`${p("sw.mic")} ${w?`${p("ui.yes")} · ${x||p("ui.deviceAuto")}`:p("ui.no")}`;b.chip.title=`${I} · ${p("hint.micChip")}`,b.chip.setAttribute("aria-label",I),Q(b.chip,p("sw.mic"),p("hint.micChip"))}{const b=Qt.midi,w=n.getMidi(),x=w!=null&&w.enabled?w.inputs:[],I=x.length>0;b.chip.dataset.on=String(I),b.kindEl.textContent="midi",b.nameEl.textContent=I?Fr(x[0]):p("ui.midiNoneShort");const $=w?T.filter(J=>w.bindingFor(J.key)).length:0,U=I?`${p("ui.midiChipOn")} · ${x.join(", ")}${$?` · ${$} ${p("ui.bindings")}`:""}`:p("ui.midiChipOff");b.chip.title=`${U} · ${p("hint.midiChip")}`,b.chip.setAttribute("aria-label",U),Q(b.chip,"midi",p("hint.midiChip"))}for(const b of Object.values(Qt))b.chip.setAttribute("aria-expanded",String(M===b.kind));Be.title=`${p("ui.more")} · ${p("hint.more")}`,Be.setAttribute("aria-label",p("ui.more")),Q(Be,"···",p("hint.more"))},ln=s=>{if(M!==s){if(M){const h=Qt[M];h.list.hidden=!0,h.list.replaceChildren()}if(M=s,s){const h=Qt[s];h.list.setAttribute("aria-label",p(s==="camera"?"sw.camera":s==="mic"?"sw.mic":"sec.midi")),s==="camera"?Bi(h.list):s==="mic"?oi(h.list):Pe(h.list),h.list.hidden=!1}Ut()}},_=()=>{var s;cn=cn.filter(h=>h.row.isConnected);for(const h of cn)h.sync();Nt.setAttribute("aria-pressed",String(e.tuning.rawCam>.5)),(s=rt.querySelector("video"))==null||s.classList.toggle("mirrored",e.tuning.mirror>.5),Ut()},N=.02,ie=8,de=s=>Math.log(s/N)/Math.log(ie/N),ke=s=>N*Math.pow(ie/N,Math.min(1,Math.max(0,s))),yt=()=>T.filter(s=>s.key!=="xfade"&&!s.hidden).map(s=>({key:s.key,label:s.label})),dn=["divQ","divH","divB1","divB2","divM1","divM2","divM4"];let bn=0;const Tn=s=>s.useTempo?p(`div.${dn[Math.max(0,Vi.findIndex(h=>h===s.div))]}`):`${s.rate.toFixed(2)} Hz`;function $r(s,h){const b=n.getMod(),w=b.lfos[h],x=document.createElement("div");x.className="cinerae-chips",x.title=p("hint.lfoShape"),Q(x,`LFO ${h+1}`,p("hint.lfoShape")),s.appendChild(x);for(const U of Kd)me(x,p(`lfo.${U}`),w.shape===U,()=>{w.shape=U,te()});it("sw.lfoTempo",()=>w.useTempo,U=>{w.useTempo=U,te()},s,"hint.lfoTempo"),w.useTempo?_n(s,p("ui.lfoDiv"),Vi.slice(0,5).map((U,J)=>({value:J,label:p(`div.${dn[J]}`)})),()=>Math.max(0,Vi.slice(0,5).findIndex(U=>U===w.div)),U=>w.div=Vi[U]??4):Me(s,p("ui.lfoRate"),0,1,.005,()=>de(w.rate),U=>w.rate=ke(U),()=>`${w.rate.toFixed(2)} Hz`),Me(s,p("ui.lfoAmp"),0,1,.01,()=>w.amp,U=>w.amp=U,ge);const I=["",...yt().map(U=>U.key),"xfade"],{row:$}=_n(s,p("ui.lfoTarget"),I.map((U,J)=>{var Y;return{value:J,label:U?((Y=O.get(U))==null?void 0:Y.label)??U:p("ui.lfoNone")}}),()=>Math.max(0,I.indexOf(w.target)),U=>{b.setLfoTarget(h,I[U]??""),te()});$.title=p("hint.lfoTarget"),Q($,p("ui.lfoTarget"),p("hint.lfoTarget"))}function ae(s){var w;const h=n.getMod();if(!h)return;const b=(x,I)=>{const $=document.createElement("button");$.type="button",$.className="cinerae-lfoline",$.textContent=x,$.addEventListener("click",()=>{n.onInteraction(),I(),te()}),s.appendChild($)};for(let x=0;x<h.lfos.length;x++){const I=h.lfos[x],$=I.target?((w=O.get(I.target))==null?void 0:w.label)??I.target:p("ui.lfoNone");if(x===bn){const U=document.createElement("div");U.className="cinerae-lfoline open",U.textContent=`LFO ${x+1}`,s.appendChild(U),$r(s,x)}else b(`LFO ${x+1} · ${$} · ${Tn(I)}`,()=>{bn=x})}if(bn===4){const x=document.createElement("div");x.className="cinerae-lfoline open",x.textContent=p("ui.links"),s.appendChild(x);for(const $ of[...h.links])ve(s,h,$);const I=document.createElement("div");I.className="cinerae-chips",s.appendChild(I),W(I,p("ui.addLink"),()=>{h.addLink("lfo1","force"),te()})}else b(`${p("ui.links")} · ${h.links.length}`,()=>{bn=4})}function ve(s,h,b){const w=document.createElement("div");w.className="cinerae-link",s.appendChild(w);const x=document.createElement("div");x.className="cinerae-link-selects",w.appendChild(x);const I=document.createElement("select");I.className="cinerae-select";for(const Y of h.sourceNames){const re=document.createElement("option");re.value=Y,re.textContent=Y,I.appendChild(re)}I.value=b.source,I.addEventListener("change",()=>{n.onInteraction(),b.source=I.value});const $=document.createElement("span");$.className="cinerae-link-arrow",$.textContent="→";const U=document.createElement("select");U.className="cinerae-select";{const Y=document.createElement("option");Y.value="xfade",Y.textContent=p("ctl.xfade"),U.appendChild(Y)}for(const Y of yt()){const re=document.createElement("option");re.value=Y.key,re.textContent=Y.label,U.appendChild(re)}U.value=b.target,U.addEventListener("change",()=>{n.onInteraction(),h.retarget(b,U.value),te()});const J=document.createElement("button");J.type="button",J.className="cinerae-chip",J.textContent="×",J.addEventListener("click",()=>{n.onInteraction(),h.removeLink(b),te()}),x.append(I,$,U,J),Me(w,p("ui.lfoDepth"),-1,1,.01,()=>b.depth,Y=>b.depth=Y,Y=>`${Y>=0?"+":""}${Math.round(Y*100)} %`)}const se=document.createElement("input");se.type="text",se.maxLength=24,se.className="cinerae-text",se.addEventListener("keydown",s=>{s.stopPropagation(),s.key==="Enter"&&n.onImprintText(se.value)}),se.addEventListener("change",()=>n.onImprintText(se.value));const F=document.createElement("input");F.type="file",F.accept="image/svg+xml,image/png,image/jpeg",F.style.display="none",F.addEventListener("change",()=>{var h;const s=(h=F.files)==null?void 0:h[0];s&&n.onImprintFile(s),F.value=""}),R.appendChild(F);const K=["fond","volume","forme","math","fractale","ondes","texte","camera"];function ce(s){Pt(y("balance"),s,!0);const h=e.imprint,b=document.createElement("div");b.className="cinerae-chips cinerae-pages",s.appendChild(b);const w=(I,$,U)=>me(b,I,$,()=>{Ce(),U()});for(const I of K)w(p(`fam.${I}`),h.family===I,()=>{var $;return n.onImprintSelect(I,(($=Ga[I])==null?void 0:$[0])??"")});w(p("fam.image"),h.family==="image",()=>F.click());const x=Ga[h.family];if(x){const I=document.createElement("div");I.className="cinerae-chips",s.appendChild(I);for(const $ of x)me(I,p(`var.${$}`),h.variant===$,()=>{Ce(),n.onImprintSelect(h.family,$)})}h.family==="texte"&&(se.placeholder=p("ui.freeText"),se.value=h.text,s.appendChild(se)),rn("empreinte",s,void 0,["balance"])}function Se(s){const h=document.createElement("div");h.className="cinerae-subtabs",s.appendChild(h);for(const x of tu){const I=document.createElement("button");I.type="button",I.textContent=p(`aide.tab.${x}`),I.setAttribute("aria-pressed",String(x===a)),I.addEventListener("click",()=>{a=x,n.onInteraction(),te()}),h.appendChild(I)}const b=(x,I)=>{const $=document.createElement("div");$.className="cinerae-aide-item";const U=document.createElement("span");U.className="cinerae-aide-term",U.innerHTML=x;const J=document.createElement("span");J.className="cinerae-aide-text",J.innerHTML=I,$.append(U,J),s.appendChild($)},w=x=>{const I=document.createElement("p");I.className="cinerae-aide-text",I.innerHTML=x,s.appendChild(I)};if(a==="demo")w(p("aide.demo.intro")),b(p("ctl.matiere"),p("aide.demo.matiere")),b(p("btn.chaos"),p("aide.demo.chaos")),b("↶",p("aide.demo.undo")),b(p("btn.garder"),p("aide.demo.garder"));else if(a==="gestes")w(p("aide.gestes.intro")),b(p("aide.gestes.toucherT"),p("aide.gestes.toucher")),b(p("aide.gestes.pincerT"),p("aide.gestes.pincer")),b(p("aide.gestes.glisserT"),p("aide.gestes.glisser")),b(p("aide.gestes.panneauT"),p("aide.gestes.panneau")),b(p("aide.gestes.vitrineT"),p("aide.gestes.vitrine"));else if(a==="garder")w(p("aide.garder.intro")),b("PNG",p("aide.garder.png")),b("WebM",p("aide.garder.webm")),b("QR",p("aide.garder.qr")),w(p("aide.garder.local"));else if(a==="pro"){w(p("aide.pro.intro")),b(p("ctl.eclipse"),p("aide.demo.lumiere")),b(p("ctl.miroir"),p("aide.demo.miroir")),b(p("ctl.memoire"),p("aide.demo.memoire")),b(p("aide.pro.dockT"),p("aide.pro.dock")),b(p("meta.regarder"),p("aide.pro.regarder")),b(p("meta.composer"),p("aide.pro.composer")),b(p("meta.reglages"),p("aide.pro.reglages")),b(p("btn.voir"),p("aide.pro.voir")),b(p("aide.pro.infoT"),p("aide.pro.info"));const x=[["F","aide.key.f"],["C","aide.key.c"],["X","aide.key.x"],["Z","aide.key.z"],["R","aide.key.r"],["P","aide.key.p"],["V","aide.key.v"],[p("aide.kspace"),"aide.key.space"],[p("aide.kesc"),"aide.key.esc"]];for(const[I,$]of x)b(`<kbd>${I}</kbd>`,p($));b(p("aide.ndiTitle"),p("aide.ndi")),b("PC",p("aide.perf"))}else{w(p("aide.liens.intro"));const x=document.createElement("div");x.className="cinerae-aide-links",x.innerHTML=`<a href="https://linktr.ee/thomasmaury" target="_blank" rel="noopener">${Qd} linktr.ee/thomasmaury</a><a href="https://nh.thomasmaury.fr" target="_blank" rel="noopener">nh.thomasmaury.fr</a>`,s.appendChild(x)}}const je=["matiere"];function He(){if(Dt.replaceChildren(),r==="demo")for(const s of je)Pt(y(s),Dt,!0).classList.add("cinerae-big")}function Ke(){bt.replaceChildren(),xt.forEach((b,w)=>{const x=Qs[w];b.textContent=p(`meta.${x}`),b.setAttribute("aria-selected",String(x===u))});const s=eu[u];if(s.length>1){const b=document.createElement("div");b.className="cinerae-subtabs cinerae-meta-tabs";for(const w of s){const x=document.createElement("button");x.type="button",x.textContent=p(`sec.${w}`),x.setAttribute("aria-pressed",String(w===f[u])),x.addEventListener("click",()=>{f[u]!==w&&(f[u]=w,n.onInteraction(),te())}),b.appendChild(x)}bt.appendChild(b)}const h=document.createElement("div");h.className="cinerae-sec-body",bt.appendChild(h),Te(f[u],h)}function Te(s,h){h.replaceChildren(),s==="corps"?Gi(h):s==="empreinte"?ce(h):s==="son"?Ni(h):s==="scenes"?Di(h):s==="modulation"?ae(h):ai(h)}let Qe=0;function wt(s){var J;const h=s.filter(Y=>!Y.def.options);for(const Y of s)Y.def.options&&(Y.def.set(Y.to),(J=n.getMod())==null||J.onAuthored(Y.def.key,Y.to));const b=++Qe,w=h.map(Y=>Y.def.get()),x=performance.now(),I=450,$=Math.min(70,900/Math.max(1,h.length)),U=()=>{if(b!==Qe)return;const Y=performance.now();let re=!0;h.forEach((ze,we)=>{var Rr;const yn=(Y-x-we*$)/I;yn<1&&(re=!1);const or=Math.min(1,Math.max(0,yn)),Dr=or*or*(3-2*or),cr=w[we]+(ze.to-w[we])*Dr;ze.def.set(cr),(Rr=n.getMod())==null||Rr.onAuthored(ze.def.key,cr)});for(const ze of Sn){ze.input.value=String(ze.def.get()),nn(ze.input),pn(ze);const we=(ze.def.format??Et)(ze.def.get());ze.readout.textContent!==we&&(ze.readout.textContent=we)}kn(),re?Ut():requestAnimationFrame(U)};requestAnimationFrame(U)}const xe=document.createElement("div");xe.className="cinerae-status",ee.insertAdjacentElement("afterend",xe);const _t=s=>{xe.textContent=s};function te(){document.documentElement.lang=li(),mt(),ue.textContent=p("mode.demo"),ue.setAttribute("aria-pressed",String(r==="demo")),ue.title=p("hint.demo"),Q(ue,p("mode.demo"),p("hint.demo")),z.textContent=p("btn.aide"),z.setAttribute("aria-pressed",String(i)),z.title=p("hint.aide"),Q(z,p("btn.aide"),p("hint.aide")),j.setAttribute("aria-label",p("ui.openPanel")),Z.setAttribute("aria-label",p("ui.closePanel")),et.textContent=p("btn.chaos"),et.title=p("hint.chaos"),Q(et,p("btn.chaos"),p("hint.chaos")),tn.title=p("hint.undo"),tn.setAttribute("aria-label",p("btn.undo")),Q(tn,"↶",p("hint.undo")),Gt.textContent=p("btn.garder"),Gt.title=p("hint.garder"),Q(Gt,p("btn.garder"),p("hint.garder")),ut.hidden=r!=="demo",ut.textContent=p("btn.reset"),ut.title=p("hint.reset"),Q(ut,p("btn.reset"),p("hint.reset")),Nt.hidden=r!=="pro",Nt.textContent=p("btn.voir"),Nt.title=p("hint.voir"),Q(Nt,p("btn.voir"),p("hint.voir"));const s=r==="pro"&&!i;if(dt.hidden=!s,It.hidden=!s,s||ln(void 0),gt.dataset.mode=i?"aide":r,Sn=[],Bt=[],St=void 0,Dt.style.display=i||r!=="demo"?"none":"",bt.style.display=s?"":"none",Rt.style.display=i?"":"none",i||He(),s?Ke():bt.replaceChildren(),Rt.replaceChildren(),i&&Se(Rt),M){const h=M;M=void 0,ln(h)}sr(),_(),Ze()}function qn(){R.classList.toggle("open",o),j.classList.toggle("visible",!o)}const In=s=>{o!==s&&(o=s,n.onInteraction(),qn(),o||ci())},ci=()=>{ln(void 0),k&&(k=!1,sr())};window.addEventListener("keydown",s=>{s.key!=="Escape"||!M||(s.preventDefault(),s.stopImmediatePropagation(),ln(void 0))},{capture:!0}),j.addEventListener("click",()=>In(!0)),Z.addEventListener("click",()=>In(!1));const An=28;let vn,un;window.addEventListener("pointerdown",s=>{const h=s.target;M&&!(h!=null&&h.closest(".cinerae-picker"))&&ln(void 0),(h==null?void 0:h.closest(".cinerae-panel"))!==null&&(h==null?void 0:h.closest(".cinerae-panel"))!==void 0||(o&&!(h!=null&&h.closest(".cinerae-edge, .cinerae-lang"))&&In(!1),!o&&s.clientX>window.innerWidth-An&&(vn={id:s.pointerId,x:s.clientX,y:s.clientY}))},{capture:!0}),window.addEventListener("pointermove",s=>{vn&&s.pointerId===vn.id&&vn.x-s.clientX>40&&(vn=void 0,In(!0))},{capture:!0});const Fe=()=>{vn=void 0};window.addEventListener("pointerup",Fe,{capture:!0}),window.addEventListener("pointercancel",Fe,{capture:!0}),R.addEventListener("pointerdown",s=>{const h=s.target;h!=null&&h.closest("input, select, textarea")||(un={id:s.pointerId,x:s.clientX,y:s.clientY})}),R.addEventListener("pointermove",s=>{if(!un||s.pointerId!==un.id)return;const h=s.clientX-un.x,b=Math.abs(s.clientY-un.y);h>90&&b<60?(un=void 0,In(!1)):b>60&&(un=void 0)});const tt=()=>{un=void 0};return R.addEventListener("pointerup",tt),R.addEventListener("pointercancel",tt),te(),qn(),{get mode(){return r},get isOpen(){return o},defs:T,chaos:fn,undoChaos:hn,reset:At,toggleRawCam:mn,pushGesture:()=>Ce(),toggleCollapsed(){In(!o)},writeDef:le,gestureWrite(s,h){le(s,h),gn([s])},setFps(s){},resetLang(){li()!==za()&&Re(za())},setMatter(s){for(let h=0;h<Cn.length;h++){const w=`${Math.round(Math.min(1,Math.max(0,s[h]??0))*100)} %`;Cn[h].isConnected&&Cn[h].textContent!==w&&(Cn[h].textContent=w)}},setStatus:_t,setSensors(s,h){const b=s!==c.camera||h!==c.mic;c={camera:s,mic:h},b&&r==="pro"&&!i?te():b&&_()},setBands(s){for(let h=0;h<vt.length;h++){const b=vt[h];if(!b.isConnected)return;const w=Math.min(1,Math.max(0,s[h]??0));b.style.height=`${Math.round(w*100)}%`}},syncValues(s){for(const h of Sn){if(!s.has(h.def.key))continue;h.input.value=String(h.def.get()),nn(h.input),pn(h);const b=(h.def.format??Et)(h.def.get());h.readout.textContent!==b&&(h.readout.textContent=b)}kn(s),(s.has("rawCam")||s.has("mirror"))&&_()},refresh(){te()},collapse(){o=!1,qn(),ci()}}}function au(t,e,n,r){const i=t.filter(L=>L.key!=="xfade"&&!L.transient),a=new Map(i.map(L=>[L.key,L])),o=new Map(t.map(L=>[L.key,L])),c=(L,D)=>{const T=o.get(L);T&&r.writeParam(T,Math.min(T.max,Math.max(T.min,D)))};let l=0,d,u,f="A";function g(L){const D={};for(const T of i)D[T.key]=r.baseValue(T.key)??T.get();return{version:1,name:L,values:D,colors:yc(e),imprint:{family:n.family,variant:n.variant,text:n.text,random:n.random},mod:r.getMod(),midi:r.getMidi()}}function v(L){e.stops=L.stops.map(D=>[...D]),e.bg=[...L.bg],e.grade=[...L.grade],e.ink=[...L.ink],e.name=L.name}function M(L,D={}){for(const[T,O]of Object.entries(L.values)){const y=a.get(T);y&&Number.isFinite(O)&&r.writeParam(y,Math.min(y.max,Math.max(y.min,O)))}v(L.colors),c("matBlend",0),n.random=L.imprint.random,r.applyImprint(L.imprint.family,L.imprint.variant,L.imprint.text),D.withWiring!==!1&&(L.mod&&r.setMod(L.mod),L.midi&&r.setMidi(L.midi)),r.onApplied()}const k=g("défaut");function m(L,D,T,O){const y=structuredClone(k);y.name=L,Object.assign(y.values,T);const E=Cr.find(A=>A.name===D);return Va(y.colors,E),y.values.blendMode=E.blend,O&&(y.imprint=O),delete y.mod,delete y.midi,y}const S=[m("veillee","cendre",{bodyMat:0,fondMat:0,trails:.9}),m("givre-matin","givre",{viscosity:4.2,trails:.93,halo:.4,colorDriver:1,timeScale:.55,force:.9,bodyMat:3,fondMat:0}),m("forge","braise",{ember:1.6,turbulence:.85,trails:.87,colorDriver:1,halo:.25,bodyMat:0,comet:1.4}),m("maree","phosphore",{bodyMat:1,fondMat:1,trails:.93,halo:.35,viscosity:3,colorDriver:1}),m("transe","cuivre",{symMode:4,symN:8,colorDriver:0,halo:.3,trails:.9,bodyMat:7,balance:.65}),m("pulsar","phosphore",{balance:.7,halo:.45,trails:.93,colorDriver:1,turbulence:.4,bodyMat:3,presenceShare:.45,fondVisible:.25,ember:1.2,strobe:.15},{family:"fractale",variant:"julia",text:"lumière",random:!1}),m("canopee","cuivre",{balance:.6,trails:.94,halo:.3,viscosity:3,bodyMat:7,fondVisible:.3,colorDriver:0},{family:"math",variant:"arbre",text:"lumière",random:!1}),m("encre","papier",{bodyMat:2,fondMat:0,fondVisible:.25,trails:.95,presenceTrail:3,paperGrain:.5,turbulence:.25,force:.9,exposure:1.3,colorDriver:0},{family:"ondes",variant:"sinus",text:"lumière",random:!1}),m("eclats","cendre",{bodyMat:8,fondMat:0,push:1.4,trails:.9})];function C(L){if(l=Math.min(1,Math.max(0,L)),!d||!u)return;for(const A of i){const R=d.values[A.key],j=u.values[A.key];if(R===void 0||j===void 0)continue;const Z=R+(j-R)*l;r.writeParam(A,Math.min(A.max,Math.max(A.min,Z)))}const D=d.values.bodyMat,T=u.values.bodyMat;D!==void 0&&T!==void 0&&(c("bodyMatA",D),c("bodyMatB",T));const O=d.values.fondMat,y=u.values.fondMat;O!==void 0&&y!==void 0&&(c("fondMatA",O),c("fondMatB",y)),c("matBlend",l),v(jd(d.colors,u.colors,l));const E=l<.5?"A":"B";if(E!==f){f=E;const A=E==="A"?d.imprint:u.imprint;n.random=A.random,r.applyImprint(A.family,A.variant,A.text)}}function G(L,D){const T=document.createElement("a");T.href=URL.createObjectURL(L),T.download=D,T.click(),setTimeout(()=>URL.revokeObjectURL(T.href),6e4)}return{builtIns:S,get xfade(){return l},get hasSlots(){return!!(d&&u)},get slotNames(){return[d==null?void 0:d.name,u==null?void 0:u.name]},capture:g,apply:M,applyCrossfade:C,setSlot(L){const D=g(L==="A"?"état A":"état B");L==="A"?d=D:u=D,f=l<.5?"A":"B"},saveFile(){const L=g(`cinerae ${new Date().toLocaleString("fr-FR")}`),D=new Blob([JSON.stringify(L,null,2)],{type:"application/json"}),T=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");G(D,`cinerae-preset-${T}.json`)},async loadFile(L){try{const D=JSON.parse(await L.text());if(!D||D.version!==1||typeof D.values!="object")return"preset illisible — format inconnu";M(D);return}catch{return"preset illisible"}}}}let bs=class extends Error{constructor(n){super(n.message,{cause:n.cause});B(this,"code");B(this,"severity");B(this,"fix");B(this,"where");B(this,"cause");B(this,"detail");this.name="VGPUError",this.code=n.code,this.severity=n.severity??"error",this.fix=n.fix,this.where=n.where,this.cause=n.cause,this.detail=n.detail}};class Jt extends bs{constructor(e){super({...e,severity:"error"}),this.name="ValidationError"}}function su(t){return new bs({code:"VGPU-FEATURE-UNSUPPORTED",message:`Adapter does not support requested feature(s): ${t.map(e=>`"${e}"`).join(", ")}.`,fix:"Remove the unsupported name(s) from init({ requiredFeatures: [...] }) or run on an adapter that supports them; gate optional code paths on device.features after init.",where:"init"})}function ou(t,e){if(!t)return;const n=(e??[]).filter(r=>!t.has(r));if(n.length)throw su(n)}const cu={map_read:1,map_write:2,copy_src:4,copy_dst:8,index:16,vertex:32,uniform:64,storage:128,indirect:256,query_resolve:512};function Pi(t){const e=globalThis.GPUBufferUsage;return t.reduce((n,r)=>n|lu(r,e),0)}function lu(t,e){const n=t.toUpperCase();return(e==null?void 0:e[n])??cu[t]}function Zs(){var t;return((t=globalThis.GPUMapMode)==null?void 0:t.READ)??1}const du={copy_src:1,copy_dst:2,texture_binding:4,storage_binding:8,render_attachment:16};function uu(t){const e=globalThis.GPUTextureUsage;return t.reduce((n,r)=>n|fu(r,e),0)}function fu(t,e){const n=t.toUpperCase();return(e==null?void 0:e[n])??du[t]}function wc(t){return"__vgpuMockBytes"in t}function eo(t){return"__vgpuMockBytes"in t}let hu=1;function pa(t){return Object.freeze({kind:t,id:hu++})}class ga{constructor(){B(this,"callbacks",new Set);B(this,"destroyed",!1)}onDestroy(e,n){return this.destroyed?(n(e),()=>{}):(this.callbacks.add(n),()=>{this.callbacks.delete(n)})}emit(e){if(this.destroyed)return!1;this.destroyed=!0;const n=[...this.callbacks];this.callbacks.clear();for(const r of n)r(e);return!0}}var pr,gi;class rr{constructor(e,n,r,i="owned"){oe(this,pr);B(this,"device");B(this,"gpu");B(this,"options");B(this,"ownership");B(this,"destroySignal",new ga);B(this,"identity",pa("buffer"));B(this,"destroyed",!1);this.device=e,this.gpu=n,this.options=r,this.ownership=i,Object.defineProperty(this,"assertUsable",{value:a=>V(this,pr,gi).call(this,a)})}get resourceIdentity(){return this.identity}onDestroy(e){return this.destroySignal.onDestroy(this,e)}write(e,n=0){V(this,pr,gi).call(this,"Buffer.write"),this.ownership==="external"&&this.validateExternalOperation("write",n,e.byteLength,"copy_dst");try{this.device.queue.writeBuffer(this.gpu,n,e)}catch(r){throw this.ownership!=="external"?r:qi("Buffer.write","The external GPUBuffer rejected the write operation.",r)}}async read(e,n=0){V(this,pr,gi).call(this,"Buffer.read"),this.ownership==="external"&&this.validateExternalOperation("read",n,e,"copy_src");try{const r=await this.device.readback.read(this.gpu,e,n);return V(this,pr,gi).call(this,"Buffer.read"),r}catch(r){throw r instanceof Jt||this.ownership!=="external"?r:qi("Buffer.read","The external GPUBuffer rejected the read operation.",r)}}destroy(){this.destroyed||(this.destroyed=!0,this.destroySignal.emit(this),this.ownership==="owned"&&!wc(this.gpu)&&this.gpu.destroy())}dispose(){this.destroy()}validateExternalOperation(e,n,r,i){if(!(Number.isSafeInteger(n)&&n>=0&&n%4===0&&Number.isSafeInteger(r)&&r>=0&&r%4===0&&n<=this.options.size&&r<=this.options.size-n))throw qi(`Buffer.${e}`,"External buffer offsets and lengths must be non-negative, 4-byte aligned, and within the buffer size.");if((this.gpu.usage&Pi([i]))===0)throw qi(`Buffer.${e}`,`External buffer is missing ${i.toUpperCase()} usage.`)}}pr=new WeakSet,gi=function(e="Buffer"){if(this.destroyed)throw new Jt({code:"VGPU-BUFFER-DISPOSED",message:"Buffer is destroyed.",where:e,fix:"Wrap or create a live GPUBuffer before using it."});this.device.assertUsable(e)};function qi(t,e,n){return new Jt({code:"VGPU-EXTERNAL-BUFFER-VALIDATION",message:e,where:t,cause:n,fix:"Use a buffer with the required usage flags and an aligned in-range operation."})}function mu(t){if(bu(t))throw vu();const e={version:1,mappings:[]},n={version:1,modules:[{path:"<runtime>",text:t}],diagnostics:[],sourceMap:e,cacheKey:pu(t)};return{kind:"wgsl",wgsl:t,source:{text:t,path:"<runtime>",imports:[]},ast:n,sourceMap:e,diagnostics:[],cacheKey:n.cacheKey,entryPoints:gu(t),stats:{lines:t.split(/\r?\n/).length,bytes:new TextEncoder().encode(t).byteLength,bindGroups:0}}}function pu(t){let e=2166136261;for(let n=0;n<t.length;n++)e=Math.imul(e^t.charCodeAt(n),16777619);return{default:`vgpu-wgsl-1:${(e>>>0).toString(16).padStart(8,"0")}`}}function gu(t){const e=[],n=/@(vertex|fragment|compute)\s+fn\s+([A-Za-z_][A-Za-z0-9_]*)/g;for(const r of t.matchAll(n))e.push(r[2]);return e}function bu(t){const e=t.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"").trimStart();return e.startsWith("import ")||e.startsWith("import{")}function vu(){const t=new Error("Runtime WGSL strings cannot contain import statements. Use a build-time loader or @vgpu/wgsl/runtime.");return t.name="VGPUWGSLRuntimeImportError",t.code="VGPU-WGSL-RUNTIME-IMPORT",t.severity="error",t.source="wgsl",t}const to=Pi(["copy_dst","map_read"]);class yu{constructor(e){B(this,"device");this.device=e}async read(e,n,r){if(wc(e))return e.__vgpuMockBytes.slice(r,r+n).buffer;const i=this.device.createBuffer({size:n,usage:to});try{const a=this.device.createCommandEncoder();a.copyBufferToBuffer(e,r,i,0,n),this.device.queue.submit([a.finish()]),await i.mapAsync(Zs());const o=i.getMappedRange().slice(0);return no(i),o}finally{ro(i)}}async readTexture(e,n,r){const[i,a]=n,o=oa(r,"Readback.readTexture"),c=o.bytesPerPixel,l=wu(i*c,256),d=l*a,u=this.device.createBuffer({size:d,usage:to});let f;try{const g=this.device.createCommandEncoder();g.copyTextureToBuffer({texture:e},{buffer:u,bytesPerRow:l,rowsPerImage:a},{width:i,height:a}),this.device.queue.submit([g.finish()]),await u.mapAsync(Zs());const v=new Uint8Array(u.getMappedRange());f=new Uint8Array(i*a*c);for(let M=0;M<a;M++){const k=M*l,m=M*i*c;f.set(v.subarray(k,k+i*c),m)}no(u)}finally{ro(u)}return o.swizzle==="bgra-to-rgba"&&xc(f),f}destroy(){}}function no(t){try{t.unmap()}catch{}}function ro(t){try{t.destroy()}catch{}}function wu(t,e){return Math.ceil(t/e)*e}const io={r8unorm:{bytesPerPixel:1,components:1,componentType:"unorm8"},rg8unorm:{bytesPerPixel:2,components:2,componentType:"unorm8"},rgba8unorm:{bytesPerPixel:4,components:4,componentType:"unorm8"},"rgba8unorm-srgb":{bytesPerPixel:4,components:4,componentType:"unorm8"},bgra8unorm:{bytesPerPixel:4,components:4,componentType:"unorm8",swizzle:"bgra-to-rgba"},"bgra8unorm-srgb":{bytesPerPixel:4,components:4,componentType:"unorm8",swizzle:"bgra-to-rgba"},r16float:{bytesPerPixel:2,components:1,componentType:"float16"},rg16float:{bytesPerPixel:4,components:2,componentType:"float16"},rgba16float:{bytesPerPixel:8,components:4,componentType:"float16"},r32float:{bytesPerPixel:4,components:1,componentType:"float32"},rg32float:{bytesPerPixel:8,components:2,componentType:"float32"},rgba32float:{bytesPerPixel:16,components:4,componentType:"float32"}};function oa(t,e){const n=io[t];if(n)return n;throw new Jt({code:"VGPU-CORE-UNSUPPORTED-FORMAT",message:`Texture.read does not support format ${t}. Supported formats: ${Object.keys(io).join(", ")}.`,where:e})}function xu(t,e,n="Texture.readFloats"){const r=oa(e,n),i=r.bytesPerPixel/r.components,a=Math.floor(t.byteLength/i),o=new Float32Array(a),c=new DataView(t.buffer,t.byteOffset,t.byteLength);for(let l=0;l<a;l++)r.componentType==="unorm8"?o[l]=c.getUint8(l)/255:r.componentType==="float16"?o[l]=Mu(c.getUint16(l*2,!0)):o[l]=c.getFloat32(l*4,!0);return o}function Mu(t){const e=t&32768?-1:1,n=t>>10&31,r=t&1023;return n===0?e*r*2**-24:n===31?r===0?e*Number.POSITIVE_INFINITY:Number.NaN:e*(r+1024)*2**(n-25)}function Su(t,e,n){const r=t.slice(0,e[0]*e[1]*n.bytesPerPixel);return n.swizzle==="bgra-to-rgba"&&xc(r),r}function xc(t){for(let e=0;e<t.length;e+=4){const n=t[e];t[e]=t[e+2],t[e+2]=n}}function ku(t){return{size:t,usage:Pi(["copy_src","copy_dst"])}}class _u{constructor(e,n=()=>{}){B(this,"gpu");B(this,"guard");this.gpu=e,this.guard=n}writeBuffer(e,n,r){this.guard("Queue.writeBuffer"),this.gpu.writeBuffer(e,n,r)}async flush(){var e,n;this.guard("Queue.flush"),await((n=(e=this.gpu).onSubmittedWorkDone)==null?void 0:n.call(e)),this.guard("Queue.flush")}}class Eu{constructor(e,n){B(this,"gpu");B(this,"resolved");this.gpu=e,this.resolved=n}dispose(){}get kind(){return this.resolved.kind}get source(){return this.resolved.source}get code(){return this.resolved.wgsl}get entryPoints(){return this.resolved.entryPoints}get stats(){return this.resolved.stats}}const Cu=Symbol.for("vgpu/Texture"),Tu=Symbol.for("vgpu/Texture/resizeLock");var oc;oc=Cu;class ei{constructor(e,n,r,i="owned"){B(this,"device");B(this,"ownership");B(this,oc,!0);B(this,"destroySignal",new ga);B(this,"identity",pa("texture"));B(this,"currentGpu");B(this,"currentOptions");B(this,"defaultView",null);B(this,"resizeLock");B(this,"destroyed",!1);this.device=e,this.ownership=i,this.currentGpu=n,this.currentOptions=r,Object.defineProperty(this,Tu,{value:a=>{this.resizeLock=a}})}get gpu(){return this.currentGpu}get options(){return this.currentOptions}get size(){return this.options.size}get format(){return this.options.format}get usage(){return this.options.usage}get mipLevelCount(){return this.options.mipLevelCount??1}get sampleCount(){return this.options.sampleCount??1}get dimension(){return this.options.dimension??"2d"}get viewFormats(){return this.options.viewFormats??[]}get label(){return this.options.label}get resourceIdentity(){return this.identity}onDestroy(e){return this.destroySignal.onDestroy(this,e)}get view(){return this.assertAlive(),this.defaultView??(this.defaultView=this.createView()),this.defaultView}createView(e){return this.assertAlive("Texture.createView"),this.gpu.createView(e)}resize(e){if(this.assertAlive(),this.ownership==="external")throw new Jt({code:"VGPU-CORE-EXTERNAL-TEXTURE",message:"Texture wraps an externally owned GPUTexture and cannot be resized.",where:"Texture.resize"});if(this.resizeLock)throw new Jt({code:"VGPU-CORE-TEXTURE-RESIZE-LOCKED",message:this.resizeLock,where:"Texture.resize"});const n=this.options.size[2]??1,r=e[2]??n;if(this.options.size[0]===e[0]&&this.options.size[1]===e[1]&&n===r)return!1;const i=e[2]===void 0&&this.options.size[2]===void 0?[e[0],e[1]]:[e[0],e[1],r],a={...this.options,size:i},o=this.gpu;return this.currentGpu=this.device.gpu.createTexture(Mc(a)),this.currentOptions=a,this.defaultView=null,o.destroy(),!0}async read(){this.assertAlive("Texture.read");const e=oa(this.options.format,"Texture.read");if(eo(this.gpu))return Su(this.gpu.__vgpuMockBytes,this.options.size,e);const n=await this.device.readback.readTexture(this.gpu,this.options.size,this.options.format);return this.assertAlive("Texture.read"),n}async readFloats(){return oa(this.options.format,"Texture.readFloats"),xu(await this.read(),this.options.format)}destroy(){this.destroyed||(this.destroyed=!0,this.defaultView=null,this.destroySignal.emit(this),this.ownership!=="external"&&(eo(this.gpu)||this.gpu.destroy()))}dispose(){this.destroy()}assertAlive(e="Texture"){var n,r;if(this.destroyed)throw new Jt({code:"VGPU-CORE-TEXTURE-DESTROYED",message:"Texture is destroyed",where:e});(r=(n=this.device).assertUsable)==null||r.call(n,e)}}function Mc(t){const e={label:t.label,size:{width:t.size[0],height:t.size[1],depthOrArrayLayers:t.size[2]??1},format:t.format,usage:uu(t.usage)};return t.mipLevelCount!==void 0&&(e.mipLevelCount=t.mipLevelCount),t.sampleCount!==void 0&&(e.sampleCount=t.sampleCount),t.dimension!==void 0&&(e.dimension=t.dimension),t.viewFormats!==void 0&&(e.viewFormats=[...t.viewFormats]),e}var Ct,jt;class Iu{constructor(e,n=null,r="owned",i={}){oe(this,Ct);B(this,"gpu");B(this,"adapterInfo");B(this,"queue");B(this,"readback");B(this,"isCompatibilityMode");B(this,"scopes",[]);B(this,"ownership");B(this,"state","alive");B(this,"lossInfo");B(this,"observeLoss",!0);this.gpu=e,this.adapterInfo=n,Object.defineProperty(this,"assertUsable",{value:c=>V(this,Ct,jt).call(this,c)}),this.ownership=typeof r=="string"?r:"owned";const a=typeof r=="string"?i:r;this.isCompatibilityMode=a.isCompatibilityMode??!1,this.queue=new _u(e.queue,c=>V(this,Ct,jt).call(this,c)),this.readback=new yu(e);const o=e.lost;o&&typeof o.then=="function"&&Promise.resolve(o).then(c=>{!this.observeLoss||this.state!=="alive"||(this.lossInfo=c,this.state="lost")},()=>{})}get limits(){return V(this,Ct,jt).call(this,"Device.limits"),this.gpu.limits}get features(){return V(this,Ct,jt).call(this,"Device.features"),this.gpu.features}createShader(e){V(this,Ct,jt).call(this,"Device.createShader");const n=typeof e=="string"?mu(e):e;return new Eu(this.gpu.createShaderModule({code:n.wgsl}),n)}createTexture(e){return V(this,Ct,jt).call(this,"Device.createTexture"),new ei(this,this.gpu.createTexture(Mc(e)),e)}createBuffer(e){V(this,Ct,jt).call(this,"Device.createBuffer");const n=Au(e);n&&this.captureError(n);const r=n?ku(Math.max(4,e.size||4)):Lu(e);return new rr(this,this.gpu.createBuffer(r),e)}wrapBuffer(e){if(V(this,Ct,jt).call(this,"Device.wrapBuffer"),!Fu(e))throw new Jt({code:"VGPU-EXTERNAL-BUFFER-INVALID",message:"Device.wrapBuffer requires a GPUBuffer with finite size and usage properties.",where:"Device.wrapBuffer",fix:"Pass a live GPUBuffer created for this GPUDevice."});const n={size:e.size,usage:Du(e.usage),...e.label?{label:e.label}:{}};return new rr(this,e,n,"external")}pushErrorScope(e){var n,r;V(this,Ct,jt).call(this,"Device.pushErrorScope"),this.scopes.push([]),(r=(n=this.gpu).pushErrorScope)==null||r.call(n,e)}async popErrorScope(){var r,i;V(this,Ct,jt).call(this,"Device.popErrorScope");const e=this.scopes.pop(),n=await((i=(r=this.gpu).popErrorScope)==null?void 0:i.call(r));return V(this,Ct,jt).call(this,"Device.popErrorScope"),(e==null?void 0:e[0])??Pu(n)??null}destroy(){if(this.state==="disposed")return;const e=this.state==="lost";this.state="disposed",this.observeLoss=!1,this.scopes.length=0,this.readback.destroy(),this.ownership==="owned"&&!e&&this.gpu.destroy()}dispose(){this.destroy()}captureError(e){const n=this.scopes.at(-1);if(n)n.push(e);else throw e}}Ct=new WeakSet,jt=function(e){var i,a;if(this.state==="alive")return;if(this.state==="disposed")throw new Jt({code:"VGPU-DEVICE-DISPOSED",message:"The GPU device wrapper has been disposed.",where:e,fix:"Create a new Gpu instance before performing more work."});const n=(i=this.lossInfo)==null?void 0:i.reason,r=(a=this.lossInfo)==null?void 0:a.message;throw new Jt({code:"VGPU-DEVICE-LOST",message:`The GPU device was lost${n?` (${n})`:""}${r?`: ${r}`:"."}`,where:e,cause:this.lossInfo})};function Au(t){return!Number.isFinite(t.size)||t.size<=0?ao("Buffer size must be greater than zero."):t.usage.length===0?ao("Buffer usage must not be empty."):null}function ao(t){return new Jt({code:"VGPU-CORE-INVALID-USAGE",message:t,where:"Device.createBuffer"})}function Lu(t){return{label:t.label,size:t.size,usage:Pi(t.usage)}}function Pu(t){return t?new Jt({code:"VGPU-CORE-VALIDATION",message:t.message,where:"GPUDevice.popErrorScope",cause:t}):null}function Fu(t){if(typeof t!="object"&&typeof t!="function"||t===null)return!1;const e=t;return Number.isSafeInteger(e.size)&&(e.size??-1)>=0&&Number.isSafeInteger(e.usage)&&(e.usage??-1)>=0&&typeof e.destroy=="function"}const $u=["map_read","map_write","copy_src","copy_dst","index","vertex","uniform","storage","indirect","query_resolve"];function Du(t){return $u.filter(e=>(t&Pi([e]))!==0)}const Sc=new WeakMap,Ru=new WeakMap;function Gu(t,e){return Sc.set(t,Nu(e)),t}function Mi(t){return Sc.get(t)}function kc(t){return Ru.get(t)}function Nu(t){return{entries:t.entries.map(e=>({...e}))}}let X=class extends bs{};function Bu(t,e,n,r,i,a){const o=e==="vertex"?"Vertex":"Fragment",c=e==="vertex"?"VERTEX":"FRAGMENT",l=`maxStorageBuffersIn${o}Stage`;return new X({code:`VGPU-LIMIT-STORAGE-${c}`,message:`${o} entry '${n}' in '${t}' uses ${r} storage buffer(s), but device limit ${l} is ${i}.`,fix:e==="vertex"?`Request init({ requiredLimits: { ${l}: ${r} } }) if the adapter supports it, or move vertex data to geometry(gpu, ...) vertex streams.`:`Request init({ requiredLimits: { ${l}: ${r} } }) if the adapter supports it, or reduce fragment storage buffers.`,where:`${t}.pipelineLayout`,detail:{stage:e,entryPoint:n,count:r,limit:i,bindings:a.map(({name:d,group:u,binding:f})=>({name:d,group:u,binding:f}))}})}function Ou(t,e,n,r,i){return new X({code:"VGPU-SET-TEXTURE-FILTERABILITY",message:`${r} (${n}) cannot satisfy filtering texture '${e.name}' @group(${e.group}) @binding(${e.binding}).`,fix:"Use a filterable format; request float32-filterable for rgba32float when supported; or use textureLoad without a sampler.",where:`${t}.set`,detail:{format:n,group:e.group,binding:e.binding,bindingName:e.name,resourceName:r,samplerName:i==null?void 0:i.name,samplerGroup:i==null?void 0:i.group,samplerBinding:i==null?void 0:i.binding}})}function zu(t,e){const n=gf(t,e);return new X({code:"VGPU-R1-BINDING-NEVER-SET",message:`Unset \`${e.name}\` @group(${e.group}) @binding(${e.binding}) in '${t}'. Fix: ${n}; or ${t}.group(${e.group}, bindGroup).`,where:`${t}.draw`})}function _c(t,e){const n=e==="lib"?"lib-owned by its first JS set()":"user-owned by its first resource set()",r=e==="lib"?`Fix: pass a resource from the start: wave.set({ ${t}: new Uniform(gpu.device, { size: 4 }) }).`:`Fix: pass JS values from the first set(): wave.set({ ${t}: jsValue }).`;return new X({code:"VGPU-R1-OWNERSHIP-FLIP",message:`\`${t}\` is ${n}; ownership cannot change. ${r}`,where:"set"})}function Uu(t,e){return new X({code:"VGPU-R4-GROUP-CLAIMED",message:`group ${e} of '${t}' is claimed; set() cannot update it.`,fix:`Call set() first, or build from ${t}.layout(${e}); pass dynamic offsets to p.draw().`,where:`${t}.set`})}function Vu(t,e,n,r){return new X({code:"VGPU-R4-GROUP-INCOMPATIBLE",message:`claimed group ${e} in '${t}' is incompatible: ${n}.`,fix:`Build from ${t}.layout(${e}, { dynamicOffsets? }) then call ${t}.group(${e}, bindGroup).`,where:`${t}.group`,cause:r})}function Qr(t,e,n){return new X({code:"VGPU-R4-GROUP-VALIDATION",message:`WebGPU rejected claimed group ${e} in '${t}'.`,fix:`Build from ${t}.layout(${e}); pass offsets via p.draw(draw, { offsets: { ${e}: [...] } }).`,where:`${t}.draw`,cause:n,detail:{drawLabel:t,group:e}})}function so(t,e){return new X({code:"VGPU-BLEND-INVALID",message:`Invalid blend '${String(e)}' in '${t}'.`,fix:'Use "alpha", "additive", "premultiplied", or { color, alpha? } components.',where:"draw"})}function oo(t,e){return new X({code:"VGPU-BLEND-CONSTANT-INVALID",message:`Invalid blendConstant in '${t}': ${e}`,fix:'Use [r, g, b, a] finite numbers with a blend whose color or alpha uses "constant"/"one-minus-constant"; omit it to keep the pass default (0, 0, 0, 0).',where:"draw"})}function co(t,e){return new X({code:"VGPU-WRITEMASK-INVALID",message:`Invalid writeMask ${e} in '${t}'.`,fix:"Use an array of r/g/b/a; omit it for all channels.",where:"draw"})}function qa(t,e,n="draw"){return new X({code:"VGPU-COLORS-INVALID",message:`Invalid colors in '${t}': ${e}`,fix:"Use one { blend?, writeMask? } or null entry per color attachment of the target, aligned by index; omit colors to apply the top-level blend/writeMask to every attachment.",where:n})}function qu(t,e){return new X({code:"VGPU-CULL-INVALID",message:`Invalid cull '${String(e)}' in '${t}'.`,fix:'Use "none", "front", or "back"; omit it for no culling.',where:"draw"})}function Wu(t,e){return new X({code:"VGPU-FRONTFACE-INVALID",message:`Invalid frontFace '${String(e)}' in '${t}'.`,fix:'Use "ccw" or "cw"; omit it for counter-clockwise.',where:"draw"})}function lo(t,e){return new X({code:"VGPU-UNCLIPPED-DEPTH-INVALID",message:`Invalid unclippedDepth in '${t}': ${e}`,fix:'Use a boolean. unclippedDepth: true needs the "depth-clip-control" device feature — request it with init({ requiredFeatures: ["depth-clip-control"] }) on an adapter that supports it. Omit the option to keep depth clipping.',where:"draw"})}function Ln(t,e){return new X({code:"VGPU-DEPTH-INVALID",message:`Invalid depth in '${t}': ${e}`,fix:'Use false or { write?, compare?, bias?, biasSlopeScale?, biasClamp? }; omit it for { write: true, compare: "less-equal" }.',where:"draw"})}function Or(t,e,n="draw"){return new X({code:"VGPU-STENCIL-INVALID",message:`Invalid stencil in '${t}': ${e}`,fix:`Use { front?, back?, readMask?, writeMask?, ref? } with GPUCompareFunction/GPUStencilOperation faces and u32 masks, against a target whose depth format has a stencil aspect (depth: "depth24plus-stencil8"); omit it for WebGPU's pass-through defaults.`,where:n})}function Zi(t,e,n="draw"){return new X({code:"VGPU-MULTISAMPLE-INVALID",message:`Invalid multisample in '${t}': ${e}`,fix:"Use { alphaToCoverage?, mask? }: alphaToCoverage needs a target created with msaa: true, and mask must be an integer in [0, 0xFFFFFFFF] (bits above the target's sampleCount are ignored). Omit multisample for full-coverage defaults.",where:n})}function Wi(t,e,n="draw"){return new X({code:"VGPU-CONSTANTS-INVALID",message:`Invalid constants in '${t}': ${e}`,fix:"Key WGSL `override` constants by name, or by the decimal string of N when the declaration has @id(N); values are finite numbers or booleans, converted to the override's WGSL type (bool/i32/u32/f32/f16). Every override without a default value must be provided. Omit constants to keep the WGSL defaults.",where:n})}function ea(t,e,n="draw"){return new X({code:"VGPU-ENTRY-INVALID",message:`Invalid entry in '${t}': ${e}`,fix:"Name an entry point declared in the shader with the matching stage — { vertex?, fragment? } strings for draw, one @compute name string for compute. Omit entry (or a field) to use the first entry point of that stage.",where:n})}function fr(t,e,n){return new X({code:"VGPU-INDIRECT-INVALID",message:`Invalid indirect in '${t}': ${e}`,fix:"Pass a storage buffer created with storage(gpu, bytes, { indirect: true }) — bare, or as { buffer, offset? } with a 4-aligned byte offset — sized so the GPU-read arguments fit: 16 bytes for drawIndirect, 20 for drawIndexedIndirect, 12 for dispatchWorkgroupsIndirect. Omit indirect to use CPU-side counts.",where:n})}function ju(){return new X({code:"VGPU-PASS-PRESERVE-MSAA",message:"clear:false cannot preserve MSAA; use a non-MSAA target.",fix:"Use non-MSAA for accumulation.",where:"Frame.pass"})}function uo(t,e="expected a number in [0, 1].",n='Use 1 (default), or 0 with depth: { compare: "greater" } for reversed-Z.'){return new X({code:"VGPU-PASS-CLEARDEPTH-INVALID",message:`clearDepth received ${String(t)}; ${e}`,fix:n,where:"Frame.pass"})}function Pn(t){return new X({code:"VGPU-PASS-VIEWPORT-INVALID",message:`Invalid viewport: ${t}`,fix:"Use { x?, y?, width, height, minDepth?, maxDepth? } finite numbers within device limits; omit it for the full target.",where:"Frame.pass"})}function Ea(t){return new X({code:"VGPU-PASS-SCISSOR-INVALID",message:`Invalid scissor: ${t}`,fix:"Use [x, y, width, height] non-negative integers with x + width and y + height within the target's current pixel size; omit it for the full target.",where:"Frame.pass"})}function Hu(){return new X({code:"VGPU-PASS-PRESERVE-CLEARDEPTH",message:"clear:false preserves depth; clearDepth cannot apply.",fix:"Remove clearDepth, or let the pass clear.",where:"Frame.pass"})}function fo(t){return new X({code:"VGPU-PASS-CLEARSTENCIL-INVALID",message:`clearStencil ${t}`,fix:`Use an integer in [0, 0xFFFFFFFF] on a target whose depth format has a stencil aspect, e.g. depth: "depth24plus-stencil8"; the value is masked to the stencil aspect's bit width.`,where:"Frame.pass"})}function Ku(){return new X({code:"VGPU-PASS-PRESERVE-CLEARSTENCIL",message:"clear:false preserves stencil; clearStencil cannot apply.",fix:"Remove clearStencil, or let the pass clear.",where:"Frame.pass"})}function mr(t,e,n="Frame.pass"){return new X({code:"VGPU-PASS-DEPTH-READONLY",message:`depthReadOnly ${t}`,fix:e,where:n})}function Yu(){return new X({code:"VGPU-PASS-DEPTH-READONLY-MSAA",message:`depthReadOnly cannot read an MSAA target's depth: multisampled depth is stored with storeOp "discard", so a read-only pass tests against discarded contents.`,fix:"Use a non-MSAA target for read-only depth, or drop depthReadOnly and let the pass own its depth.",where:"Frame.pass"})}function Xu(t,e,n="timer"){return new X({code:"VGPU-TIMER-INVALID",message:`Invalid timer use: ${t}`,fix:e,where:n})}function Ju(t,e,n="visibility"){return new X({code:"VGPU-VIS-INVALID",message:`Invalid visibility use: ${t}`,fix:e,where:n})}function Qu(){return new X({code:"VGPU-QUERY-NO-VISIBILITY",message:"occlusion() needs the pass to be opened with a visibility instance; the render pass has no occlusionQuerySet to write into.",fix:"Open the pass with f.pass({ target, visibility: vis }, ...) using the visibility(gpu) instance that created the query handle.",where:"FramePass.occlusion"})}function Zu(){return new X({code:"VGPU-QUERY-NESTED",message:"occlusion() cannot nest inside an active occlusion() body; WebGPU allows one active occlusion query per pass at a time.",fix:"Encode each occlusion scope sequentially: p.occlusion(a, ...); p.occlusion(b, ...).",where:"FramePass.occlusion"})}function Wa(t="Frame.pass"){return new X({code:"VGPU-TARGET-REQUIRED",message:"Target required. Fix: pass surface(gpu, canvas) or target(gpu, { size }) as { target }.",where:t})}function ef(t,e,n,r){return new X({code:t,message:`${t}: ${n}`,fix:r,where:e})}function vs(t,e){return ef("VGPU-MESH-RANGE-INVALID",t,e,"Use index ranges for indexed geometries, vertex ranges otherwise, within geometry counts.")}function tf(t){return new X({code:"VGPU-PIPELINE-LAYOUT-GAP",message:`Pipeline bind group ${t} is missing.`,fix:"Use consecutive @group() indices starting at 0.",where:"pipeline layout"})}function hi(t,e,n){return new X({code:"VGPU-COMPILE-FAILED",message:"WebGPU pipeline compilation failed.",fix:"Check WGSL, vertex layouts, and target signature.",where:t,cause:e,detail:n?{signature:n}:void 0})}function ho(t){return new X({code:"VGPU-COMPILE-DISPOSED",message:"GPU disposed during pipeline compilation.",where:t})}function ji(t,e){return new X({code:"VGPU-COMPILE-SIGNATURE-INVALID",message:`Invalid TargetSignature: ${e}`,fix:"Pass { colors, depth?, sampleCount?:1|4 } or a Target.",where:t})}function nf(t){return new X({code:"VGPU-TARGET-DEPTH-STENCIL-ONLY",message:`depth received '${t}'; stencil-only depth targets are not supported yet.`,fix:'Use a format with a depth aspect such as "depth24plus" or "depth24plus-stencil8".',where:"target"})}function Ec(){return new X({code:"VGPU-TARGET-SIZE-REQUIRED",message:"Target size required. Fix: target(gpu, { size: [w,h] }); update surface-derived targets in onResize.",where:"target"})}function Cc(t){return new X({code:"VGPU-SURFACE-NOT-IN-FRAME",message:"Surface targets are only available inside frame(gpu).",fix:"surface passes must run inside frame(gpu, ...); precompile against an offscreen target(gpu, ...) instead",where:t})}function rf(){return new X({code:"VGPU-SURFACE-CONTEXT",message:"Canvas WebGPU context failed. Fix: check navigator.gpu and remove any existing 2d/webgl context.",where:"surface"})}function af(t){return new X({code:"VGPU-SURFACE-DUPLICATE",message:`Canvas already has surface${t?` '${t}'`:""}. Fix: reuse or dispose it.`,where:"surface"})}function sf(t){return new X({code:"VGPU-SURFACE-DISPOSED",message:`Surface '${t??"surface"}' is disposed. Fix: call surface(gpu, canvas).`,where:"surface"})}function of(){return new X({code:"VGPU-SURFACE-AUTORESIZE-UNSUPPORTED",message:"autoResize needs clientWidth. Fix: call surface.resize([w,h]) for OffscreenCanvas; onResize still fires.",where:"surface"})}function cf(t){return new X({code:"VGPU-SURFACE-RESIZE-REENTRANT",message:`Cannot resize this surface${t?` '${t}'`:""} in onResize. Fix: resize derived targets only.`,where:"surface.resize"})}function lf(t){return new X({code:"VGPU-CLEAR-COLOR-INVALID",message:`Invalid ${t}: expected four finite numbers.`,fix:"Assign [r, g, b, a] or a GPUColor object ({ r, g, b, a }).",where:t})}function df(t){return new X({code:"VGPU-CLOCK-DELTA-INVALID",message:`clock.advance() received ${String(t)}; expected a finite, non-negative number of seconds.`,fix:"Pass the elapsed seconds, e.g. clock(gpu).advance(1 / 60); use frame(gpu) alone to advance with wall-clock time.",where:"clock.advance"})}function Tc(){return new X({code:"VGPU-FRAME-REENTRANT",message:"Nested frame(gpu) is invalid. Fix: queue work for the next frame.",where:"frame"})}function mo(t){return new X({code:"VGPU-FRAME-CANCELED",message:"the frame was canceled; its command encoder was dropped and nothing more can be encoded or submitted on it.",fix:"Open a new frame(gpu) for further work; cancel() is the last operation on a frame.",where:t})}function uf(t){return new X({code:"VGPU-FRAME-PASS-ACTIVE",message:"the frame cannot be canceled while a pass callback is active.",fix:"Return from the frame.pass(...) callback first, then call frame.cancel(); this keeps pass descriptor resources alive until the pass is closed.",where:t})}function ff(t){return new X({code:"VGPU-FRAME-SUBMITTED",message:"the frame was already submitted; submitted GPU work cannot be canceled.",fix:"Call cancel() only on a frame you decided not to submit; the frame you did submit needs no cleanup.",where:t})}function Bn(t,e,n){return new X({code:"VGPU-R1-BINDING-INCOMPATIBLE-RESOURCE",message:`binding \`${t.name}\` @group(${t.group}) @binding(${t.binding}) needs ${e}.`,fix:n,where:"set"})}function kt(t,e,n){return new X({code:"VGPU-RING1-UNSUPPORTED",message:e,fix:n,where:t})}function Hi(t){return mf(t)&&t.version!==1?new X({code:"VGPU-SHADER-SOURCE-INVALID",message:`VGPU-SHADER-SOURCE-INVALID: unsupported ShaderSource v${String(t.version)}; expected v1. Fix: update vgpu or regenerate it.`,where:"shader source"}):new X({code:"VGPU-SHADER-SOURCE-INVALID",message:`VGPU-SHADER-SOURCE-INVALID: expected WGSL or { version, wgsl }, got ${pf(t)}. Fix: configure @vgpu/wgsl loader-vite or loader-webpack.`,where:"shader source"})}function hf(t){return new X({code:"VGPU-R1-STORAGE-ALIASING",message:"`src` and writable `dst` alias. Fix: alternate them with pingPongStorage(gpu).",where:t})}function mf(t){return typeof t=="object"&&t!==null&&"version"in t}function pf(t){if(typeof t!="object"||t===null)return typeof t;try{const e=JSON.stringify(t);return e.length>80?`${e.slice(0,77)}...`:e}catch{return"object"}}function gf(t,e){switch(e.kind){case"sampler":return`${t}.set({${e.name}:sampler(gpu)})`;case"texture":return`${t}.set({${e.name}:scene.color})`;case"buffer":return e.addressSpace==="uniform"?`${t}.set({${e.name}:{ /* values */ }})`:`${t}.set({${e.name}:buffer})`;default:return`${t}.set({${e.name}:resource})`}}const po=["scheduler","resource","service"];function Fi(t){return{name:t}}const Ic=new WeakMap;function bf(t){const e=Ic.get(t);if(!e)throw new X({code:"VGPU-GPU-FOREIGN",message:"This object was not created by init(); it has no vgpu kernel.",fix:"Pass the gpu returned by init() from vgpu, vgpu/node or vgpu/mock.",where:"gpu"});return e}var gr,Ti,br,Ur,vr,yr;class vf{constructor(e){B(this,"device");oe(this,gr,new Map);oe(this,Ti,new Map(po.map(e=>[e,new Set])));oe(this,br,new Set);oe(this,Ur,new Set);oe(this,vr,new Set);oe(this,yr,!1);this.device=e}get disposed(){return P(this,yr)}service(e,n){const r=P(this,gr).get(e);if(r!==void 0)return r;const i=n(this);return P(this,gr).set(e,i),i}peekService(e){return P(this,gr).get(e)}own(e,n){const r=P(this,Ti).get(e);return r.add(n),()=>{r.delete(n)}}addErrorListener(e){return P(this,br).add(e),()=>{P(this,br).delete(e)}}reportError(e){if(P(this,yr))return Promise.resolve();const n=Promise.resolve().then(()=>{const r=[...P(this,br)];if(!r.length){console.error(e);return}for(const i of r)try{i(e)}catch(a){console.error(a)}});return this.trackDelivery(n)}trackDelivery(e){const n=Promise.resolve(e).then(()=>{},r=>{console.error(r)});return P(this,Ur).add(n),n.finally(()=>P(this,Ur).delete(n)),n}registerSettledSource(e){return P(this,vr).add(e),()=>{P(this,vr).delete(e)}}async settled(){const e=[...P(this,Ur),...[...P(this,vr)].flatMap(n=>n())];await Promise.allSettled(e)}dispose(){if(!P(this,yr)){ye(this,yr,!0);for(const e of po){const n=P(this,Ti).get(e);for(const r of[...n])r();n.clear()}P(this,gr).clear(),P(this,vr).clear(),P(this,br).clear(),this.device.dispose()}}}gr=new WeakMap,Ti=new WeakMap,br=new WeakMap,Ur=new WeakMap,vr=new WeakMap,yr=new WeakMap;function yf(t){const e=new vf(t),n={device:t,gpu:t.gpu,get disposed(){return e.disposed},onError:r=>e.addErrorListener(r),settled:()=>e.settled(),dispose:()=>{e.dispose()}};return Ic.set(n,e),n}async function wf(t,e={},n){return yf(await xf(t,e,n))}async function xf(t,e,n){return e.adapter||n?(e.adapter??n()).requestDevice(e):Mf(e)}async function Mf(t){var i;const n=await((i=globalThis.navigator.gpu)==null?void 0:i.requestAdapter({powerPreference:t.powerPreference}));if(!n)throw kt("init","navigator.gpu.requestAdapter() returned null.");ou(n.features,t.requiredFeatures);const r=await n.requestDevice({requiredFeatures:t.requiredFeatures,requiredLimits:t.requiredLimits});return new Iu(r,n.info??null)}function Ye(t,e){t.assertUsable(e)}function go(t,e){t.assertUsable(e)}const Ac=Symbol("vgpu.bindingResource");function Sf(t){return typeof(typeof t=="object"&&t!==null?t[Ac]:void 0)=="function"?t:void 0}const ja=Symbol("vgpu.geometry.layoutResolver");function Mn(t,e){const n=bf(t);if(n.disposed)throw Lc(e);return n}function Lc(t){return new X({code:"VGPU-GPU-DISPOSED",message:`${t}() ran after gpu.dispose(); the device and everything it owned are gone.`,fix:"Create resources before disposing the gpu, or init() a new one.",where:t})}function Pc(t,e,n,r){const i=t.own("resource",()=>n(e));return r==null||r(i),e}class Fc extends Error{constructor(n,r,i=1,a=1,o="error"){super(r);B(this,"code");B(this,"line");B(this,"column");B(this,"severity");B(this,"metadata");B(this,"relatedDiagnostics");B(this,"fix");B(this,"where");B(this,"cause");this.name="VGPUError",this.code=n,this.line=i,this.column=a,this.severity=o}}function kf(t,e,n={}){const r=new Fc(t,e,n.line??1,n.column??1,n.severity??"error");return n.fix!==void 0&&(r.fix=n.fix),n.where!==void 0&&(r.where=n.where),n.cause!==void 0&&(r.cause=n.cause),n.metadata!==void 0&&(r.metadata=n.metadata),r}function Je(t,e,n=1,r=1){return new Fc(t,e,n,r)}const _f=new Set(["fn","struct","const","alias","var","override"]);function Ef(t){var c,l,d,u;const e=[],n=[],r=[];let i=0,a=!1,o=0;for(;i<t.length;){const f=t[i];if(f.text==="{"){o++,i++;continue}if(f.text==="}"){o=Math.max(0,o-1),i++;continue}if($c(f)){i++;continue}if(o>0){i++;continue}if(f.text==="import"){if(a)throw Je("VGPU-WGSL-IMP-ORDER","Imports must precede declarations",f.line,f.column);const[k,m]=Cf(t,i);e.push(k),i=m;continue}if(f.text==="export"&&((c=t[i+1])==null?void 0:c.text)==="{")throw Je("VGPU-WGSL-EXP-REEXPORT-CYCLE","Re-export cycles are not supported",f.line,f.column);if(f.text==="@"&&((l=t[i+2])==null?void 0:l.text)==="export"&&((d=t[i+3])==null?void 0:d.text)==="@")throw Je("VGPU-WGSL-EXP-NOTDECL","Repeated export attributes",f.line,f.column);const g=f.text==="export"||f.text==="@"&&((u=t[i+2])==null?void 0:u.text)==="export",v=g?Tf(t,f.text==="export"?i+1:i+3):i,M=t[v];if(M&&_f.has(M.text)){const k=If(t,v);n.push({name:k,localName:k,kind:M.text}),g&&r.push({name:k,localName:k,kind:M.text}),a=!0}i++}return{imports:e,exports:r,locals:n}}function Cf(t,e){var o,c,l,d,u,f,g,v;let n=e+1;const r=[];if(((o=t[n])==null?void 0:o.text)==="{"){for(n++;t[n]&&t[n].text!=="}";){if($c(t[n])){n++;continue}const M=Ta(t[n]);let k=M;n++,((c=t[n])==null?void 0:c.text)==="as"&&(k=Ta(t[n+1]),n+=2),r.push({imported:M,local:k}),((l=t[n])==null?void 0:l.text)===","&&n++}n++,Ca(t[n],"from"),n++}else if(((d=t[n])==null?void 0:d.text)==="*")Ca(t[n+1],"as"),r.push({imported:"*",local:Ta(t[n+2]),namespace:!0}),n+=3,Ca(t[n],"from"),n++;else throw((u=t[n])==null?void 0:u.kind)==="string"?Je("VGPU-WGSL-IMP-SIDEEFFECT","Side-effect imports are not supported",t[n].line,t[n].column):Je("VGPU-WGSL-IMP-DEFAULT","Default imports are not supported",(f=t[n])==null?void 0:f.line,(g=t[n])==null?void 0:g.column);const i=t[n];if((i==null?void 0:i.kind)!=="string")throw Je("VGPU-WGSL-RES-NOTFOUND","Import path must be a string",i==null?void 0:i.line,i==null?void 0:i.column);const a=i.text.slice(1,-1);return n++,((v=t[n])==null?void 0:v.text)===";"&&n++,[{from:a,bindings:r,start:t[e].start,end:t[n-1].end},n]}function Tf(t,e){var n,r,i;for(;((n=t[e])==null?void 0:n.text)==="@";){if(e+=2,((r=t[e])==null?void 0:r.text)==="(")for(;t[e]&&t[e].text!==")";)e++;((i=t[e])==null?void 0:i.text)===")"&&e++}return e}function If(t,e){var r,i,a,o;let n=e+1;if(((r=t[e])==null?void 0:r.text)==="var"&&((i=t[n])==null?void 0:i.text)==="<")for(;t[n]&&t[n].text!==">";)n++;for(;n<t.length;n++)if(t[n].kind==="ident")return t[n].text;throw Je("VGPU-WGSL-EXP-NOTDECL","Exported declaration has no name",(a=t[e])==null?void 0:a.line,(o=t[e])==null?void 0:o.column)}function Ca(t,e){if((t==null?void 0:t.text)!==e)throw Je("VGPU-WGSL-IMP-DEFAULT",`Expected ${e}`,t==null?void 0:t.line,t==null?void 0:t.column)}function Ta(t){if((t==null?void 0:t.kind)!=="ident")throw Je("VGPU-WGSL-IMP-DEFAULT","Expected identifier",t==null?void 0:t.line,t==null?void 0:t.column);return t.text}function $c(t){return t.kind==="lineComment"||t.kind==="blockComment"}function Af(t,e){return e==="uniform"||e==="storage"?"buffer":t.kind==="sampler"?"sampler":t.kind==="texture"?t.textureKind==="texture_external"?"externalTexture":"texture":"unknown"}function Lf(t,e,n,r,i){if(t==="buffer")return Pf(e,n,i);if(r.kind==="sampler")return Ff(r);if(r.kind==="texture")return r.textureKind==="texture_external"?{kind:"externalTexture",externalTexture:{}}:r.textureKind.startsWith("texture_storage_")?$f(r):Df(r)}function Pf(t,e,n){return{kind:"buffer",buffer:{type:t==="uniform"?"uniform":e==="read"?"read-only-storage":"storage",hasDynamicOffset:!1,minBindingSize:n==null?void 0:n.size}}}function Ff(t){return{kind:"sampler",sampler:{type:t.comparison?"comparison":"filtering"}}}function $f(t){return{kind:"storageTexture",storageTexture:{access:Gf(t.access),format:t.texelFormat??"rgba8unorm",viewDimension:Dc(t.dimension)}}}function Df(t){return{kind:"texture",texture:{sampleType:Rf(t),viewDimension:Dc(t.dimension),multisampled:t.dimension==="multisampled_2d"||t.dimension==="depth_multisampled_2d"}}}function Rf(t){if(t.textureKind.startsWith("texture_depth_"))return"depth";const e=t.sampleType;return(e==null?void 0:e.kind)==="scalar"&&e.name==="i32"?"sint":(e==null?void 0:e.kind)==="scalar"&&e.name==="u32"?"uint":"unfilterable-float"}function Dc(t){switch(t){case"1d":return"1d";case"2d_array":case"depth_2d_array":return"2d-array";case"cube":case"depth_cube":return"cube";case"cube_array":case"depth_cube_array":return"cube-array";case"3d":return"3d";default:return"2d"}}function Gf(t){return t==="read"?"read-only":t==="read_write"?"read-write":"write-only"}const Yt=(1n<<64n)-1n,hr=11400714785074694791n,bi=14029467366897019727n,bo=1609587929392839161n,Rc=9650029242287828579n,vo=2870177450012600261n;function Nf(t,e=0n){const n=new TextEncoder().encode(t);let r=0,i;if(n.length>=32){let a=e+hr+bi,o=e+bi,c=e,l=e-hr;const d=n.length-32;do a=Br(a,mi(n,r)),r+=8,o=Br(o,mi(n,r)),r+=8,c=Br(c,mi(n,r)),r+=8,l=Br(l,mi(n,r)),r+=8;while(r<=d);i=Jn(a,1n)+Jn(o,7n)+Jn(c,12n)+Jn(l,18n),i=Ki(i,a),i=Ki(i,o),i=Ki(i,c),i=Ki(i,l)}else i=e+vo;for(i=i+BigInt(n.length)&Yt;r+8<=n.length;)i^=Br(0n,mi(n,r)),i=Jn(i,27n)*hr+Rc&Yt,r+=8;for(r+4<=n.length&&(i^=Bf(n,r)*hr&Yt,i=Jn(i,23n)*bi+bo&Yt,r+=4);r<n.length;)i^=BigInt(n[r])*vo&Yt,i=Jn(i,11n)*hr&Yt,r++;return i^=i>>33n,i=i*bi&Yt,i^=i>>29n,i=i*bo&Yt,i^=i>>32n,i.toString(16).padStart(16,"0")}function Br(t,e){return Jn(t+e*bi&Yt,31n)*hr&Yt}function Ki(t,e){return t^=Br(0n,e),t*hr+Rc&Yt}function Jn(t,e){return(t<<e|t>>64n-e)&Yt}function mi(t,e){let n=0n;for(let r=7;r>=0;r--)n=(n<<8n)+BigInt(t[e+r]);return n}function Bf(t,e){return BigInt(t[e])|BigInt(t[e+1])<<8n|BigInt(t[e+2])<<16n|BigInt(t[e+3])<<24n}function Of(t){return Nf(t)}function zf(t){return Of(t).slice(0,8)}function Uf(t,e){return`_vgsl_${zf(t)}__${e}`}function $t(t,e){const n=t.find(a=>a.name===e);if(!n)return;const r=n.args.map(a=>a.text).join(""),i=Number(r.replace(/[ui]$/,""));return Number.isFinite(i)?i:void 0}function ys(t){const e=[[]];let n=0,r=0;for(const i of t){if(i.text==="<"?n++:i.text===">"?n=Math.max(0,n-1):i.text==="("?r++:i.text===")"&&(r=Math.max(0,r-1)),i.text===","&&n===0&&r===0){e.push([]);continue}e[e.length-1].push(i)}return e.map(Gc).filter(i=>i.length>0)}function Gc(t){let e=0,n=t.length;for(;e<n&&t[e].text===",";)e++;for(;n>e&&t[n-1].text===",";)n--;return t.slice(e,n)}function Vf(t){if(t!==void 0&&Nc(t))return Number(t.replace(/[ui]$/,""))}function Nc(t){return/^(0|[1-9][0-9]*)([ui])?$/.test(t)}function Bc(t){if(t==="read"||t==="write"||t==="read_write")return t}function qf(t){return["f32","f16","i32","u32","bool"].find(e=>e===t)}function Wf(t){return{kind:"scalar",name:t==="f"?"f32":t==="h"?"f16":t==="i"?"i32":"u32"}}function Oc(t){return t==="f16"?2:4}function Ir(t,e){return Math.ceil(e/t)*t}function xn(t){var a;const e=Gc(t);if(e.length===0)throw Je("VGPU-WGSL-REFLECT-TYPE","Expected WGSL type");const n=e.map(o=>o.text).join(""),r=jf(n);if(r)return r;if(((a=e[1])==null?void 0:a.text)==="<"){const o=e[0].text,c=ys(e.slice(2,-1)),l=Hf(o,c);if(l)return l}const i=Kf(n);return i||Yf(n)}function jf(t){const e=qf(t);if(e)return{kind:"scalar",name:e};const n=t.match(/^vec([234])([fiuh])$/);if(n)return{kind:"vector",width:Number(n[1]),element:Wf(n[2])};const r=t.match(/^mat([234])x([234])([fh])$/);if(r){const i=r[3]==="h"?{kind:"scalar",name:"f16"}:{kind:"scalar",name:"f32"};return{kind:"matrix",columns:Number(r[1]),rows:Number(r[2]),element:i}}}function Hf(t,e){var n,r,i,a,o;if(t==="array"){const c=(n=e[1])==null?void 0:n.map(d=>d.text).join(""),l=c===void 0?void 0:Vf(c);return{kind:"array",element:xn(e[0]??[]),count:l,countExpression:c}}if(t==="atomic")return{kind:"atomic",element:xn(e[0]??[])};if(t==="vec2"||t==="vec3"||t==="vec4")return{kind:"vector",width:Number(t.slice(3)),element:xn(e[0]??[])};if(/^mat[234]x[234]$/.test(t))return{kind:"matrix",columns:Number(t[3]),rows:Number(t[5]),element:xn(e[0]??[])};if(t==="ptr")return{kind:"ptr",addressSpace:((r=e[0])==null?void 0:r.map(c=>c.text).join(""))??"",element:xn(e[1]??[]),access:(i=e[2])==null?void 0:i.map(c=>c.text).join("")};if(t==="sampler")return{kind:"sampler",comparison:!1};if(t.startsWith("texture_storage_"))return{kind:"texture",textureKind:t,dimension:t.slice(16),texelFormat:(a=e[0])==null?void 0:a.map(c=>c.text).join(""),access:Bc((o=e[1])==null?void 0:o.map(c=>c.text).join(""))};if(t.startsWith("texture_"))return{kind:"texture",textureKind:t,dimension:t.slice(8),sampleType:e[0]?xn(e[0]):void 0}}function Kf(t){if(t==="sampler"||t==="sampler_comparison")return{kind:"sampler",comparison:t==="sampler_comparison"};if(t==="texture_external")return{kind:"texture",textureKind:t};if(t.startsWith("texture_depth_"))return{kind:"texture",textureKind:t,dimension:t.slice(8)};if(t.startsWith("texture_"))return{kind:"texture",textureKind:t,dimension:t.slice(8)}}function Yf(t){return{kind:"identifier",name:t}}function ar(t){if((t==null?void 0:t.kind)!=="ident"&&(t==null?void 0:t.kind)!=="keyword")throw Je("VGPU-WGSL-REFLECT-PARSE","Expected identifier",t==null?void 0:t.line,t==null?void 0:t.column);return t.text}function Ar(t,e,n){var r,i;for(let a=e;a<t.length;a++)if(t[a].text===n)return a;throw Je("VGPU-WGSL-REFLECT-PARSE",`Expected ${n}`,(r=t[e])==null?void 0:r.line,(i=t[e])==null?void 0:i.column)}function Xf(t,e,n,r){for(let i=e;i<n;i++)if(t[i].text===r)return i}function ba(t,e,n){let r=0;for(let i=e;i<t.length;i++)if((t[i].text==="{"||t[i].text==="(")&&r++,(t[i].text==="}"||t[i].text===")")&&(r=Math.max(0,r-1)),r===0&&t[i].text===n)return i;return t.length}function ws(t,e){var a,o;const n=t[e].text,r=n==="("?")":n==="{"?"}":">";let i=0;for(let c=e;c<t.length;c++)if(t[c].text===n&&i++,t[c].text===r&&(i--,i===0))return c;throw Je("VGPU-WGSL-REFLECT-PARSE",`Unclosed ${n}`,(a=t[e])==null?void 0:a.line,(o=t[e])==null?void 0:o.column)}function xs(t,e){var i,a;const n=[];let r=e;for(;((i=t[r])==null?void 0:i.text)==="@";){const o=t[r],c=ar(t[r+1]);r+=2;let l=[];if(((a=t[r])==null?void 0:a.text)==="("){const d=ws(t,r);l=t.slice(r+1,d),r=d+1}n.push({name:c,args:l,token:o})}return[n,r]}function zr(t){switch(t.kind){case"scalar":return t.name;case"identifier":return t.name;case"vector":return`vec${t.width}<${zr(t.element)}>`;case"matrix":return`mat${t.columns}x${t.rows}<${zr(t.element)}>`;case"array":return`array<${zr(t.element)}${t.count===void 0?"":`,${t.count}`}>`;default:return t.kind}}function Jf(t){const e=t.find(r=>r.name==="workgroup_size");if(!e)return;const n=ys(e.args).map(r=>Number(r.map(i=>i.text).join("")));return[n[0]??1,n[1]??1,n[2]??1]}function Qf(t,e){var i;if(((i=t[e])==null?void 0:i.text)!=="<")return{after:e};const n=Ar(t,e,">"),r=ys(t.slice(e+1,n)).map(a=>a.map(o=>o.text).join(""));return{addressSpace:r[0],access:Bc(r[1]),after:n+1}}function Zf(t){var u,f,g;const e=[],n=[],r=[],i=[],a=[],o=[],c=t.tokens.filter(v=>v.kind!=="lineComment"&&v.kind!=="blockComment");let l=0,d=0;for(;l<c.length;){const v=c[l];if(v.text==="{"){d++,l++;continue}if(v.text==="}"){d=Math.max(0,d-1),l++;continue}if(d>0){l++;continue}const M=l,[k,m]=xs(c,l);l=m,((u=c[l])==null?void 0:u.text)==="export"&&l++;const S=(f=c[l])==null?void 0:f.text;if(S==="enable"){((g=c[l+1])==null?void 0:g.kind)==="ident"&&o.push(c[l+1].text),l=ba(c,l,";")+1;continue}if(S==="struct"){const C=eh(t,c,l);C.item&&e.push(C.item),l=C.next;continue}if(S==="alias"){const C=th(t,c,l);C.item&&n.push(C.item),l=C.next;continue}if(S==="var"){const C=nh(t,c,l,k);C.item&&r.push(C.item),l=C.next;continue}if(S==="fn"){const C=rh(t,c,l,k);C.item&&i.push(C.item),l=C.next;continue}if(S==="override"){const C=ah(c,l,k);C.item&&a.push(C.item),l=C.next;continue}l=Math.max(M+1,l+1)}return{structs:e,aliases:n,vars:r,entries:i,overrides:a,features:o}}function eh(t,e,n,r){const i=ar(e[n+1]),a=Ar(e,n+2,"{"),o=ws(e,a);return{item:{name:i,originalName:i,mangledName:Ms(t,i,"struct"),members:sh(e.slice(a+1,o)),path:t.path},next:o+1}}function th(t,e,n,r){const i=ar(e[n+1]),a=Ar(e,n+2,"="),o=ba(e,a+1,";");return{item:{name:i,originalName:i,mangledName:Ms(t,i,"alias"),target:xn(e.slice(a+1,o)),path:t.path},next:o+1}}function nh(t,e,n,r){const{addressSpace:i,access:a,after:o}=Qf(e,n+1),c=ar(e[o]),l=Ar(e,o+1,":"),d=ba(e,l+1,";");return{item:{path:t.path,name:c,mangledName:oh(r)?c:Ms(t,c,"var"),attrs:r,addressSpace:i,access:a,type:xn(e.slice(l+1,d))},next:d+1}}function rh(t,e,n,r){var l;const i=ar(e[n+1]),a=(l=r.find(d=>d.name==="vertex"||d.name==="fragment"||d.name==="compute"))==null?void 0:l.name;if(!a)return{item:void 0,next:n+1};const o=Ar(e,n+2,"("),c=ws(e,o);return{item:{name:i,mangledName:i,stage:a,workgroupSize:Jf(r),path:t.path,params:ih(e.slice(o+1,c))},next:c+1}}function ih(t){const e=[];let n=0;for(;n<t.length;){const[r,i]=xs(t,n);if(n=i,!t[n]||t[n].text===","){n++;continue}const a=ar(t[n]),o=Ar(t,n+1,":");let c=o+1,l=0;for(;c<t.length&&(t[c].text==="<"&&l++,t[c].text===">"&&(l=Math.max(0,l-1)),!(l===0&&t[c].text===","));)c++;e.push({name:a,attrs:r,type:xn(t.slice(o+1,c))}),n=c+1}return e}function ah(t,e,n){const r=ar(t[e+1]),i=ba(t,e+1,";"),a=Xf(t,e+2,i,"=");return{item:{name:r,mangledName:r,id:$t(n,"id"),defaultValue:a===void 0?void 0:t.slice(a+1,i).map(o=>o.text).join("")},next:i+1}}function sh(t){const e=[];let n=0;for(;n<t.length;){const[r,i]=xs(t,n);if(n=i,!t[n]||t[n].text===","||t[n].text===";"){n++;continue}const a=ar(t[n]),o=Ar(t,n+1,":");let c=o+1,l=0;for(;c<t.length&&(t[c].text==="<"&&l++,t[c].text===">"&&(l=Math.max(0,l-1)),!(l===0&&(t[c].text===","||t[c].text===";")));)c++;e.push({name:a,attrs:r,type:xn(t.slice(o+1,c)),align:$t(r,"align"),size:$t(r,"size")}),n=c+1}return e}function Ms(t,e,n){return n==="override"?e:Uf(t.path,e)}function oh(t){return $t(t,"group")!==void 0||$t(t,"binding")!==void 0}const ch="literal length required for auto layout; use draw.group(n, bg) manual binding",lh="VGPUError: `bool` is not host-shareable in uniform/storage. Fix: use `u32` (0 | 1) → struct Params { enabled: u32 }",zc="use a manual group claim (`draw.group(n, bg)`)";function dh(t=1,e=1){return Je("VGPU-WGSL-REFLECT-ARRAY-LENGTH",ch,t,e)}function Uc(t=1,e=1){return Je("VGPU-WGSL-REFLECT-BOOL-HOST-SHAREABLE",lh,t,e)}function ca(t,e,n=1,r=1){return Je("VGPU-WGSL-REFLECT-UNKNOWN-TYPE",`type '${t}' is unknown in ${e}; ${zc}`,n,r)}function yo(t,e,n=1,r=1){return Je("VGPU-WGSL-REFLECT-NS-TYPE",`type '${t}' is a namespace-member import; use a named import or manual @group(1+) binding`,n,r)}function Vc(t,e=1,n=1){return Je("VGPU-WGSL-REFLECT-NON-HOST-SHAREABLE",`Type ${t} is not host-shareable; ${zc}`,e,n)}const ti="naga-standard";function uh(t,e,n){var o,c,l;const r=new Map;for(const d of e){const u=new Map;for(const f of[...d.structs,...d.aliases])u.set(f.originalName,{path:f.path,name:f.originalName,mangledName:f.mangledName,kind:"members"in f?"struct":"alias"});r.set(((o=d.structs[0])==null?void 0:o.path)??((c=d.aliases[0])==null?void 0:c.path)??((l=d.vars[0])==null?void 0:l.path)??"",u)}const i=new Map(t.map(d=>[d.path,r.get(d.path)??new Map])),a=new Map;for(const d of t){const u=new Map(i.get(d.path));for(const f of d.parsed.imports)fh(d,f,u,t,i);a.set(d.path,u)}return a}function fh(t,e,n,r,i,a){const o=mh(e,t.path,r),c=i.get(o);for(const l of e.bindings){if(l.namespace){n.set(l.local,{path:o,name:l.local,mangledName:l.local,kind:"namespace"});continue}const d=c==null?void 0:c.get(l.imported);d&&n.set(l.local,d)}}function hh(t,e){const n=new Map,r=new Map,i=new Map;for(const a of t){for(const o of a.structs){const c={name:o.name,mangledName:o.mangledName,members:o.members.map(l=>({name:l.name,type:Tr(l.type,o.path,e),align:l.align,size:l.size}))};n.set(o.mangledName,c),i.set(o.mangledName,c)}for(const o of a.aliases){const c={name:o.name,mangledName:o.mangledName,target:Tr(o.target,o.path,e)};r.set(o.mangledName,c),i.set(o.mangledName,c)}}return{structs:n,aliases:r,byMangled:i}}function Tr(t,e,n,r){var i,a;switch(t.kind){case"identifier":{const o=t.name.indexOf(".");if(o>0){const l=t.name.slice(0,o),d=(i=n.get(e))==null?void 0:i.get(l);if((d==null?void 0:d.kind)==="namespace")throw yo(t.name)}const c=(a=n.get(e))==null?void 0:a.get(t.name);if((c==null?void 0:c.kind)==="namespace")throw yo(t.name);if(!c)throw ca(t.name,e);return{kind:"identifier",name:c.name,mangledName:c.mangledName}}case"array":case"atomic":case"vector":case"matrix":case"ptr":return{...t,element:Tr(t.element,e,n)};case"texture":return{...t,sampleType:t.sampleType?Tr(t.sampleType,e,n):void 0};default:return t}}function ni(t,e){if(!e||t.kind!=="identifier")return t;const n=e.aliases.get(t.mangledName??t.name);return n?ni(n.target,e):t}function Ha(t,e){const n=ni(t,e);switch(n.kind){case"array":case"atomic":case"vector":case"matrix":case"ptr":return{...n,element:Ha(n.element,e)};case"texture":return{...n,sampleType:n.sampleType?Ha(n.sampleType,e):void 0};default:return n}}function mh(t,e,n,r){const i=void 0;if(i!==void 0&&n.some(d=>d.path===i))return i;const a=t.from,o=e.slice(0,e.lastIndexOf("/")+1),c=a.startsWith("/")?a:ph(`${o}${a}`);return[a,c].find(d=>n.some(u=>u.path===d))??i??c}function ph(t){const e=t.startsWith("/"),n=[];for(const r of t.split("/"))!r||r==="."||(r===".."?n.pop():n.push(r));return`${e?"/":""}${n.join("/")}`}function $i(t,e,n=zr(t),r=n,i){const a=i?Ha(t,i):t;return gh(a,e,n,r,i)}function gh(t,e,n,r,i){switch(t.kind){case"scalar":return bh(t,e,n,r);case"atomic":return vh(t,e,n,r);case"vector":return yh(t,e,n,r,i);case"matrix":return wh(t,e,n,r,i);case"array":return xh(t,e,n,r,i);case"identifier":return Sh(t,e,n,r,i);default:throw Vc(zr(t))}}function bh(t,e,n,r){const i=Oc(t.name);if(t.name==="bool")throw Uc();return{name:n,mangledName:r,addressSpace:e,layoutMode:ti,type:t,align:i,size:i}}function vh(t,e,n,r){return{name:n,mangledName:r,addressSpace:e,layoutMode:ti,type:t,align:4,size:4}}function yh(t,e,n,r,i){const o=$i(t.element,e,n,r,i).size??4,c=t.width===2?o*2:o*4;return{name:n,mangledName:r,addressSpace:e,layoutMode:ti,type:t,align:c,size:o*t.width}}function wh(t,e,n,r,i){const a={kind:"vector",width:t.rows,element:t.element},o=$i(a,e,`${n}[]`,`${r}[]`,i),c=Ir(o.align,o.size??0);return{name:n,mangledName:r,addressSpace:e,layoutMode:ti,type:t,align:o.align,size:c*t.columns,stride:c,element:o}}function xh(t,e,n,r,i){Mh(t.countExpression);const a=$i(t.element,e,`${n}[]`,`${r}[]`,i),o=Ir(ki(t.element,e,i),a.size??0);return{name:n,mangledName:r,addressSpace:e,layoutMode:ti,type:t,align:ki(t,e,i),size:t.count===void 0?void 0:o*t.count,stride:o,element:a,runtimeSized:t.count===void 0}}function Mh(t){if(t!==void 0&&!Nc(t))throw dh()}function Sh(t,e,n,r,i){if(!i)throw ca(t.name,"<unknown>");const a=i.structs.get(t.mangledName??t.name);if(!a)throw ca(t.name,"<unknown>");const o=[];let c=0,l=1;for(const u of a.members){const f=kh(u,e,c,i);o.push(f.member),c=_h(e,u.type,f.offset,f.member.size??0,i),l=Math.max(l,f.member.align)}const d=Ch(e,l);return{name:n,mangledName:r,addressSpace:e,layoutMode:ti,type:t,align:d,size:Ir(d,c),members:o}}function kh(t,e,n,r){const i=$i(t.type,e,t.name,t.name,r),a=Math.max(ki(t.type,e,r),t.align??1),o=Math.max(i.size??0,t.size??0),c=Ir(a,n);return{member:{name:t.name,offset:c,align:a,size:o,type:t.type,layout:i,explicitAlign:t.align,explicitSize:t.size},offset:c}}function _h(t,e,n,r,i){return n+(t==="uniform"&&Eh(e,i)?Ir(16,r):r)}function Eh(t,e){const n=ni(t,e);return n.kind==="identifier"&&e.structs.has(n.mangledName??n.name)}function Ch(t,e){return t==="uniform"?Ir(16,e):e}function ki(t,e,n){const r=n?ni(t,n):t,i=ta(r,e,n);return e==="uniform"&&Th(r,n)?Ir(16,i):i}function Th(t,e){return t.kind==="array"||t.kind==="identifier"&&!!(e!=null&&e.structs.get(t.mangledName??t.name))}function ta(t,e,n){const r=n?ni(t,n):t;switch(r.kind){case"scalar":return Ih(r.name);case"atomic":return 4;case"vector":return r.width===2?ta(r.element,e,n)*2:ta(r.element,e,n)*4;case"matrix":return ta({kind:"vector",width:r.rows,element:r.element},e,n);case"array":return ki(r.element,e,n);case"identifier":return Ah(r,e,n);default:throw Vc(zr(r))}}function Ih(t){if(t==="bool")throw Uc();return Oc(t)}function Ah(t,e,n){const r=n==null?void 0:n.structs.get(t.mangledName??t.name);if(!r)throw ca(t.name,"<unknown>");return Math.max(1,...r.members.map(i=>Math.max(ki(i.type,e,n),i.align??1)))}const Lh=new Set(["alias","break","case","const","const_assert","continue","continuing","default","diagnostic","discard","else","enable","false","fn","for","if","let","loop","override","requires","return","struct","switch","true","var","while"]),Ph=new Set(["import","export","from","as"]),qc=new Set([...Lh,...Ph]),Fh=new Set(["NULL","Self","abstract","active","alignas","alignof","as","asm","asm_fragment","async","attribute","auto","await","become","cast","catch","class","co_await","co_return","co_yield","coherent","column_major","common","compile","compile_fragment","concept","const_cast","consteval","constexpr","constinit","crate","debugger","decltype","delete","demote","demote_to_helper","do","dynamic_cast","enum","explicit","export","extends","extern","external","fallthrough","filter","final","finally","friend","from","fxgroup","get","goto","groupshared","highp","impl","implements","import","inline","instanceof","interface","layout","lowp","macro","macro_rules","match","mediump","meta","mod","module","move","mut","mutable","namespace","new","nil","noexcept","noinline","nointerpolation","non_coherent","noncoherent","noperspective","null","nullptr","of","operator","package","packoffset","partition","pass","patch","pixelfragment","precise","precision","premerge","priv","protected","pub","public","readonly","ref","regardless","register","reinterpret_cast","require","resource","restrict","self","set","shared","sizeof","smooth","snorm","static","static_assert","static_cast","std","subroutine","super","target","template","this","thread_local","throw","trait","try","type","typedef","typeid","typename","typeof","union","unless","unorm","unsafe","unsized","use","using","varying","virtual","volatile","wgsl","where","with","writeonly","yield"]),$h=new Set(["binding_array"]),Dh=new Set(["array","atomic","bool","f16","f32","i32","mat2x2","mat2x3","mat2x4","mat3x2","mat3x3","mat3x4","mat4x2","mat4x3","mat4x4","ptr","sampler","sampler_comparison","texture_1d","texture_2d","texture_2d_array","texture_3d","texture_cube","texture_cube_array","texture_depth_2d","texture_depth_2d_array","texture_depth_cube","texture_depth_cube_array","texture_depth_multisampled_2d","texture_external","texture_multisampled_2d","texture_storage_1d","texture_storage_2d","texture_storage_2d_array","texture_storage_3d","u32","vec2","vec2f","vec2h","vec2i","vec2u","vec3","vec3f","vec3h","vec3i","vec3u","vec4","vec4f","vec4h","vec4i","vec4u"]),Rh=new Set(["abs","acos","acosh","all","any","arrayLength","asin","asinh","atan","atan2","atanh","ceil","clamp","cos","cosh","countLeadingZeros","countOneBits","countTrailingZeros","cross","degrees","determinant","distance","dot","dot4I8Packed","dot4U8Packed","dpdx","dpdxCoarse","dpdxFine","dpdy","dpdyCoarse","dpdyFine","exp","exp2","extractBits","faceForward","firstLeadingBit","firstTrailingBit","floor","fma","fract","frexp","fwidth","fwidthCoarse","fwidthFine","insertBits","inverseSqrt","ldexp","length","log","log2","max","min","mix","modf","normalize","pack2x16float","pack2x16snorm","pack2x16unorm","pack4x8snorm","pack4x8unorm","pack4xI8","pack4xU8","pack4xI8Clamp","pack4xU8Clamp","pow","quantizeToF16","radians","reflect","refract","reverseBits","round","saturate","select","sign","sin","sinh","smoothstep","sqrt","step","storageBarrier","tan","tanh","textureBarrier","textureDimensions","textureGather","textureGatherCompare","textureLoad","textureNumLayers","textureNumLevels","textureNumSamples","textureSample","textureSampleBaseClampToEdge","textureSampleBias","textureSampleCompare","textureSampleCompareLevel","textureSampleGrad","textureSampleLevel","textureStore","transpose","trunc","unpack2x16float","unpack2x16snorm","unpack2x16unorm","unpack4x8snorm","unpack4x8unorm","unpack4xI8","unpack4xU8","workgroupBarrier"]),Gh=new Set(["frag_depth","front_facing","global_invocation_id","instance_index","local_invocation_id","local_invocation_index","num_workgroups","position","sample_index","sample_mask","subgroup_invocation_id","subgroup_size","vertex_index","workgroup_id"]),Nh=new Set(["align","binding","blend_src","builtin","compute","diagnostic","fragment","group","id","interpolate","invariant","location","must_use","size","vertex","workgroup_size"]),Bh=new Set(["function","private","storage","uniform","workgroup"]),Oh=new Set(["read","read_write","write"]),zh=new Set(["bgra8unorm","r32float","r32sint","r32uint","rg32float","rg32sint","rg32uint","rgba16float","rgba16sint","rgba16uint","rgba32float","rgba32sint","rgba32uint","rgba8sint","rgba8snorm","rgba8uint","rgba8unorm"]);[...qc,...Fh,...$h,...Dh,...Rh,...Gh,...Nh,...Bh,...Oh,...zh];const Uh="VGPU-WGSL-IDENT-NONASCII",Vh="https://github.com/vercel-labs/vgpu/issues/294";function qh(t,e){const n=[];let r=0,i=1,a=1;const o=(l,d,u,f,g)=>n.push({kind:l,text:t.slice(d,u),start:d,end:u,line:f,column:g}),c=()=>{t[r]===`
`?(i++,a=1):a++,r++};for(;r<t.length;){const l=t[r];if(/\s/.test(l)){c();continue}const d=r,u=i,f=a;if(l==="/"&&t[r+1]==="/"){for(;r<t.length&&t[r]!==`
`;)c();o("lineComment",d,r,u,f);continue}if(l==="/"&&t[r+1]==="*"){let g=0;for(;r<t.length;){if(t[r]==="/"&&t[r+1]==="*"){g++,c(),c();continue}if(t[r]==="*"&&t[r+1]==="/"){if(g--,c(),c(),g===0){o("blockComment",d,r,u,f);break}continue}c()}if(g!==0)throw Je("VGPU-WGSL-LEX-UNTERM-COMMENT","Unterminated block comment",u,f);continue}if(l==='"'||l==="'"){const g=l;for(c();r<t.length&&t[r]!==g;){if(t[r]===`
`)throw Je("VGPU-WGSL-LEX-UNTERM-STRING","Unterminated string",u,f);t[r]==="\\"&&c(),c()}if(r>=t.length)throw Je("VGPU-WGSL-LEX-UNTERM-STRING","Unterminated string",u,f);c(),o("string",d,r,u,f);continue}if(/[A-Za-z_]/.test(l)){for(;r<t.length&&/[A-Za-z0-9_]/.test(t[r]);)c();const g=t.slice(d,r);o(qc.has(g)?"keyword":"ident",d,r,u,f);continue}if(/[0-9]/.test(l)||l==="."&&/[0-9]/.test(t[r+1]??"")){for(l==="."&&c();r<t.length;){const g=t[r];if(/[A-Za-z0-9_.]/.test(g)){c();continue}if((g==="+"||g==="-")&&jh(t[r-1])&&/[0-9]/.test(t[r+1]??"")){c();continue}break}o("number",d,r,u,f);continue}if(l.charCodeAt(0)>127)throw Wh(t,r,i,a,e);c(),o("punct",d,r,u,f)}return n}function Wh(t,e,n,r,i){let a=e;for(;a>0&&wo(t[a-1]);)a--;let o=e+1;for(;o<t.length&&wo(t[o]);)o++;const c=t.slice(a,o),l=r-(e-a),d=i===void 0?"":` in ${i}`,u=kf(Uh,`Non-ASCII identifier '${c}'${d} at line ${n} column ${l}; vgpu's WGSL pipeline supports ASCII identifiers only`,{fix:`Rename '${c}' using ASCII letters, digits and '_'. Unicode (XID) identifiers are tracked in ${Vh}`,line:n,column:l});return u.range={file:i,start:{line:n,column:l}},u}function wo(t){return t.charCodeAt(0)>127||/[A-Za-z0-9_]/.test(t)}function jh(t){return t==="e"||t==="E"||t==="p"||t==="P"}const Hh=/^_vgsl_[0-9a-f]{8,16}__[A-Za-z_][A-Za-z0-9_]*$/,Kh=new Set(["fn","struct","const","alias","var","override"]);function Wc(t){return new Yh(t).analyze()}class Yh{constructor(e){B(this,"tokens");B(this,"scopes",[]);B(this,"declarations",[]);B(this,"references",[]);B(this,"functions",[]);B(this,"preserved",new Map);B(this,"symbolsByScope",new Map);B(this,"moduleFallbackReasons",[]);B(this,"pendingSymbols",[]);B(this,"moduleScopeId");this.tokens=e,this.moduleScopeId=this.createScope("module",void 0,void 0,0)}analyze(){this.collectTopLevel();for(const e of this.functions)this.walkFunction(e);return{tokens:this.tokens,scopes:this.scopes,declarations:this.declarations,references:this.references,functions:this.functions,preservedTokens:[...this.preserved.entries()].map(([e,n])=>({tokenIndex:e,reason:n})),fallback:{wholeModule:this.moduleFallbackReasons.length>0,reasons:this.moduleFallbackReasons}}}collectTopLevel(){let e=0;for(let n=0;n<this.tokens.length;n++){const r=this.tokens[n];if(!Fn(r)){if(r.text==="{"){e++;continue}if(r.text==="}"){e--,e<0&&(this.moduleFallback("unmatched top-level closing brace",n),e=0);continue}if(e===0){if(r.text==="@"){n=this.preserveAttribute(n);continue}if(r.text==="enable"||r.text==="requires"||r.text==="diagnostic"||r.text==="const_assert"){n=this.preserveStatement(n,"directive");continue}if(r.text!=="export"){if(r.text==="struct"){n=this.collectStruct(n);continue}if(r.text==="fn"){n=this.collectFunction(n);continue}if(r.text==="const"||r.text==="alias"||r.text==="var"||r.text==="override"){n=this.preserveGlobalDeclaration(n);continue}r.kind==="keyword"&&!Kh.has(r.text)&&this.moduleFallback(`unexpected top-level keyword '${r.text}'`,n)}}}}e!==0&&this.moduleFallback("unclosed top-level brace",this.tokens.length-1),this.scopes[this.moduleScopeId].endToken=Math.max(0,this.tokens.length-1)}collectStruct(e){var a,o,c;const n=this.nextSig(e);if(n===void 0||((a=this.tokens[n])==null?void 0:a.kind)!=="ident")return this.moduleFallback("struct without name",e),e;this.preserveToken(n,"global");const r=this.nextSig(n);if(r===void 0||((o=this.tokens[r])==null?void 0:o.text)!=="{")return this.moduleFallback("struct without body",e),n;const i=this.findMatching(r,"{","}");if(i===void 0)return this.moduleFallback("unclosed struct body",r),r;for(let l=r;l<=i;l++)((c=this.tokens[l])==null?void 0:c.kind)==="ident"&&this.preserveToken(l,"struct");return i}collectFunction(e){var u,f;const n=this.nextSig(e);if(n===void 0||((u=this.tokens[n])==null?void 0:u.kind)!=="ident")return this.moduleFallback("function without name",e),e;const r=this.tokens[n].text,i=Hh.test(r)&&!this.hasEntryAttributeBefore(e);this.addDeclaration(r,"function",n,this.moduleScopeId,void 0,i),i||this.preserveToken(n,"global");const a=this.nextSig(n);if(a===void 0||((f=this.tokens[a])==null?void 0:f.text)!=="(")return this.moduleFallback("function without parameter list",n),n;const o=this.findMatching(a,"(",")");if(o===void 0)return this.moduleFallback("unclosed function parameter list",a),a;const c=this.findNextText(o+1,"{");if(c===void 0)return this.moduleFallback("function without body",o),o;this.preserveFunctionSignatureTail(o+1,c);const l=this.findMatching(c,"{","}");if(l===void 0)return this.moduleFallback("unclosed function body",c),c;const d=this.createScope("function",this.moduleScopeId,this.functions.length,a);return this.functions.push({id:this.functions.length,name:r,nameTokenIndex:n,scopeId:d,bodyStartToken:c,bodyEndToken:l,skipped:!1,fallbackReasons:[]}),this.collectParams(a,o,d,this.functions.length-1),this.scopes[d].endToken=l,l}collectParams(e,n,r,i){var a;for(let o=e+1;o<n;o++){const c=this.tokens[o];if(!Fn(c)){if(c.text==="@"){o=this.preserveAttribute(o);continue}if(c.kind==="ident"&&this.nextSig(o)!==void 0&&((a=this.tokens[this.nextSig(o)])==null?void 0:a.text)===":"){this.addDeclaration(c.text,"param",o,r,i,!0);const l=this.nextSig(o);o=this.preserveTypeFrom(l+1,[",",")"],n)}}}}preserveFunctionSignatureTail(e,n){for(let r=e;r<n;r++){const i=this.tokens[r];if(!Fn(i)){if(i.text==="@"){r=this.preserveAttribute(r);continue}i.kind==="ident"&&this.preserveToken(r,"type")}}}preserveGlobalDeclaration(e){var a,o,c;let n=e+1;if(((a=this.tokens[e])==null?void 0:a.text)==="var"){const l=this.nextSig(e);if(l!==void 0&&((o=this.tokens[l])==null?void 0:o.text)==="<"){const d=this.findMatching(l,"<",">");if(d===void 0)return this.moduleFallback("unparseable top-level var template",l),l;this.preserveRange(l,d,"type"),n=d+1}}const r=this.findNextIdent(n);r!==void 0&&(this.preserveToken(r,"global"),this.addDeclaration(this.tokens[r].text,"global",r,this.moduleScopeId,void 0,!1));const i=this.findStatementEnd(e);for(let l=e;l<=i;l++)((c=this.tokens[l])==null?void 0:c.kind)==="ident"&&this.preserveToken(l,"global");return i}walkFunction(e){var c,l,d;const n=[this.moduleScopeId,e.scopeId],r=[],i=(u,f)=>{const g=this.createScope(u,n[n.length-1],e.id,f);return n.push(g),g},a=u=>{if(n.length<=2){this.functionFallback(e,"scope frame underflow",u);return}const f=n.pop();return this.scopes[f].endToken=u,f};i("block",e.bodyStartToken);let o=1;for(let u=e.bodyStartToken+1;u<e.bodyEndToken;u++){this.activatePendingSymbols(u);const f=this.tokens[u];if(Fn(f))continue;if(f.text==="@"){u=this.preserveAttribute(u);continue}if(f.text==="."){const v=this.nextSig(u);v!==void 0&&((c=this.tokens[v])==null?void 0:c.kind)==="ident"&&this.preserveToken(v,"member");continue}if(f.text==="enable"||f.text==="requires"||f.text==="diagnostic"){u=this.preserveStatement(u,"directive");continue}if(f.text==="for"){const v=i("for-init",u),M=this.nextSig(u);(M===void 0||((l=this.tokens[M])==null?void 0:l.text)!=="(")&&this.functionFallback(e,"for without parenthesized header",u),r.push({scopeId:v,headerDepth:0,awaitingBody:!1});continue}const g=r[r.length-1];if(g&&g.bodyDepth===void 0&&(f.text==="("&&g.headerDepth++,f.text===")"&&(g.headerDepth--,g.headerDepth<=0&&(g.awaitingBody=!0))),f.text==="{"){o++;const v=Xh(r,M=>M.awaitingBody&&M.bodyDepth===void 0);v&&(v.bodyDepth=o),i("block",u);continue}if(f.text==="}"){const v=o;for(a(u),o--;r.length>0&&r[r.length-1].bodyDepth===v;)a(u),r.pop();o<0&&this.functionFallback(e,"unmatched closing brace",u);continue}if(f.text===":"){u=this.preserveTypeFrom(u+1,["=",";",",",")","{"],e.bodyEndToken);continue}if(f.text==="-"&&((d=this.tokens[this.nextSig(u)??-1])==null?void 0:d.text)===">"){u=this.preserveTypeFrom((this.nextSig(u)??u)+1,["{"],e.bodyEndToken);continue}if(f.text==="let"||f.text==="const"||f.text==="var"){u=this.collectLocalDeclaration(u,n[n.length-1],e);continue}if(f.kind==="ident"&&!this.preserved.has(u)){const v=this.resolve(f.text,n);v!==void 0?this.references.push({name:f.text,tokenIndex:u,declarationId:v,scopeId:n[n.length-1],functionId:e.id}):this.preserveToken(u,"unknown")}}for(;n.length>2;)a(e.bodyEndToken)}collectLocalDeclaration(e,n,r){var l,d;const i=this.tokens[e].text;let a=e+1;if(i==="var"){const u=this.nextSig(e);if(u!==void 0&&((l=this.tokens[u])==null?void 0:l.text)==="<"){const f=this.findMatching(u,"<",">");if(f===void 0)return this.functionFallback(r,"unparseable var template",u),u;this.preserveRange(u,f,"type"),a=f+1}}const o=this.findNextIdent(a);if(o===void 0||o>=r.bodyEndToken)return this.functionFallback(r,`${i} without identifier`,e),e;this.addDeclaration(this.tokens[o].text,i,o,n,r.id,!0,this.findStatementEnd(e));const c=this.nextSig(o);return c!==void 0&&((d=this.tokens[c])==null?void 0:d.text)===":"?this.preserveTypeFrom(c+1,["=",";",",",")"],r.bodyEndToken):o}addDeclaration(e,n,r,i,a,o,c){const l=this.declarations.length;return this.declarations.push({id:l,name:e,kind:n,tokenIndex:r,scopeId:i,functionId:a,safeToRename:o}),c!==void 0?this.pendingSymbols.push({name:e,id:l,scopeId:i,activateAfter:c}):this.activateSymbol(e,l,i),l}activatePendingSymbols(e){for(let n=this.pendingSymbols.length-1;n>=0;n--){const r=this.pendingSymbols[n];r.activateAfter>=e||(this.activateSymbol(r.name,r.id,r.scopeId),this.pendingSymbols.splice(n,1))}}activateSymbol(e,n,r){let i=this.symbolsByScope.get(r);i||(i=new Map,this.symbolsByScope.set(r,i)),i.has(e)||i.set(e,n)}resolve(e,n){var r;for(let i=n.length-1;i>=0;i--){const a=(r=this.symbolsByScope.get(n[i]))==null?void 0:r.get(e);if(a!==void 0)return a}}preserveAttribute(e){var a;this.preserveToken(e,"attribute");const n=this.nextSig(e);if(n===void 0)return e;this.preserveToken(n,"attribute");const r=this.nextSig(n);if(r===void 0||((a=this.tokens[r])==null?void 0:a.text)!=="(")return n;const i=this.findMatching(r,"(",")");return i===void 0?(this.preserveRange(r,r,"attribute"),r):(this.preserveRange(r,i,"attribute"),i)}preserveTypeFrom(e,n,r){let i=0,a=0,o=0,c=e-1;for(let l=e;l<r;l++){const d=this.tokens[l];if(!Fn(d)){if(i===0&&a===0&&o===0&&n.includes(d.text))return Math.max(e-1,l-1);if(d.text==="<")i++;else if(d.text===">")i=Math.max(0,i-1);else if(d.text==="(")a++;else if(d.text===")"){if(a===0&&n.includes(")"))return Math.max(e-1,l-1);a=Math.max(0,a-1)}else d.text==="["?o++:d.text==="]"&&(o=Math.max(0,o-1));d.kind==="ident"&&this.preserveToken(l,"type"),c=l}}return c}preserveStatement(e,n){const r=this.findStatementEnd(e);return this.preserveRange(e,r,n),r}preserveRange(e,n,r){for(let i=e;i<=n;i++)this.tokens[i]&&this.tokens[i].kind!=="lineComment"&&this.tokens[i].kind!=="blockComment"&&this.preserveToken(i,r)}preserveToken(e,n){this.preserved.has(e)||this.preserved.set(e,n)}createScope(e,n,r,i){const a=this.scopes.length;return this.scopes.push({id:a,kind:e,parentId:n,functionId:r,startToken:i}),a}nextSig(e){for(let n=e+1;n<this.tokens.length;n++)if(!Fn(this.tokens[n]))return n}findNextIdent(e){for(let n=e;n<this.tokens.length;n++){const r=this.tokens[n];if(!Fn(r)){if(r.kind==="ident")return n;if(r.text!=="@")return}}}findNextText(e,n){for(let r=e;r<this.tokens.length;r++)if(!Fn(this.tokens[r])&&this.tokens[r].text===n)return r}findStatementEnd(e){let n=0;for(let r=e;r<this.tokens.length;r++){const i=this.tokens[r].text;if(i==="(")n++;else if(i===")")n=Math.max(0,n-1);else if(n===0&&(i===";"||i==="{"||i==="}"))return r}return this.tokens.length-1}findMatching(e,n,r){let i=0;for(let a=e;a<this.tokens.length;a++){const o=this.tokens[a].text;if(o===n&&i++,o===r&&(i--,i===0))return a}}hasEntryAttributeBefore(e){for(let n=e-1;n>=0;n--){const r=this.tokens[n];if(!Fn(r)){if(r.text===")"||r.kind==="ident"||r.text==="@"){const i=r.text;if(i==="compute"||i==="vertex"||i==="fragment")return!0;continue}break}}return!1}moduleFallback(e,n){this.moduleFallbackReasons.push(`${e} at token ${n}`)}functionFallback(e,n,r){e.skipped=!0,e.fallbackReasons.push(`${n} at token ${r}`)}}function Xh(t,e){for(let n=t.length-1;n>=0;n--)if(e(t[n]))return t[n]}function Fn(t){return t.kind==="lineComment"||t.kind==="blockComment"}const Jh=new Set(["textureSample","textureSampleBias","textureSampleLevel","textureSampleGrad","textureGather","textureSampleBaseClampToEdge"]),Qh=new Set(["textureSampleCompare","textureSampleCompareLevel","textureGatherCompare"]);function Zh(t,e,n){const r=new Map;for(let i=0;i<t.length;i++){const a=t[i],o=e[i],c=Wc(a.tokens),l=new Map;for(const u of o.vars){const f=$t(u.attrs,"group"),g=$t(u.attrs,"binding"),v=c.declarations.find(M=>M.kind==="global"&&M.name===u.name);f!==void 0&&g!==void 0&&v&&l.set(v.id,{group:f,binding:g})}const d=new Map;for(const u of c.declarations){if(u.kind!=="function")continue;const f=c.functions.find(g=>g.nameTokenIndex===u.tokenIndex);f&&d.set(u.id,f.id)}for(const u of o.entries){const f=c.functions.find(k=>k.name===u.name),g=[];let v=c.fallback.wholeModule||!f;!v&&f&&(v=!jc(f.id,new Map,new Set,c,l,d,g));const M=f?im(f.id,c,l,d):n.map(Ka);r.set(u,v?am(n,M):sm(g))}}return r}function jc(t,e,n,r,i,a,o){var f,g;const c=r.functions[t];if(!c||c.skipped)return!1;const l=`${t}|${[...e].map(([v,M])=>`${v}:${M.group}:${M.binding}`).join(",")}`;if(n.has(l))return!0;n.add(l);const d=r.references.filter(v=>v.functionId===t),u=new Map(d.map(v=>[v.tokenIndex,v]));for(let v=c.bodyStartToken+1;v<c.bodyEndToken;v++){const M=(f=r.tokens[v])==null?void 0:f.text,k=Jh.has(M??"")?"filtering":Qh.has(M??"")?"comparison":void 0,m=u.get(v),S=m&&a.get(m.declarationId);if(!k&&S===void 0)continue;const C=rm(r,v);if(C===void 0||((g=r.tokens[C])==null?void 0:g.text)!=="(")continue;const G=nm(r,C);if(!G)return!1;const L=G.map(([D,T])=>em(D,T,r,i,e));if(k){const D=M==="textureGather"&&!tm(G[0],r,i,e)?1:0,T=L[D],O=L[D+1];if(!T||!O)return!1;o.push({texture:T,sampler:O,mode:k})}else{const D=r.declarations.filter(O=>O.kind==="param"&&O.functionId===S).sort((O,y)=>O.tokenIndex-y.tokenIndex),T=new Map;for(let O=0;O<D.length;O++)L[O]&&T.set(D[O].id,L[O]);if(!jc(S,T,n,r,i,a,o))return!1}}return!0}function em(t,e,n,r,i){for(const a of n.references){if(a.tokenIndex<t||a.tokenIndex>e)continue;const o=r.get(a.declarationId)??i.get(a.declarationId);if(o)return o}}function tm(t,e,n,r){const i=e.references.find(a=>a.tokenIndex>=t[0]&&a.tokenIndex<=t[1]);return(i==null?void 0:i.tokenIndex)===t[0]?n.get(i.declarationId)??r.get(i.declarationId):void 0}function nm(t,e){const n=[];let r=1,i=0,a=0,o=0,c=e+1;for(let l=e+1;l<t.tokens.length;l++){const d=t.tokens[l].text;if(d==="(")r++;else if(d===")"){if(r--,r===0)return n.push([c,l-1]),n}else d==="["?i++:d==="]"?i--:d==="{"?a++:d==="}"?a--:d==="<"?o++:d===">"?o--:d===","&&r===1&&i===0&&a===0&&o===0&&(n.push([c,l-1]),c=l+1)}}function rm(t,e){for(let n=e+1;n<t.tokens.length;n++)if(t.tokens[n].kind!=="lineComment"&&t.tokens[n].kind!=="blockComment")return n}function im(t,e,n,r){const i=[t],a=new Set,o=new Map;for(;i.length;){const c=i.pop();if(!a.has(c)){a.add(c);for(const l of e.references){if(l.functionId!==c)continue;const d=n.get(l.declarationId);d&&o.set(`${d.group}:${d.binding}`,d);const u=r.get(l.declarationId);u!==void 0&&i.push(u)}}}return[...o.values()]}function am(t,e){const n=new Set(e.map(o=>`${o.group}:${o.binding}`)),r=t.filter(o=>n.has(`${o.group}:${o.binding}`)),i=r.filter(o=>{var c;return((c=o.bindingLayout)==null?void 0:c.kind)==="texture"&&o.bindingLayout.texture.sampleType==="unfilterable-float"&&!o.bindingLayout.texture.multisampled}),a=r.filter(o=>{var c;return((c=o.bindingLayout)==null?void 0:c.kind)==="sampler"&&o.bindingLayout.sampler.type==="filtering"});return i.flatMap(o=>a.map(c=>({texture:Ka(o),sampler:Ka(c),mode:"filtering"})))}function Ka(t){return{group:t.group,binding:t.binding}}function sm(t){const e=new Set;return t.filter(n=>{const r=`${n.texture.group}:${n.texture.binding}:${n.sampler.group}:${n.sampler.binding}:${n.mode}`;return e.has(r)?!1:(e.add(r),!0)})}function om(t,e){const n=t.map(Zf),r=uh(t,n),i=hh(n,r),a=[],o=[];for(const d of n)for(const u of d.vars){const f=$t(u.attrs,"group"),g=$t(u.attrs,"binding");if(f===void 0||g===void 0)continue;const v=Tr(u.type,u.path,r),M=Af(v,u.addressSpace),k=u.addressSpace==="uniform"||u.addressSpace==="storage"?$i(v,u.addressSpace,u.name,u.mangledName,i):void 0;k&&o.push(k),a.push({group:f,binding:g,name:u.name,mangledName:u.mangledName,type:v,kind:M,addressSpace:u.addressSpace,access:u.access,struct:v.kind==="identifier"?i.structs.get(v.mangledName??v.name):void 0,layout:k,bindingLayout:Lf(M,u.addressSpace,u.access,v,k)})}a.sort((d,u)=>d.group-u.group||d.binding-u.binding);const c=cm(t,n,a),l=Zh(t,n,a);return{bindings:a,entryPoints:n.flatMap(d=>d.entries.map(u=>lm(u,n.flatMap(f=>f.structs),r,i,c.get(u)??a,l.get(u)??[]))),overrides:n.flatMap(d=>d.overrides),featuresRequired:[...new Set(n.flatMap(d=>d.features))],aliases:[...i.aliases.values()],structs:[...i.structs.values()],hostShareableLayouts:o}}function cm(t,e,n){const r=new Map;for(let i=0;i<t.length;i++){const a=t[i],o=e[i],c=Wc(a.tokens),l=c.fallback.wholeModule,d=new Map;for(const f of c.declarations){if(f.kind!=="function")continue;const g=c.functions.find(v=>v.nameTokenIndex===f.tokenIndex);g&&d.set(f.id,g.id)}const u=new Map;for(const f of o.vars){const g=$t(f.attrs,"group"),v=$t(f.attrs,"binding");if(g===void 0||v===void 0)continue;const M=c.declarations.find(k=>k.kind==="global"&&k.name===f.name);M&&u.set(M.id,{group:g,binding:v})}for(const f of o.entries){const g=c.functions.find(m=>m.name===f.name);if(l||!g){r.set(f,n);continue}const v=[g.id],M=new Set,k=new Map;for(;v.length;){const m=v.pop();if(!M.has(m)&&(M.add(m),!!c.functions[m]))for(const S of c.references){if(S.functionId!==m)continue;const C=u.get(S.declarationId);C&&k.set(`${C.group}:${C.binding}`,C);const G=d.get(S.declarationId);G!==void 0&&v.push(G)}}r.set(f,[...k.values()].sort((m,S)=>m.group-S.group||m.binding-S.binding))}}return r}function lm(t,e,n,r,i,a){return{name:t.name,mangledName:t.mangledName,stage:t.stage,...t.workgroupSize?{workgroupSize:t.workgroupSize}:{},bindings:i.map(({group:o,binding:c})=>({group:o,binding:c})),samplingPairs:a,...t.stage==="vertex"?{inputs:dm(t,e,n,r)}:{}}}function dm(t,e,n,r){var a;const i=[];for(const o of t.params){if(xo(o.attrs,"builtin"))continue;const c=Tr(o.type,t.path,n),l=$t(o.attrs,"location");if(l!==void 0){i.push({name:o.name,location:l,type:c});continue}const d=ni(c,r);if(d.kind!=="identifier")continue;const u=e.find(g=>g.mangledName===(d.mangledName??d.name)),f=r.structs.get(d.mangledName??d.name);if(u)for(let g=0;g<u.members.length;g++){const v=u.members[g];if(xo(v.attrs,"builtin"))continue;const M=$t(v.attrs,"location");M!==void 0&&i.push({name:v.name,location:M,type:((a=f==null?void 0:f.members[g])==null?void 0:a.type)??Tr(v.type,u.path,n)})}}return i}function xo(t,e){return t.some(n=>n.name===e)}function Ss(t,e="<runtime>"){const n=qh(t,e),r=Ef(n);if(r.imports.length>0)throw Je("VGPU-WGSL-REFLECT-SOURCE-IMPORT","reflectSource() accepts a single raw WGSL string; use resolveShader() for WGSL import graphs.");return om([{path:e,source:t,tokens:n,parsed:r}])}function ks(){const t=new Map;return{getOrCreate(e,n,r,i){const a=r.map(la),o=`${e}:${n}:${a.join("|")}`,c=t.get(o);if(c)return c.bindGroup;const l=i();return t.set(o,{identities:a,bindGroup:l}),l},evictIdentity(e){const n=la(e);for(const[r,i]of t)i.identities.includes(n)&&t.delete(r)},clearDraw(e){const n=`${e}:`;for(const r of t.keys())r.startsWith(n)&&t.delete(r)},dispose(){t.clear()}}}function la(t){return typeof t=="string"||typeof t=="number"?String(t):`${t.kind}:${t.id}`}function _i(t,e,n){const r=t[e];if(!r)throw new X({code:"VGPU-REFLECT-ENTRY-METADATA-MISSING",message:`Entry point '${t.name}' has no reflected ${e}.`,fix:"Pass the reflection from reflectSource()/resolveShader().",where:n});return r}const da=new WeakMap;function Si(t,e){if(!t.gpu.pushErrorScope||!t.gpu.popErrorScope)return;t.gpu.pushErrorScope("validation");const n=da.get(t.gpu);n?n.push(e):da.set(t.gpu,[e])}function Xt(t){const e=da.get(t.gpu);if(!(e!=null&&e.length)||!t.gpu.popErrorScope)return;const n=e.pop();return e.length||da.delete(t.gpu),{context:n,error:t.gpu.popErrorScope()}}function Hc(t){const e=[];let n=Xt(t);for(;n;)e.push(n),n=Xt(t);return e}function um(t){const e=Xt(t);e&&Es(e)}function Kc(t){for(const e of Hc(t))Es(e)}function Ft(t){for(const e of t)Es(e)}function _s(t){var e,n;return((n=(e=t.gpu.queue).onSubmittedWorkDone)==null?void 0:n.call(e))??Promise.resolve()}function Yc(t,e=[],n={}){return hm(t,e,n.errorSink??mm)}function ua(t,e){return{context:t.context,error:fm(t.error,e.error)}}async function fm(t,e){const n=await Promise.allSettled([t,e]);for(const i of n)if(i.status==="fulfilled"&&i.value)return i.value;const r=n.find(i=>i.status==="rejected");if((r==null?void 0:r.status)==="rejected")throw r.reason;return null}async function hm(t,e,n){await _s(t);for(const r of e)try{const i=await r.error;i&&await n(Qr(r.context.label,r.context.group,i))}catch(i){await n(Qr(r.context.label,r.context.group,i))}}function Es(t){t.error.catch(()=>{})}function mm(t){console.error(t)}function Xc(t,e,n,r){var i;try{e.end()}catch(a){const o=Hc(t);Ft(n),Ft(o),n.length=0;const c=((i=o[0])==null?void 0:i.context)??r;throw c?Qr(c.label,c.group,a):a}}let pm=1;const Mo=new WeakMap;function gm(t){return t===null||typeof t!="object"||ArrayBuffer.isView(t)||t instanceof ArrayBuffer||Array.isArray(t)?!0:t instanceof rr||t instanceof ei?!1:!Qc(t)}function Ya(t){return typeof t!="object"||t===null||Array.isArray(t)||ArrayBuffer.isView(t)||t instanceof ArrayBuffer||t instanceof rr||t instanceof ei?!1:!Qc(t)}function So(t,e,n){var r;switch((r=t.bindingLayout)==null?void 0:r.kind){case"buffer":return bm(t,e,n);case"texture":return vm(t,e,n);case"sampler":return ym(t,e);case"storageTexture":throw Bn(t,"storage texture","Pass a storage-compatible texture.");case"externalTexture":throw Bn(t,"external texture","Pass a compatible GPUExternalTexture.");default:throw Bn(t,"reflected resource","Fix shader reflection bindingLayout.")}}function bm(t,e,n){const r=Sf(e);if(r)return r[Ac](t,n.sourceHint);if(e instanceof rr)return go(e,`${n.sourceHint}.set`),xm(t,e.options.usage),{resource:{buffer:e.gpu},identity:e.resourceIdentity,unsubscribe:i=>e.onDestroy(i)};if(Sm(e))return go(e.buffer,`${n.sourceHint}.set`),{resource:{buffer:e.gpu,offset:0,size:e.size},identity:e.buffer.resourceIdentity,unsubscribe:i=>e.buffer.onDestroy(i)};if(el(e))return{resource:e,identity:Ei(e.buffer)};if(Cs(e))return{resource:{buffer:e},identity:Ei(e)};throw Bn(t,"buffer",`Pass a compatible Buffer/Uniform: ${t.name}.set({ ${t.name}: gpu.device.createBuffer(...) }).`)}function vm(t,e,n){var i;const r=Jc(e);if(r){const a=r.color;ko(t,a,n);const o=(i=r.onTexturesRecreated)==null?void 0:i.bind(r);return{resource:a.createView(),identity:a.resourceIdentity,unsubscribe:c=>r.onDestroy(c),onRecreate:o?c=>o(c):void 0}}if(e instanceof ei)return Mm(t,e.usage),ko(t,e,n),{resource:e.createView(),identity:e.resourceIdentity,unsubscribe:a=>e.onDestroy(a)};if(Zc(e))return{resource:e.createView(),identity:e.resourceIdentity??Ei(e)};if(typeof e=="object"&&e!==null)return{resource:e,identity:Ei(e)};throw Bn(t,"texture/target",`Pass a Texture or Target: ${t.name}.set({ ${t.name}: scene.color }) or set({ ${t.name}: scene }).`)}function ym(t,e){if(wm(e))return{resource:e,identity:Ei(e)};throw Bn(t,"sampler",`Use the cached sampler: set({ ${t.name}: sampler(gpu) }).`)}function wm(t){return typeof t!="object"||t===null||t instanceof rr||t instanceof ei?!1:!Cs(t)&&!el(t)&&!Zc(t)&&!Jc(t)}function xm(t,e){var r;const n=((r=t.bindingLayout)==null?void 0:r.kind)==="buffer"?t.bindingLayout.buffer.type:void 0;if(n==="uniform"&&!e.includes("uniform"))throw Bn(t,"uniform buffer","Create with usage: ['uniform','copy_dst'].");if((n==="storage"||n==="read-only-storage")&&!e.includes("storage"))throw Bn(t,"storage buffer","Create with usage: ['storage','copy_dst'].")}function Mm(t,e){if(!e.includes("texture_binding")&&!e.includes("render_attachment"))throw Bn(t,"sampled texture","Use texture_binding usage or a sampleable Target.")}function ko(t,e,n){if(!(!n.filterableTexture||n.float32Filterable)&&(e.format==="r32float"||e.format==="rg32float"||e.format==="rgba32float"))throw Ou(n.sourceHint,t,e.format,e.label??"texture",n.pairedSampler)}function Jc(t){if(typeof t!="object"||t===null)return;const e=t;if(!(!e.resourceIdentity||!e.color||typeof e.onDestroy!="function"))return e}function Qc(t){const e=t;return"gpu"in e||"bindGroup"in e||"createView"in e||"resourceIdentity"in e}function Ei(t){if(typeof t!="object"||t===null)return`value:${String(t)}`;let e=Mo.get(t);return e||(e={kind:"external",id:pm++},Mo.set(t,e)),e}function Sm(t){return typeof t=="object"&&t!==null&&"gpu"in t&&"size"in t&&"buffer"in t&&t.buffer instanceof rr}function Zc(t){return typeof t=="object"&&t!==null&&typeof t.createView=="function"}function el(t){return typeof t=="object"&&t!==null&&"buffer"in t&&Cs(t.buffer)}function Cs(t){return typeof t=="object"&&t!==null&&"size"in t&&"usage"in t&&typeof t.destroy=="function"}function km(t,e){_m(t);const n=new ArrayBuffer(t.size);return Ts(new DataView(n),t,0,e),n}function _m(t){if(t.size===void 0)throw kt("set",`No se puede inferir byteLength para layout runtime-sized '${t.name}'.`)}function Ts(t,e,n,r){if(e.members)return Em(t,e.members,n,r);Cm(t,e,n,r)}function Em(t,e,n,r){const i=r;for(const a of e)Ts(t,a.layout,n+a.offset,i==null?void 0:i[a.name])}function Cm(t,e,n,r){switch(e.type.kind){case"scalar":return Is(t,n,e.type.name,r);case"vector":return Tm(t,n,e.type,r);case"matrix":return Im(t,e,n,r);case"array":return Am(t,e,n,r);default:throw kt("set",`No hay writer para layout ${e.type.kind}.`)}}function Is(t,e,n,r){n==="f32"?t.setFloat32(e,Number(r??0),!0):n==="i32"?t.setInt32(e,Number(r??0),!0):n==="u32"||n==="bool"?t.setUint32(e,n==="bool"?r?1:0:Number(r??0),!0):t.setUint16(e,Lm(Number(r??0)),!0)}function Tm(t,e,n,r){const i=r,a=tl(n.element);for(let o=0;o<n.width;o++)Is(t,e+o*a,As(n.element),(i==null?void 0:i[o])??0)}function Im(t,e,n,r){const i=e.type,a=r,o=tl(i.element),c=e.stride??16;for(let l=0;l<i.columns;l++)for(let d=0;d<i.rows;d++)Is(t,n+l*c+d*o,As(i.element),(a==null?void 0:a[l*i.rows+d])??0)}function Am(t,e,n,r){var o;const i=r,a=e.stride??((o=e.element)==null?void 0:o.size)??0;if(!e.element)throw kt("set","Array layout sin element layout.");for(let c=0;c<((i==null?void 0:i.length)??0);c++)Ts(t,e.element,n+c*a,i[c])}function tl(t){return As(t)==="f16"?2:4}function As(t){if(t.kind!=="scalar")throw kt("set",`Expected scalar, got ${t.kind}`);return t.name}function Lm(t){const e=new Float32Array(1),n=new Uint32Array(e.buffer);e[0]=t;const r=n[0],i=r>>16&32768,a=r&8388607,o=r>>23&255;if(o===255)return i|(a?32256:31744);const c=o-127+15;return c>=31?i|31744:c<=0?c<-10?i:i|(a|8388608)>>1-c+13:i|c<<10|a>>13}const _o=new WeakMap;function nl(t,e){const n=new Map,r=new Set;for(const a of e){const o=a.stage==="vertex"?1:a.stage==="fragment"?2:4;for(const c of _i(a,"bindings","visibility")){const l=`${c.group}:${c.binding}`;n.set(l,(n.get(l)??0)|o)}for(const c of _i(a,"samplingPairs","visibility"))c.mode==="filtering"&&r.add(`${c.texture.group}:${c.texture.binding}`)}const i=a=>n.get(`${a.group}:${a.binding}`)??0;return Object.defineProperty(i,"filterable",{value:r}),i}function rl(t,e,n=Ls){return t.flatMap(r=>{var a;if(r.group!==e)return[];const i=n(r);return i===0?[]:[{binding:r.binding,visibility:i,...Rm(r,((a=n.filterable)==null?void 0:a.has(`${r.group}:${r.binding}`))??!1)}]})}function il(t,e,n,r=Ls){const i=new Map,a=n.bindings.filter(c=>r(c)!==0).map(c=>c.group),o=Math.max(-1,...a);for(let c=0;c<=o;c++)i.set(c,Fm(t,e,n,c,r));return i}function Pm(t,e){return t.gpu.createPipelineLayout({bindGroupLayouts:$m(e)})}function Fm(t,e,n,r,i=Ls){return al(t,`${e}.group${r}.bgl`,rl(n.bindings,r,i))}function al(t,e,n){let r=_o.get(t.gpu);r||(r=new Map,_o.set(t.gpu,r));const i=JSON.stringify(n),a=r.get(i);if(a)return a;const o=Gu(t.gpu.createBindGroupLayout({label:e,entries:n}),{entries:n});return r.set(i,o),o}function $m(t){const e=Math.max(-1,...t.keys()),n=[];for(let r=0;r<=e;r++)n.push(Dm(t,r));return n}function Dm(t,e){const n=t.get(e);if(!n)throw kt("pipelineLayout",`Bind groups must be contiguous for pipeline layout; missing group(${e}).`);return n}function Rm(t,e){const n=t.bindingLayout;if(!n)throw kt("bindGroupLayout",`Binding '${t.name}' does not have a reflected bindingLayout.`);return e&&n.kind==="texture"&&n.texture.sampleType==="unfilterable-float"&&!n.texture.multisampled?{texture:{...n.texture,sampleType:"float"}}:Gm(n)}function Gm(t){switch(t.kind){case"buffer":return{buffer:{...t.buffer}};case"sampler":return{sampler:{...t.sampler}};case"texture":return{texture:{...t.texture}};case"storageTexture":return{storageTexture:{...t.storageTexture}};case"externalTexture":return{externalTexture:{}}}}function Ls(t){const e=globalThis.GPUShaderStage,n=(e==null?void 0:e.VERTEX)??1,r=(e==null?void 0:e.FRAGMENT)??2,i=(e==null?void 0:e.COMPUTE)??4;return t.kind==="buffer"?n|r|i:r|i}function sl(t){const e=Nm(t.reflection),n=[...t.bindGroupLayouts.keys()].sort((y,E)=>y-E),r=new Map;function i(y){const E=[];for(const[A,R]of Object.entries(y))E.push(...o(A,R));return E}function a(y){var A;const E=t.bindGroupLayouts.get(y.info.group);return!!E&&!!((A=Mi(E))!=null&&A.entries.some(R=>R.binding===y.info.binding))}function o(y,E){const A=e.get(y);if(A)return c(A,y,E);const R=Bm(y,e,t.label);if(!R)throw kt(`${t.label}.set`,`Binding '${y}' does not exist in '${t.label}'.`);return l(R,y,E)}function c(y,E,A){D(y.info.group);const R=Eo(y.info,A);Co(y,E,R);const j=na(y.identity);return R==="lib"?d(y,Vm(y.libValue,A)):f(y,A),a(y)?Ia(y,j):[]}function l(y,E,A){D(y.info.group);const R=Eo(y.info,A);if(Co(y,E,R),Om(y,E,R),R!=="lib")throw kt(`${t.label}.set`,`Member '${E}' needs a JS value; set resource '${y.info.name}' instead.`);const j=na(y.identity);return d(y,{...qm(y.libValue),[E]:A}),a(y)?Ia(y,j):[]}function d(y,E){const A=O(y);y.libValue=E;const R=km(A,E);y.buffer||T(y,A.size),y.bytes=R,y.buffer.write(R,0)}function u(y){var j,Z;const E=(j=Mi(t.bindGroupLayouts.get(y.group)))==null?void 0:j.entries.find(ee=>ee.binding===y.binding),A=t.reflection.entryPoints.flatMap(ee=>_i(ee,"samplingPairs",t.label)).find(ee=>ee.mode==="filtering"&&ee.texture.group===y.group&&ee.texture.binding===y.binding),R=A&&t.reflection.bindings.find(ee=>ee.group===A.sampler.group&&ee.binding===A.sampler.binding);return{sourceHint:t.label,filterableTexture:((Z=E==null?void 0:E.texture)==null?void 0:Z.sampleType)==="float",float32Filterable:t.device.features.has("float32-filterable"),pairedSampler:R}}function f(y,E){var R,j,Z,ee;const A=So(y.info,E,u(y.info));(R=y.unsubscribe)==null||R.call(y),(j=y.unsubscribeRecreate)==null||j.call(y),y.resource=A.resource,y.identity=A.identity,y.unsubscribe=(Z=A.unsubscribe)==null?void 0:Z.call(A,()=>{y.identity&&t.cache.evictIdentity(y.identity)}),y.unsubscribeRecreate=(ee=A.onRecreate)==null?void 0:ee.call(A,()=>g(y,E))}function g(y,E){var j,Z,ee,ue,q;const A=na(y.identity);y.identity&&t.cache.evictIdentity(y.identity);const R=So(y.info,E,u(y.info));if((j=y.unsubscribe)==null||j.call(y),(Z=y.unsubscribeRecreate)==null||Z.call(y),y.resource=R.resource,y.identity=R.identity,y.unsubscribe=(ee=R.unsubscribe)==null?void 0:ee.call(R,()=>{y.identity&&t.cache.evictIdentity(y.identity)}),y.unsubscribeRecreate=(ue=R.onRecreate)==null?void 0:ue.call(R,()=>g(y,E)),a(y))for(const Ne of Ia(y,A))(q=t.onIdentityChange)==null||q.call(t,Ne)}function v(y,E,A){M(y),zm(t.label,y,E,A);const R=r.has(y)?`claimed-group:${y}`:void 0;return r.set(y,E),R}function M(y){const E=t.bindGroupLayouts.get(y);if(!E)throw kt(`${t.label}.layout`,`@group(${y}) does not exist in '${t.label}'.`);return E}function k(){return n.map(m)}function m(y){var ue;const E=r.get(y);if(E)return{group:y,bindGroup:E,offsets:[],claimValidation:S(E,y)};const A=new Set((ue=Mi(M(y)))==null?void 0:ue.entries.map(q=>q.binding)),R=t.reflection.bindings.filter(q=>q.group===y&&A.has(q.binding)),j=C(R),Z=G(R),ee=t.cache.getOrCreate(t.drawId,y,Z,()=>t.device.gpu.createBindGroup({label:`${t.label}.group${y}`,layout:M(y),entries:j}));return{group:y,bindGroup:ee,offsets:[]}}function S(y,E){return kc(y)?void 0:{label:t.label,group:E}}function C(y){return y.map(E=>{const A=L(E);return{binding:E.binding,resource:A.resource}})}function G(y){return y.map(E=>L(E).identity)}function L(y){const E=e.get(y.name);if(!(E!=null&&E.resource)||!E.identity)throw zu(t.label,y);return E}function D(y){if(r.has(y))throw Uu(t.label,y)}function T(y,E){y.buffer=t.device.createBuffer({size:E,usage:["uniform","copy_dst"],label:`${t.label}.${y.info.name}`}),y.resource={buffer:y.buffer.gpu,offset:0,size:E},y.identity=y.buffer.resourceIdentity,y.unsubscribe=y.buffer.onDestroy(()=>t.cache.evictIdentity(y.buffer.resourceIdentity))}function O(y){var E;if(y.info.kind!=="buffer"||!((E=y.info.layout)!=null&&E.size))throw kt(`${t.label}.set`,`Binding '${y.info.name}' needs a compatible resource, not JS.`);return y.info.layout}return{get groups(){return n},set:i,claimGroup:v,layout:M,bindGroups:k,bindingState(y){const E=e.get(y);if(!(!(E!=null&&E.ownership)||!E.resource||!E.identity))return{info:E.info,ownership:E.ownership,resource:E.resource,identity:E.identity}}}}function Nm(t){return new Map(t.bindings.map(e=>[e.name,{info:e,memberOwnership:new Map}]))}function Bm(t,e,n){var i,a;let r;for(const o of e.values())if((a=(i=o.info.layout)==null?void 0:i.members)!=null&&a.some(c=>c.name===t)){if(r)throw kt(`${n}.set`,`Binding member '${t}' is ambiguous in '${n}'; set the complete binding.`);r=o}return r}function Eo(t,e){var n;return((n=t.bindingLayout)==null?void 0:n.kind)==="buffer"&&gm(e)?"lib":"user"}function Co(t,e,n){if(t.ownership&&t.ownership!==n)throw _c(e,t.ownership);t.ownership??(t.ownership=n)}function Om(t,e,n){const r=t.memberOwnership.get(e);if(r&&r!==n)throw _c(e,r);t.memberOwnership.set(e,n)}function zm(t,e,n,r){const i=kc(n);if(!i)return;const a=Mi(r);if(!a)return;const o=Um(a.entries,i.layout.entries);if(o)throw Vu(t,e,o)}function Um(t,e){if(t.length!==e.length)return`expected ${t.length} bindings and received ${e.length}`;const n=To(t),r=To(e);for(const[i,a]of n){const o=r.get(i);if(!o)return`missing @binding(${i})`;if(Io(a)!==Io(o))return`@binding(${i}) does not match the reflected layout`}}function To(t){return new Map(t.map(e=>[e.binding,e]))}function Io(t){return JSON.stringify({binding:t.binding,visibility:t.visibility,buffer:t.buffer,sampler:t.sampler,texture:t.texture,storageTexture:t.storageTexture,externalTexture:t.externalTexture?{}:void 0})}function Ia(t,e){const n=na(t.identity);return!n||e===n?[]:[{group:t.info.group,binding:t.info.binding,bindingName:t.info.name,bindingKind:t.info.kind,previousIdentity:e,newIdentity:n}]}function na(t){return t===void 0?void 0:la(t)}function Vm(t,e){return Ya(t)&&Ya(e)?{...t,...e}:e}function qm(t){return Ya(t)?t:{}}const Wm="rgba8unorm",Ps=Object.freeze([0,0,0,1]);function fa(t,e){const n=t,r=Array.isArray(t)?t:[n==null?void 0:n.r,n==null?void 0:n.g,n==null?void 0:n.b,n==null?void 0:n.a];if(r.length!==4||!r.every(i=>typeof i=="number"&&Number.isFinite(i)))throw lf(e);return Fs(t)}function Fs(t){const e=t;return Array.isArray(t)?[t[0],t[1],t[2],t[3]]:{r:e.r,g:e.g,b:e.b,a:e.a}}function ra(t){return t.colors??[{format:t.format??Wm}]}function ol(t){return t.depth===!0?"depth24plus":t.depth||void 0}function cl(t){const e=t.msaa;if(e===!0||e===4)return 4;if(e===void 0||e===!1)return 1;const n=Ec();throw n.code="VGPU-TARGET-MSAA-INVALID",n.message=`msaa received ${e}; WebGPU 1|4; use true`,n}function jm(t,e){if(!(t!=null&&t.size))throw Ec();const n=ol(t);if(n==="stencil8")throw nf(n);if(cl(t)===4)for(const r of ra(t))Hm(r.format,e)}function Hm(t,e){if(e.isCompatibilityMode&&t==="rgba16float")throw kt("target","Dawn compatibility mode does not support rgba16float+msaa.","Use rgba8unorm for MSAA here, or disable msaa.")}function Km(t,e,n,r){const i={view:(e??t).createView(),resolveTarget:e?t.createView():void 0,loadOp:r?"load":"clear",storeOp:e?"discard":"store"};return r||(i.clearValue=ll(n)),i}function Ym(t,e,n,r,i){if(i){const o={view:t.createView(),depthReadOnly:!0};return Ci(t.format)&&(o.stencilReadOnly=!0),o}const a={view:t.createView(),depthLoadOp:e?"load":"clear",depthStoreOp:t.sampleCount>1?"discard":"store"};return e||(a.depthClearValue=n??1),t.format&&Ci(t.format)&&(a.stencilLoadOp=e?"load":"clear",a.stencilStoreOp=t.sampleCount>1?"discard":"store",e||(a.stencilClearValue=r??0)),a}function Ci(t){return!!t&&t.includes("stencil")}function ll(t){return Array.isArray(t)?{r:t[0],g:t[1],b:t[2],a:t[3]}:t}function dl(t,e){return t[0]===e[0]&&t[1]===e[1]}function va(t){return typeof t=="object"&&t!==null&&typeof t.renderPassDescriptor=="function"}let Xm=1,Jm=1;const Qm=new WeakMap,Zm=new WeakMap;function ep(t){var e;return va(t)?{colors:t.colors.map(n=>n.format),depth:(e=t.depth)==null?void 0:e.format,sampleCount:t.sampleCount}:typeof t!="object"||t===null?{colors:[]}:{colors:Array.isArray(t.colors)?[...t.colors]:t.colors??[],depth:t.depth,sampleCount:t.sampleCount??1}}function ul(t){return`${t.colors.join(",")}:${t.depth??"none"}:${t.sampleCount??1}`}function tp(t,e){if(!Array.isArray(t.colors)||t.colors.length===0)throw ji(e,"colors must be a non-empty array.");const n=t.colors.find(i=>typeof i!="string"||i.length===0);if(n!==void 0)throw ji(e,`colors must contain only GPUTextureFormat strings; received ${String(n)}.`);if(t.depth!==void 0&&(typeof t.depth!="string"||t.depth.length===0))throw ji(e,"depth must be a GPUTextureFormat string.");const r=t.sampleCount??1;if(r!==1&&r!==4)throw ji(e,`sampleCount must be 1 or 4; received ${String(r)}.`)}function np(t){const e=`${Po(Qm,t.module,()=>Xm++)}|${Po(Zm,t.pipelineLayout,()=>Jm++)}|${op(t.vertexBufferLayouts??[])}|${ul(t.signature)}`,n=t.topology||t.stripIndexFormat?`${e}|${t.topology??"triangle-list"}|${t.stripIndexFormat??"none"}`:e,r=t.cullMode||t.frontFace?`${n}|${t.cullMode??"none"}|${t.frontFace??"ccw"}`:n,i=t.unclippedDepth?`${r}|unclipped`:r,a=t.depthKey?`${i}|${t.depthKey}`:i,o=t.stencilKey?`${a}|${t.stencilKey}`:a,c=t.multisampleKey?`${o}|${t.multisampleKey}`:o,l=t.constantsKey?`${c}|${t.constantsKey}`:c,d=t.entryKey?`${l}|${t.entryKey}`:l;return t.fragmentKey?`${d}|${t.fragmentKey}`:d}function Xa(t,e,n,r,i){if(r===void 0)return e.find(o=>o.stage===n);if(typeof r!="string")throw ea(t,`${n} received ${Ja(r)}; expected an entry point name string.`,i);const a=e.find(o=>o.name===r);if(!a)throw ea(t,`"${r}" matches no entry point in the shader; available entry points: ${Ao(e)}.`,i);if(a.stage!==n)throw ea(t,`"${r}" is a @${a.stage} entry point, not @${n}; available entry points: ${Ao(e)}.`,i);return a}function Ao(t){return t.length?t.map(e=>`"${e.name}" (@${e.stage})`).join(", "):"none"}function fl(t,e,n,r){if(e!==void 0&&(typeof e!="object"||e===null||Array.isArray(e)))throw Wi(t,`received ${Ja(e)}; expected { overrideNameOrId: number | boolean }.`,r);const i=new Map(n.map(o=>[Lo(o),o])),a={};for(const[o,c]of Object.entries(e??{})){if(!i.has(o))throw Wi(t,`"${o}" matches no override in the shader; available overrides: ${rp(n)}.`,r);if(typeof c=="boolean"){a[o]=c?1:0;continue}if(typeof c!="number"||!Number.isFinite(c))throw Wi(t,`"${o}" received ${Ja(c)}; use a finite number or a boolean (WebGPU converts the value to the override's WGSL type, and NaN/Infinity fail that conversion).`,r);a[o]=c}for(const o of n){const c=Lo(o);if(o.defaultValue===void 0&&!(c in a))throw Wi(t,`override '${o.name}' has no default value and must be provided; add constants: { "${c}": value }.`,r)}return Object.keys(a).length===0?{}:{constants:a,constantsKey:ip(a)}}function Lo(t){return t.id!==void 0?String(t.id):t.name}function rp(t){return t.length?t.map(e=>e.id!==void 0?`"${e.id}" (@id of ${e.name})`:`"${e.name}"`).join(", "):"none"}function ip(t){return`cn~${Object.entries(t).sort(([e],[n])=>e<n?-1:e>n?1:0).map(([e,n])=>`${e}=${n}`).join("~")}`}function Ja(t){if(typeof t=="string")return`"${t}"`;try{return JSON.stringify(t)??String(t)}catch{return String(t)}}function hl(t){const e=new Map;return{get(n,r){let i=e.get(n);return i||(i=t.gpu.createShaderModule({label:r,code:n}),e.set(n,i)),i},dispose(){e.clear()}}}function ml(t){const e=new Map;return{get(n){const r=cp(n);let i=e.get(r);return i||(i=t.gpu.createPipelineLayout({bindGroupLayouts:lp(n)}),e.set(r,i)),i},dispose(){e.clear()}}}function pl(t,e={}){return new ap(t,e)}var at,Qn,wr,Ii,Vr,Tt,gl,bl,vl,Qa,Za;class ap{constructor(e,n){oe(this,Tt);B(this,"device");oe(this,at,new Map);oe(this,Qn,new Set);oe(this,wr);oe(this,Ii);oe(this,Vr,!1);var r;this.device=e,ye(this,wr,n.errorSink??(()=>{})),ye(this,Ii,(r=n.registerSettledSource)==null?void 0:r.call(n,()=>[...P(this,Qn)]))}getReady(e){var n;return(n=P(this,at).get(e))==null?void 0:n.pipeline}getSync(e,n,r){var c;V(this,Tt,Qa).call(this,r.where);const i=P(this,at).get(e);if(i!=null&&i.pipeline)return i.pipeline;const a=i??{};i||P(this,at).set(e,a);const o=V(this,Tt,gl).call(this,e,a,n,r);if(!o){a.pending||P(this,at).delete(e);return}return a.pipeline=o,(c=a.pending)==null||c.resolve(o),a.pending=void 0,o}getAsync(e,n,r){V(this,Tt,Qa).call(this,r.where);const i=P(this,at).get(e);if(i!=null&&i.pipeline)return Promise.resolve(i.pipeline);if(i!=null&&i.pending)return i.pending.promise;const a={},o=sp();a.pending=o,P(this,at).set(e,a);let c;try{c=n()}catch(l){const d=hi(r.where,l,r.signature);return o.reject(d),P(this,at).delete(e),o.promise}return V(this,Tt,Za).call(this,c),c.then(l=>{P(this,at).get(e)!==a||a.pipeline||a.pending!==o||(a.pipeline=l,a.pending=void 0,o.resolve(l))},l=>{P(this,at).get(e)!==a||a.pipeline||a.pending!==o||(a.pending=void 0,P(this,at).delete(e),o.reject(hi(r.where,l,r.signature)))}),o.promise}dispose(){var n,r;if(P(this,Vr))return;ye(this,Vr,!0);const e=ho("gpu.dispose");for(const i of P(this,at).values())(n=i.pending)==null||n.reject(e);P(this,at).clear(),P(this,Qn).clear(),(r=P(this,Ii))==null||r.call(this)}}at=new WeakMap,Qn=new WeakMap,wr=new WeakMap,Ii=new WeakMap,Vr=new WeakMap,Tt=new WeakSet,gl=function(e,n,r,i){const a=this.device.gpu,o=typeof a.pushErrorScope=="function"&&typeof a.popErrorScope=="function";o&&a.pushErrorScope("validation");try{const c=r();return o&&V(this,Tt,bl).call(this,e,n,i),c}catch(c){o&&V(this,Tt,vl).call(this);const l=hi(i.where,c,i.signature);P(this,wr).call(this,l);return}},bl=function(e,n,r){const i=this.device.gpu.popErrorScope().then(a=>{if(!a)return;const o=hi(r.where,a,r.signature);return P(this,at).get(e)===n&&P(this,at).delete(e),P(this,wr).call(this,o)},a=>{const o=hi(r.where,a,r.signature);return P(this,at).get(e)===n&&P(this,at).delete(e),P(this,wr).call(this,o)});V(this,Tt,Za).call(this,i)},vl=function(){var n,r;const e=(r=(n=this.device.gpu).popErrorScope)==null?void 0:r.call(n);e&&e.catch(()=>{})},Qa=function(e){if(P(this,Vr))throw ho(e)},Za=function(e){P(this,Qn).add(e),e.catch(()=>{}).then(()=>P(this,Qn).delete(e),()=>P(this,Qn).delete(e))};function sp(){let t,e;const n=new Promise((r,i)=>{t=r,e=i});return n.catch(()=>{}),{promise:n,resolve:t,reject:e}}function Po(t,e,n){let r=t.get(e);return r||(r=n(),t.set(e,r)),r}function op(t){return JSON.stringify(t.map(e=>({arrayStride:e.arrayStride,stepMode:e.stepMode??"vertex",attributes:[...e.attributes].map(n=>({shaderLocation:n.shaderLocation,offset:n.offset,format:n.format}))})))}function cp(t){return JSON.stringify([...t.entries()].map(([e,n])=>({group:e,entries:up(n)})))}function lp(t){const e=Math.max(-1,...t.keys()),n=[];for(let r=0;r<=e;r++)n.push(dp(t,r));return n}function dp(t,e){const n=t.get(e);if(!n)throw tf(e);return n}function up(t){var e;return(((e=Mi(t))==null?void 0:e.entries)??[]).map(n=>({binding:n.binding,visibility:n.visibility,buffer:n.buffer?{...n.buffer}:void 0,sampler:n.sampler?{...n.sampler}:void 0,texture:n.texture?{...n.texture}:void 0,storageTexture:n.storageTexture?{...n.storageTexture}:void 0,externalTexture:n.externalTexture?{...n.externalTexture}:void 0}))}const fp=Fi("frame-state");function $s(t){return t.service(fp,hp)}function hp(){const t=new Set;let e=Fo(),n=!1,r=!1;const i={time:0,deltaTime:0,frameCount:0,advanceBy(a){i.deltaTime=a,i.time+=a,r=!0},tick(){if(n)throw Tc();n=!0;try{const a=Fo();r?r=!1:(i.deltaTime=Math.max(0,(a-e)/1e3),i.time+=i.deltaTime),e=a,i.frameCount+=1;for(const o of[...t])o()}finally{n=!1}},onAdvance(a){return t.add(a),()=>{t.delete(a)}}};return i}function Fo(){var t,e;return((e=(t=globalThis.performance)==null?void 0:t.now)==null?void 0:e.call(t))??Date.now()}function mp(t,e,n={}){const r=Mn(t,"surface"),i=gp(r),a=i.get(e);if(a&&!a.disposed)throw af(a.label);const o=new wl(r.device,e,n,d=>{i.get(d.canvas)===d&&i.delete(d.canvas),c(),l()}),c=$s(r).onAdvance(()=>o.applyAutoResize()),l=r.own("resource",()=>o.dispose());return i.set(e,o),o}const pp=Fi("surfaces");function gp(t){return t.service(pp,()=>new Map)}let vi=0,Ds=0;function bp(){return vi>0}function vp(){return Ds>0}function yp(){Ds+=1}function wp(){Ds-=1}function yl(t){return t instanceof wl}var Ai,xr,Mr,Dn,qr,Zn,er,Ge,es,xl,Ml,ts,Ht;class wl{constructor(e,n,r,i){oe(this,Ge);B(this,"device");B(this,"canvas");B(this,"options");B(this,"unregister");B(this,"resourceIdentity",pa("render-target"));B(this,"label");B(this,"context");B(this,"autoResize");B(this,"layoutBacked");B(this,"format");oe(this,Ai,new ga);oe(this,xr,new Set);oe(this,Mr,new Set);oe(this,Dn);oe(this,qr);oe(this,Zn,!1);oe(this,er,!1);this.device=e,this.canvas=n,this.options=r,this.unregister=i,this.label=r.label,ye(this,qr,r.clearColor===void 0?Ps:fa(r.clearColor,"surface.clearColor"));const a=n.getContext("webgpu");if(!a)throw rf();if(this.context=a,this.layoutBacked=xp(n),r.autoResize===!0&&!this.layoutBacked)throw of();this.autoResize=r.autoResize??(r.size?!1:this.layoutBacked),ye(this,Dn,Do(r.dpr)),this.format=r.format??Sp();const o=Mp(n,r,this.layoutBacked,P(this,Dn));(r.size||this.layoutBacked)&&$o(n,o),a.configure({device:e.gpu,format:this.format,alphaMode:r.alphaMode??"premultiplied",colorSpace:r.colorSpace??"srgb",usage:kp()})}get gpu(){return this.context}get size(){return V(this,Ge,Ht).call(this),ia(this.canvas)}get texelSize(){const e=this.size;return[1/e[0],1/e[1]]}get color(){return V(this,Ge,Ht).call(this),new ei(this.device,this.context.getCurrentTexture(),{size:this.size,format:this.format,usage:["render_attachment","texture_binding","copy_src"],label:this.options.label?`${this.options.label}.color`:"surface.color"},"external")}get colors(){return[this.color]}get depth(){V(this,Ge,Ht).call(this)}get sampleCount(){return V(this,Ge,Ht).call(this),1}get dpr(){return P(this,Dn)}get clearColor(){return Fs(P(this,qr))}set clearColor(e){ye(this,qr,fa(e,"surface.clearColor"))}get disposed(){return P(this,Zn)}resize(e){if(V(this,Ge,Ht).call(this),P(this,er))throw cf(this.options.label);V(this,Ge,es).call(this,ha(e),P(this,Dn),!0)}applyAutoResize(){if(P(this,Zn)||!this.autoResize||!this.layoutBacked)return;const e=Do(this.options.dpr),n=Sl(this.canvas,e);V(this,Ge,es).call(this,n,e,!0)}onResize(e){V(this,Ge,Ht).call(this),P(this,xr).add(e),ye(this,er,!0),vi+=1;try{e(V(this,Ge,ts).call(this))}finally{vi-=1,ye(this,er,!1)}return()=>{P(this,xr).delete(e)}}async read(){return V(this,Ge,Ht).call(this),this.color.read()}async readFloats(){return V(this,Ge,Ht).call(this),this.color.readFloats()}onDestroy(e){return V(this,Ge,Ht).call(this),P(this,Ai).onDestroy(this,e)}onTexturesRecreated(e){return V(this,Ge,Ht).call(this),P(this,Mr).add(e),()=>{P(this,Mr).delete(e)}}renderPassDescriptor(e={}){const{clear:n=[0,0,0,1],preserve:r}=e;V(this,Ge,Ht).call(this);const i={view:this.context.getCurrentTexture().createView(),loadOp:r?"load":"clear",storeOp:"store"};return r||(i.clearValue=ll(n)),{colorAttachments:[i]}}dispose(){var e,n;if(!P(this,Zn)){ye(this,Zn,!0);try{(n=(e=this.context).unconfigure)==null||n.call(e)}catch{}this.unregister(this),P(this,xr).clear(),P(this,Mr).clear(),P(this,Ai).emit(this)}}}Ai=new WeakMap,xr=new WeakMap,Mr=new WeakMap,Dn=new WeakMap,qr=new WeakMap,Zn=new WeakMap,er=new WeakMap,Ge=new WeakSet,es=function(e,n,r){const i=!dl(ia(this.canvas),e);ye(this,Dn,n),i&&($o(this.canvas,e),V(this,Ge,xl).call(this),r&&V(this,Ge,Ml).call(this))},xl=function(){for(const e of[...P(this,Mr)])e()},Ml=function(){ye(this,er,!0),vi+=1;try{const e=V(this,Ge,ts).call(this);for(const n of[...P(this,xr)])n(e)}finally{vi-=1,ye(this,er,!1)}},ts=function(){const e=ia(this.canvas);return{width:e[0],height:e[1],dpr:P(this,Dn),surface:this}},Ht=function(){if(P(this,Zn))throw sf(this.options.label)};function xp(t){return typeof t.clientWidth=="number"}function Mp(t,e,n,r){return e.size?ha(e.size):n?Sl(t,r):ha(ia(t))}function Sl(t,e){const n=t;return ha([Math.round(n.clientWidth*e),Math.round(n.clientHeight*e)])}function ia(t){const e=t;return[e.width,e.height]}function $o(t,e){const n=t;n.width=e[0],n.height=e[1]}function ha(t){return[Math.max(1,Math.floor(t[0])),Math.max(1,Math.floor(t[1]))]}function Do(t){const e=globalThis.devicePixelRatio??1;return Array.isArray(t)?Math.min(t[1],Math.max(t[0],e)):typeof t=="number"?t:e}function Sp(){var t,e,n;return((n=(e=(t=globalThis.navigator)==null?void 0:t.gpu)==null?void 0:e.getPreferredCanvasFormat)==null?void 0:n.call(e))??"bgra8unorm"}function kp(){const t=globalThis.GPUTextureUsage;return t?t.RENDER_ATTACHMENT|t.TEXTURE_BINDING|t.COPY_SRC:void 0}const _p={drawIndirect:{bytes:16,args:"4 u32 values: vertexCount, instanceCount, firstVertex, firstInstance"},drawIndexedIndirect:{bytes:20,args:"5 32-bit values: indexCount, instanceCount, firstIndex, baseVertex (signed), firstInstance"},dispatchWorkgroupsIndirect:{bytes:12,args:"3 u32 values: workgroupCountX, workgroupCountY, workgroupCountZ"}};function kl(t,e,n,r){const i=typeof n=="object"&&n!==null?n.buffer:void 0,a=Ro(n)?n:Ro(i)?i:void 0;if(!a)throw fr(t,`received ${Go(n)}; expected a StorageBuffer or { buffer, offset? }.`,e);const o=a===n?0:n.offset??0;if(typeof o!="number"||!Number.isInteger(o)||o<0)throw fr(t,`offset must be an integer >= 0; received ${Go(o)}.`,e);if(o%4!==0)throw fr(t,`offset must be a multiple of 4 (WebGPU requires "indirectOffset is a multiple of 4"); received ${o}.`,e);if(!a.buffer.options.usage.includes("indirect"))throw fr(t,`the buffer lacks the "indirect" usage (WebGPU requires "indirectBuffer.usage contains INDIRECT"); create it with storage(gpu, ${a.size}, { indirect: true }).`,e);const{bytes:c,args:l}=_p[r];if(o+c>a.size)throw fr(t,`${r} reads ${c} bytes (${l}) at offset ${o}, but offset + ${c} = ${o+c} exceeds the buffer size ${a.size}.`,e);return{buffer:a.gpu,offset:o}}function Ro(t){return typeof t=="object"&&t!==null&&"gpu"in t&&"size"in t&&t.buffer instanceof rr}function Go(t){if(typeof t=="string")return`"${t}"`;try{return JSON.stringify(t)??String(t)}catch{return String(t)}}const ma=Symbol("vgpu.frame.drawable");function Ep(t){return t==null?void 0:t[ma]}const Cp=Symbol("vgpu.frame.bundle");function Tp(t){return t==null?void 0:t[Cp]}const _l=Symbol("vgpu.frame.passAttachment");function Ip(t){return typeof(t==null?void 0:t[_l])=="function"?t:void 0}function Ap(t,e){return ya(Mn(t,"sampler")).sampler(e)}let No=1;function Lp(t){const e=new Map,n=new WeakMap;return{sampler(r={}){const i=ns(r);let a=e.get(i);return a||(a=t.gpu.createSampler(r),e.set(i,a),n.set(a,{kind:"sampler",id:No++})),a},identity(r){let i=n.get(r);return i||(i={kind:"sampler",id:No++},n.set(r,i)),i}}}function ns(t){if(t===null||typeof t!="object")return JSON.stringify(t);if(Array.isArray(t))return`[${t.map(ns).join(",")}]`;const e=t;return`{${Object.keys(e).sort().map(n=>`${JSON.stringify(n)}:${ns(e[n])}`).join(",")}}`}const Pp=Fi("render-service");function ya(t){return t.service(Pp,Fp)}function Fp(t){const e=t.device,n=ks(),r=pl(e,{errorSink:c=>t.reportError(c),registerSettledSource:c=>t.registerSettledSource(c)}),i=hl(e),a=ml(e),o=Lp(e);return t.own("service",()=>{r.dispose(),i.dispose(),a.dispose(),n.dispose()}),{binds:n,pipelines:r,shaderModules:i,pipelineLayouts:a,sampler:c=>o.sampler(c)}}function Rs(t){if(typeof t=="string")return t;if(!$p(t)||!("version"in t)||t.version!==1)throw Hi(t);const n=t.wgsl;if(typeof n!="string")throw Hi(t);return n}function $p(t){return typeof t=="object"&&t!==null}function Dp(t,e){const n=Mn(t,"draw"),r=ya(n),i=Rs(e.shader);return new Cl(n.device,i,{...e,shader:i},r.binds,void 0,r.pipelines,r.shaderModules,r.pipelineLayouts,a=>n.reportError(a),a=>{n.trackDelivery(a)})}let Rp=1;const El=new WeakMap;var Wr,De,Tl,Il,yi,Al,Ll,Pl,Fl,rs,is;class Cl{constructor(e,n,r,i=ks(),a,o=pl(e),c=hl(e),l=ml(e),d,u){oe(this,De);B(this,"source");B(this,"label");oe(this,Wr,new Map);this.source=n,Ye(e,"Draw.constructor"),this.label=r.label??"draw";const f=Rp++,g=Ss(n,`${this.label}.wgsl`),v=Wp(this.label,r.entry),M=Xa(this.label,g.entryPoints,"vertex",v.vertex,"draw"),k=Xa(this.label,g.entryPoints,"fragment",v.fragment,"draw"),m=jp(g,M,k),S=[M,k].filter(z=>!!z),C=nl(g.bindings,S);Gp(e,this.label,g.bindings,S,C);const G=r.geometry,L=M?_i(M,"inputs",this.label):[],D=G&&ja in G?G[ja](L,`${this.label}.geometry`):G==null?void 0:G.vertexBufferLayouts,T=new Map(il(e,this.label,g,C)),O=l.get(T),y=c.get(n,`${this.label}.shader`),E=lg(),A=Op(this.label,r),R=Up(this.label,r,A),j=Hp(e,this.label,r),Z=Jp(e,this.label,r),ee=tg(this.label,r),ue=rg(this.label,r),q=fl(this.label,r.constants,g.overrides,"draw"),Ne=sl({device:e,label:this.label,drawId:f,reflection:g,bindGroupLayouts:T,cache:i,onIdentityChange:z=>E.markStale({kind:"binding-identity",drawLabel:this.label,...z})});El.set(this,{id:f,device:e,opts:r,vertexBufferLayouts:D,cache:i,defaultTarget:a,reflection:g,visibility:C,vertexEntry:(M==null?void 0:M.name)??"vs_main",fragmentEntry:(k==null?void 0:k.name)??"fs_main",entryKey:m,setCore:Ne,bindGroupLayouts:T,pipelineLayout:O,shaderModule:y,pipelineStore:o,pipelineLayouts:l,errorSink:d,trackSettled:u,resolvedPipelineKeys:new Set,recordedIn:E,...A,...R,...j,...Z,...ee,...ue,...q}),r.set&&this.set(r.set);for(const z of r.targets??[])this.compileSync(z)}get gpu(){const e=pe(this);for(const n of e.resolvedPipelineKeys){const r=e.pipelineStore.getReady(n);if(r)return r}}get targets(){return pe(this).opts.targets}get[ma](){return this}writesDepth(){return sg(this)}stencilWritingOps(){return og(this)}set(e){const n=pe(this);Ye(n.device,`${this.label}.set`);for(const r of n.setCore.set(e))n.recordedIn.markStale({kind:"binding-identity",drawLabel:this.label,...r});return this}group(e,n){const r=pe(this);Ye(r.device,`${this.label}.group`);const i=P(this,Wr).get(e)??this.layout(e),a=r.setCore.claimGroup(e,n,i);return r.recordedIn.markStale({kind:"group-claim",drawLabel:this.label,group:e,previousIdentity:a,newIdentity:`claimed-group:${e}`}),this}layout(e,n={}){return Ye(pe(this).device,`${this.label}.layout`),n.dynamicOffsets?V(this,De,Tl).call(this,e):pe(this).setCore.layout(e)}draw(e={}){var f,g,v,M;Ye(pe(this).device,`${this.label}.draw`);const n=va(e)?{target:e}:e,r=pe(this),i=n.target??r.defaultTarget;if(!i)throw Wa(`${this.label}.draw`);Qo(i,`${this.label}.draw`);const a=r.device.gpu.createCommandEncoder(),o=a.beginRenderPass(i.renderPassDescriptor()),c=[];try{this.encode(o,i,n,k=>c.push(k))}catch(k){Ft(c),Kc(r.device);try{o.end()}catch{}throw k}Xc(r.device,o,c,(f=c[0])==null?void 0:f.context);let l;const d=(g=c[0])==null?void 0:g.context;d&&Si(r.device,d);try{l=a.finish()}catch(k){const m=d?Xt(r.device):void 0;Ft(c),m&&Ft([m]);const S=(m==null?void 0:m.context)??d;if(S){Jo(r,S.label,S.group,k);return}throw k}if(d){const k=Xt(r.device);k&&(c[0]=c[0]?ua(k,c[0]):k)}const u=(v=c[0])==null?void 0:v.context;u&&Si(r.device,u);try{r.device.gpu.queue.submit([l])}catch(k){const m=u?Xt(r.device):void 0;Ft(c),m&&Ft([m]);const S=(m==null?void 0:m.context)??u;if(S){Jo(r,S.label,S.group,k);return}throw k}if(u){const k=Xt(r.device);k&&(c[0]=c[0]?ua(k,c[0]):k)}if(c.length){const k=Yc(r.device,c,{errorSink:r.errorSink});(M=r.trackSettled)==null||M.call(r,k)}}encode(e,n,r={},i){Ye(pe(this).device,`${this.label}.encode`);const a=this.pipelineFor(n,!0);if(!a)return;e.setPipeline(a);const o=pe(this);o.blendConstant&&e.setBlendConstant(o.blendConstant),o.stencilRef!==void 0&&e.setStencilReference(o.stencilRef);for(const c of o.setCore.bindGroups())V(this,De,Il).call(this,e,c,r,i);V(this,De,Pl).call(this,e,r)}compile(e){Ye(pe(this).device,`${this.label}.compile`);const{key:n,signature:r,signatureKey:i}=V(this,De,yi).call(this,e,`${this.label}.compile`);return pe(this).pipelineStore.getAsync(n,()=>V(this,De,is).call(this,r),{where:`${this.label}.compile`,signature:i}).then(()=>(Ye(pe(this).device,`${this.label}.compile`),pe(this).resolvedPipelineKeys.add(n),this))}compileSync(e){Ye(pe(this).device,`${this.label}.compileSync`);const{key:n,signature:r,signatureKey:i}=V(this,De,yi).call(this,e,`${this.label}.compileSync`);return pe(this).pipelineStore.getSync(n,()=>V(this,De,rs).call(this,r),{where:`${this.label}.compileSync`,signature:i})&&pe(this).resolvedPipelineKeys.add(n),this}pipelineFor(e,n=!1){Ye(pe(this).device,`${this.label}.pipelineFor`);const{key:r,signature:i,signatureKey:a}=V(this,De,yi).call(this,e,`${this.label}.pipelineFor`,n),o=pe(this).pipelineStore.getSync(r,()=>V(this,De,rs).call(this,i),{where:`${this.label}.pipelineFor`,signature:a});return o&&pe(this).resolvedPipelineKeys.add(r),o}pipelineForAsync(e){Ye(pe(this).device,`${this.label}.pipelineForAsync`);const{key:n,signature:r,signatureKey:i}=V(this,De,yi).call(this,e,`${this.label}.pipelineForAsync`);return pe(this).pipelineStore.getAsync(n,()=>V(this,De,is).call(this,r),{where:`${this.label}.pipelineForAsync`,signature:i}).then(o=>(Ye(pe(this).device,`${this.label}.pipelineForAsync`),pe(this).resolvedPipelineKeys.add(n),o))}}Wr=new WeakMap,De=new WeakSet,Tl=function(e){const n=pe(this);n.setCore.layout(e);const r=P(this,Wr).get(e);if(r)return r;const i=ug(this,e),a=al(n.device,`${this.label}.group${e}.dynamic.bgl`,i);return P(this,Wr).set(e,a),n.bindGroupLayouts.set(e,a),n.pipelineLayout=n.pipelineLayouts.get(n.bindGroupLayouts),a},Il=function(e,n,r,i){const a=dg(r.offsets,n.group,n.offsets);if(!n.claimValidation||!i){e.setBindGroup(n.group,n.bindGroup,a);return}Si(pe(this).device,n.claimValidation);try{e.setBindGroup(n.group,n.bindGroup,a)}catch(c){throw um(pe(this).device),Qr(n.claimValidation.label,n.claimValidation.group,c)}const o=Xt(pe(this).device);o&&i(o)},yi=function(e,n,r=!1){const i=V(this,De,Al).call(this,e,n,r),a=ul(i);return{signature:i,signatureKey:a,key:V(this,De,Ll).call(this,i)}},Al=function(e,n,r=!1){var c;const i=pe(this),a=e??i.defaultTarget;if(!a)throw Wa(n);r||Qo(a,n);const o=ep(a);if(tp(o,n),i.colorStates&&i.colorStates.length!==o.colors.length)throw qa(this.label,`expected one entry per color attachment; colors has ${i.colorStates.length}, but the target signature has ${o.colors.length}.`,n);if((c=i.multisampleState)!=null&&c.alphaToCoverageEnabled&&(o.sampleCount??1)<=1)throw Zi(this.label,`alphaToCoverage requires a multisampled target, but the target signature has sampleCount ${o.sampleCount??1}; create the target with msaa: true.`,n);if((i.stencilState||i.stencilRef!==void 0)&&!Ci(o.depth))throw Or(this.label,`stencil requires a depth format with a stencil aspect, but the target signature has ${o.depth?`"${o.depth}"`:"no depth"}; create the target with depth: "depth24plus-stencil8".`,n);return o},Ll=function(e){const n=pe(this),r=n.opts.geometry;return np({module:n.shaderModule,pipelineLayout:n.pipelineLayout,vertexBufferLayouts:n.vertexBufferLayouts,signature:e,fragmentKey:n.fragmentKey,topology:r==null?void 0:r.topology,stripIndexFormat:$l(r),cullMode:n.cullMode,frontFace:n.frontFace,unclippedDepth:n.unclippedDepth,depthKey:n.depthKey,stencilKey:n.stencilKey,multisampleKey:n.multisampleKey,constantsKey:n.constantsKey,entryKey:n.entryKey})},Pl=function(e,n={}){const r=pe(this).opts.geometry;if(r!=null&&r.vertexBuffers&&r.vertexBuffers.forEach((a,o)=>e.setVertexBuffer(o,a)),n.indirect!==void 0)return V(this,De,Fl).call(this,e,r,n);const i=Bp(this.label,r,pe(this).opts,n);if(!(r!=null&&r.indexBuffer))return e.draw(i.vertexCount,i.instanceCount,i.firstVertex,i.firstInstance);e.setIndexBuffer(r.indexBuffer,r.indexFormat??"uint32"),e.drawIndexed(i.indexCount,i.instanceCount,i.firstIndex,i.baseVertex,i.firstInstance)},Fl=function(e,n,r){const i=`${this.label}.draw`,a=Np.find(d=>r[d]!==void 0);if(a!==void 0)throw fr(this.label,`indirect cannot be combined with ${a} in the same call; the GPU reads the draw arguments from the buffer, so the CPU-side value would be ignored.`,i);const o=!!(n!=null&&n.indexBuffer),{buffer:c,offset:l}=kl(this.label,i,r.indirect,o?"drawIndexedIndirect":"drawIndirect");if(!o)return e.drawIndirect(c,l);e.setIndexBuffer(n.indexBuffer,n.indexFormat??"uint32"),e.drawIndexedIndirect(c,l)},rs=function(e){const n=pe(this);return n.device.gpu.createRenderPipeline({label:`${this.label}.pipeline`,layout:n.pipelineLayout,vertex:{module:n.shaderModule,entryPoint:n.vertexEntry,buffers:[...n.vertexBufferLayouts??[]],...n.constants?{constants:n.constants}:{}},fragment:{module:n.shaderModule,entryPoint:n.fragmentEntry,targets:Bo(e,n),...n.constants?{constants:n.constants}:{}},primitive:Oo(n.opts.geometry,n.cullMode,n.frontFace,n.unclippedDepth),depthStencil:jo(e,n),multisample:Yo(e,n)})},is=function(e){const n=pe(this);return n.device.gpu.createRenderPipelineAsync({label:`${this.label}.pipeline`,layout:n.pipelineLayout,vertex:{module:n.shaderModule,entryPoint:n.vertexEntry,buffers:[...n.vertexBufferLayouts??[]],...n.constants?{constants:n.constants}:{}},fragment:{module:n.shaderModule,entryPoint:n.fragmentEntry,targets:Bo(e,n),...n.constants?{constants:n.constants}:{}},primitive:Oo(n.opts.geometry,n.cullMode,n.frontFace,n.unclippedDepth),depthStencil:jo(e,n),multisample:Yo(e,n)})};function Gp(t,e,n,r,i){const a=t.limits;for(const[o,c,l]of[["vertex",1,"maxStorageBuffersInVertexStage"],["fragment",2,"maxStorageBuffersInFragmentStage"]]){const d=r.find(g=>g.stage===o);if(!d)continue;const u=n.filter(g=>{var v;return((v=g.bindingLayout)==null?void 0:v.kind)==="buffer"&&g.bindingLayout.buffer.type!=="uniform"&&i(g)&c}),f=a[l]??a.maxStorageBuffersPerShaderStage;if(f!==void 0&&u.length>f)throw Bu(e,o,d.name,u.length,f,u)}}const Np=["vertices","indices","instances","firstVertex","firstIndex","baseVertex","firstInstance"];function Bo(t,e){return t.colors.map((n,r)=>{var l;const i=(l=e.colorStates)==null?void 0:l[r],a=(i==null?void 0:i.blendState)??e.blendState,o=(i==null?void 0:i.writeMask)??e.writeMask,c={format:n};return a&&(c.blend=a),o!==void 0&&(c.writeMask=o),c})}function Bp(t,e,n,r){jn(t,"DrawOptions.instances",n.instances),jn(t,"DrawOptions.vertices",n.vertices),jn(t,"DrawOptions.firstInstance",n.firstInstance),jn(t,"DrawCallOptions.instances",r.instances),Wn(t,"DrawCallOptions.vertices",r.vertices),Wn(t,"DrawCallOptions.indices",r.indices),Wn(t,"DrawCallOptions.firstVertex",r.firstVertex),Wn(t,"DrawCallOptions.firstIndex",r.firstIndex),Wn(t,"DrawCallOptions.baseVertex",r.baseVertex),jn(t,"DrawCallOptions.firstInstance",r.firstInstance),jn(t,"GeometryLike.vertexCount",e==null?void 0:e.vertexCount),jn(t,"GeometryLike.indexCount",e==null?void 0:e.indexCount),jn(t,"GeometryLike.instanceCount",e==null?void 0:e.instanceCount),Wn(t,"GeometryLike.firstVertex",e==null?void 0:e.firstVertex),Wn(t,"GeometryLike.firstIndex",e==null?void 0:e.firstIndex),Wn(t,"GeometryLike.baseVertex",e==null?void 0:e.baseVertex);const i=!!(e!=null&&e.indexBuffer),o=(e==null?void 0:e.geometry)??(e&&ja in e?e:void 0),c=r.firstVertex??(e==null?void 0:e.firstVertex)??0,l=r.vertices??(e==null?void 0:e.vertexCount)??n.vertices??3,d=r.firstIndex??(e==null?void 0:e.firstIndex)??0,u=r.indices??(e==null?void 0:e.indexCount)??0,f=r.baseVertex??(e==null?void 0:e.baseVertex)??0;if(i)zo(t,"index",d,u,o==null?void 0:o.indexCount);else if(r.indices!==void 0||r.firstIndex!==void 0||r.baseVertex!==void 0)throw vs(`${t}.draw`,"Index range needs an indexed geometry.");return i||zo(t,"vertex",c,l,o==null?void 0:o.vertexCount),{instanceCount:r.instances??n.instances??(e==null?void 0:e.instanceCount)??1,firstInstance:r.firstInstance??n.firstInstance??0,vertexCount:l,firstVertex:c,indexCount:u,firstIndex:d,baseVertex:f}}function $l(t){const e=(t==null?void 0:t.topology)??"triangle-list";return(t==null?void 0:t.stripIndexFormat)??(e.endsWith("strip")?t==null?void 0:t.indexFormat:void 0)}function Oo(t,e,n,r){const i=(t==null?void 0:t.topology)??"triangle-list",a=$l(t),o=a?{topology:i,stripIndexFormat:a}:{topology:i};return e!==void 0&&(o.cullMode=e),n!==void 0&&(o.frontFace=n),r&&(o.unclippedDepth=!0),o}function zo(t,e,n,r,i){if(!(i===void 0||n+r<=i))throw vs(`${t}.draw`,`${e} range [${n}, ${n+r}) exceeds parent geometry ${e} count ${i}.`)}function Wn(t,e,n){if(!(n===void 0||Number.isInteger(n)&&n>=0))throw vs(`${t}.draw`,`${e} must be an integer >= 0; received ${String(n)}.`)}function jn(t,e,n){if(n!==void 0&&!(Number.isInteger(n)&&n>=0))throw new X({code:"VGPU-R1-DRAW-COUNT",message:`${e} of '${t}' must be an integer >= 0; received ${String(n)}. Use 0 only when you want to issue a valid draw with no vertices/instances.`,where:`${t}.draw`})}function Op(t,e){const n=e.blend===void 0?void 0:Dl(t,e.blend),r=e.writeMask===void 0?void 0:Nl(t,e.writeMask),i=e.colors===void 0?void 0:zp(t,e.colors),a=i?`${Xo(n,r)}@${i.map(ag).join("@")}`:n||r!==void 0?Xo(n,r):void 0;return{blendState:n,writeMask:r,colorStates:i,fragmentKey:a}}function zp(t,e){if(!Array.isArray(e))throw qa(t,`colors must be an array; received ${Ue(e)}.`);return e.map((n,r)=>{if(n==null)return null;if(typeof n!="object"||Array.isArray(n))throw qa(t,`colors[${r}] must be null or { blend?, writeMask? }; received ${Ue(n)}.`);const i=n.blend===void 0?void 0:Dl(`${t}.colors[${r}]`,n.blend),a=n.writeMask===void 0?void 0:Nl(`${t}.colors[${r}]`,n.writeMask);return!i&&a===void 0?null:{blendState:i,writeMask:a}})}function Dl(t,e){if(e==="alpha")return Yi({src:"src-alpha",dst:"one-minus-src-alpha"},{src:"one",dst:"one-minus-src-alpha"});if(e==="premultiplied")return Yi({src:"one",dst:"one-minus-src-alpha"},{src:"one",dst:"one-minus-src-alpha"});if(e==="additive")return Yi({src:"one",dst:"one"},{src:"one",dst:"one"});if(typeof e!="object"||e===null||!Uo(e.color))throw so(t,e);const n=e.color,r=e.alpha;if(r!==void 0&&!Uo(r))throw so(t,e);return Yi(n,r??n)}function Uo(t){return typeof t=="object"&&t!==null&&typeof t.src=="string"&&typeof t.dst=="string"}function Yi(t,e){return{color:Vo(t),alpha:Vo(e)}}function Vo(t){return{srcFactor:t.src,dstFactor:t.dst,operation:t.op??"add"}}function Up(t,e,n){if(e.blendConstant===void 0)return{};const r=e.blendConstant;if(!Array.isArray(r)||r.length!==4||r.some(i=>typeof i!="number"||!Number.isFinite(i)))throw oo(t,`received ${Ue(r)}; expected [r, g, b, a] finite numbers.`);if(!Vp(n).some(i=>i&&qp(i)))throw oo(t,`no color target's effective blend uses a "constant"/"one-minus-constant" factor (colors[i].blend replaces the top-level blend for that target), so blendConstant would have no effect.`);return{blendConstant:{r:r[0],g:r[1],b:r[2],a:r[3]}}}function Vp(t){return t.colorStates?t.colorStates.map(e=>(e==null?void 0:e.blendState)??t.blendState):[t.blendState]}function qp(t){return[t.color.srcFactor,t.color.dstFactor,t.alpha.srcFactor,t.alpha.dstFactor].some(e=>e==="constant"||e==="one-minus-constant")}function Wp(t,e){if(e===void 0)return{};if(typeof e!="object"||e===null||Array.isArray(e))throw ea(t,`received ${Ue(e)}; expected { vertex?, fragment? } entry point names.`);return e}function jp(t,e,n){const r=t.entryPoints.find(a=>a.stage==="vertex"),i=t.entryPoints.find(a=>a.stage==="fragment");if(!(e===r&&n===i))return`en~${(e==null?void 0:e.name)??""}~${(n==null?void 0:n.name)??""}`}function Hp(t,e,n){const r=n.cull===void 0?void 0:Yp(e,n.cull),i=n.frontFace===void 0?void 0:Xp(e,n.frontFace),a=n.unclippedDepth===void 0?void 0:Kp(t,e,n.unclippedDepth);return{cullMode:r,frontFace:i,unclippedDepth:a}}function Kp(t,e,n){if(typeof n!="boolean")throw lo(e,`received ${Ue(n)}; expected a boolean.`);if(n){if(!t.features.has("depth-clip-control"))throw lo(e,'the device lacks the "depth-clip-control" feature; request it at init: init({ requiredFeatures: ["depth-clip-control"] }) on an adapter that supports it.');return!0}}function Yp(t,e){if(e==="none"||e==="front"||e==="back")return e;throw qu(t,e)}function Xp(t,e){if(e==="ccw"||e==="cw")return e;throw Wu(t,e)}const Rl={depthWriteEnabled:!0,depthCompare:"less-equal"},Gl=["never","less","equal","less-equal","greater","not-equal","greater-equal","always"],qo=-2147483648,Wo=2147483647;function jo(t,e){if(t.depth)return{format:t.depth,...e.depthState??Rl,...e.stencilState??{}}}function Jp(t,e,n){var i;if(n.depth===void 0)return{};const r=Qp(t,e,n.depth,((i=n.geometry)==null?void 0:i.topology)??"triangle-list");return{depthState:r,depthKey:Zp(r)}}function Qp(t,e,n,r){if(n===!1)return{depthWriteEnabled:!1,depthCompare:"always"};if(typeof n!="object"||n===null)throw Ln(e,`received ${Ue(n)}.`);if(n.write!==void 0&&typeof n.write!="boolean")throw Ln(e,`write must be a boolean; received ${Ue(n.write)}.`);if(n.compare!==void 0&&!Gl.includes(n.compare))throw Ln(e,`compare must be a GPUCompareFunction; received ${Ue(n.compare)}.`);if(n.bias!==void 0&&!Number.isInteger(n.bias))throw Ln(e,`bias must be an integer (WebGPU depthBias is i32); received ${Ue(n.bias)}.`);if(n.bias!==void 0&&(n.bias<qo||n.bias>Wo))throw Ln(e,`bias must fit in the i32 range [${qo}, ${Wo}] (WebGPU depthBias is i32); received ${Ue(n.bias)}.`);if(n.biasSlopeScale!==void 0&&!Number.isFinite(n.biasSlopeScale))throw Ln(e,`biasSlopeScale must be a finite number; received ${Ue(n.biasSlopeScale)}.`);if(n.biasClamp!==void 0&&!Number.isFinite(n.biasClamp))throw Ln(e,`biasClamp must be a finite number; received ${Ue(n.biasClamp)}.`);const i=n.bias??0,a=n.biasSlopeScale??0,o=n.biasClamp??0;if((i!==0||a!==0||o!==0)&&!r.startsWith("triangle"))throw Ln(e,`bias, biasSlopeScale, and biasClamp must be 0 for "${r}" topology.`);if(o!==0&&t.isCompatibilityMode)throw Ln(e,`biasClamp must be 0 on a compatibility-mode device; received ${Ue(n.biasClamp)}.`);return{depthWriteEnabled:n.write??!0,depthCompare:n.compare??"less-equal",...i!==0?{depthBias:i}:{},...a!==0?{depthBiasSlopeScale:a}:{},...o!==0?{depthBiasClamp:o}:{}}}function Zp(t){return`${t.depthWriteEnabled?1:0}~${t.depthCompare}~${t.depthBias??0}~${t.depthBiasSlopeScale??0}~${t.depthBiasClamp??0}`}const eg=["keep","zero","replace","invert","increment-clamp","decrement-clamp","increment-wrap","decrement-wrap"];function tg(t,e){if(e.stencil===void 0)return{};const n=e.stencil;if(typeof n!="object"||n===null||Array.isArray(n))throw Or(t,`received ${Ue(n)}; expected { front?, back?, readMask?, writeMask?, ref? }.`);const r=n.front===void 0?void 0:Ho(t,"front",n.front),i=n.back===void 0?void 0:Ho(t,"back",n.back);Aa(t,"readMask",n.readMask),Aa(t,"writeMask",n.writeMask),Aa(t,"ref",n.ref);const a={...r?{stencilFront:r}:{},...i??r?{stencilBack:i??{...r}}:{},...n.readMask!==void 0?{stencilReadMask:n.readMask}:{},...n.writeMask!==void 0?{stencilWriteMask:n.writeMask}:{}},o=a.stencilFront!==void 0||a.stencilBack!==void 0||a.stencilReadMask!==void 0||a.stencilWriteMask!==void 0;return!o&&n.ref===void 0?{}:{...o?{stencilState:a,stencilKey:ng(a)}:{},...n.ref!==void 0?{stencilRef:n.ref}:{}}}function Ho(t,e,n){if(typeof n!="object"||n===null||Array.isArray(n))throw Or(t,`${e} must be a { compare?, fail?, depthFail?, pass? } object; received ${Ue(n)}.`);if(n.compare!==void 0&&!Gl.includes(n.compare))throw Or(t,`${e}.compare must be a GPUCompareFunction; received ${Ue(n.compare)}.`);for(const[r,i]of[["fail",n.fail],["depthFail",n.depthFail],["pass",n.pass]])if(i!==void 0&&!eg.includes(i))throw Or(t,`${e}.${r} must be a GPUStencilOperation; received ${Ue(i)}.`);return{compare:n.compare??"always",failOp:n.fail??"keep",depthFailOp:n.depthFail??"keep",passOp:n.pass??"keep"}}function Aa(t,e,n){if(n!==void 0&&(typeof n!="number"||!Number.isInteger(n)||n<0||n>4294967295))throw Or(t,`${e} must be an integer in [0, 0xFFFFFFFF] (WebGPU GPUStencilValue is u32); received ${Ue(n)}.`)}function ng(t){return`st~${Ko(t.stencilFront)}~${Ko(t.stencilBack)}~${t.stencilReadMask??4294967295}~${t.stencilWriteMask??4294967295}`}function Ko(t){return t?`${t.compare},${t.failOp},${t.depthFailOp},${t.passOp}`:"default"}function Yo(t,e){return{count:t.sampleCount??1,...e.multisampleState??{}}}function rg(t,e){if(e.multisample===void 0)return{};const n=e.multisample;if(typeof n!="object"||n===null||Array.isArray(n))throw Zi(t,`received ${Ue(n)}; expected { alphaToCoverage?, mask? }.`);if(n.alphaToCoverage!==void 0&&typeof n.alphaToCoverage!="boolean")throw Zi(t,`alphaToCoverage must be a boolean; received ${Ue(n.alphaToCoverage)}.`);if(n.mask!==void 0&&(typeof n.mask!="number"||!Number.isInteger(n.mask)||n.mask<0||n.mask>4294967295))throw Zi(t,`mask must be an integer in [0, 0xFFFFFFFF] (WebGPU GPUSampleMask is u32); received ${Ue(n.mask)}.`);const r={...n.alphaToCoverage!==void 0?{alphaToCoverageEnabled:n.alphaToCoverage}:{},...n.mask!==void 0?{mask:n.mask}:{}};return r.alphaToCoverageEnabled===void 0&&r.mask===void 0?{}:{multisampleState:r,multisampleKey:ig(r)}}function ig(t){return`ms~${t.alphaToCoverageEnabled?1:0}~${t.mask??4294967295}`}function Nl(t,e){if(!Array.isArray(e))throw co(t,Ue(e));let n=0;for(const r of e)if(r==="r")n|=1;else if(r==="g")n|=2;else if(r==="b")n|=4;else if(r==="a")n|=8;else throw co(t,Ue(r));return n}function Xo(t,e){return`${Bl(t)};${e??15}`}function Bl(t){if(!t)return"none;none";const e=t.color,n=t.alpha;return`${e.srcFactor},${e.dstFactor},${e.operation};${n.srcFactor},${n.dstFactor},${n.operation}`}function ag(t){return t?`${t.blendState?Bl(t.blendState):"inherit"};${t.writeMask??"inherit"}`:"inherit"}function Ue(t){if(typeof t=="string")return`"${t}"`;try{return JSON.stringify(t)??String(t)}catch{return String(t)}}function sg(t){return(pe(t).depthState??Rl).depthWriteEnabled}function og(t){const e=pe(t),n=e.stencilState;if(!n||n.stencilWriteMask===0)return[];const r=e.cullMode??"none",i=[],a=(o,c)=>{if(c)for(const[l,d]of[["fail",c.failOp],["depthFail",c.depthFailOp],["pass",c.passOp]])d!==void 0&&d!=="keep"&&i.push(`${o}.${l}: "${d}"`)};return r!=="front"&&a("front",n.stencilFront),r!=="back"&&a("back",n.stencilBack),i}function cg(t,e,n,r={},i){t.encode(e,n,r,i)}function pe(t){const e=El.get(t);if(!e)throw new TypeError("Invalid Draw instance");return e}function Jo(t,e,n,r){var a;const i=(async()=>{await _s(t.device),Ye(t.device,`${e}.validation`);const o=Qr(e,n,r);t.errorSink?await t.errorSink(o):console.error(o)})();return(a=t.trackSettled)==null||a.call(t,i),i}function lg(){const t=new Set;return{add(e){t.add(e)},delete(e){t.delete(e)},list(){return[...t]},markStale(e){for(const n of t)n.markStale(e)}}}function dg(t,e,n){return t?Array.isArray(t)?t:t[e]??n:n}function ug(t,e){const n=pe(t);return rl(n.reflection.bindings,e,n.visibility).map(fg)}function fg(t){return t.buffer?{...t,buffer:{...t.buffer,hasDynamicOffset:!0}}:t}function Qo(t,e){if(yl(t)&&!vp())throw Cc(e)}function Hn(t,e,n={}){if("geometry"in n)throw kt("effect","effect() never accepts vertex buffers; use draw(gpu, { shader, geometry: geometry(gpu, descriptor) }).");const r=Mn(t,"effect"),i=ya(r);return new hg(r.device,Rs(e),n,i.binds,void 0,i.pipelines,i.shaderModules,i.pipelineLayouts,a=>r.reportError(a),a=>{r.trackDelivery(a)})}const Ol=new WeakMap;class hg{get gpu(){return lr(this).gpu}constructor(e,n,r={},i,a,o,c,l,d,u){const f=mg(n),g=new Cl(e,f,{shader:f,set:r.set,label:r.label??"effect",blend:r.blend,writeMask:r.writeMask},i,a,o,c,l,d,u);Ol.set(this,g)}set(e){return lr(this).set(e),this}draw(e={}){lr(this).draw(va(e)?{target:e}:e)}compile(e){return lr(this).compile(e).then(()=>this)}compileSync(e){return lr(this).compileSync(e),this}encode(e,n,r={},i){cg(lr(this),e,n,r,i)}get[ma](){return lr(this)[ma]}}function lr(t){const e=Ol.get(t);if(!e)throw new TypeError("Invalid Effect instance");return e}function mg(t){return pg(t)?t:`
struct VgpuFullscreenVertexOut {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};
@vertex fn vgpu_fullscreen_vs(@builtin(vertex_index) vi: u32) -> VgpuFullscreenVertexOut {
  var pos = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  var uv = array<vec2f, 3>(vec2f(0.0, 1.0), vec2f(2.0, 1.0), vec2f(0.0, -1.0));
  var out: VgpuFullscreenVertexOut;
  out.position = vec4f(pos[vi], 0.0, 1.0);
  out.uv = uv[vi];
  return out;
}
${t}`}function pg(t){return Ss(t,"effect.wgsl").entryPoints.some(e=>e.stage==="vertex")}const gg=Fi("clock");function bg(t){return vg(Mn(t,"clock"))}function vg(t){return t.service(gg,e=>{const n=$s(e),r=i=>{if(e.disposed)throw Lc(i);Ye(e.device,i)};return{get time(){return r("clock.time"),n.time},get deltaTime(){return r("clock.deltaTime"),n.deltaTime},get frameCount(){return r("clock.frameCount"),n.frameCount},advance(i){if(r("clock.advance"),typeof i!="number"||!Number.isFinite(i)||i<0)throw df(i);n.advanceBy(i)}}})}function yg(t,e,n={}){const r=Mn(t,"compute");return new xg(r.device,Rs(e),n,ya(r).binds)}let wg=1;var jr,Zr,zl,Ul;class xg{constructor(e,n,r={},i=ks()){oe(this,Zr);B(this,"device");B(this,"source");B(this,"opts");B(this,"cache");B(this,"id",wg++);B(this,"label");B(this,"reflection");B(this,"entryPoint");B(this,"setCore");B(this,"bindGroupLayouts");B(this,"pipelineLayout");B(this,"shaderModule");B(this,"pipeline");oe(this,jr);this.device=e,this.source=n,this.opts=r,this.cache=i,Ye(e,"Compute.constructor"),this.label=r.label??"compute",this.reflection=Ss(n,`${this.label}.wgsl`);const a=Mg(this.reflection,this.label,r.entry);this.entryPoint=a.name;const{constants:o}=fl(this.label,r.constants,this.reflection.overrides,"compute");this.bindGroupLayouts=il(e,this.label,this.reflection,nl(this.reflection.bindings,[a])),this.pipelineLayout=Pm(e,this.bindGroupLayouts),this.shaderModule=e.gpu.createShaderModule({label:`${this.label}.shader`,code:n}),this.pipeline=e.gpu.createComputePipeline({label:`${this.label}.pipeline`,layout:this.pipelineLayout,compute:{module:this.shaderModule,entryPoint:this.entryPoint,...o?{constants:o}:{}}}),this.setCore=sl({device:e,label:this.label,drawId:this.id,reflection:this.reflection,bindGroupLayouts:this.bindGroupLayouts,cache:this.cache});const c=new Set(_i(a,"bindings",this.label).map(l=>`${l.group}:${l.binding}`));ye(this,jr,this.reflection.bindings.filter(l=>l.kind==="buffer"&&l.addressSpace==="storage"&&c.has(`${l.group}:${l.binding}`))),r.set&&this.set(r.set)}set(e){return Ye(this.device,`${this.label}.set`),this.setCore.set(e),this}dispatch(e,n,r){Ye(this.device,`${this.label}.dispatch`);const i=typeof e=="object"&&e!==null?V(this,Zr,zl).call(this,e,n,r):void 0;V(this,Zr,Ul).call(this);const a=this.device.gpu.createCommandEncoder({label:`${this.label}.encoder`}),o=a.beginComputePass({label:`${this.label}.pass`});o.setPipeline(this.pipeline);for(const c of this.setCore.bindGroups())o.setBindGroup(c.group,c.bindGroup,c.offsets);i?o.dispatchWorkgroupsIndirect(i.buffer,i.offset):o.dispatchWorkgroups(e,n??1,r??1),o.end(),this.device.gpu.queue.submit([a.finish()])}}jr=new WeakMap,Zr=new WeakSet,zl=function(e,n,r){const i=`${this.label}.dispatch`;if(n!==void 0||r!==void 0)throw fr(this.label,"indirect cannot be combined with explicit workgroup counts in the same call; the GPU reads the counts from the buffer, so the CPU-side values would be ignored.",i);return kl(this.label,i,e.indirect,"dispatchWorkgroupsIndirect")},Ul=function(){if(!P(this,jr).length)return;const e=new Map;for(const n of P(this,jr)){const r=this.setCore.bindingState(n.name);if(!r)continue;const i=la(r.identity);e.has(i)||e.set(i,[]),e.get(i).push({identity:r.identity,writable:n.access!=="read"})}for(const n of e.values())if(!(n.length<2)&&n.some(r=>r.writable))throw hf(`${this.label}.dispatch`)};function Mg(t,e,n){const r=Xa(e,t.entryPoints,"compute",n,"compute");if(!r)throw kt(`${e}.compute`,"The compute shader requires a @compute entry point.");return r}function Sg(t,e,n={}){return _g(Mn(t,"frameLoop")).loop(e,n)}const kg=Fi("frame-runner");function _g(t){return t.service(kg,e=>{const n=$s(e);return new Rg(()=>{let r=()=>{};const i=new Eg(e.device,void 0,a=>e.reportError(a),a=>{e.trackDelivery(a)},()=>r());return r=e.own("scheduler",()=>i.cancel()),i},()=>n.tick(),r=>e.own("scheduler",()=>r.stop()))})}var Sr,nt,Rn,tr,kr,nr,Hr,Ae,wi,aa,as,ss,os,cs,sa;class Eg{constructor(e,n,r,i,a){oe(this,Ae);B(this,"device");B(this,"defaultTarget");B(this,"errorSink");B(this,"trackSettled");B(this,"releaseLifecycle");B(this,"done",Promise.resolve());oe(this,Sr);oe(this,nt,[]);oe(this,Rn,new Set);oe(this,tr,new Set);oe(this,kr,!1);oe(this,nr,!1);oe(this,Hr,!1);this.device=e,this.defaultTarget=n,this.errorSink=r,this.trackSettled=i,this.releaseLifecycle=a,Ye(e,"Frame.constructor"),ye(this,Sr,e.gpu.createCommandEncoder({label:"vgpu.frame"}))}pass(e,n){var k;if(P(this,nr))throw mo("Frame.pass");Ye(this.device,"Frame.pass");const r=va(e),i=typeof n=="function"?n:m=>m.draw(n),a=r?e:e.target??this.defaultTarget;if(!a)throw Wa("Frame.pass");if(yl(a)&&P(this,kr))throw Cc("Frame.pass");const o=r?void 0:e.clear,c=o===!1;if(c&&a.sampleCount===4)throw ju();const l=r?void 0:e.clearDepth;if(l!==void 0){if(typeof l!="number"||!(l>=0&&l<=1))throw uo(l);if(c)throw Hu();if(!a.depth)throw uo(l,"but the target has no depth attachment, so clearDepth would have no effect.","Create the target with depth: true (or a depth format), or drop clearDepth.")}const d=r?void 0:e.clearStencil;if(d!==void 0){if(typeof d!="number"||!Number.isInteger(d)||d<0||d>4294967295)throw fo(`received ${String(d)}; expected an integer in [0, 0xFFFFFFFF] (WebGPU GPUStencilValue).`);if(c)throw Ku();const m=(k=a.depth)==null?void 0:k.format;if(!Ci(m))throw fo(`received ${String(d)}, but the target's depth format ${m?`"${m}"`:"(none)"} has no stencil aspect, so clearStencil would have no effect.`)}const u=r?void 0:e.depthReadOnly;if(u!==void 0&&typeof u!="boolean")throw mr(`received ${ir(u)}; expected a boolean.`,"Pass depthReadOnly: true to open the pass with a read-only depth attachment, or omit it.");if(u){if(!a.depth)throw mr("is set, but the target has no depth attachment, so there is nothing to make read-only.","Create the target with depth: true (or a depth format), or drop depthReadOnly.");if(a.sampleCount===4)throw Yu();if(l!==void 0)throw mr("cannot be combined with clearDepth; a read-only depth aspect omits its load/store ops and is never cleared.","Remove clearDepth, or drop depthReadOnly.");if(d!==void 0)throw mr("cannot be combined with clearStencil; a read-only stencil aspect omits its load/store ops and is never cleared.","Remove clearStencil, or drop depthReadOnly.")}const f=r?void 0:Fg(e.viewport,this.device.gpu.limits,a.size),g=r?void 0:$g(e.scissor,a.size),v=[];let M;try{const m=r||e.timer===void 0?void 0:V(this,Ae,os).call(this,e.timer,a,v,Lg),S=r||e.visibility===void 0?void 0:V(this,Ae,os).call(this,e.visibility,a,v,Pg),C=S==null?void 0:S.occlusion;let G=a.renderPassDescriptor({clear:o===void 0||o===!0||o===!1?a.clearColor??Ps:o,preserve:c,clearDepth:l,clearStencil:d,depthReadOnly:u});m!=null&&m.timestampWrites&&(G={...G,timestampWrites:m.timestampWrites}),C&&(G={...G,occlusionQuerySet:C.querySet}),M=P(this,Sr).beginRenderPass(G),f&&M.setViewport(f.x,f.y,f.width,f.height,f.minDepth,f.maxDepth),g&&M.setScissorRect(g[0],g[1],g[2],g[3]),ye(this,Hr,!0);try{i(new Cg(M,a,P(this,nt),u===!0,C,this,L=>{if(Ye(this.device,L),P(this,nr))throw mo(L)}))}finally{ye(this,Hr,!1)}}catch(m){V(this,Ae,as).call(this,v),Ft(P(this,nt)),P(this,nt).length=0,Kc(this.device);try{M==null||M.end()}catch{}throw m}Xc(this.device,M,P(this,nt))}submit(){var i,a,o;if(P(this,kr)||P(this,nr))return;Ye(this.device,"Frame.submit"),ye(this,kr,!0),(i=this.releaseLifecycle)==null||i.call(this);for(const c of V(this,Ae,ss).call(this))c.finalizeFrame(this,P(this,Sr));let e;const n=(a=P(this,nt)[0])==null?void 0:a.context;n&&Si(this.device,n);try{e=P(this,Sr).finish()}catch(c){V(this,Ae,wi).call(this,V(this,Ae,aa).call(this));const l=n?Xt(this.device):void 0;Ft(P(this,nt)),l&&Ft([l]);const d=(l==null?void 0:l.context)??n;if(!d)throw c;this.done=V(this,Ae,sa).call(this,V(this,Ae,cs).call(this,d.label,d.group,c));return}if(n){const c=Xt(this.device);c&&(P(this,nt)[0]=P(this,nt)[0]?ua(c,P(this,nt)[0]):c)}const r=(o=P(this,nt)[0])==null?void 0:o.context;r&&Si(this.device,r);try{this.device.gpu.queue.submit([e])}catch(c){V(this,Ae,wi).call(this,V(this,Ae,aa).call(this));const l=r?Xt(this.device):void 0;Ft(P(this,nt)),l&&Ft([l]);const d=(l==null?void 0:l.context)??r;if(!d)throw c;this.done=V(this,Ae,sa).call(this,V(this,Ae,cs).call(this,d.label,d.group,c));return}if(r){const c=Xt(this.device);c&&(P(this,nt)[0]=P(this,nt)[0]?ua(c,P(this,nt)[0]):c)}for(const c of V(this,Ae,ss).call(this))c.frameSubmitted(this);V(this,Ae,wi).call(this,P(this,tr)),this.done=V(this,Ae,sa).call(this,Yc(this.device,P(this,nt),{errorSink:this.errorSink}))}cancel(){var e;if(!P(this,nr)){if(P(this,kr))throw ff("Frame.cancel");if(P(this,Hr))throw uf("Frame.cancel");ye(this,nr,!0),(e=this.releaseLifecycle)==null||e.call(this),V(this,Ae,wi).call(this,V(this,Ae,aa).call(this)),P(this,Rn).clear(),P(this,tr).clear(),Ft(P(this,nt)),P(this,nt).length=0}}}Sr=new WeakMap,nt=new WeakMap,Rn=new WeakMap,tr=new WeakMap,kr=new WeakMap,nr=new WeakMap,Hr=new WeakMap,Ae=new WeakSet,wi=function(e){for(const n of[...e])n.frameAbandoned(this)},aa=function(){return[...P(this,Rn),...P(this,tr)]},as=function(e){for(const n of[...e])P(this,Rn).delete(n),P(this,tr).add(n)},ss=function(){return[...P(this,Rn)].filter(e=>!P(this,tr).has(e))},os=function(e,n,r,i){const a=Ip(e);if(!a)throw i(e);let o;try{o=a[_l]({frame:this,device:this.device,target:n})}catch(c){throw V(this,Ae,as).call(this,P(this,Rn)),c}return P(this,Rn).add(o.owner),r.push(o.owner),o},cs=async function(e,n,r){await _s(this.device),Ye(this.device,"Frame.validation");const i=Qr(e,n,r);this.errorSink?await this.errorSink(i):console.error(i)},sa=function(e){var n;return(n=this.trackSettled)==null||n.call(this,e),e};var Kr;class Cg{constructor(e,n,r,i=!1,a,o,c){B(this,"encoder");B(this,"target");B(this,"validations");B(this,"depthReadOnly");B(this,"occlusionSource");B(this,"frame");B(this,"assertFrameOpen");oe(this,Kr,!1);this.encoder=e,this.target=n,this.validations=r,this.depthReadOnly=i,this.occlusionSource=a,this.frame=o,this.assertFrameOpen=c}draw(e,n={}){var i;(i=this.assertFrameOpen)==null||i.call(this,"FramePass.draw");const r=Ig(e);this.depthReadOnly&&Tg(r,this.target),r.encode(this.encoder,this.target,n,a=>this.validations.push(a))}occlusion(e,n){var i;if((i=this.assertFrameOpen)==null||i.call(this,"FramePass.occlusion"),!this.occlusionSource)throw Qu();if(P(this,Kr))throw Zu();const r=this.occlusionSource.beginQuery(e,this.frame);this.encoder.beginOcclusionQuery(r),ye(this,Kr,!0);try{typeof n=="function"?n():this.draw(n)}finally{ye(this,Kr,!1),this.encoder.endOcclusionQuery()}}bundles(...e){var r;if((r=this.assertFrameOpen)==null||r.call(this,"FramePass.bundles"),this.depthReadOnly)throw mr("pass cannot replay bundles: bundle records bundles with writable depth/stencil, and WebGPU only executes read-only-recorded bundles in a read-only pass.","Encode the draws directly with pass.draw(...) inside the depthReadOnly pass.","FramePass.bundles");const n=e.map(i=>Tp(i)??Ag());for(const i of n)i.assertReplayable(this.target);this.encoder.executeBundles(n.map(i=>i.gpu))}}Kr=new WeakMap;function Tg(t,e){var n;if(t.writesDepth())throw mr(`pass cannot encode draw '${t.label}': its depth state writes depth (the default is write: true). Give the draw depth: { write: false } (or depth: false to disable depth testing).`,"Use depth: { write: false } on the draw, or open the pass without depthReadOnly.","FramePass.draw");if(Ci((n=e.depth)==null?void 0:n.format)){const r=t.stencilWritingOps();if(r.length)throw mr(`pass cannot encode draw '${t.label}': its stencil ops can write (${r.join(", ")}), and the pass's stencil aspect is read-only too.`,'Use "keep" for those ops or stencil writeMask: 0, or open the pass without depthReadOnly.',"FramePass.draw")}}function Ig(t){const e=Ep(t);if(!e)throw new TypeError("Invalid Effect instance: pass.draw() expects a Draw or an Effect created by this library.");return e}function Ag(){throw new X({code:"VGPU-R3-BUNDLE-INVALID",message:"p.bundles() expected bundles created by bundle(gpu, { target }, cb).",where:"FramePass.bundles"})}function Lg(t){return Xu(`FramePassOptions.timer received ${ir(t)}; expected a TimerSpan from timer.span(name).`,'Create const passTimer = timer(gpu) once, then pass passTimer.span("name") per pass.',"Frame.pass")}function Pg(t){return Ju(`FramePassOptions.visibility received ${ir(t)}; expected a Visibility from visibility(gpu).`,"Create const vis = visibility(gpu) once, then pass { target, visibility: vis } per pass.","Frame.pass")}function Fg(t,e,n){if(t===void 0)return;if(typeof t!="object"||t===null||Array.isArray(t))throw Pn(`received ${ir(t)}; expected { x?, y?, width, height, minDepth?, maxDepth? }.`);const{x:r=0,y:i=0,width:a,height:o,minDepth:c=0,maxDepth:l=1}=t;for(const[g,v]of[["x",r],["y",i],["width",a],["height",o],["minDepth",c],["maxDepth",l]])if(typeof v!="number"||!Number.isFinite(v))throw Pn(`${g} received ${ir(v)}; expected a finite number.`);const d=e.maxTextureDimension2D,u=d*2,f=`target is ${n[0]}x${n[1]}px, device maxTextureDimension2D is ${d}`;if(!(a>=0&&a<=d))throw Pn(`width ${a} is outside [0, ${d}] (${f}).`);if(!(o>=0&&o<=d))throw Pn(`height ${o} is outside [0, ${d}] (${f}).`);if(!(r>=-u&&r+a<=u-1))throw Pn(`x ${r} with width ${a} is outside [${-u}, ${u-1}] (${f}).`);if(!(i>=-u&&i+o<=u-1))throw Pn(`y ${i} with height ${o} is outside [${-u}, ${u-1}] (${f}).`);if(!(c>=0&&c<=1))throw Pn(`minDepth ${c} is outside [0, 1].`);if(!(l>=0&&l<=1))throw Pn(`maxDepth ${l} is outside [0, 1].`);if(!(c<=l))throw Pn(`minDepth ${c} exceeds maxDepth ${l}.`);return{x:r,y:i,width:a,height:o,minDepth:c,maxDepth:l}}function $g(t,e){if(t===void 0)return;if(!Array.isArray(t)||t.length!==4)throw Ea(`received ${ir(t)}; expected [x, y, width, height].`);const[n,r,i,a]=t;for(const[l,d]of[["x",n],["y",r],["width",i],["height",a]])if(typeof d!="number"||!Number.isInteger(d)||d<0)throw Ea(`${l} received ${ir(d)}; expected a non-negative integer.`);const[o,c]=e;if(n+i>o||r+a>c)throw Ea(`[${n}, ${r}, ${i}, ${a}] exceeds the target's current size ${o}x${c}px (x + width <= ${o}, y + height <= ${c}).`);return[n,r,i,a]}function ir(t){return typeof t=="string"?`'${t}'`:Array.isArray(t)?`[${t.map(e=>ir(e)).join(", ")}]`:typeof t=="object"&&t!==null?"an object":String(t)}function Dg(t){const e=t==null?void 0:t.code;return e==="VGPU-DEVICE-DISPOSED"||e==="VGPU-DEVICE-LOST"}var Yr;class Rg{constructor(e,n,r){B(this,"createFrame");B(this,"advance");B(this,"trackLoop");oe(this,Yr,!1);this.createFrame=e,this.advance=n,this.trackLoop=r}frame(e){if(P(this,Yr)||bp())throw Tc();ye(this,Yr,!0),yp();try{this.advance();const n=this.createFrame();if(e)try{e(n)}finally{try{n.submit()}catch(r){if(!Dg(r))throw r}}return n}finally{wp(),ye(this,Yr,!1)}}loop(e,n={}){var g;let r=!1;const i=globalThis.requestAnimationFrame??(v=>setTimeout(()=>v(performance.now()),16)),a=globalThis.cancelAnimationFrame??(v=>clearTimeout(v)),o=n.fps&&n.fps>0?1e3/n.fps:0;let c,l=0;const d=v=>{r||(Gg(v,c,o)&&(c=v,this.frame(e)),r||(l=i(d)))};l=i(d);let u;const f={stop(){r=!0,a(l),u==null||u(),u=void 0}};return u=(g=this.trackLoop)==null?void 0:g.call(this,f),f}}Yr=new WeakMap;function Gg(t,e,n){return e===void 0||n<=0?!0:t-e>=n}function Vt(t,e){return new Ng(Mn(t,"target").device,e)}var Li,_r,Kt,Gn,Er,Nn,Xr,lt,Vl,ql,ls,ds,us,fs;class Ng{constructor(e,n){oe(this,lt);B(this,"device");B(this,"options");B(this,"resourceIdentity",pa("render-target"));oe(this,Li,new ga);oe(this,_r,new Set);oe(this,Kt);oe(this,Gn);oe(this,Er);oe(this,Nn);oe(this,Xr);this.device=e,this.options=n,jm(n,e),ye(this,Xr,n.clearColor===void 0?Ps:fa(n.clearColor,"target.clearColor")),ye(this,Kt,n.size),ye(this,Gn,V(this,lt,ds).call(this)),ye(this,Er,this.sampleCount===4?V(this,lt,us).call(this):void 0),ye(this,Nn,V(this,lt,fs).call(this))}get gpu(){return this.color.gpu}get size(){return P(this,Kt)}get texelSize(){return[1/P(this,Kt)[0],1/P(this,Kt)[1]]}get color(){return P(this,Gn)[0]}get colors(){return P(this,Gn)}get depth(){return P(this,Nn)}get format(){var e;return((e=ra(this.options)[0])==null?void 0:e.format)??"rgba8unorm"}get clearColor(){return Fs(P(this,Xr))}set clearColor(e){ye(this,Xr,fa(e,"target.clearColor"))}get sampleCount(){return cl(this.options)}resize(e){dl(P(this,Kt),e)||V(this,lt,Vl).call(this,e)}async read(){return this.color.read()}async readFloats(){return this.color.readFloats()}onDestroy(e){return P(this,Li).onDestroy(this,e)}onTexturesRecreated(e){return P(this,_r).add(e),()=>{P(this,_r).delete(e)}}destroy(){P(this,Li).emit(this),P(this,_r).clear(),V(this,lt,ls).call(this)}renderPassDescriptor(e={}){const{clear:n=[0,0,0,1],preserve:r,clearDepth:i,clearStencil:a,depthReadOnly:o}=e;return{colorAttachments:P(this,Gn).map((c,l)=>{var d;return Km(c,(d=P(this,Er))==null?void 0:d[l],n,r)}),depthStencilAttachment:P(this,Nn)?Ym(P(this,Nn),r,i,a,o):void 0}}}Li=new WeakMap,_r=new WeakMap,Kt=new WeakMap,Gn=new WeakMap,Er=new WeakMap,Nn=new WeakMap,Xr=new WeakMap,lt=new WeakSet,Vl=function(e){V(this,lt,ls).call(this),ye(this,Kt,[e[0],e[1]]),ye(this,Gn,V(this,lt,ds).call(this)),ye(this,Er,this.sampleCount===4?V(this,lt,us).call(this):void 0),ye(this,Nn,V(this,lt,fs).call(this)),V(this,lt,ql).call(this)},ql=function(){for(const e of[...P(this,_r)])e()},ls=function(){var e;for(const n of P(this,Gn))n.destroy();for(const n of P(this,Er)??[])n.destroy();(e=P(this,Nn))==null||e.destroy()},ds=function(){return ra(this.options).map((e,n)=>this.device.createTexture({size:P(this,Kt),format:e.format,usage:["render_attachment","texture_binding","copy_src"],sampleCount:1,label:this.options.label?`${this.options.label}.color${n}.resolve`:void 0}))},us=function(){return ra(this.options).map((e,n)=>this.device.createTexture({size:P(this,Kt),format:e.format,usage:["render_attachment"],sampleCount:4,label:this.options.label?`${this.options.label}.color${n}`:void 0}))},fs=function(){const e=ol(this.options);return e?this.device.createTexture({size:P(this,Kt),format:e,usage:["render_attachment","texture_binding"],sampleCount:this.sampleCount,label:this.options.label?`${this.options.label}.depth`:void 0}):void 0};function Bg(t,e,n="read-write"){const r=Mn(t,"storage"),i=typeof n=="string"?{access:n}:n,a=hs(r.device,e,i.access??"read-write",void 0,i.indirect??!1);return Pc(r,a,o=>o.destroy(),o=>{a.onDestroy(o)})}class Gs{constructor(e,n){B(this,"size");B(this,"access");B(this,"buffer");this.buffer=e,this.access=n,this.size=e.options.size}static create(e,n,r,i,a=!1){const o=a?["storage","copy_dst","copy_src","indirect"]:["storage","copy_dst","copy_src"],c=e.createBuffer({size:n,usage:o,label:i});return new Gs(c,r)}read(){return this.buffer.read(this.size)}write(e,n=0){this.buffer.write(Og(e),n)}get gpu(){return this.buffer.gpu}get resourceIdentity(){return this.buffer.resourceIdentity}onDestroy(e){return this.buffer.onDestroy(e)}destroy(){this.buffer.destroy()}}function hs(t,e,n,r,i=!1){return Gs.create(t,e,n,r,i)}function Og(t){if(t instanceof ArrayBuffer||ArrayBuffer.isView(t))return t;throw new TypeError("StorageBuffer.write() requires ArrayBuffer or ArrayBufferView.")}function zg(t,e){const n=Mn(t,"pingPongStorage");return Vg(n.device,e,"read-write",r=>Ug(n,r))}function Ug(t,e){return Pc(t,e,n=>n.destroy(),n=>{e.onDestroy(n)})}function Vg(t,e,n="read-write",r=qg){const i=r(hs(t,e,n,void 0)),a=r(hs(t,e,n,void 0));return new Wg([i,a])}function qg(t){return t}var Jr;class Wg{constructor(e){B(this,"halves");oe(this,Jr,0);this.halves=e}get read(){return this.halves[P(this,Jr)]}get write(){return this.halves[P(this,Jr)^1]}swap(){ye(this,Jr,P(this,Jr)^1)}}Jr=new WeakMap;function jg(t){return wf("browser",t)}const Hg={version:1,wgsl:`// v0.7.6 — global exposure of the camera against the learned background,\r
// on a 1x1 target: the webcam moves its exposure and white balance on its\r
// own, and without this the whole room would turn into a body at once. A\r
// coarse grid of the frame is summed per channel, weighted by "not body"\r
// (last frame's mask), and the ratio background / camera is the gain that\r
// brings the camera back into the background's units. When almost every\r
// sample is masked (a sudden change before the mask settles) the plain\r
// unweighted ratio takes over, so the estimate can never get stuck.\r
struct GainParams {\r
  reset: f32,\r
};\r
\r
@group(0) @binding(0) var<uniform> params: GainParams;\r
@group(0) @binding(1) var cam: texture_2d<f32>;\r
@group(0) @binding(2) var bg: texture_2d<f32>;\r
@group(0) @binding(3) var mask: texture_2d<f32>;\r
\r
@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {\r
  if (params.reset > 0.5) {\r
    return vec4f(1.0, 1.0, 1.0, 1.0);\r
  }\r
  let dims = vec2i(textureDimensions(cam, 0));\r
  let nx = 24;\r
  let ny = 14;\r
  var sumC = vec3f(0.0);\r
  var sumB = vec3f(0.0);\r
  var sumCw = vec3f(0.0);\r
  var sumBw = vec3f(0.0);\r
  var wsum = 0.0;\r
  for (var j = 0; j < ny; j++) {\r
    for (var i = 0; i < nx; i++) {\r
      let p = vec2i(\r
        (i * dims.x + dims.x / 2) / nx,\r
        (j * dims.y + dims.y / 2) / ny,\r
      );\r
      let c = textureLoad(cam, p, 0).rgb;\r
      let b = textureLoad(bg, p, 0).rgb;\r
      let w = 1.0 - clamp(textureLoad(mask, p, 0).r, 0.0, 1.0);\r
      sumC += c;\r
      sumB += b;\r
      sumCw += c * w;\r
      sumBw += b * w;\r
      wsum += w;\r
    }\r
  }\r
  let n = f32(nx * ny);\r
  let useW = wsum > 0.15 * n;\r
  let sc = select(sumC, sumCw, useW);\r
  let sb = select(sumB, sumBw, useW);\r
  // A near-black channel gives no exposure information: keep gain 1 there.\r
  let ok = (sc > vec3f(0.02 * n)) & (sb > vec3f(0.02 * n));\r
  let gain = select(vec3f(1.0), clamp(sb / max(sc, vec3f(1e-3)), vec3f(0.5), vec3f(2.0)), ok);\r
  return vec4f(gain, 1.0);\r
}\r
`},Kg={version:1,wgsl:`// vgsl-module: src\\shaders\\bglearn.wgsl
// v0.7.6 — the learned background: per texel of the flow field, the running\r
// mean color of the room (rgb) and the variance of its noise (a). It learns\r
// slowly (tau 12 s, so a change of the room's light is absorbed in a few\r
// tens of seconds) only where no body is seen, and freezes under the mask\r
// so a standing visitor never prints into the room. A texel masked for\r
// 20 s while the whole frame was still is a ghost (someone was there at\r
// the reset, or the reset was taken with a visitor in front): it is then\r
// absorbed on a faster clock (tau 5 s). A reset takes the current frame as\r
// the room and a wide initial noise; nothing here is ever stored.\r
     \r
\r
struct _vgsl_8ae40747__LearnParams {\r
  dt: f32,\r
  reset: f32,\r
};\r
\r
@group(0) @binding(0) var<uniform> params: _vgsl_8ae40747__LearnParams;\r
@group(0) @binding(1) var cam: texture_2d<f32>;\r
@group(0) @binding(2) var bgPrev: texture_2d<f32>;\r
@group(0) @binding(3) var mask: texture_2d<f32>;\r
@group(0) @binding(4) var gainTex: texture_2d<f32>;\r
\r
@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {\r
  let dims = vec2i(textureDimensions(cam, 0));\r
  let p = vec2i(uv * vec2f(dims));\r
  let cur = textureLoad(cam, p, 0).rgb;\r
  if (params.reset > 0.5) {\r
    return vec4f(cur, 0.0025);\r
  }\r
  let gain = textureLoad(gainTex, vec2i(0), 0).rgb;\r
  let c = cur * gain;\r
  let prev = textureLoad(bgPrev, p, 0);\r
  let m = textureLoad(mask, p, 0);\r
  let body = clamp(m.r, 0.0, 1.0);\r
  let ghost = smoothstep(20.0, 24.0, m.g);\r
  let rateRoom = (1.0 - exp(-params.dt / 12.0)) * (1.0 - body);\r
  let rateGhost = (1.0 - exp(-params.dt / 5.0)) * ghost;\r
  let rate = max(rateRoom, rateGhost);\r
  let mean = mix(prev.rgb, c, rate);\r
  // Noise: the squared plain distance where nothing is seen, eased over\r
  // 6 s, floored so a perfectly still synthetic image keeps a sane threshold.\r
  let d2 = m.a * m.a;\r
  let rateV = (1.0 - exp(-params.dt / 6.0)) * (1.0 - body);\r
  let variance = max(mix(prev.a, d2, rateV), 1e-5);\r
  return vec4f(mean, variance);\r
}

// vgsl-module: src\\shaders\\bgcommon.wgsl
// v0.7.6 — shared distance between a camera pixel and the learned background.\r
// The camera color is first brought back to the background's exposure by the\r
// global per-channel gain (bggain.wgsl). Then the difference is split along\r
// the background color: a plain darkening with the same chromaticity is a\r
// shadow, tolerated up to 85 % while it stays mild (alpha 0.55..1); a deep\r
// darkening (dark clothes on a light wall), any brightening and any change\r
// of chromaticity count in full.\r

`},Yg={version:1,wgsl:`// vgsl-module: src\\shaders\\bgmask.wgsl
// v0.7.6 — the body mask: what differs from the learned background beyond\r
// a threshold that follows the noise of each pixel. Per texel of the flow\r
// field, never any IA, never any network. The raw decision is boxed over\r
// 3x3 texels and eased over ~100 ms so camera noise never becomes sand;\r
// the flow pass eases it once more (its 0.12 mix) before the grains read it.\r
// Output: r = smoothed mask, g = seconds this texel has been masked while\r
// the whole frame was still (the ghost clock, see bglearn.wgsl), b = the\r
// confidence that the background under this texel has been seen (0 right\r
// after a reset, 1 after ~3 s of unmasked observation), a = the plain color\r
// distance (fed to the noise estimate).\r
     \r
\r
struct _vgsl_5cdfca43__MaskParams {\r
  dt: f32,\r
  reset: f32,\r
  still: f32, // 1 = nothing moves anywhere in the frame (CPU motion probe)\r
};\r
\r
@group(0) @binding(0) var<uniform> params: _vgsl_5cdfca43__MaskParams;\r
@group(0) @binding(1) var cam: texture_2d<f32>;\r
@group(0) @binding(2) var bg: texture_2d<f32>;\r
@group(0) @binding(3) var maskPrev: texture_2d<f32>;\r
@group(0) @binding(4) var gainTex: texture_2d<f32>;\r
\r
fn _vgsl_5cdfca43__rawAt(p: vec2i, gain: vec3f) -> vec2f {\r
  let cur = textureLoad(cam, p, 0).rgb * gain;\r
  let b = textureLoad(bg, p, 0);\r
  let d = _vgsl_c43d5c62__bgDistance(cur, b.rgb);\r
  // Threshold: a floor plus three sigmas of this pixel's own noise; soft\r
  // over the next 80 % so a grazing difference reads as a half body.\r
  let thr = 0.05 + 3.0 * sqrt(max(b.a, 0.0));\r
  return vec2f(smoothstep(thr, thr * 1.8, d.x), d.y);\r
}\r
\r
@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {\r
  if (params.reset > 0.5) {\r
    return vec4f(0.0);\r
  }\r
  let dims = vec2i(textureDimensions(cam, 0));\r
  let p = vec2i(uv * vec2f(dims));\r
  let gain = textureLoad(gainTex, vec2i(0), 0).rgb;\r
  var box = 0.0;\r
  for (var j = -1; j <= 1; j++) {\r
    for (var i = -1; i <= 1; i++) {\r
      let q = clamp(p + vec2i(i, j), vec2i(0), dims - vec2i(1));\r
      box += _vgsl_5cdfca43__rawAt(q, gain).x;\r
    }\r
  }\r
  box /= 9.0;\r
  let center = _vgsl_5cdfca43__rawAt(p, gain);\r
  let prev = textureLoad(maskPrev, p, 0);\r
  let ease = 1.0 - exp(-params.dt / 0.1);\r
  let eased = mix(prev.r, box, ease);\r
  // The ghost clock only runs while nothing moves anywhere: a standing\r
  // visitor still breathes and sways, a silhouette left in the background\r
  // after someone walked away does not.\r
  let masked = box > 0.5;\r
  let ghostSec = select(0.0, prev.g + params.dt * params.still, masked);\r
  let conf = min(1.0, prev.b + params.dt / 3.0 * (1.0 - box));\r
  return vec4f(eased, ghostSec, conf, center.y);\r
}

// vgsl-module: src\\shaders\\bgcommon.wgsl
// v0.7.6 — shared distance between a camera pixel and the learned background.\r
// The camera color is first brought back to the background's exposure by the\r
// global per-channel gain (bggain.wgsl). Then the difference is split along\r
// the background color: a plain darkening with the same chromaticity is a\r
// shadow, tolerated up to 85 % while it stays mild (alpha 0.55..1); a deep\r
// darkening (dark clothes on a light wall), any brightening and any change\r
// of chromaticity count in full.\r
fn _vgsl_c43d5c62__bgDistance(cur: vec3f, bg: vec3f) -> vec2f {\r
  let full = length(cur - bg);\r
  let bb = max(dot(bg, bg), 1e-4);\r
  let alpha = dot(cur, bg) / bb;\r
  let shadowPart = min(full, max(0.0, 1.0 - alpha) * sqrt(bb));\r
  let tolerance = 0.85 * smoothstep(0.25, 0.55, alpha);\r
  return vec2f(max(0.0, full - tolerance * shadowPart), full);\r
}
`},Xg={version:1,wgsl:`// Trail persistence: copy the previous trail, slightly dimmed, into the next\r
// trail target before the particles draw on top. The subtractive floor kills\r
// long-lived ghosting that pure multiplication never quite clears.\r
//\r
// v0.7.1 — presence trail: while someone stands in the frame, the trail\r
// decays much slower inside the body's light, so the corps layer leaves a\r
// two-to-three-second wake behind every movement of the person.\r
struct FadeParams {\r
  decay: f32,\r
  bodyKeep: f32,  // per-frame keep factor of the presence trail (exp(-dt/tau))\r
  presence: f32,  // someone-in-frame envelope 0..1\r
  liveKeep: f32,  // v0.7.4 — keep factor of the live body (alpha), ~80 ms\r
};\r
\r
@group(0) @binding(0) var<uniform> params: FadeParams;\r
@group(0) @binding(1) var trail: texture_2d<f32>;\r
@group(0) @binding(2) var field: texture_2d<f32>;\r
@group(0) @binding(3) var samp: sampler;\r
\r
@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {\r
  let prevA = textureSampleLevel(trail, samp, uv, 0.0);\r
  let prev = prevA.rgb;\r
  // The wake lives where the camera light is (or just was): body luminance\r
  // slows the decay and softens the subtractive floor.\r
  let body = params.presence\r
    * smoothstep(0.10, 0.55, textureSampleLevel(field, samp, uv, 0.0).b);\r
  let keep = mix(params.decay, max(params.decay, params.bodyKeep), body);\r
  let floorCut = 0.0006 * (1.0 - body * 0.85);\r
  let faded = max(prev * keep - vec3f(floorCut), vec3f(0.0));\r
  // v0.7.4 — the alpha channel is the LIVE body: the corps grains of the\r
  // last few frames only (an 80 ms memory, dense enough to be a body, short\r
  // enough to be the pose of the instant). The rgb is the wake; the alpha\r
  // is the person.\r
  return vec4f(faded, prevA.a * params.liveKeep);\r
}\r
`},Jg={version:1,wgsl:`// vgsl-module: src\\shaders\\flow.wgsl
// Wind field with memory, fed by the optical flow of two consecutive\r
// luminance frames. Each frame the previous wind is carried along itself\r
// (semi-Lagrangian advection), its eddies are sharpened back (vorticity\r
// confinement), it dies slowly (~1.5 s), and the fresh camera flow is\r
// injected non-linearly — a fast gesture commands the field, a slow drift\r
// barely whispers. So a sweeping hand leaves a current that keeps carrying\r
// and swirling after the hand is gone.\r
// Output per texel: rg = wind velocity, b = smoothed luminance\r
// (crystallization imprint), a = motion energy.\r
// v0.7.6 — where the learned background is confident (bgmask.wgsl, b =\r
// confidence), the b channel carries the BODY MASK instead of the raw\r
// luminance: the silhouette is what differs from the room, not what is\r
// bright. The blend is per pixel and continuous, so the switch from the\r
// luminance fallback to the mask never jumps; with the switch off the\r
// expression collapses to the historical luminance exactly.\r
     \r
\r
struct _vgsl_d4b0752e__FlowParams {\r
  texel: vec2f,\r
  hasCamera: f32, // 0 -> procedural imprint, no flow\r
  dt: f32,\r
  gain: f32, // adaptive gesture gain: a distant body counts like a close hand\r
  bgOn: f32, // v0.7.6 — 1 = the learned background feeds the silhouette\r
};\r
\r
@group(0) @binding(0) var<uniform> params: _vgsl_d4b0752e__FlowParams;\r
@group(0) @binding(1) var lumaCurr: texture_2d<f32>;\r
@group(0) @binding(2) var lumaPrev: texture_2d<f32>;\r
@group(0) @binding(3) var fieldPrev: texture_2d<f32>;\r
@group(0) @binding(4) var samp: sampler;\r
@group(0) @binding(5) var mask: texture_2d<f32>;\r
\r
fn _vgsl_d4b0752e__lumaAt(tex: texture_2d<f32>, uv: vec2f) -> f32 {\r
  return textureSampleLevel(tex, samp, uv, 0.0).a;\r
}\r
\r
fn _vgsl_d4b0752e__windAt(uv: vec2f) -> vec2f {\r
  return textureSampleLevel(fieldPrev, samp, uv, 0.0).rg;\r
}\r
\r
// Curl of the remembered wind, in texel-difference units.\r
fn _vgsl_d4b0752e__curlAt(uv: vec2f) -> f32 {\r
  let dx = vec2f(params.texel.x, 0.0);\r
  let dy = vec2f(0.0, params.texel.y);\r
  return (_vgsl_d4b0752e__windAt(uv + dx).y - _vgsl_d4b0752e__windAt(uv - dx).y)\r
    - (_vgsl_d4b0752e__windAt(uv + dy).x - _vgsl_d4b0752e__windAt(uv - dy).x);\r
}\r
\r
@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {\r
  let prev = textureSampleLevel(fieldPrev, samp, uv, 0.0);\r
\r
  if (params.hasCamera < 0.5) {\r
    // Audio-only mode: no wind, and the crystal freezes into a slow\r
    // procedural nebula instead of a camera imprint.\r
    let p = (uv - vec2f(0.5)) * vec2f(1.777, 1.0);\r
    let rings = 0.55 + 0.45 * cos(length(p) * 22.0 - 1.5);\r
    let cloud = _vgsl_535eff53__fbmSimplex2d(p * 3.2, 4, 2.17, 0.5) * 0.5 + 0.5;\r
    let imprint = clamp(rings * 0.22 + cloud * 0.85 - 0.28, 0.0, 1.0);\r
    return vec4f(0.0, 0.0, imprint, 0.0);\r
  }\r
\r
  // The current carries itself: what blows here came from slightly upwind.\r
  let back = uv - prev.rg * params.dt * 2.2;\r
  var wind = textureSampleLevel(fieldPrev, samp, back, 0.0).rg;\r
\r
  // Vorticity confinement: push wind toward the swirls the linear sampling\r
  // keeps smearing out, so the wake rolls instead of just fading.\r
  let dx = vec2f(params.texel.x, 0.0);\r
  let dy = vec2f(0.0, params.texel.y);\r
  let gradC = vec2f(\r
    abs(_vgsl_d4b0752e__curlAt(uv + dx)) - abs(_vgsl_d4b0752e__curlAt(uv - dx)),\r
    abs(_vgsl_d4b0752e__curlAt(uv + dy)) - abs(_vgsl_d4b0752e__curlAt(uv - dy)),\r
  );\r
  let n = gradC / (length(gradC) + 1e-4);\r
  wind += vec2f(n.y, -n.x) * _vgsl_d4b0752e__curlAt(uv) * 6.0 * params.dt;\r
\r
  // Slow death of the current: it keeps carrying grains for a second or two.\r
  wind *= exp(-params.dt * 0.75);\r
\r
  // One-point Lucas-Kanade: motion pushes along the brightness gradient,\r
  // proportional to the temporal difference. Never attracts.\r
  let tdx = params.texel.x;\r
  let tdy = params.texel.y;\r
  let c = _vgsl_d4b0752e__lumaAt(lumaCurr, uv);\r
  let p = _vgsl_d4b0752e__lumaAt(lumaPrev, uv);\r
  let gx = _vgsl_d4b0752e__lumaAt(lumaCurr, uv + vec2f(tdx, 0.0)) - _vgsl_d4b0752e__lumaAt(lumaCurr, uv - vec2f(tdx, 0.0));\r
  let gy = _vgsl_d4b0752e__lumaAt(lumaCurr, uv + vec2f(0.0, tdy)) - _vgsl_d4b0752e__lumaAt(lumaCurr, uv - vec2f(0.0, tdy));\r
  let dtL = c - p;\r
  let g2 = gx * gx + gy * gy;\r
  var v = vec2f(0.0);\r
  if (g2 > 1e-5) {\r
    v = -dtL * vec2f(gx, gy) / (g2 + 0.02);\r
  }\r
  let magRaw = length(v);\r
  if (magRaw > 1.5) {\r
    v *= 1.5 / magRaw;\r
  }\r
  // A whole person at 3 m writes a much fainter flow than a hand at 40 cm:\r
  // the adaptive gain rescales the gesture before the quadratic injection,\r
  // so the felt intensity stays comparable at both distances.\r
  v *= params.gain;\r
  let mag = length(v);\r
\r
  // Non-linear injection: the write strength grows with the square of the\r
  // gesture speed, so sensor noise and slow drifts barely mark the field\r
  // while a fast sweep takes it over in a few frames.\r
  let w = min(mag * mag * 22.0, 0.75);\r
  wind = mix(wind, v * 2.2, w);\r
  let wm = length(wind);\r
  if (wm > 2.5) {\r
    wind *= 2.5 / wm;\r
  }\r
\r
  // v0.7.6 — body mask where the background is learned, luminance elsewhere.\r
  let m = textureSampleLevel(mask, samp, uv, 0.0);\r
  let blend = params.bgOn * clamp(m.b, 0.0, 1.0);\r
  let sil = select(c, mix(c, clamp(m.r, 0.0, 1.0), blend), blend > 0.0);\r
  let luma = mix(prev.b, sil, 0.12);\r
  let energy = mix(prev.a, min(abs(dtL) * 6.0, 1.0), 0.25);\r
  return vec4f(wind, luma, energy);\r
}

// vgsl-module: node_modules\\@vgpu\\wgsl-std\\src\\noise\\simplex\\index.wgsl
// Simplex noise on the skewed simplicial lattice (Perlin 2001; Gustavson, "Simplex noise
// demystified"), re-derived on this package's integer pcg hashes -- no code copied, no permutation
// table, no period-289 float hash, and no \`sqrt\`/trig anywhere in the core (see
// ../internal/gradient.wgsl for the determinism contract this module inherits).
//
// Range is a *proof*, not an observation: the kernel sum is bounded by its measured supremum
// (0.0100802047 for 2D, 0.0130071572 for 3D) and the normalizers below sit just under 1/sup, so
// abs(simplex2d(p)) <= 0.98786 and abs(simplex3d(p)) <= 0.98854 for every finite input. Do not
// replace them with the folkloric webgl-noise scale factors, which exceed 1 and force consumers to
// clamp. sigma is ~0.533 (2D) / ~0.388 (3D): ~1.7x Perlin's, with ~2.5x the slope, so
// \`simplex3d(p)\` is a higher-frequency field than \`perlin3d(p)\` -- scale \`p\` by ~0.4-0.5 when
// migrating (see index.docs.md).
        

// Skew/unskew constants, spelled as precomputed decimal literals because \`sqrt\` is banned in the
// core: its accuracy is implementation-defined, which would make the goldens driver-dependent.
const _vgsl_535eff53__simplexF2: f32 = 0.36602540378443865;      // (sqrt(3) - 1) / 2
const _vgsl_535eff53__simplexG2: f32 = 0.21132486540518713;      // (3 - sqrt(3)) / 6
const _vgsl_535eff53__simplexG2Twice: f32 = 0.42264973081037427; // 2 * simplexG2
       // 1 / 3
      // 1 / 6
  // 2 * simplexG3
                // 3 * simplexG3

// Kernel radius^2 is 0.5, NOT the widespread 0.6 (Gustavson/webgl-noise canonical value):
// 0.6 measurably produces C0 cracks (max |dv| ~4.6e-5 to 9.5e-5 vs ~2.9e-8 to 4.8e-8 at 0.5,
// i.e. ~1000x worse) because its support radius (0.775) exceeds the 4-corner traversal's
// reach. See \`simplexCrackDetector\` in tests/simplex.test.ts -- do not "fix" this back to 0.6.
//
// Why 0.5 is exactly right rather than merely smaller: on the face where the corner ranking flips,
// the corner the traversal drops sits at squared distance >= 0.5 from the sample, with equality at
// the tightest point (2D: d = (simplexG2 - 0.5, 0.5), |d|^2 = 0.5 exactly). At radius^2 = 0.5 that
// dropped corner therefore contributes exactly 0 with a vanishing first and second derivative
// (t^4), so the field stays C2 across every simplex face. At 0.6 the same corner still carries
// t = 0.1, and dropping it is a discontinuity.
fn _vgsl_535eff53__simplexKernel2(cell: vec2i, d: vec2f) -> f32 {
  let t = 0.5 - dot(d, d);
  if (t <= 0.0) { return 0.0; }
  let t2 = t * t;
  return t2 * t2 * _vgsl_6ee79f84__gradDot2(_vgsl_6ee79f84__gradIndex2(cell), d);
}



// 2D simplex: 3 corners of a triangle in the sheared lattice. \`vec2i(base)\` (never
// \`vec2i(position)\`) keeps negative coordinates correct, and there is no float \`mod\` anywhere --
// WGSL's \`%\` truncates toward the dividend, unlike GLSL's \`mod\`, which is how ported noise code
// silently breaks for p < 0.
fn _vgsl_535eff53__simplex2d(position: vec2f) -> f32 {
  let skew = (position.x + position.y) * _vgsl_535eff53__simplexF2;
  let base = floor(position + vec2f(skew));
  let cell = vec2i(base);
  let unskew = (base.x + base.y) * _vgsl_535eff53__simplexG2;
  let d0 = position - (base - vec2f(unskew));
  // Which of the two triangles of the sheared cell we are in: the ranking of d0's components.
  let second = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), d0.x > d0.y);
  let d1 = d0 - second + vec2f(_vgsl_535eff53__simplexG2);
  let d2 = d0 - vec2f(1.0) + vec2f(_vgsl_535eff53__simplexG2Twice);
  var total = _vgsl_535eff53__simplexKernel2(cell, d0);
  total = total + _vgsl_535eff53__simplexKernel2(cell + vec2i(second), d1);
  total = total + _vgsl_535eff53__simplexKernel2(cell + vec2i(1, 1), d2);
  // raw sup = 0.0100802047, so 98.0 < 1/sup: abs(value) <= 0.98786, never clipped.
  return 98.0 * total;
}

// 3D simplex: 4 corners of a tetrahedron, i.e. half the 8 corners perlin3d needs (4 pcg3d hashes
// against Perlin's 8).


// Amplitude-normalized FBM: dividing by the sum of the amplitudes is what makes the (-1, 1)
// guarantee survive octaves (abs(sum) <= weight by construction, and weight >= 1 so the division is
// always safe). \`octaves\` is clamped to [1, 16] because an unbounded dynamic loop count is a
// GPU-hang risk, and \`gain\` to [0, 1] because a negative gain would break weight = sum of |a| and
// with it the range proof. Both clamps are silent and documented. Free invariant:
// \`fbmSimplex2d(p, 1, lacunarity, gain)\` is exactly \`simplex2d(p)\`.
fn _vgsl_535eff53__fbmSimplex2d(position: vec2f, octaves: i32, lacunarity: f32, gain: f32) -> f32 {
  let count = clamp(octaves, 1, 16);
  let decay = clamp(gain, 0.0, 1.0);
  var sum = 0.0;
  var amplitude = 1.0;
  var weight = 0.0;
  var sample = position;
  for (var i = 0; i < count; i = i + 1) {
    sum = sum + amplitude * _vgsl_535eff53__simplex2d(sample);
    weight = weight + amplitude;
    sample = sample * lacunarity;
    amplitude = amplitude * decay;
  }
  return sum / weight;
}



// vgsl-module: node_modules\\@vgpu\\wgsl-std\\src\\noise\\internal\\gradient.wgsl
// Shared, table-free gradient core for the gradient-noise families (perlin/, simplex/).
//
// Private module: it is intentionally absent from this package's \`package.json\` exports, so the
// only way in is a relative import from a sibling noise module
// (\`import { gradDot3 } from "../internal/gradient.wgsl";\`). The declarations still carry \`export\`
// because the resolver keys its import graph off that literal token
// (packages/wgsl/src/runtime/parser.ts) -- \`export\` here means "importable by a relative sibling",
// not "public API".
//
// Determinism contract (locked by tests/noise-gradient.test.ts):
//   * no \`array<...>\` anywhere: permutation/gradient tables cost shader text in every consumer and
//     backends expand or spill them anyway, buying nothing over a few \`select\`s.
//   * no \`sin\`/\`cos\`/\`sqrt\`/\`inverseSqrt\`/\`pow\` anywhere: their accuracy is implementation-defined
//     (WGSL allows several ulp), so an angle-based gradient would drift per driver and make golden
//     tests flaky. Everything below is \`+ - * select\` plus the exactly specified u32 hash ops, so
//     *which* gradient a cell gets is bit-identical on every backend.
//
// References (algorithms, no code copied): Perlin 2002 "Improving Noise" (quintic fade, 12
// cube-edge gradients), Perlin 2001 / Gustavson "Simplex noise demystified".
      

// 1 / sqrt(2), spelled as a literal because \`sqrt\` is banned above.
const _vgsl_6ee79f84__noiseInvSqrt2: f32 = 0.7071067811865476;

// Gradient selector: pcg2d/pcg3d over the bit pattern of the integer cell (same idiom as
// voronoi2d/voronoi3d), giving a 2^32-cell period instead of the folklore period-289 float hash.
fn _vgsl_6ee79f84__gradIndex2(cell: vec2i) -> u32 { return _vgsl_6ea3753c__pcg2d(bitcast<vec2u>(cell)).x & 7u; }

// 12 gradients out of 32 bits: bias is 4/2^32 ~= 1e-9.


// 8 unit gradients. index 0..3 -> (1,0) (-1,0) (0,1) (0,-1);  4..7 -> (+-1,+-1)/sqrt(2).
// Unit length keeps the 2D field's amplitude bound closed-form (raw sup |perlin2d| = 1/sqrt(2)).
fn _vgsl_6ee79f84__gradDot2(index: u32, d: vec2f) -> f32 {
  let axis = select(d.x, d.y, (index & 2u) != 0u);
  let axisDot = select(axis, -axis, (index & 1u) != 0u);
  let sx = select(d.x, -d.x, (index & 1u) != 0u);
  let sy = select(d.y, -d.y, (index & 2u) != 0u);
  return select(axisDot, _vgsl_6ee79f84__noiseInvSqrt2 * (sx + sy), index >= 4u);
}

// Perlin's 12 cube-edge gradients (+-1,+-1,0) (+-1,0,+-1) (0,+-1,+-1), length sqrt(2): the dot
// product costs one add plus two negations, no multiplies.
// index/4 selects the component pair: 0 -> (x,y), 1 -> (x,z), 2 -> (y,z); bits 0/1 are the signs.


// Quintic fade 6t^5 - 15t^4 + 10t^3 (Perlin 2002): zero first *and* second derivative at the cell
// boundaries, so lattice seams stay invisible in derivatives (normals) too.



// vgsl-module: node_modules\\@vgpu\\wgsl-std\\src\\hash\\index.wgsl
// Wellons lowbias32: https://github.com/skeeto/hash-prospector


fn _vgsl_6ea3753c__pcg2d(value: vec2u) -> vec2u {
  // 2D multi-output variant cross-mixes with the LCG multiplier instead of pcg3d's y*z pattern.
  var hashed = value * 1664525u + 1013904223u;
  hashed.x = hashed.x + hashed.y * 1664525u;
  hashed.y = hashed.y + hashed.x * 1664525u;
  hashed = hashed ^ (hashed >> vec2u(16u));
  hashed.x = hashed.x + hashed.y * 1664525u;
  hashed.y = hashed.y + hashed.x * 1664525u;
  hashed = hashed ^ (hashed >> vec2u(16u));
  return hashed;
}










`},Qg={version:1,wgsl:`// Camera frame -> low-resolution luminance field. The camera image itself is\r
// never shown; only this luminance (and its motion) drives the particles.\r
struct LumaParams {\r
  // Cover-crop mapping from field UV to camera UV: uv * scale + offset.\r
  scale: vec2f,\r
  offset: vec2f,\r
  mirror: f32,\r
};\r
\r
@group(0) @binding(0) var<uniform> params: LumaParams;\r
@group(0) @binding(1) var cam: texture_2d<f32>;\r
@group(0) @binding(2) var samp: sampler;\r
\r
@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {\r
  // Mirrored by default so on-screen motion matches the performer's motion.\r
  let flipped = vec2f(mix(uv.x, 1.0 - uv.x, params.mirror), uv.y);\r
  let camUv = flipped * params.scale + params.offset;\r
  let rgb = textureSampleLevel(cam, samp, camUv, 0.0).rgb;\r
  let luma = dot(rgb, vec3f(0.2126, 0.7152, 0.0722));\r
  // v0.7.6 — the color rides along for the learned background (rgb); the\r
  // luminance keeps its own channel (a) so the flow reads the same value.\r
  return vec4f(rgb, luma);\r
}\r
`},Zg={version:1,wgsl:`// Cendre mémoire: a slow trace of where people moved. Each texel keeps the
// strongest motion energy it has seen, decaying over a tunable duration —
// a bed of ash that hollows where bodies pass. A strong transient (a hand
// clap) wipes it clean in one frame.
struct MemoryParams {
  keep: f32,  // per-frame decay factor, exp(-dt / duration)
  clear: f32, // 1 = wipe this frame
};

@group(0) @binding(0) var<uniform> params: MemoryParams;
@group(0) @binding(1) var memPrev: texture_2d<f32>;
@group(0) @binding(2) var field: texture_2d<f32>;
@group(0) @binding(3) var samp: sampler;

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  if (params.clear > 0.5) {
    return vec4f(0.0);
  }
  let prev = textureSampleLevel(memPrev, samp, uv, 0.0).r;
  let energy = textureSampleLevel(field, samp, uv, 0.0).a;
  let mem = max(prev * params.keep, min(energy * 1.6, 1.0));
  return vec4f(mem, 0.0, 0.0, 1.0);
}
`},e0={version:1,wgsl:`// Instanced soft-dot rendering of the particle buffer, additive into the\r
// trail target. Warm-white monochrome as a rule; the life cycle bends it:\r
// fresh embers glow orange and cool to white, ash grains dim toward the\r
// background, comets stretch along their flight and burn bright. Crystallized\r
// grains take their brightness from the camera luminance imprint. The palette\r
// gradient can recolor each grain along a chosen driver (age, speed, local\r
// density, parallax depth — fractional drivers blend two of them); three\r
// depth layers scale the grains and a cheap depth-of-field blows the\r
// out-of-focus layers into soft discs.\r
//\r
// v0.7.1 — the corps layer carries its own light/shadow tint pair and reads\r
// by its edges (bright outline, translucent wash inside; the encre material\r
// inverts that into saturated ink edges over a diluted grey). The fond layer\r
// is dimmed to its "visible" level while someone is there, darkens further\r
// inside the body's shadow margin, and sits in the far parallax layer.\r
struct RenderParams {\r
  viewport: vec2f,   // target size in px\r
  pointSize: f32,    // grain diameter in px\r
  crystal: f32,\r
  baseAlpha: f32,\r
  count: f32,\r
  gridCols: f32,\r
  gridRows: f32,\r
  titleMode: f32,\r
  ashLevel: f32,     // must match the simulation's life-cycle threshold\r
  imprintShape: f32, // 1 = crystal holds a shape imprint, 0 = camera image\r
  imprintGlow: f32,  // even glow of a held grain, tuned to the point count\r
  stop0: vec4f,      // palette gradient, evenly spaced stops (rgb)\r
  stop1: vec4f,\r
  stop2: vec4f,\r
  stop3: vec4f,\r
  stop4: vec4f,\r
  stopCount: f32,\r
  colorDriver: f32,  // 0 âge, 1 vitesse, 2 densité, 3 profondeur (fractional)\r
  depthAmount: f32,  // parallax layer separation, 0 = off\r
  focusLayer: f32,   // 0 far .. 2 near, continuous\r
  dofBlur: f32,      // out-of-focus blur amount\r
  presence: f32,     // someone-in-frame envelope 0..1\r
  presenceSize: f32, // point-size multiplier of corps grains\r
  bodyMat: f32,      // corps material (fractional, same hash as simulate)\r
  bodyMatB: f32,     // crossfade partner material of the corps\r
  fondMat: f32,      // fond material (fractional, same hash as simulate)\r
  fondMatB: f32,     // crossfade partner material of the fond\r
  matBlend: f32,     // 0 = A only .. 1 = B only, stochastic per grain\r
  eclatsHue: f32,    // éclats: 0 = fixed scene tint, 1 = hue from the flight direction\r
  corpsComp: f32,    // emission compensation for the slow presence trail\r
  fondVisible: f32,  // fond brightness while someone is there (0.35 default)\r
  corpsLight: vec4f, // body tint pair: what the camera light paints (rgb)\r
  corpsShadow: vec4f,\r
  hand: f32,         // hands envelope: fast small motion brightens and warms\r
  // v0.7.1d — the sound reads on sight, band by band.\r
  time: f32,         // sparkle re-roll clock\r
  sparkle: f32,      // treble: a share of the grains flash like struck flint\r
  midTint: f32,      // mids: the palette slides toward its bright end\r
  bassPulse: f32,    // bass: the grain size itself breathes with the low end\r
  impBright: f32,    // v0.7.1e — the imprint layer's own light (balance-fed)\r
};\r
\r
struct VertexOut {\r
  @builtin(position) position: vec4f,\r
  @location(0) pointCoord: vec2f,\r
  @location(1) brightness: f32,\r
  @location(2) tint: vec3f,\r
  @location(3) streak: f32, // 0 = round grain, 1 = full comet filament\r
  @location(4) live: f32,   // v0.7.4 — live-body weight, written to the trail alpha\r
};\r
\r
@group(0) @binding(0) var<uniform> params: RenderParams;\r
@group(0) @binding(1) var<storage, read> particles: array<vec4f>;\r
@group(0) @binding(2) var field: texture_2d<f32>;\r
@group(0) @binding(3) var prevTrail: texture_2d<f32>;\r
@group(0) @binding(4) var fieldSamp: sampler;\r
\r
fn pcg(v: u32) -> u32 {\r
  let state = v * 747796405u + 2891336453u;\r
  let word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;\r
  return (word >> 22u) ^ word;\r
}\r
\r
fn hash01(n: u32) -> f32 {\r
  return f32(pcg(n)) / 4294967295.0;\r
}\r
\r
fn homeOf(i: u32) -> vec2f {\r
  let cols = params.gridCols;\r
  let col = f32(i % u32(cols));\r
  let row = f32(i / u32(cols));\r
  let jitter = vec2f(hash01(i * 2u + 1u), hash01(i * 2u + 2u)) - vec2f(0.5);\r
  return vec2f(\r
    (col + 0.5 + jitter.x * 0.9) / cols,\r
    (row + 0.5 + jitter.y * 0.9) / params.gridRows,\r
  );\r
}\r
\r
fn quadCorner(vertexIndex: u32) -> vec2f {\r
  let cornerIndex = array<u32, 6>(0u, 1u, 2u, 2u, 1u, 3u)[vertexIndex % 6u];\r
  switch (cornerIndex) {\r
    case 0u: { return vec2f(-1.0, -1.0); }\r
    case 1u: { return vec2f( 1.0, -1.0); }\r
    case 2u: { return vec2f(-1.0,  1.0); }\r
    default: { return vec2f( 1.0,  1.0); }\r
  }\r
}\r
\r
// 1 = living dust, dips toward the ash floor, releases just before the age\r
// wrap so rebirth in place is a slow re-brightening, never a pop.\r
fn lifeTone(age: f32) -> f32 {\r
  let fall = smoothstep(params.ashLevel, params.ashLevel + 0.04, age);\r
  let rise = smoothstep(0.965, 1.0, age);\r
  return mix(1.0, 0.16, fall * (1.0 - rise));\r
}\r
\r
// Evenly spaced gradient sample. With the default two white stops this is\r
// exactly the historical warm-white grain.\r
fn palette(t: f32) -> vec3f {\r
  var stops = array<vec4f, 5>(params.stop0, params.stop1, params.stop2, params.stop3, params.stop4);\r
  let n = clamp(params.stopCount, 2.0, 5.0);\r
  let x = clamp(t, 0.0, 1.0) * (n - 1.0);\r
  let i = u32(min(x, n - 2.0));\r
  let f = clamp(x - f32(i), 0.0, 1.0);\r
  return mix(stops[i].rgb, stops[i + 1u].rgb, f);\r
}\r
\r
// Éclats: the color of a shard is its own flight. Direction -> hue on a\r
// cosine wheel (a 0.65, b 0.35, channels 120° apart: every channel in\r
// 0.30..1.0, R+G+B constant, so no direction goes dim or muddy on\r
// near-black and none is a raw primary; opposite directions are exact\r
// complements — amber vs azure, green vs magenta). Magnitude -> saturation\r
// (w), which the caller also turns into brightness and stretch. At rest the\r
// grain keeps its base tint exactly (w = 0). hueMix = 0 falls back to one\r
// fixed tint (the scene's corps light). Swept over 3600 directions in the\r
// authoring panel; the +30° offset (right = amber) is a tunable.\r
fn eclatsColor(vel: vec2f, base: vec3f, fixed: vec3f, hueMix: f32) -> vec4f {\r
  let speed = length(vel);\r
  // Neutral under the rest jitter (~0.03 UV/s), full from 0.35 UV/s on.\r
  let sat = smoothstep(0.04, 0.25, speed);\r
  // atan2(0, 0) guard: under 0.001 UV/s sat is 0, the direction is moot.\r
  let dir = select(vel, vec2f(1.0, 0.0), speed < 0.001);\r
  // UV y grows downward: negate it so an upward push is +90°.\r
  let offset = 0.5236;\r
  let ang = atan2(-dir.y, dir.x) + offset;\r
  let hue = vec3f(0.65) + vec3f(0.35) * cos(vec3f(ang) - vec3f(0.0, 2.0944, 4.1888));\r
  let tint = mix(fixed, hue, hueMix);\r
  return vec4f(mix(base, tint, sat), sat);\r
}\r
\r
// One color-driver value. Pure blend inputs so a fractional driver can mix\r
// two of them and the crossfade never jumps.\r
fn pickDriver(d: i32, tAge: f32, tSpd: f32, tDen: f32, tLay: f32) -> f32 {\r
  if (d <= 0) { return tAge; }\r
  if (d == 1) { return tSpd; }\r
  if (d == 2) { return tDen; }\r
  return tLay;\r
}\r
\r
@vertex fn vs_main(\r
  @builtin(vertex_index) vertexIndex: u32,\r
  @builtin(instance_index) instanceIndex: u32,\r
) -> VertexOut {\r
  var out: VertexOut;\r
  if (f32(instanceIndex) >= params.count) {\r
    out.position = vec4f(2.0, 2.0, 0.0, 1.0); // off-screen, degenerate\r
    out.pointCoord = vec2f(0.0);\r
    out.brightness = 0.0;\r
    out.tint = vec3f(0.0);\r
    out.streak = 0.0;\r
    out.live = 0.0;\r
    return out;\r
  }\r
\r
  let p = particles[instanceIndex * 2u];\r
  let extra = particles[instanceIndex * 2u + 1u];\r
  let pos = p.xy;\r
  let speed = length(p.zw);\r
  let heat = extra.x;\r
  let age = extra.y;\r
  let comet = extra.z;\r
  // Corps packing from the simulation: 0 = fond grain, else 1 + light\r
  // (0..255) + edge (0..255)*256. Negative = imprint layer, engagement in\r
  // the value (v0.7.1e).\r
  let isCorps = extra.w >= 0.999;\r
  let isImp = extra.w <= -0.999;\r
  let impEngage = select(0.0, clamp(-extra.w - 1.0, 0.0, 1.0), isImp);\r
  let packed = max(extra.w - 1.0, 0.0);\r
  let presEdge = floor(packed / 256.0) / 255.0;\r
  let presLum = (packed - floor(packed / 256.0) * 256.0) / 255.0;\r
  let presMix = select(0.0, params.presence, isCorps);\r
  // Same stochastic material split as the simulation (same hashes).\r
  let matV = select(\r
    params.bodyMat,\r
    params.bodyMatB,\r
    hash01(instanceIndex * 97u + 3u) < params.matBlend,\r
  );\r
  let matFrac = matV - floor(matV);\r
  let corpsMat = floor(matV)\r
    + select(0.0, 1.0, hash01(instanceIndex * 53u + 17u) < matFrac);\r
  let fondV = select(\r
    params.fondMat,\r
    params.fondMatB,\r
    hash01(instanceIndex * 97u + 3u) < params.matBlend,\r
  );\r
  let fondM = floor(fondV)\r
    + select(0.0, 1.0, hash01(instanceIndex * 53u + 17u) < fondV - floor(fondV));\r
  // Éclats (8), as corps or as fond: colored by their own flight (below).\r
  let isEclat = select(!isImp && fondM > 7.5, corpsMat > 7.5, isCorps);\r
\r
  // Parallax layer of this grain: 0 far, 1 mid, 2 near (same as simulate).\r
  // Two tempos, two depths: while someone is there the fond recedes to the\r
  // far layer and the corps steps to the near one.\r
  let baseLayer = f32(instanceIndex % 3u);\r
  let layer = select(\r
    mix(baseLayer, 0.0, params.presence),\r
    mix(baseLayer, 2.0, presMix),\r
    isCorps,\r
  );\r
\r
  // Crystallized grains inherit the luminance imprint at their home cell;\r
  // dark cells go out, bright cells stay lit -> the frozen image emerges.\r
  let home = homeOf(instanceIndex);\r
  let dims = vec2f(textureDimensions(field, 0));\r
  let texel = vec2u(clamp(home, vec2f(0.0), vec2f(0.9995)) * dims);\r
  let imprint = textureLoad(field, texel, 0).b;\r
  // Field under the grain's own position (linear, so the body's shadow\r
  // margin and the hand energy read smooth, never as texel stairs).\r
  let fHere = textureSampleLevel(field, fieldSamp, pos, 0.0);\r
  let fluid = 0.55 + min(speed * 9.0, 1.4);\r
  let frozen = 0.10 + imprint * 1.2;\r
  // Shape imprints glow evenly (the additive pile-up on the strokes does the\r
  // drawing); only the camera imprint reads the frozen luminance image.\r
  let held = select(frozen, params.imprintGlow, params.imprintShape > 0.5);\r
  // v0.7.1e — in shape mode only the imprint's own grains take the held\r
  // glow; the free dust stays fluid. Camera-gelée keeps the full-dust image.\r
  let crystalGate = select(1.0, select(0.0, 1.0, isImp), params.imprintShape > 0.5);\r
  let crystalWeight = params.crystal * (1.0 - params.titleMode) * crystalGate;\r
  var brightness = mix(fluid, held, crystalWeight * crystalWeight);\r
  // The life cycle darkens ash; embers and comets burn over everything.\r
  brightness *= lifeTone(age);\r
  brightness *= 1.0 + heat * 1.1 + comet * 0.8;\r
  // While the imprint holds the matter, every grain glows evenly; the\r
  // additive pile-up on the strokes does the rest.\r
  brightness = mix(brightness, params.imprintGlow, params.titleMode * params.titleMode);\r
  // Corps: lit by the camera light it stands on, and read by its edges —\r
  // bright outline, translucent wash inside.\r
  let edgeW = smoothstep(0.08, 0.5, presEdge);\r
  var corpsB = (0.30 + presLum * 1.15) * mix(0.55, 1.45, edgeW);\r
  if (corpsMat >= 1.5 && corpsMat < 2.5) {\r
    // encre: the outline is dense ink, the inside a diluted wash\r
    corpsB = (0.35 + presLum * 0.55) * mix(0.4, 1.7, edgeW);\r
  }\r
  brightness = mix(brightness, corpsB, presMix);\r
  // v0.7.4 — the live body: the corps grain's own light, before the trail\r
  // compensation below dims it for the slow wake. It lands in the trail's\r
  // alpha (an 80 ms memory, see fade) and the present pass lifts the person\r
  // above the field and the wake by a contrast floor. Zero extra draw.\r
  out.live = presMix * corpsB;\r
  // The slow presence trail accumulates: inside the body's light, every\r
  // grain's emission is compensated by the decay ratio (same weight as the\r
  // fade pass) so the standing portrait reads at dust brightness — only\r
  // the wake of a movement lingers.\r
  let bodyW = params.presence * smoothstep(0.10, 0.55, fHere.b);\r
  brightness *= mix(1.0, params.corpsComp, bodyW);\r
  // The fond steps back while someone is there — down to its "visible"\r
  // level — and darkens further inside the body's shadow margin. The\r
  // imprint layer never steps back: it owns its light (v0.7.1e).\r
  if (!isCorps && !isImp) {\r
    brightness *= mix(1.0, params.fondVisible, params.presence);\r
    let inBody = smoothstep(0.12, 0.6, fHere.b);\r
    brightness *= 1.0 - params.presence * inBody * 0.85;\r
  }\r
  if (isImp) {\r
    brightness = mix(\r
      brightness,\r
      params.imprintGlow * params.impBright * 1.35,\r
      impEngage,\r
    );\r
  }\r
\r
  // Palette color along the chosen driver (fractional = blend of two).\r
  let tAge = age;\r
  let tSpd = clamp(speed * 9.0, 0.0, 1.0);\r
  let tLay = layer * 0.5;\r
  var tDen = 0.0;\r
  let dLo = i32(clamp(floor(params.colorDriver), 0.0, 3.0));\r
  let dHi = i32(clamp(ceil(params.colorDriver), 0.0, 3.0));\r
  if (dLo == 2 || dHi == 2) {\r
    let tdims = vec2f(textureDimensions(prevTrail, 0));\r
    let ttexel = vec2u(clamp(pos, vec2f(0.0), vec2f(0.9995)) * tdims);\r
    let dens = textureLoad(prevTrail, ttexel, 0).rgb;\r
    tDen = 1.0 - exp(-dot(dens, vec3f(0.5, 0.6, 0.35)) * 3.0);\r
  }\r
  // Mids slide every grain toward the bright end of the gradient: when a\r
  // voice or a lead enters, the whole dust changes color.\r
  let t = clamp(\r
    mix(\r
      pickDriver(dLo, tAge, tSpd, tDen, tLay),\r
      pickDriver(dHi, tAge, tSpd, tDen, tLay),\r
      params.colorDriver - floor(params.colorDriver),\r
    ) + params.midTint * 0.32,\r
    0.0, 1.0,\r
  );\r
  let hotness = clamp(heat * 1.15, 0.0, 1.0);\r
  var tint = mix(palette(t), vec3f(1.0, 0.42, 0.16), hotness);\r
  // Corps bichromie: its own light/shadow pair, driven by the camera light.\r
  // The encre material paints its outline with the shadow ink instead.\r
  var corpsTint = mix(params.corpsShadow.rgb, params.corpsLight.rgb, presLum);\r
  if (corpsMat >= 1.5 && corpsMat < 2.5) {\r
    corpsTint = mix(params.corpsLight.rgb, params.corpsShadow.rgb, edgeW);\r
  }\r
  tint = mix(tint, corpsTint, presMix);\r
  // Hands: fast, small motion reads brighter and warmer — a micro-budget\r
  // spotlight that follows whatever the hands are doing.\r
  let handHere = params.hand * smoothstep(0.25, 0.65, fHere.a);\r
  tint = mix(tint, vec3f(1.0, 0.86, 0.62), handHere * 0.65);\r
  brightness *= 1.0 + handHere * 0.9;\r
  // Éclats: the shard's color is its displacement — direction gives the\r
  // hue, magnitude the saturation and the light; a resting shard keeps the\r
  // portrait's bichromie so the person still reads whole.\r
  // As fond the whole field drifts above the rest threshold all the time,\r
  // so only the COLOR follows the flight there; the extra light, size and\r
  // stretch of a shove are the corps' (measured: the full gain on 700 k\r
  // fond grains burns the frame white, the dosed gain still veils it).\r
  var eclatSat = 0.0;\r
  if (isEclat) {\r
    let ec = eclatsColor(p.zw, tint, params.corpsLight.rgb, params.eclatsHue);\r
    tint = ec.rgb;\r
    eclatSat = ec.w * select(0.0, 1.0, isCorps);\r
    brightness *= 1.0 + eclatSat * 2.5;\r
  }\r
  // Treble sparkle: a small share of the grains flash briefly, re-rolled at\r
  // ~22 Hz — hi-hats and cymbals shimmer across the whole field. v0.7.1e —\r
  // the struck grains also swell: the treble makes the sparks bigger, not\r
  // just brighter.\r
  var sparkleHit = 0.0;\r
  if (params.sparkle > 0.02) {\r
    let tw = hash01(instanceIndex * 7919u + u32(params.time * 22.0) * 977u);\r
    sparkleHit = step(1.0 - params.sparkle * 0.14, tw);\r
    brightness *= 1.0 + sparkleHit * 2.2 * min(params.sparkle, 1.0);\r
  }\r
  out.tint = tint;\r
\r
  // Depth layers: far grains smaller and dimmer, near ones bigger; the\r
  // out-of-focus layers spread into soft low-alpha discs (cheap bokeh).\r
  let layerSize = mix(0.62, 1.5, layer * 0.5);\r
  let sizeF = mix(1.0, layerSize, params.depthAmount);\r
  brightness *= mix(1.0, mix(0.8, 1.15, layer * 0.5), params.depthAmount);\r
  let blur = params.dofBlur * abs(layer - params.focusLayer);\r
  let blurMul = 1.0 + blur * 2.2;\r
  brightness /= blurMul * blurMul;\r
\r
  let corner = quadCorner(vertexIndex);\r
  // The wordmark reads at a finer grain: full-size dust blurs the letters.\r
  let titleFine = mix(1.0, 0.68, params.titleMode);\r
  // The bass is mass: the low end swells every grain a touch.\r
  let px = params.pointSize * sizeF * blurMul * titleFine\r
    * (1.0 + params.bassPulse * 0.11)\r
    * (1.0 + sparkleHit * min(params.sparkle, 1.2) * 0.9)\r
    * (1.0 + impEngage * 0.3)\r
    * (1.0 + eclatSat * 0.8)\r
    * mix(1.0, params.presenceSize, presMix);\r
  var offsetPx = corner * px;\r
  out.streak = 0.0;\r
  // Comets stretch along their flight. The stretch follows speed but\r
  // saturates, and the light spreads over the length instead of stacking —\r
  // a luminous filament at any speed, never a bar.\r
  if (comet > 0.02 && speed > 1e-4) {\r
    let dir = p.zw / speed;\r
    let stretch = 1.0 + comet * 11.0 * speed / (speed + 0.35);\r
    offsetPx = (dir * corner.x * stretch + vec2f(-dir.y, dir.x) * corner.y) * px;\r
    out.streak = min(comet * 2.0, 1.0);\r
    brightness *= inverseSqrt(stretch);\r
  } else if (eclatSat > 0.01 && speed > 1e-4) {\r
    // A shard in flight stretches along it: the displacement is drawn, not\r
    // only colored. Symmetric profile, light spread over the length.\r
    let dir = p.zw / speed;\r
    let stretch = 1.0 + eclatSat * 6.0;\r
    offsetPx = (dir * corner.x * stretch + vec2f(-dir.y, dir.x) * corner.y) * px;\r
    brightness *= inverseSqrt(stretch);\r
  }\r
  out.brightness = brightness;\r
  let ndc = vec2f(pos.x * 2.0 - 1.0, 1.0 - pos.y * 2.0);\r
  // UV y grows downward, NDC y upward: flip the offset's y.\r
  out.position = vec4f(ndc + vec2f(offsetPx.x, -offsetPx.y) / params.viewport, 0.0, 1.0);\r
  out.pointCoord = corner;\r
  return out;\r
}\r
\r
@fragment fn fs_main(in: VertexOut) -> @location(0) vec4f {\r
  let d2 = dot(in.pointCoord, in.pointCoord);\r
  if (d2 > 1.0) {\r
    discard;\r
  }\r
  var falloff = (1.0 - d2) * (1.0 - d2);\r
  // Comet profile: bright head, breathing tail.\r
  falloff *= mix(1.0, 0.35 + 0.65 * (in.pointCoord.x * 0.5 + 0.5), in.streak);\r
  // Intensity with the life-cycle tint; the present pass owns the grade.\r
  let a = params.baseAlpha * falloff * in.brightness;\r
  return vec4f(in.tint * a, params.baseAlpha * falloff * in.live);\r
}\r
`},t0={version:1,wgsl:`// Final grade: HDR trail -> canvas. Monochrome warm dust on deep black as\r
// the default; the palette system can recolor it, the fusion mode reshapes\r
// the tone curve (subtractive = light paper, dark ink), symmetry folds the\r
// image, the halo blooms it, the memory bed and the camera ghost add their\r
// veils. Every extra path is inert at its default value, so the default\r
// render stays the historical one.\r
//\r
// v0.7.1 — fusion and symmetry are continuous: a fractional blendMode mixes\r
// the two adjacent tone curves (and eases into the paper world), and a\r
// fractional symMode/symN blends two folds by sampling both. The crossfade,\r
// the matrix and MIDI can traverse every look without a jump.\r
struct PresentParams {\r
  texel: vec2f,\r
  exposure: f32,\r
  fringe: f32,      // transient-driven, 0 almost always\r
  fringeTint: f32,  // 0 = warm red bias, 0.5 = neutral, 1 = cool blue bias\r
  time: f32,\r
  bg: vec3f,        // background (paper color in subtractive mode)\r
  grade: vec3f,     // final multiplicative tint\r
  ink: vec3f,       // ink color of the subtractive mode\r
  blendMode: f32,   // 0 additif, 1 écran, 2 tamisée, 3 dodge, 4 soustractif — fractional\r
  symMode: f32,     // 0 none, 1 mirror H, 2 mirror V, 3 quadrants, 4 radial — fractional\r
  symN: f32,        // radial branch count, fractional\r
  halo: f32,        // soft bloom amount\r
  paperGrain: f32,  // static paper-grain amount\r
  strobe: f32,      // discreet strobe on transients\r
  ghost: f32,       // camera-luminance veil (Pro, 0 by default)\r
  memoryGain: f32,  // cendre mémoire veil strength\r
  symSpin: f32,     // v0.7.1c — rotation of the radial fold (the mandala turns)\r
  rawCam: f32,      // v0.7.1c — Pro only: show the raw camera image, no effects\r
  camScale: vec2f,  // raw-camera aspect mapping (same recipe as the luma pass)\r
  camOffset: vec2f,\r
  camMirror: f32,\r
  // v0.7.1e — global composition: the whole frame breathes as one. The bass\r
  // pumps the zoom, LFOs and macros drive every knob through the registry.\r
  compZoom: f32,    // 1 = none; sampled mirror-wrapped so no edge ever shows\r
  compRot: f32,     // radians around the screen center\r
  compBright: f32,  // final brightness multiplier\r
  compHue: f32,     // hue rotation, 0..1 = full turn\r
  contrast: f32,    // S-curve strength on the graded image\r
  flash: f32,       // whole-frame lightning on each strong accent\r
  // v0.7.4 — the live body: the corps grains of this frame (trail alpha)\r
  // composited above the graded image with a contrast floor, so the person\r
  // reads whatever the matter, the light and the memory.\r
  corpsLight: vec3f, // the body's light tint (unit luminance in the shader)\r
  liveFloor: f32,    // 0 = historical render .. 1 = the body reads at full light\r
  liveGain: f32,     // alpha density -> coverage, normalized to the grain count\r
};\r
\r
@group(0) @binding(0) var<uniform> params: PresentParams;\r
@group(0) @binding(1) var trail: texture_2d<f32>;\r
@group(0) @binding(2) var field: texture_2d<f32>;\r
@group(0) @binding(3) var memoryTex: texture_2d<f32>;\r
@group(0) @binding(4) var cam: texture_2d<f32>;\r
@group(0) @binding(5) var samp: sampler;\r
\r
fn grain(uv: vec2f) -> f32 {\r
  let p = uv * 1000.0 + vec2f(params.time * 61.7, params.time * 39.3);\r
  let h = fract(sin(dot(p, vec2f(12.9898, 78.233))) * 43758.5453);\r
  return (h - 0.5) / 255.0 * 3.0;\r
}\r
\r
// Static hash noise: the tooth of a paper sheet, anchored to the screen.\r
// v0.7.1g — procedural per-pixel hash (Hoskins style): the old sin() hash\r
// degenerates at large coordinates into a woven, repeating corduroy. No\r
// repeated texture anywhere, ever.\r
fn hash12(p: vec2f) -> f32 {\r
  var p3 = fract(vec3f(p.x, p.y, p.x) * 0.1031);\r
  p3 = p3 + vec3f(dot(p3, vec3f(p3.y, p3.z, p3.x) + vec3f(33.33)));\r
  return fract((p3.x + p3.y) * p3.z);\r
}\r
fn paperNoise(uv: vec2f) -> f32 {\r
  let p = floor(uv / params.texel);\r
  return hash12(p) * 0.65 + hash12(floor(p * 0.23) + vec2f(157.0)) * 0.35;\r
}\r
\r
// Symmetry fold for one whole mode: where this pixel reads the trail from.\r
fn foldUv(uv: vec2f, mode: f32, n: f32) -> vec2f {\r
  var s = uv;\r
  if (mode < 0.5) {\r
    return s;\r
  }\r
  if (mode < 1.5) {\r
    s.x = 0.5 - abs(s.x - 0.5);\r
    return s;\r
  }\r
  if (mode < 2.5) {\r
    s.y = 0.5 - abs(s.y - 0.5);\r
    return s;\r
  }\r
  if (mode < 3.5) {\r
    return vec2f(0.5 - abs(s.x - 0.5), 0.5 - abs(s.y - 0.5));\r
  }\r
  // Radial: fold the angle into one mirrored sector -> a living mandala.\r
  // The fold angle carries the music-driven spin: the mandala turns.\r
  let aspect = params.texel.y / max(params.texel.x, 1e-6);\r
  let p = (s - vec2f(0.5)) * vec2f(aspect, 1.0);\r
  let r = length(p);\r
  let sector = 6.2831853 / max(n, 2.0);\r
  var a = atan2(p.y, p.x) + params.symSpin;\r
  a = a - sector * floor(a / sector);\r
  a = min(a, sector - a);\r
  let q = vec2f(cos(a), sin(a)) * r;\r
  return q / vec2f(aspect, 1.0) + vec2f(0.5);\r
}\r
\r
// Mirror-repeat so the composition zoom and rotation never sample a smeared\r
// clamp edge: outside [0,1] the image reflects seamlessly.\r
fn mirrorUv(p: vec2f) -> vec2f {\r
  return vec2f(1.0) - abs(vec2f(1.0) - 2.0 * fract(p * 0.5));\r
}\r
\r
// Hue rotation around the grey axis (Rodrigues) — cheap, good enough for\r
// dust, and continuous so LFOs can spin the tint forever.\r
fn hueRotate(c: vec3f, a: f32) -> vec3f {\r
  let k = vec3f(0.57735026);\r
  return c * cos(a) + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - cos(a));\r
}\r
\r
// One tone curve, whole mode. Fractional modes mix two of these.\r
fn toneOf(mode: i32, xe: vec3f) -> vec3f {\r
  if (mode <= 0) {\r
    return vec3f(1.0) - exp(-xe);                    // additif\r
  } else if (mode == 1) {\r
    return xe / (vec3f(1.0) + xe);                   // écran, soft shoulders\r
  } else if (mode == 2) {\r
    let t = vec3f(1.0) - exp(-xe);\r
    return t * t * (vec3f(3.0) - 2.0 * t);           // lumière tamisée\r
  } else if (mode == 3) {\r
    return min(xe / max(vec3f(1.0) - xe * 0.6, vec3f(0.05)), vec3f(1.35)); // dodge\r
  }\r
  return vec3f(1.0) - exp(-xe);                      // soustractif: paper below\r
}\r
\r
@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {\r
  // Raw camera (Pro only): the piece steps aside and the plain image shows,\r
  // mirrored like the wind field — a calibration view, never the public one.\r
  if (params.rawCam > 0.5) {\r
    // Same cover-crop + mirror recipe as the luma pass.\r
    let flipped = vec2f(mix(uv.x, 1.0 - uv.x, params.camMirror), uv.y);\r
    let cuv = flipped * params.camScale + params.camOffset;\r
    let img = textureSampleLevel(cam, samp, cuv, 0.0).rgb;\r
    return vec4f(img, 1.0);\r
  }\r
\r
  // v0.7.1e — global composition first: the whole accumulated image zooms\r
  // and turns around the screen center, aspect-corrected, mirror-wrapped.\r
  let cAspect = params.texel.y / max(params.texel.x, 1e-6);\r
  var cp = (uv - vec2f(0.5)) * vec2f(cAspect, 1.0);\r
  let cCos = cos(-params.compRot);\r
  let cSin = sin(-params.compRot);\r
  cp = vec2f(cp.x * cCos - cp.y * cSin, cp.x * cSin + cp.y * cCos)\r
    / max(params.compZoom, 0.05);\r
  let tuv = mirrorUv(cp / vec2f(cAspect, 1.0) + vec2f(0.5));\r
\r
  // Two folds, blended: fractional symmetry is a mix of the two nearest\r
  // whole folds. When mode and branch count are whole, fMix is 0 and only\r
  // the first fold is sampled — the historical path.\r
  let suvA = foldUv(tuv, floor(params.symMode), floor(params.symN));\r
  let suvB = foldUv(tuv, ceil(params.symMode), ceil(params.symN));\r
  let fMix = max(\r
    params.symMode - floor(params.symMode),\r
    params.symN - floor(params.symN),\r
  );\r
  let center = uv - vec2f(0.5);\r
  // Chroma shift fades to nothing near the frame so the clamped samples can\r
  // never draw a straight edge — the effect lives in the middle of the image.\r
  let edge = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));\r
  let edgeFade = smoothstep(0.0, 0.18, edge);\r
  let dir = center * params.fringe * 14.0 * params.texel * 60.0 * edgeFade;\r
\r
  // Spectral separation along the radial axis, transitoires only.\r
  // The tint biases which side of the spectrum leads. The trail carries real\r
  // color now (ember orange lives in its rgb), so shift channels, not luma.\r
  let wr = 1.0 + (0.5 - params.fringeTint) * 1.1;\r
  let wb = 1.0 + (params.fringeTint - 0.5) * 1.1;\r
  let baseA = textureSampleLevel(trail, samp, suvA, 0.0);\r
  var base = baseA.rgb;\r
  var liveA = baseA.a;\r
  var rShift = textureSampleLevel(trail, samp, suvA + dir, 0.0).r;\r
  var bShift = textureSampleLevel(trail, samp, suvA - dir, 0.0).b;\r
  if (fMix > 0.001) {\r
    let baseB = textureSampleLevel(trail, samp, suvB, 0.0);\r
    base = mix(base, baseB.rgb, fMix);\r
    liveA = mix(liveA, baseB.a, fMix);\r
    rShift = mix(rShift, textureSampleLevel(trail, samp, suvB + dir, 0.0).r, fMix);\r
    bShift = mix(bShift, textureSampleLevel(trail, samp, suvB - dir, 0.0).b, fMix);\r
  }\r
  let r = base.r + (rShift - base.r) * wr;\r
  let b = base.b + (bShift - base.b) * wb;\r
  var hdr = vec3f(max(r, 0.0), base.g, max(b, 0.0));\r
\r
  // Soft halo: a wide cross of taps blooms the HDR trail before the grade.\r
  // The bloom reads the first fold only — at a 9-texel radius the second\r
  // fold's contribution is indistinguishable, and the taps stay cheap.\r
  if (params.halo > 0.001) {\r
    let rad = params.texel * 9.0;\r
    var bloom = textureSampleLevel(trail, samp, suvA + vec2f(rad.x, 0.0), 0.0).rgb;\r
    bloom += textureSampleLevel(trail, samp, suvA - vec2f(rad.x, 0.0), 0.0).rgb;\r
    bloom += textureSampleLevel(trail, samp, suvA + vec2f(0.0, rad.y), 0.0).rgb;\r
    bloom += textureSampleLevel(trail, samp, suvA - vec2f(0.0, rad.y), 0.0).rgb;\r
    bloom += textureSampleLevel(trail, samp, suvA + rad * 0.7, 0.0).rgb;\r
    bloom += textureSampleLevel(trail, samp, suvA - rad * 0.7, 0.0).rgb;\r
    bloom += textureSampleLevel(trail, samp, suvA + vec2f(rad.x, -rad.y) * 0.7, 0.0).rgb;\r
    bloom += textureSampleLevel(trail, samp, suvA - vec2f(rad.x, -rad.y) * 0.7, 0.0).rgb;\r
    hdr += bloom * 0.125 * params.halo * 1.6;\r
  }\r
\r
  // The discreet strobe rides the transient envelope through the exposure.\r
  let exposure = params.exposure * (1.0 + params.strobe * params.fringe * 2.2);\r
  let xe = hdr * exposure;\r
\r
  // Fusion of the accumulated light: the tone curve is the blend. A\r
  // fractional mode mixes the two adjacent curves — fully continuous.\r
  let bLo = i32(clamp(floor(params.blendMode), 0.0, 4.0));\r
  let bHi = i32(clamp(ceil(params.blendMode), 0.0, 4.0));\r
  let tone = mix(\r
    toneOf(bLo, xe),\r
    toneOf(bHi, xe),\r
    params.blendMode - floor(params.blendMode),\r
  );\r
  // How deep into the paper world we are (blendMode 3 -> 4 eases into it).\r
  let paperW = clamp(params.blendMode - 3.0, 0.0, 1.0);\r
\r
  var mem = textureSampleLevel(memoryTex, samp, suvA, 0.0).r;\r
  var ghost = textureSampleLevel(field, samp, suvA, 0.0).b;\r
  if (fMix > 0.001) {\r
    mem = mix(mem, textureSampleLevel(memoryTex, samp, suvB, 0.0).r, fMix);\r
    ghost = mix(ghost, textureSampleLevel(field, samp, suvB, 0.0).b, fMix);\r
  }\r
  mem *= params.memoryGain;\r
  ghost *= params.ghost;\r
\r
  // Paper: light dust becomes dark ink on the background sheet.\r
  let lum = clamp(dot(tone, vec3f(0.35, 0.45, 0.2)), 0.0, 1.0);\r
  var paperColor = mix(params.bg, params.ink, lum);\r
  paperColor *= 1.0 - mem * 0.3;\r
  paperColor *= 1.0 - ghost * 0.25;\r
\r
  var lightColor = params.bg + tone * params.grade;\r
  // Cendre mémoire: a faint ash bed where people have moved.\r
  lightColor += params.grade * mem * 0.16;\r
  // Camera ghost (Pro): a barely-there luminance veil behind the dust.\r
  lightColor += params.grade * ghost * 0.2;\r
\r
  var color = mix(lightColor, paperColor, paperW);\r
\r
  // v0.7.1e — contrast: an S-curve pressed onto the graded image.\r
  if (params.contrast > 0.001) {\r
    let cc = clamp(color, vec3f(0.0), vec3f(1.0));\r
    color = mix(color, cc * cc * (vec3f(3.0) - 2.0 * cc), params.contrast);\r
  }\r
  // Brightness and hue: the LFO's whole-frame handles.\r
  color *= params.compBright;\r
  if (abs(params.compHue) > 0.0015) {\r
    color = hueRotate(color, params.compHue * 6.2831853);\r
  }\r
  // v0.7.4 — the live body above everything the grade did. The trail alpha\r
  // holds the corps grains of the last 80 ms (the fade pass keeps that\r
  // little). Two masks are read from it: the body (a tight blur, dense\r
  // inside the silhouette, falling at its edge) and its surroundings (a\r
  // wider dilation). Where the surroundings are covered but the body is\r
  // not, i.e. in a band just outside the contour, the field and the wake\r
  // step back into a shadow margin (the world steps aside around the\r
  // person, as the fond already does for its grains); inside the body the\r
  // margin is nil, so the ink wash and the shards' colors stay what they\r
  // are. Then the grains are lifted: each pixel's luminance is brought up\r
  // to the body's own light, in the body's tint, keeping whatever color\r
  // and light it already had. The floor says how far: 0 = the historical\r
  // render, byte for byte. In the paper world the body is ink and the\r
  // margin lightens toward the sheet.\r
  if (params.liveFloor > 0.001) {\r
    let live = 1.0 - exp(-max(liveA, 0.0) * params.liveGain);\r
    let near = params.texel * 2.0;\r
    let far = params.texel * 6.0;\r
    let inner = textureSampleLevel(trail, samp, suvA + near, 0.0).a\r
      + textureSampleLevel(trail, samp, suvA - near, 0.0).a\r
      + textureSampleLevel(trail, samp, suvA + vec2f(near.x, -near.y), 0.0).a\r
      + textureSampleLevel(trail, samp, suvA - vec2f(near.x, -near.y), 0.0).a;\r
    let outer = textureSampleLevel(trail, samp, suvA + vec2f(far.x, 0.0), 0.0).a\r
      + textureSampleLevel(trail, samp, suvA - vec2f(far.x, 0.0), 0.0).a\r
      + textureSampleLevel(trail, samp, suvA + vec2f(0.0, far.y), 0.0).a\r
      + textureSampleLevel(trail, samp, suvA - vec2f(0.0, far.y), 0.0).a\r
      + textureSampleLevel(trail, samp, suvA + far * 0.7, 0.0).a\r
      + textureSampleLevel(trail, samp, suvA - far * 0.7, 0.0).a\r
      + textureSampleLevel(trail, samp, suvA + vec2f(far.x, -far.y) * 0.7, 0.0).a\r
      + textureSampleLevel(trail, samp, suvA - vec2f(far.x, -far.y) * 0.7, 0.0).a;\r
    let body = 1.0 - exp(-max(liveA + inner, 0.0) * 0.4 * params.liveGain);\r
    let around = 1.0 - exp(-max(inner + outer, 0.0) * 0.25 * params.liveGain);\r
    let rim = 1.0 - body;\r
    let shade = params.liveFloor * min(1.0, around * rim * rim * 1.6);\r
    let bodyLum = min(1.0, 0.55 + 0.45 * params.compBright);\r
    let bodyTone = params.corpsLight\r
      / max(dot(params.corpsLight, vec3f(0.299, 0.587, 0.114)), 0.05);\r
    let bed = color * (1.0 - shade);\r
    let aim = min(1.0, params.liveFloor * 1.6) * live * bodyLum;\r
    let under = dot(bed, vec3f(0.299, 0.587, 0.114));\r
    let lit = bed + bodyTone * max(aim - under, 0.0);\r
    let sheet = mix(color, params.bg, shade * 0.6);\r
    let inked = mix(sheet, params.ink, min(1.0, params.liveFloor * 1.6) * live);\r
    color = mix(lit, inked, paperW);\r
  }\r
  // The lightning: each strong accent blows a flash through the whole\r
  // frame — multiplicative so the image itself flares, plus a veil so even\r
  // the black breathes with the kick. Restrained: the flash must read as\r
  // light, never blow the frame into fringe-torn white.\r
  if (params.flash > 0.003) {\r
    color = color * (1.0 + params.flash * 0.3)\r
      + (params.grade * 0.5 + vec3f(0.24)) * params.flash * 0.16;\r
  }\r
\r
  // Paper grain: a static multiplicative tooth, dosable, both modes.\r
  if (params.paperGrain > 0.001) {\r
    color *= 1.0 - (paperNoise(uv) - 0.5) * params.paperGrain * 0.4;\r
  }\r
\r
  // Gentle vignette, temporal dither against banding.\r
  let vignette = 1.0 - dot(center, center) * 0.55;\r
  color *= vignette;\r
  color += vec3f(grain(uv));\r
  return vec4f(max(color, vec3f(0.0)), 1.0);\r
}\r
`},n0={version:1,wgsl:`// vgsl-module: src\\shaders\\simulate.wgsl
// Particle simulation. Position/velocity live in screen-UV space [0,1]^2;\r
// each particle carries a second vec4: heat (ember glow), age (life cycle,\r
// wraps at 1), comet (torn-off flight), body-layer packing (lum+edge).\r
//\r
// Life cycle: born ember on a strong audio transient (orange, brief), cools\r
// to warm white, ages into ash (darker, slower, sediments toward the edges),\r
// then quietly re-brightens in place. Vigorous local camera motion stirs the\r
// ash bed and re-ignites a few embers. At rest the dust condenses onto the\r
// zero level-set of a slow drifting noise field (iron-filings filaments),\r
// combed every so often by a global gust. A dominant sustained tone aligns\r
// the dust on Chladni figures; a very fast camera gesture tears comets off.\r
//\r
// v0.7.1 — two layers, one reserve. While someone stands in the frame a\r
// share of the population becomes the CORPS layer (the person, dressed in a\r
// chosen matter); the rest stays the FOND layer (dense free dust) which is\r
// evicted from the body, runs at 0.6x time, and returns when the person\r
// leaves — matter is conserved, grains only change allegiance. Materials\r
// are fractional: the fractional part stochastically mixes two adjacent\r
// materials across the population, so a crossfade never jumps.\r
     \r
\r
struct _vgsl_9721b64f__SimParams {\r
  dt: f32,\r
  time: f32,\r
  force: f32,\r
  viscosity: f32,\r
  turbulence: f32,\r
  crystal: f32,     // 0 = fluid dust, 1 = frozen imprint\r
  bass: f32,\r
  treble: f32,\r
  transient: f32,\r
  mid: f32,         // v0.7.1d — mids gather the matter onto its structures\r
  shockR: f32,      // v0.7.1d — accent shockwave: ring radius from the center\r
  shockAmp: f32,    // v0.7.1d — shockwave strength, decays over ~0.7 s\r
  gridCols: f32,\r
  gridRows: f32,\r
  count: f32,\r
  titleMode: f32,       // 0 = free matter, 1 = word fully crystallized\r
  titleCount: f32,\r
  titleScale: vec2f,    // ink-height units -> UV\r
  titleOffset: vec2f,   // word center in UV\r
  chaosAspire: f32,     // inverted-wind aspiration phase\r
  chaosBurst: f32,      // turbulence burst phase\r
  dissolve: f32,        // random thermalizing kick while the word melts\r
  touch: vec3f,         // xy = UV, z = strength\r
  gust: vec2f,          // resting-state wind gust (direction x envelope)\r
  cymMN: vec2f,         // Chladni mode numbers (m, n)\r
  cymatic: f32,         // sustained-tone envelope x gain, 0..~2\r
  ember: f32,           // ember birth gain on strong transients\r
  filament: f32,        // resting filament field strength\r
  lifeRate: f32,        // 1 / life-cycle seconds\r
  ashLevel: f32,        // age where dust turns to ash (~0.97 - ash share)\r
  sediment: f32,        // peripheral drift strength for ash\r
  cometGain: f32,       // camera-tear sensitivity\r
  imprintShape: f32,    // 1 = crystal targets the imprint cloud, 0 = home cells\r
  stagger: f32,         // 0 = all points engage together, ->1 = ordered build\r
  depthAmount: f32,     // parallax layer separation, 0 = off\r
  presence: f32,        // someone-in-frame envelope 0..1 (0 = historical render)\r
  bodyMat: f32,         // corps material 0..7, fractional = stochastic blend\r
  bodyMatB: f32,        // crossfade partner material of the corps\r
  fondMat: f32,         // fond material 0..7, fractional = stochastic blend\r
  fondMatB: f32,        // crossfade partner material of the fond\r
  matBlend: f32,        // 0 = A only .. 1 = B only, stochastic per grain\r
  share: f32,           // resting bias: share of grains serving the corps\r
  hold: f32,            // serrage — effective grip (voice already relaxed it)\r
  elastic: f32,         // how far the portrait yields under a gesture\r
  margin: f32,          // shadow margin: fond eviction strength around the body\r
  fondReact: f32,       // how much the fond feels the gesture wind\r
  push: f32,            // v0.7.1b — body shove: momentum kick + obstacle squeeze\r
  // v0.7.1c — the dance: every held imprint is transformed live. Rotation,\r
  // scale and a three-lobed radial ripple, integrated on the CPU from the\r
  // music (bass pumps, transients kick the spin, treble shimmers); without\r
  // music the same fields carry a slow breath.\r
  danceCos: f32,\r
  danceSin: f32,\r
  danceCx: f32,         // imprint center in UV (word center, or 0.5/0.5)\r
  danceCy: f32,\r
  danceDriftX: f32,     // slow float of the whole imprint\r
  danceDriftY: f32,\r
  danceScale: f32,\r
  danceWarp: f32,\r
  danceTime: f32,       // phase of the ripple\r
  // v0.7.1e — the imprint is a layer of its own: a dedicated share of the\r
  // reserve serves it (the balance slider hands grains over), and its\r
  // freedom says where it may set: 0 = only in the body's hollow, 1 = the\r
  // whole frame, in between = a stochastic mix of both.\r
  impShare: f32,\r
  impFree: f32,\r
};\r
\r
@group(0) @binding(0) var<uniform> params: _vgsl_9721b64f__SimParams;\r
@group(0) @binding(1) var<storage, read> src: array<vec4f>;\r
@group(0) @binding(2) var<storage, read_write> dst: array<vec4f>;\r
@group(0) @binding(3) var<storage, read> titleTargets: array<vec4f>;\r
@group(0) @binding(4) var field: texture_2d<f32>;\r
@group(0) @binding(5) var fieldSamp: sampler;\r
\r
fn _vgsl_9721b64f__pcg(v: u32) -> u32 {\r
  let state = v * 747796405u + 2891336453u;\r
  let word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;\r
  return (word >> 22u) ^ word;\r
}\r
\r
fn _vgsl_9721b64f__hash01(n: u32) -> f32 {\r
  return f32(_vgsl_9721b64f__pcg(n)) / 4294967295.0;\r
}\r
\r
// Each particle owns a jittered grid cell: its "home" when matter crystallizes.\r
fn _vgsl_9721b64f__homeOf(i: u32) -> vec2f {\r
  let cols = params.gridCols;\r
  let col = f32(i % u32(cols));\r
  let row = f32(i / u32(cols));\r
  let jitter = vec2f(_vgsl_9721b64f__hash01(i * 2u + 1u), _vgsl_9721b64f__hash01(i * 2u + 2u)) - vec2f(0.5);\r
  return vec2f(\r
    (col + 0.5 + jitter.x * 0.9) / cols,\r
    (row + 0.5 + jitter.y * 0.9) / params.gridRows,\r
  );\r
}\r
\r
// Where this grain condenses on the wordmark. Targets are sampled from the\r
// actual ink, so only a whisper of jitter is needed to soften them to dust.\r
fn _vgsl_9721b64f__titleTargetOf(i: u32) -> vec2f {\r
  let t = titleTargets[i % u32(max(params.titleCount, 1.0))];\r
  let perp = (_vgsl_9721b64f__hash01(i * 5u + 11u) + _vgsl_9721b64f__hash01(i * 5u + 12u) - 1.0) * 0.005;\r
  let along = (_vgsl_9721b64f__hash01(i * 5u + 13u) - 0.5) * 0.006;\r
  let tangent = vec2f(t.w, -t.z);\r
  let local = t.xy + t.zw * perp + tangent * along;\r
  return params.titleOffset + local * params.titleScale;\r
}\r
\r
// The danced target: the held imprint rotates, breathes and ripples around\r
// its own center, aspect-corrected so circles stay circles. The wordmark's\r
// own idle return (titleMode) keeps the raw target — the name stays put.\r
fn _vgsl_9721b64f__danceTargetOf(i: u32) -> vec2f {\r
  let raw = _vgsl_9721b64f__titleTargetOf(i);\r
  let asp = params.gridCols / max(params.gridRows, 1.0);\r
  let center = vec2f(params.danceCx, params.danceCy);\r
  var p = (raw - center) * vec2f(asp, 1.0);\r
  let r = length(p);\r
  if (r > 1e-5) {\r
    let ang = atan2(p.y, p.x);\r
    let ripple = 1.0 + params.danceWarp * sin(3.0 * ang + params.danceTime);\r
    p = vec2f(\r
      p.x * params.danceCos - p.y * params.danceSin,\r
      p.x * params.danceSin + p.y * params.danceCos,\r
    ) * (params.danceScale * ripple);\r
  }\r
  return p / vec2f(asp, 1.0) + center\r
    + vec2f(params.danceDriftX, params.danceDriftY);\r
}\r
\r
// The simulation lives a little wider than the screen: matter drifts out of\r
// frame, wraps out of frame, and no border is ever perceptible.\r
const _vgsl_9721b64f__MARGIN: f32 = 0.085;\r
\r
fn _vgsl_9721b64f__curlOctave(q: vec2f, tz: f32, e: f32) -> vec2f {\r
  let n1 = _vgsl_535eff53__simplex3d(vec3f(q.x, q.y + e, tz));\r
  let n2 = _vgsl_535eff53__simplex3d(vec3f(q.x, q.y - e, tz));\r
  let n3 = _vgsl_535eff53__simplex3d(vec3f(q.x + e, q.y, tz));\r
  let n4 = _vgsl_535eff53__simplex3d(vec3f(q.x - e, q.y, tz));\r
  return vec2f((n1 - n2), -(n3 - n4)) / (2.0 * e);\r
}\r
\r
// Three drifting octaves of curl noise, aspect-corrected so eddies stay\r
// round. The largest structure is wider than the screen and every octave\r
// slides its own way through space and time — smoke, never a lattice.\r
fn _vgsl_9721b64f__curlNoise(p: vec2f, t: f32, asp: f32) -> vec2f {\r
  let q = vec2f(p.x * asp, p.y);\r
  var sum = _vgsl_9721b64f__curlOctave(q * 0.9 + vec2f(t * 0.020, -t * 0.012), t * 0.10, 0.09) * 0.17;\r
  sum += _vgsl_9721b64f__curlOctave(q * 2.6 + vec2f(-t * 0.035, t * 0.021), t * 0.17, 0.07) * 0.11;\r
  sum += _vgsl_9721b64f__curlOctave(q * 6.8 + vec2f(t * 0.052, t * 0.033), t * 0.26, 0.05) * 0.06;\r
  return sum;\r
}\r
\r
// 0 = living dust, 1 = ash. Falls after ashLevel, releases just before the\r
// wrap so the rebirth at age 0 is seamless (the grain re-brightens in place).\r
fn _vgsl_9721b64f__ashWeight(age: f32) -> f32 {\r
  return smoothstep(params.ashLevel, params.ashLevel + 0.04, age)\r
    * (1.0 - smoothstep(0.965, 1.0, age));\r
}\r
\r
// Fractional material -> the whole material this grain serves. The\r
// fractional part converts a share of the population to the next material,\r
// so any authored value reads as a continuous visual blend. The crossfade\r
// blends its two endpoint materials directly instead (never sweeping\r
// through the ladder in between): matBlend stochastically hands grains\r
// from the A material to the B material.\r
fn _vgsl_9721b64f__matOf(valueA: f32, valueB: f32, i: u32) -> f32 {\r
  let v = select(valueA, valueB, _vgsl_9721b64f__hash01(i * 97u + 3u) < params.matBlend);\r
  let lo = floor(v);\r
  return lo + select(0.0, 1.0, _vgsl_9721b64f__hash01(i * 53u + 17u) < v - lo);\r
}\r
\r
// Fond structure: a gentle spring pulling free dust toward the pattern of\r
// its material. Fumée (0) and encre (2) are formless here — their identity\r
// lives in the render; contours (7) rides the filament field instead.\r
fn _vgsl_9721b64f__fondStructure(mat: f32, pos: vec2f, asp: f32) -> vec2f {\r
  let pa = vec2f(pos.x * asp, pos.y);\r
  if (mat > 0.5 && mat < 1.5) {\r
    // liquide: everything slides slowly down, swaying like falling water\r
    return vec2f(sin(pos.y * 4.5 + params.time * 0.23) * 0.05, 0.16);\r
  } else if (mat > 2.5 && mat < 3.5) {\r
    // points: condense on a rotated dot lattice\r
    let pr = vec2f(pa.x * 0.9659 - pa.y * 0.2588, pa.x * 0.2588 + pa.y * 0.9659) * 26.0;\r
    let d = fract(pr) - vec2f(0.5);\r
    let back = vec2f(-d.x * 0.9659 + d.y * 0.2588, -d.x * 0.2588 - d.y * 0.9659);\r
    return back * 3.2;\r
  } else if (mat > 3.5 && mat < 4.5) {\r
    // dither: a finer, denser lattice — a woven veil of dust\r
    let d = fract(pa * 48.0) - vec2f(0.5);\r
    return -d * 2.6;\r
  } else if (mat > 4.5 && mat < 5.5) {\r
    // lignes: settle on a horizontal raster\r
    let dy = (round(pos.y * 34.0) - pos.y * 34.0) / 34.0;\r
    return vec2f(0.0, dy * 90.0);\r
  } else if (mat > 5.5 && mat < 6.5) {\r
    // moiré: two slightly rotated line systems interfering\r
    let d1f = pa.x * 0.2955 + pa.y * 0.9553;\r
    let d2f = pa.y * 0.9553 - pa.x * 0.2955;\r
    let p1 = (round(d1f * 24.0) - d1f * 24.0) / 24.0;\r
    let p2 = (round(d2f * 24.0) - d2f * 24.0) / 24.0;\r
    let pull = select(\r
      vec2f(0.2955, 0.9553) * p1,\r
      vec2f(-0.2955, 0.9553) * p2,\r
      abs(p2) < abs(p1),\r
    );\r
    return pull * 70.0;\r
  }\r
  return vec2f(0.0);\r
}\r
\r
@compute @workgroup_size(256)\r
fn cs_main(@builtin(global_invocation_id) id: vec3u) {\r
  let i = id.x;\r
  if (f32(i) >= params.count) {\r
    return;\r
  }\r
\r
  var pos = src[i * 2u].xy;\r
  var vel = src[i * 2u].zw;\r
  var heat = src[i * 2u + 1u].x;\r
  var age = src[i * 2u + 1u].y;\r
  var comet = src[i * 2u + 1u].z;\r
  // Signed dt rewinds only the advection; forces, damping and probabilities\r
  // integrate on |dt| so a reversed time stays numerically stable.\r
  let sdt = params.dt;\r
  let dt = abs(params.dt);\r
  let title = params.titleMode;\r
\r
  // Parallax layer: far grains feel the weather less, near ones more.\r
  let layer = f32(i % 3u);\r
  let layerF = mix(1.0, mix(0.55, 1.6, layer * 0.5), params.depthAmount);\r
\r
  // As the word takes hold it quiets the weather: ambient wind, turbulence\r
  // and kicks fade so the strokes can actually set.\r
  let calm = 1.0 - title * title * 0.92;\r
\r
  let f = textureSampleLevel(field, fieldSamp, pos, 0.0);\r
  let flowSpeed = length(f.rg);\r
\r
  // Imprint engagement: target rank can stagger the build (a text\r
  // crystallizes letter by letter, a curve draws itself), and local camera\r
  // motion erases a held shape exactly where a person passes through it.\r
  let rank = f32(i % u32(max(params.titleCount, 1.0))) / max(params.titleCount, 1.0);\r
  let unstag = max(1.0 - params.stagger, 0.05);\r
  let tEff = clamp((title - params.stagger * rank) / unstag, 0.0, 1.0);\r
  let ero = params.imprintShape * smoothstep(0.05, 0.28, f.a);\r
\r
  // ---- corps layer ----------------------------------------------------------\r
  // Continuous portrait: the mirrored camera luminance places the grains\r
  // through the chosen material, evaluated at each grain's home cell — the\r
  // person reads as dust from the first second, never as video. The whole\r
  // block is inert while the presence envelope is 0 (empty room, no camera,\r
  // fond imprint) or while the serrage sits at "poussière libre".\r
  var presW = 0.0;     // corps membership weight\r
  var presLum = 0.0;   // camera light under this grain (bichromie driver)\r
  var presEdge = 0.0;  // silhouette-edge weight (the body reads by its edges)\r
  var corpsMat = 0.0;\r
  // v0.7.1e — the imprint claims its own grains first: they never join the\r
  // corps, so the imprint keeps its budget whoever stands in the frame.\r
  let isImp = _vgsl_9721b64f__hash01(i * 61u + 29u) < params.impShare;\r
  let isCorpsHash = !isImp && _vgsl_9721b64f__hash01(i * 41u + 9u) < params.share;\r
  if (params.presence > 0.003 && params.hold > 0.001 && isCorpsHash) {\r
    corpsMat = _vgsl_9721b64f__matOf(params.bodyMat, params.bodyMatB, i);\r
    let hp = _vgsl_9721b64f__homeOf(i);\r
    let lp = smoothstep(0.06, 0.9, textureSampleLevel(field, fieldSamp, hp, 0.0).b);\r
    let pAsp = params.gridCols / max(params.gridRows, 1.0);\r
    let pa = vec2f(hp.x * pAsp, hp.y);\r
    // Luminance gradient at the home cell: the outline of the body. Every\r
    // material uses it — the edge carries the reading of the silhouette.\r
    let dims = vec2f(textureDimensions(field, 0));\r
    let ex = vec2f(1.0 / dims.x, 0.0);\r
    let ey = vec2f(0.0, 1.0 / dims.y);\r
    let gx = textureSampleLevel(field, fieldSamp, hp + ex, 0.0).b\r
      - textureSampleLevel(field, fieldSamp, hp - ex, 0.0).b;\r
    let gy = textureSampleLevel(field, fieldSamp, hp + ey, 0.0).b\r
      - textureSampleLevel(field, fieldSamp, hp - ey, 0.0).b;\r
    let edge = clamp(length(vec2f(gx, gy)) * 10.0, 0.0, 1.0);\r
    var on = false;\r
    if (corpsMat < 0.5) {\r
      // fumée: stochastic gathering where the light is — loose, smoky\r
      on = _vgsl_9721b64f__hash01(i * 13u + 7u) < lp * 0.92 + edge * 0.3;\r
    } else if (corpsMat < 1.5) {\r
      // liquide: same gathering, the behavior below makes it pour\r
      on = _vgsl_9721b64f__hash01(i * 13u + 7u) < lp * 0.9 + edge * 0.4;\r
    } else if (corpsMat < 2.5) {\r
      // encre: saturated outline, diluted wash inside\r
      on = _vgsl_9721b64f__hash01(i * 13u + 7u) < clamp(edge * 1.6 + lp * 0.30, 0.0, 1.0);\r
    } else if (corpsMat < 3.5) {\r
      // points: rotated dot screen, dot area follows the light\r
      let pr = vec2f(pa.x * 0.9659 - pa.y * 0.2588, pa.x * 0.2588 + pa.y * 0.9659) * 34.0;\r
      on = length(fract(pr) - vec2f(0.5)) < 0.62 * sqrt(lp);\r
    } else if (corpsMat < 4.5) {\r
      // dither ordonné: Bayer 4x4 over the home cells\r
      let col = i % u32(params.gridCols);\r
      let row = i / u32(params.gridCols);\r
      var m = array<f32, 16>(\r
        0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0,\r
        3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0,\r
      );\r
      on = lp > (m[(row % 4u) * 4u + (col % 4u)] + 0.5) / 16.0;\r
    } else if (corpsMat < 5.5) {\r
      // lignes: horizontal raster whose thickness follows the light\r
      on = abs(fract(hp.y * 44.0) - 0.5) * 2.0 < lp * 0.8;\r
    } else if (corpsMat < 6.5) {\r
      // moiré: two slightly rotated line systems interfering\r
      let d1 = pa.x * 0.2955 + pa.y * 0.9553;\r
      let d2 = pa.y * 0.9553 - pa.x * 0.2955;\r
      on = abs(fract(d1 * 30.0) - 0.5) * 2.0 < lp * 0.62\r
        || abs(fract(d2 * 30.0) - 0.5) * 2.0 < lp * 0.62;\r
    } else if (corpsMat < 7.5) {\r
      // contours: the luminance gradient alone draws the outlines\r
      on = _vgsl_9721b64f__hash01(i * 31u + 5u) < clamp(edge * 1.4 + lp * 0.08, 0.0, 1.0);\r
    } else {\r
      // éclats: a dense gathering on the light, the edge slightly favored —\r
      // the portrait must read whole, since each shard is then a colored\r
      // witness of the shove that moved it.\r
      on = _vgsl_9721b64f__hash01(i * 13u + 7u) < clamp(lp * 0.95 + edge * 0.4, 0.0, 1.0);\r
    }\r
    if (on) {\r
      presW = params.presence;\r
      presLum = lp;\r
      presEdge = edge;\r
    }\r
  }\r
  let isFond = presW < 0.001 && !isImp;\r
  let fondM = _vgsl_9721b64f__matOf(params.fondMat, params.fondMatB, i);\r
  // Éclats (8), corps or fond: the shove is a real momentum the grain\r
  // keeps — lighter drag, a looser spring while it flies — so the matter is\r
  // seen DISPLACED along the gesture, not merely repelled then frozen.\r
  let isEclat = (presW > 0.001 && corpsMat > 7.5) || (isFond && fondM > 7.5);\r
  let eclatW = select(0.0, 1.0, isEclat);\r
  // Two tempos: while someone is there the fond breathes at 0.6x — the\r
  // world steps back — while the corps answers instantly.\r
  let tempo = select(1.0, mix(1.0, 0.6, params.presence), isFond);\r
\r
  // ---- life cycle ----------------------------------------------------------\r
  // Aging, with a per-particle tempo so the population never pulses in sync.\r
  age = fract(age + dt * params.lifeRate * (0.7 + 0.6 * _vgsl_9721b64f__hash01(i * 9u + 3u)));\r
  heat *= exp(-dt * 0.85);\r
\r
  var ash = _vgsl_9721b64f__ashWeight(age);\r
\r
  // Strong transient: a sparse scatter of living grains is reborn as embers.\r
  // Brief and localized, never a wash — and never the sleeping ash bed,\r
  // which only vigorous camera motion may stir.\r
  let strong = clamp((params.transient - 0.55) * 2.2, 0.0, 1.0);\r
  if (strong > 0.0 && params.ember > 0.0 && ash < 0.5) {\r
    let salt = _vgsl_9721b64f__pcg(u32(params.time * 83.0));\r
    if (_vgsl_9721b64f__hash01(i * 17u + salt) < strong * params.ember * dt * 0.9) {\r
      heat = 1.0;\r
      age = 0.0;\r
    }\r
  }\r
\r
  // Vigorous camera motion stirs the local ash bed; a few grains re-ignite.\r
  if (ash > 0.5 && f.a > 0.18) {\r
    let salt = _vgsl_9721b64f__pcg(u32(params.time * 71.0) + 917u);\r
    if (_vgsl_9721b64f__hash01(i * 23u + salt) < f.a * dt * 5.0) {\r
      age = _vgsl_9721b64f__hash01(i * 23u + salt + 1u) * 0.1;\r
      if (_vgsl_9721b64f__hash01(i * 23u + salt + 2u) < 0.18) {\r
        heat = max(heat, 0.7 + 0.3 * _vgsl_9721b64f__hash01(i * 23u + salt + 3u));\r
      }\r
      vel += f.rg * 0.3;\r
      ash = 0.0;\r
    }\r
  }\r
\r
  // A very fast gesture tears a few grains off as hot comets.\r
  if (comet < 0.05 && f.a > 0.5 && flowSpeed > 0.35 && params.cometGain > 0.0) {\r
    let salt = _vgsl_9721b64f__pcg(u32(params.time * 57.0) + 331u);\r
    if (_vgsl_9721b64f__hash01(i * 29u + salt) < params.cometGain * f.a * dt * 1.2) {\r
      comet = 1.0;\r
      heat = max(heat, 0.9);\r
      age = 0.0;\r
      vel += f.rg / max(flowSpeed, 1e-4) * (0.45 + 0.35 * _vgsl_9721b64f__hash01(i * 29u + salt + 2u));\r
    }\r
  }\r
  comet *= exp(-dt * 0.75);\r
  let flight = clamp(comet * 4.0, 0.0, 1.0); // free-flight factor\r
\r
  // ---- forces --------------------------------------------------------------\r
  // Wind as entrainment: dust in air feels a drag toward the local wind\r
  // velocity, so a strong current takes the grains with it — following with\r
  // a slight lag — while a faint drift barely tugs. Bass adds pressure. Ash\r
  // is heavy and barely feels it, unless the motion energy churns the bed.\r
  let windDir = 1.0 - params.chaosAspire * 3.5;\r
  let ashWind = 1.0 - ash * 0.75 * (1.0 - min(f.a * 2.5, 1.0));\r
  let wind = f.rg * 1.6 * windDir;\r
  let windReact = select(1.0, params.fondReact, isFond);\r
  let couple = params.force * (0.6 + params.bass * 1.6) * calm * ashWind\r
    * min(flowSpeed * 6.0, 1.0) * 2.5 * layerF * tempo * windReact;\r
  var acc = (wind - vel) * couple;\r
  acc += (vec2f(0.5) - pos) * params.chaosAspire * 1.8;\r
\r
  let cym = params.cymatic * calm * (1.0 - ash) * (1.0 - flight);\r
\r
  // How much the scene is at rest: no sound, no camera motion, no word, no\r
  // held tone. Only then does the filament field take the matter over.\r
  let act = clamp(\r
    params.bass * 1.1 + params.treble * 0.9 + params.transient * 1.6\r
      + flowSpeed * 2.5 + f.a * 2.0 + params.chaosBurst,\r
    0.0, 1.0\r
  );\r
  let cRaw = params.crystal * (1.0 - title);\r
  let c = clamp((cRaw - params.stagger * rank) / unstag, 0.0, 1.0);\r
  let c2 = c * c;\r
  let restness = (1.0 - act) * calm * (1.0 - c2) * (1.0 - min(cym, 1.0));\r
\r
  // Treble feeds fine turbulence; the chaos burst multiplies it hard. Rest\r
  // and a held tone both quiet it so structure can emerge from the fur.\r
  // A held corps grain sheds most turbulence — except the fumée, which\r
  // keeps swirling inside the silhouette; the fond only slows its tempo.\r
  let matTurbCut = select(0.85, 0.35, corpsMat < 0.5);\r
  let turb = params.turbulence * (0.35 + params.treble * 2.0)\r
    * (1.0 + params.chaosBurst * 5.0) * calm\r
    * (1.0 - restness * 0.6) * (1.0 - min(cym, 1.0) * 0.75)\r
    * (1.0 - presW * matTurbCut) * tempo;\r
  acc += _vgsl_9721b64f__curlNoise(pos, params.time, params.gridCols / max(params.gridRows, 1.0)) * turb * layerF;\r
\r
  // Resting filaments: condense on the zero level-set of a slow drifting\r
  // noise (iron filings on a wandering magnet) and slide gently along it.\r
  // The contours fond material rides the same field even while the room\r
  // plays, so its free dust always keeps that streaked, combed look.\r
  let fondContours = select(0.0, 0.65, isFond && fondM > 6.5 && fondM < 7.5);\r
  let rest = (params.filament * restness + fondContours * calm * (1.0 - c2))\r
    * (1.0 - flight) * (1.0 - presW) * (1.0 + params.mid * 0.8);\r
  if (rest > 0.003) {\r
    let asp = params.gridCols / max(params.gridRows, 1.0);\r
    let q = vec2f(pos.x * asp, pos.y) * 2.3\r
      + vec2f(params.time * 0.011, -params.time * 0.007);\r
    let tz = params.time * 0.035;\r
    let e = 0.05;\r
    let n0 = _vgsl_535eff53__simplex3d(vec3f(q.x, q.y, tz));\r
    let gx = _vgsl_535eff53__simplex3d(vec3f(q.x + e, q.y, tz)) - _vgsl_535eff53__simplex3d(vec3f(q.x - e, q.y, tz));\r
    let gy = _vgsl_535eff53__simplex3d(vec3f(q.x, q.y + e, tz)) - _vgsl_535eff53__simplex3d(vec3f(q.x, q.y - e, tz));\r
    let grad = vec2f(gx, gy) / (2.0 * e);\r
    let gl = sqrt(dot(grad, grad) + 0.05);\r
    acc += (-n0 * grad * 3.2 + vec2f(grad.y, -grad.x) * 0.5) / gl * rest;\r
  }\r
\r
  // Fond structure: free dust condenses gently toward the pattern of its\r
  // material (raster, lattice, moiré, falling water). Quieted by the word,\r
  // a forming crystal or a held tone, like every other resting force.\r
  // The mids gather: presence in the music pulls the matter onto its\r
  // structures — cohesion you can see when a voice or a lead enters.\r
  if (isFond && fondM > 0.5 && fondM < 6.5) {\r
    let asp = params.gridCols / max(params.gridRows, 1.0);\r
    acc += _vgsl_9721b64f__fondStructure(fondM, pos, asp) * calm * (1.0 - c2) * (1.0 - tEff)\r
      * (1.0 - min(cym, 1.0)) * (1.0 - flight) * 0.8 * (1.0 + params.mid * 1.2);\r
  }\r
\r
  // v0.7.1d — the shockwave: every strong accent rings a wave out of the\r
  // imprint's center; the dust is thrown along the expanding front and\r
  // settles behind it. Bold on purpose: a snare should be seen.\r
  if (params.shockAmp > 0.003) {\r
    let aspS = params.gridCols / max(params.gridRows, 1.0);\r
    let dv = (pos - vec2f(params.danceCx, params.danceCy)) * vec2f(aspS, 1.0);\r
    let rS = length(dv);\r
    if (rS > 1e-4) {\r
      let band = exp(-pow((rS - params.shockR) * 7.0, 2.0));\r
      acc += dv / rS * band * params.shockAmp * calm * (1.0 - ash * 0.5) * 3.2;\r
    }\r
  }\r
\r
  // Fond eviction + obstacle: the world steps aside around the body. Free\r
  // dust caught on the silhouette is pushed toward the dark, leaving a\r
  // shadow margin that draws the person in negative — and the poussée makes\r
  // the lit body a real obstacle, squeezing harder the grains it covers so\r
  // even a still body keeps its clearing.\r
  let evict = params.margin * 1.6 + params.push * 2.4;\r
  if (isFond && params.presence > 0.003 && evict > 0.001) {\r
    let lpP = smoothstep(0.05, 0.75, f.b);\r
    if (lpP > 0.02) {\r
      let dims = vec2f(textureDimensions(field, 0));\r
      let ex = vec2f(1.0 / dims.x, 0.0);\r
      let ey = vec2f(0.0, 1.0 / dims.y);\r
      let gx = textureSampleLevel(field, fieldSamp, pos + ex, 0.0).b\r
        - textureSampleLevel(field, fieldSamp, pos - ex, 0.0).b;\r
      let gy = textureSampleLevel(field, fieldSamp, pos + ey, 0.0).b\r
        - textureSampleLevel(field, fieldSamp, pos - ey, 0.0).b;\r
      let g = vec2f(gx, gy);\r
      let gl = length(g);\r
      if (gl > 1e-4) {\r
        // Push down the luminance gradient — out of the light, into shadow.\r
        acc += -g / gl * lpP * params.presence * evict;\r
      }\r
    }\r
  }\r
\r
  // Poussée: where a limb writes motion energy the dust takes a real\r
  // momentum kick along the gesture — beyond the wind's entrainment, so it\r
  // flies ahead of the arm, piles up at the front and rolls off in a wake\r
  // behind. The corps yields a third as much: the portrait bends under the\r
  // shove without dissolving (the élastique does the rest).\r
  if (params.push > 0.001 && params.presence > 0.003 && flight < 0.5) {\r
    let hit = smoothstep(0.02, 0.22, f.a);\r
    if (hit > 0.001) {\r
      // Éclats corps grains take a bigger share of the kick than the other\r
      // materials (0.5 against 0.35), never the fond's whole: measured, the\r
      // full kick on a merely swaying body flings the shards for good and the\r
      // silhouette never forms (v0.7.2b). Their speed is capped below too.\r
      let pw = select(select(0.35, 0.5, isEclat), 1.0, isFond);\r
      acc += f.rg * (hit * params.push * pw * params.presence * 26.0);\r
    }\r
  }\r
\r
  // The resting gust: everything bends the same way, then it dies down.\r
  acc += params.gust * calm * (1.0 - ash * 0.7) * layerF * tempo;\r
\r
  // Cymatics: a dominant sustained tone aligns the dust on the nodal lines\r
  // of a Chladni figure; the pattern follows the detected pitch.\r
  if (cym > 0.003) {\r
    let pi = 3.14159265;\r
    let m = params.cymMN.x;\r
    let n = params.cymMN.y;\r
    let px = pos.x * pi;\r
    let py = pos.y * pi;\r
    let amp = cos(n * px) * cos(m * py) - cos(m * px) * cos(n * py);\r
    let gA = vec2f(\r
      (-n * sin(n * px) * cos(m * py) + m * sin(m * px) * cos(n * py)) * pi,\r
      (-m * cos(n * px) * sin(m * py) + n * cos(m * px) * sin(n * py)) * pi,\r
    );\r
    acc += -amp * gA / (length(gA) + 1.5) * cym * 3.0;\r
  }\r
\r
  // Audio transients, the chaos burst and the melting word all shatter\r
  // outward — the dissolve kick re-seeds entropy so the released cluster\r
  // mixes back into dust instead of shearing into laminae.\r
  let kick = ((params.transient + params.chaosBurst * 0.8) * calm + params.dissolve)\r
    * (1.0 - ash * 0.6);\r
  if (kick > 0.001) {\r
    let a = _vgsl_9721b64f__hash01(i * 3u + u32(params.time * 997.0)) * 6.2831853;\r
    acc += vec2f(cos(a), sin(a)) * kick * 1.4;\r
  }\r
\r
  // Ash sediments toward the peripheral bed. The bed itself straddles the\r
  // screen edge — mostly out of frame — so it never draws a visible border.\r
  if (ash > 0.001 && params.sediment > 0.001) {\r
    let edgeDist = min(min(pos.x, 1.0 - pos.x), min(pos.y, 1.0 - pos.y));\r
    let fromCenter = pos - vec2f(0.5);\r
    let l = length(fromCenter);\r
    if (l > 1e-4) {\r
      acc += fromCenter / l * smoothstep(-0.05, 0.28, edgeDist) * ash * params.sediment;\r
    }\r
  }\r
\r
  // Crystallization: silence pulls each grain slowly to the selected\r
  // imprint — or, in camera mode, to its home cell showing the frozen\r
  // luminance image. A body walking through the form frees it locally.\r
  let hold = 1.0 - ero;\r
  // v0.7.1e — only the imprint's own grains answer the imprint spring; the\r
  // rest of the dust stays free. The imprint mode says where a grain may\r
  // set: a free grain engages anywhere, a hollow-bound one only inside the\r
  // body's light — with nobody in the frame the hollow rule relaxes. The\r
  // camera-gelée imprint keeps the historical full-dust behavior.\r
  var impGate = 0.0;\r
  if (params.imprintShape < 0.5) {\r
    impGate = 1.0 - presW;\r
  } else if (isImp) {\r
    let free = select(0.0, 1.0, _vgsl_9721b64f__hash01(i * 67u + 31u) < params.impFree);\r
    let hollow = smoothstep(0.08, 0.45, f.b);\r
    impGate = mix(mix(1.0, hollow, params.presence), 1.0, free);\r
  }\r
  let cHold = c2 * hold * impGate;\r
  let ctarget = select(_vgsl_9721b64f__homeOf(i), _vgsl_9721b64f__danceTargetOf(i), params.imprintShape > 0.5);\r
  acc += (ctarget - pos) * cHold * 14.0;\r
  let t2 = tEff * tEff;\r
  // v0.7.1g — the intro wordmark parts under the pointer like ash under a\r
  // hand: a radial shove around the touch, the word's grip yields there and\r
  // the grains flow back once the hand moves on. v0.7.2 — the same hand\r
  // works on the whole screen in live: the gate is the title OR the live\r
  // matter, so the gesture never dies while the word dissolves.\r
  var touchYield = 0.0;\r
  if (params.touch.z > 0.001) {\r
    let aspT = params.gridCols / max(params.gridRows, 1.0);\r
    let dvT = (pos - params.touch.xy) * vec2f(aspT, 1.0);\r
    let dT2 = dot(dvT, dvT);\r
    let prox = exp(-dT2 / 0.0035);\r
    touchYield = prox * params.touch.z * max(title, 1.0 - title);\r
    if (dT2 > 1e-8) {\r
      acc += dvT * inverseSqrt(dT2) * touchYield * 3.0;\r
    }\r
  }\r
  if (tEff > 0.001) {\r
    acc += (_vgsl_9721b64f__titleTargetOf(i) - pos) * t2 * 30.0 * hold * (1.0 - touchYield * 0.92);\r
  }\r
\r
  // Corps spring: the portrait gathers on the body. A moving limb writes\r
  // motion energy, the portrait yields there — the élastique says how far —\r
  // and the freed grains scatter around the gesture before coming back.\r
  // Each material grips its own way: fumée is aspirated loosely and keeps\r
  // swirling, liquide is held sideways but pours, encre pins its outline\r
  // hard and lets the wash inside breathe, the screens hold everything.\r
  var presDrag = 0.0;\r
  if (presW > 0.001) {\r
    let ph = params.hold;\r
    let give = smoothstep(0.06, 0.30, f.a) * clamp(params.elastic, 0.0, 1.0);\r
    var stiff = 1.0;\r
    if (corpsMat < 0.5) {\r
      stiff = 0.4; // fumée\r
    } else if (corpsMat < 1.5) {\r
      stiff = 0.75; // liquide\r
    } else if (corpsMat < 2.5) {\r
      stiff = mix(0.3, 1.5, smoothstep(0.1, 0.6, presEdge)); // encre\r
    } else if (corpsMat > 7.5) {\r
      stiff = 0.5; // éclats: sprung like the smoke, the shove is the excursion\r
    }\r
    // Éclats: the spring is never relaxed. Measured (v0.7.2b): a spring let\r
    // go while the shard is fast makes a limit cycle — the grain arrives at\r
    // terminal speed, overshoots, is let go again — and the body never forms\r
    // (colored smoke over the whole frame, no silhouette). The momentum a\r
    // shard keeps is a lighter damping while it flies away, below.\r
    let pull = presW * ph * stiff * (1.0 - give) * (1.0 - flight);\r
    acc += (_vgsl_9721b64f__homeOf(i) - pos) * pull * (10.0 + 30.0 * ph);\r
    presDrag = pull * (4.0 + 22.0 * ph);\r
    if (corpsMat > 0.5 && corpsMat < 1.5) {\r
      // liquide: gravity pours it down the body, sideways motion is damped\r
      acc += vec2f(-vel.x * 5.0, 0.5) * presW;\r
    }\r
  }\r
\r
  // Lighter damping for a shard while it flies AWAY from its cell (corps),\r
  // or always (fond); the return keeps the full damping so it settles.\r
  let eclatFly = eclatW * select(1.0, step(0.0, -dot(vel, _vgsl_9721b64f__homeOf(i) - pos)), presW > 0.001);\r
  vel += acc * dt;\r
  // Viscosity damps motion; ash, a forming crystal, a held tone or the word\r
  // damp it much harder. Comets fly nearly free.\r
  let drag = params.viscosity * (1.0 - flight * 0.85) * (1.0 - restness * 0.45)\r
    * (1.0 - eclatFly * 0.2)\r
    + ash * 4.0 + min(cym, 1.0) * 4.0 + cHold * 22.0\r
    + t2 * 26.0 * hold * (1.0 - touchYield * 0.8) + presDrag * (1.0 - eclatFly * 0.25);\r
  vel *= exp(-dt * drag);\r
  // A corps shard never crosses the frame: its excursion is bounded so the\r
  // spring always brings it back to the body (v0.7.2b, measured).\r
  let maxSpeed = (0.9 + flight * 0.9) * (1.0 - eclatW * presW * 0.5);\r
  let speed = length(vel);\r
  if (speed > maxSpeed) {\r
    vel *= maxSpeed / speed;\r
  }\r
\r
  pos += vel * sdt * tempo;\r
  // Wrap over the extended domain, so leaving and re-entering both happen\r
  // out of frame — unless the word holds the matter. A comet that flies out\r
  // lands as fresh ash where it re-enters.\r
  if (title < 0.5) {\r
    if (any(pos < vec2f(-_vgsl_9721b64f__MARGIN)) || any(pos > vec2f(1.0 + _vgsl_9721b64f__MARGIN))) {\r
      if (comet > 0.05) {\r
        comet = 0.0;\r
        heat = 0.0;\r
        age = clamp(params.ashLevel + 0.02, 0.0, 0.95);\r
        vel *= 0.2;\r
      }\r
      let span = 1.0 + 2.0 * _vgsl_9721b64f__MARGIN;\r
      pos = fract((pos + vec2f(_vgsl_9721b64f__MARGIN)) / span) * span - vec2f(_vgsl_9721b64f__MARGIN);\r
    }\r
  } else {\r
    pos = clamp(pos, vec2f(-0.05), vec2f(1.05));\r
  }\r
\r
  dst[i * 2u] = vec4f(pos, vel);\r
  // Spare channel: 0 for fond grains, else the corps packing — 1 + light\r
  // (0..255) + edge (0..255)*256, both exact in f32 — so the render pass\r
  // can light the portrait and draw the body by its edges.\r
  var pack = 0.0;\r
  if (presW > 0.001) {\r
    pack = 1.0 + floor(presLum * 255.0) + floor(presEdge * 255.0) * 256.0;\r
  } else if (isImp && params.imprintShape > 0.5 && cHold > 0.003) {\r
    // Imprint grains mark themselves negative, engagement in the value: the\r
    // render lights the layer on its own budget, never dimmed by presence.\r
    pack = -(1.0 + clamp(cHold, 0.0, 1.0));\r
  }\r
  dst[i * 2u + 1u] = vec4f(heat, age, comet, pack);\r
}

// vgsl-module: node_modules\\@vgpu\\wgsl-std\\src\\noise\\simplex\\index.wgsl
// Simplex noise on the skewed simplicial lattice (Perlin 2001; Gustavson, "Simplex noise
// demystified"), re-derived on this package's integer pcg hashes -- no code copied, no permutation
// table, no period-289 float hash, and no \`sqrt\`/trig anywhere in the core (see
// ../internal/gradient.wgsl for the determinism contract this module inherits).
//
// Range is a *proof*, not an observation: the kernel sum is bounded by its measured supremum
// (0.0100802047 for 2D, 0.0130071572 for 3D) and the normalizers below sit just under 1/sup, so
// abs(simplex2d(p)) <= 0.98786 and abs(simplex3d(p)) <= 0.98854 for every finite input. Do not
// replace them with the folkloric webgl-noise scale factors, which exceed 1 and force consumers to
// clamp. sigma is ~0.533 (2D) / ~0.388 (3D): ~1.7x Perlin's, with ~2.5x the slope, so
// \`simplex3d(p)\` is a higher-frequency field than \`perlin3d(p)\` -- scale \`p\` by ~0.4-0.5 when
// migrating (see index.docs.md).
        

// Skew/unskew constants, spelled as precomputed decimal literals because \`sqrt\` is banned in the
// core: its accuracy is implementation-defined, which would make the goldens driver-dependent.
      // (sqrt(3) - 1) / 2
      // (3 - sqrt(3)) / 6
 // 2 * simplexG2
const _vgsl_535eff53__simplexF3: f32 = 0.3333333333333333;       // 1 / 3
const _vgsl_535eff53__simplexG3: f32 = 0.16666666666666666;      // 1 / 6
const _vgsl_535eff53__simplexG3Twice: f32 = 0.3333333333333333;  // 2 * simplexG3
const _vgsl_535eff53__simplexG3Thrice: f32 = 0.5;                // 3 * simplexG3

// Kernel radius^2 is 0.5, NOT the widespread 0.6 (Gustavson/webgl-noise canonical value):
// 0.6 measurably produces C0 cracks (max |dv| ~4.6e-5 to 9.5e-5 vs ~2.9e-8 to 4.8e-8 at 0.5,
// i.e. ~1000x worse) because its support radius (0.775) exceeds the 4-corner traversal's
// reach. See \`simplexCrackDetector\` in tests/simplex.test.ts -- do not "fix" this back to 0.6.
//
// Why 0.5 is exactly right rather than merely smaller: on the face where the corner ranking flips,
// the corner the traversal drops sits at squared distance >= 0.5 from the sample, with equality at
// the tightest point (2D: d = (simplexG2 - 0.5, 0.5), |d|^2 = 0.5 exactly). At radius^2 = 0.5 that
// dropped corner therefore contributes exactly 0 with a vanishing first and second derivative
// (t^4), so the field stays C2 across every simplex face. At 0.6 the same corner still carries
// t = 0.1, and dropping it is a discontinuity.


fn _vgsl_535eff53__simplexKernel3(cell: vec3i, d: vec3f) -> f32 {
  let t = 0.5 - dot(d, d);
  if (t <= 0.0) { return 0.0; }
  let t2 = t * t;
  return t2 * t2 * _vgsl_6ee79f84__gradDot3(_vgsl_6ee79f84__gradIndex3(cell), d);
}

// 2D simplex: 3 corners of a triangle in the sheared lattice. \`vec2i(base)\` (never
// \`vec2i(position)\`) keeps negative coordinates correct, and there is no float \`mod\` anywhere --
// WGSL's \`%\` truncates toward the dividend, unlike GLSL's \`mod\`, which is how ported noise code
// silently breaks for p < 0.


// 3D simplex: 4 corners of a tetrahedron, i.e. half the 8 corners perlin3d needs (4 pcg3d hashes
// against Perlin's 8).
fn _vgsl_535eff53__simplex3d(position: vec3f) -> f32 {
  let skew = (position.x + position.y + position.z) * _vgsl_535eff53__simplexF3;
  let base = floor(position + vec3f(skew));
  let cell = vec3i(base);
  let unskew = (base.x + base.y + base.z) * _vgsl_535eff53__simplexG3;
  let d0 = position - (base - vec3f(unskew));

  // Traversal order = ranking of d0's components (the classic error-prone step). The six branches
  // are the six orderings of (x, y, z): \`o1\` steps along the largest component and \`o2\` adds the
  // second largest, so the pair encodes *which two* of the four tetrahedron corners are visited in
  // the middle. Do not "simplify" this into arithmetic on comparisons -- every collapsed variant
  // swaps a corner for at least one ordering, which the goldens and the crack detector catch but a
  // statistical test would not.
  var o1 = vec3f(0.0);
  var o2 = vec3f(0.0);
  if (d0.x >= d0.y) {
    if (d0.y >= d0.z)      { o1 = vec3f(1.0, 0.0, 0.0); o2 = vec3f(1.0, 1.0, 0.0); } // x >= y >= z
    else if (d0.x >= d0.z) { o1 = vec3f(1.0, 0.0, 0.0); o2 = vec3f(1.0, 0.0, 1.0); } // x >= z > y
    else                   { o1 = vec3f(0.0, 0.0, 1.0); o2 = vec3f(1.0, 0.0, 1.0); } // z > x >= y
  } else {
    if (d0.y < d0.z)       { o1 = vec3f(0.0, 0.0, 1.0); o2 = vec3f(0.0, 1.0, 1.0); } // z > y > x
    else if (d0.x < d0.z)  { o1 = vec3f(0.0, 1.0, 0.0); o2 = vec3f(0.0, 1.0, 1.0); } // y >= z > x
    else                   { o1 = vec3f(0.0, 1.0, 0.0); o2 = vec3f(1.0, 1.0, 0.0); } // y > x >= z
  }

  let d1 = d0 - o1 + vec3f(_vgsl_535eff53__simplexG3);
  let d2 = d0 - o2 + vec3f(_vgsl_535eff53__simplexG3Twice);
  let d3 = d0 - vec3f(1.0) + vec3f(_vgsl_535eff53__simplexG3Thrice);
  var total = _vgsl_535eff53__simplexKernel3(cell, d0);
  total = total + _vgsl_535eff53__simplexKernel3(cell + vec3i(o1), d1);
  total = total + _vgsl_535eff53__simplexKernel3(cell + vec3i(o2), d2);
  total = total + _vgsl_535eff53__simplexKernel3(cell + vec3i(1, 1, 1), d3);
  // raw sup = 0.0130071572, so 76.0 < 1/sup: abs(value) <= 0.98854, never clipped.
  return 76.0 * total;
}

// Amplitude-normalized FBM: dividing by the sum of the amplitudes is what makes the (-1, 1)
// guarantee survive octaves (abs(sum) <= weight by construction, and weight >= 1 so the division is
// always safe). \`octaves\` is clamped to [1, 16] because an unbounded dynamic loop count is a
// GPU-hang risk, and \`gain\` to [0, 1] because a negative gain would break weight = sum of |a| and
// with it the range proof. Both clamps are silent and documented. Free invariant:
// \`fbmSimplex2d(p, 1, lacunarity, gain)\` is exactly \`simplex2d(p)\`.




// vgsl-module: node_modules\\@vgpu\\wgsl-std\\src\\noise\\internal\\gradient.wgsl
// Shared, table-free gradient core for the gradient-noise families (perlin/, simplex/).
//
// Private module: it is intentionally absent from this package's \`package.json\` exports, so the
// only way in is a relative import from a sibling noise module
// (\`import { gradDot3 } from "../internal/gradient.wgsl";\`). The declarations still carry \`export\`
// because the resolver keys its import graph off that literal token
// (packages/wgsl/src/runtime/parser.ts) -- \`export\` here means "importable by a relative sibling",
// not "public API".
//
// Determinism contract (locked by tests/noise-gradient.test.ts):
//   * no \`array<...>\` anywhere: permutation/gradient tables cost shader text in every consumer and
//     backends expand or spill them anyway, buying nothing over a few \`select\`s.
//   * no \`sin\`/\`cos\`/\`sqrt\`/\`inverseSqrt\`/\`pow\` anywhere: their accuracy is implementation-defined
//     (WGSL allows several ulp), so an angle-based gradient would drift per driver and make golden
//     tests flaky. Everything below is \`+ - * select\` plus the exactly specified u32 hash ops, so
//     *which* gradient a cell gets is bit-identical on every backend.
//
// References (algorithms, no code copied): Perlin 2002 "Improving Noise" (quintic fade, 12
// cube-edge gradients), Perlin 2001 / Gustavson "Simplex noise demystified".
      

// 1 / sqrt(2), spelled as a literal because \`sqrt\` is banned above.


// Gradient selector: pcg2d/pcg3d over the bit pattern of the integer cell (same idiom as
// voronoi2d/voronoi3d), giving a 2^32-cell period instead of the folklore period-289 float hash.


// 12 gradients out of 32 bits: bias is 4/2^32 ~= 1e-9.
fn _vgsl_6ee79f84__gradIndex3(cell: vec3i) -> u32 { return _vgsl_6ea3753c__pcg3d(bitcast<vec3u>(cell)).x % 12u; }

// 8 unit gradients. index 0..3 -> (1,0) (-1,0) (0,1) (0,-1);  4..7 -> (+-1,+-1)/sqrt(2).
// Unit length keeps the 2D field's amplitude bound closed-form (raw sup |perlin2d| = 1/sqrt(2)).


// Perlin's 12 cube-edge gradients (+-1,+-1,0) (+-1,0,+-1) (0,+-1,+-1), length sqrt(2): the dot
// product costs one add plus two negations, no multiplies.
// index/4 selects the component pair: 0 -> (x,y), 1 -> (x,z), 2 -> (y,z); bits 0/1 are the signs.
fn _vgsl_6ee79f84__gradDot3(index: u32, d: vec3f) -> f32 {
  let pair = index / 4u;
  let a = select(d.x, d.y, pair == 2u);
  let b = select(select(d.y, d.z, pair == 1u), d.z, pair == 2u);
  let sa = select(a, -a, (index & 1u) != 0u);
  let sb = select(b, -b, (index & 2u) != 0u);
  return sa + sb;
}

// Quintic fade 6t^5 - 15t^4 + 10t^3 (Perlin 2002): zero first *and* second derivative at the cell
// boundaries, so lattice seams stay invisible in derivatives (normals) too.



// vgsl-module: node_modules\\@vgpu\\wgsl-std\\src\\hash\\index.wgsl
// Wellons lowbias32: https://github.com/skeeto/hash-prospector




fn _vgsl_6ea3753c__pcg3d(value: vec3u) -> vec3u {
  var hashed = value * 1664525u + 1013904223u;
  hashed.x = hashed.x + hashed.y * hashed.z;
  hashed.y = hashed.y + hashed.z * hashed.x;
  hashed.z = hashed.z + hashed.x * hashed.y;
  hashed = hashed ^ (hashed >> vec3u(16u));
  hashed.x = hashed.x + hashed.y * hashed.z;
  hashed.y = hashed.y + hashed.z * hashed.x;
  hashed.z = hashed.z + hashed.x * hashed.y;
  hashed = hashed ^ (hashed >> vec3u(16u));
  return hashed;
}








`},Kn=192,Yn=108,qt="rgba16float",r0=256,i0=32,pi=1e6,ms={force:1.2,viscosity:2.2,turbulence:.55,pointSize:1.55,baseAlpha:.11,trailDecay:.9,exposure:1.6,fringeTint:.5,mirror:1,count:4e5,emberGain:1,cymGain:1,gustStrength:1,filament:1,ashShare:.15,lifeSeconds:45,sediment:.6,cometGain:1,gestureGain:1,push:1,rawCam:0,soundFx:1.4,balance:.5,impMode:2,impX:0,impY:0,impRot:0,impScale:1,compZoom:1,compRot:0,compBright:1,compHue:0,contrast:0,colorDriver:0,blendMode:0,halo:0,paperGrain:0,depthAmount:0,focusLayer:1,dofBlur:0,symMode:0,symN:6,timeScale:1,strobe:0,memoryGain:0,memorySeconds:12,ghost:0,bodyMat:0,fondMat:0,eclatsHue:1,bodyMatA:0,bodyMatB:0,fondMatA:0,fondMatB:0,matBlend:0,presenceShare:.7,presenceSize:1.5,presenceHold:.6,elastic:.5,fondVisible:.35,bodyMargin:1,presenceTrail:2.5,voiceEase:.6,fondReact:1,corpsNet:.4,bgLearn:1},Zo=.08,a0=32;function ec(t){const e=new Float32Array(t*8);for(let n=0;n<t;n++)e[n*8]=Math.random(),e[n*8+1]=Math.random(),e[n*8+5]=Math.random();return e}function Xn(t){const e=t&32768?-1:1,n=t>>10&31,r=t&1023;return n===0?e*r*2**-24:n===31?r?Number.NaN:e*(1/0):e*(1+r/1024)*2**(n-15)}async function s0(t,e){const n=await jg(),r=mp(n,t,{dpr:[1,1.5]}),i=bg(n),a=Ap(n,{minFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}),o=[Kn,Yn],c=[Vt(n,{size:o,format:qt,label:"cinerae-luma-a"}),Vt(n,{size:o,format:qt,label:"cinerae-luma-b"})],l=[Vt(n,{size:o,format:qt,label:"cinerae-field-a"}),Vt(n,{size:o,format:qt,label:"cinerae-field-b"})];let d=0,u=0;const f=ne=>Vt(n,{size:[Math.max(1,r.size[0]),Math.max(1,r.size[1])],format:qt,label:`cinerae-trail-${ne}`});let g=[f("a"),f("b")],v=0;const M=Hn(n,Qg,{label:"cinerae-luma"}),k=Hn(n,Jg,{label:"cinerae-flow"}),m=Hn(n,Hg,{label:"cinerae-bggain"}),S=Hn(n,Yg,{label:"cinerae-bgmask"}),C=Hn(n,Kg,{label:"cinerae-bglearn"}),G=[Vt(n,{size:o,format:qt,label:"cinerae-bg-a"}),Vt(n,{size:o,format:qt,label:"cinerae-bg-b"})],L=[Vt(n,{size:o,format:qt,label:"cinerae-mask-a"}),Vt(n,{size:o,format:qt,label:"cinerae-mask-b"})],D=Vt(n,{size:[1,1],format:qt,label:"cinerae-bggain"});let T=0,O=!1,y=ms.mirror;const E=Hn(n,Xg,{label:"cinerae-fade"}),A=Hn(n,t0,{label:"cinerae-present"}),R=yg(n,n0,{label:"cinerae-simulate"}),j=Hn(n,Zg,{label:"cinerae-memory"}),Z=[Vt(n,{size:o,format:qt,label:"cinerae-mem-a"}),Vt(n,{size:o,format:qt,label:"cinerae-mem-b"})];let ee=0;const ue=Bg(n,cc*16,"read");let q=e,Ne="shape";ue.write(e.data);const z={...ms},be=qd(),H={bass:0,lowMid:0,mid:0,treble:0,transient:0,shockR:0,shockAmp:0,flash:0,reactivity:1,crystal:0,titleMode:0,chaosAspire:0,chaosBurst:0,dissolve:0,touchX:0,touchY:0,touchStrength:0,gustX:0,gustY:0,cymatic:0,cymM:1,cymN:2,windGain:1,memoryClear:0,presence:0,welcome:0,voice:0,hand:0,danceCos:1,danceSin:0,danceScale:1,danceWarp:0,danceTime:0,danceDriftX:0,danceDriftY:0,symSpin:0,bgReset:1,still:0};let Re,mt,dt=!1,pt=0;const Qt=n.device.createTexture({size:[1,1],format:"rgba8unorm",usage:["texture_binding","copy_dst"],label:"cinerae-cam-dummy"}),Be=zg(n,pi*i0),rt=ec(pi);Be.read.write(rt),Be.write.write(rt);const It=Dp(n,{shader:e0,vertices:6,instances:pi,blend:{color:{src:"one",dst:"one"},alpha:{src:"one",dst:"one"}},label:"cinerae-particles"});let xt=0,gt=Math.exp(-1/60/Zo),Dt=0,bt=!1,Rt;const Zt=r.onResize(()=>{if(bt)return;const ne=g;g=[f("a"),f("b")],v=0;for(const fe of ne)fe.color.destroy();pt=0});function en(){const ne=q;if(ne.space==="uv")return{scale:[1,1],offset:[0,0]};const[fe,Q]=r.size,Ie=Math.max(ne.aspect,.001),Ze=ne.coverage>0?Math.max(24,Math.min(ne.coverage*Q,.92*fe/Ie)):Math.max(36,Math.min(.6*fe/Ie,.2*Q,150));return{scale:[Ze/Math.max(1,fe),Ze/Math.max(1,Q)],offset:[.5,ne.offsetY]}}return Sg(n,ne=>{if(!(bt||Rt))try{const fe=Math.min(Math.max(i.deltaTime,0),.03333333333333333);fe>0&&(xt+=(1/fe-xt)*.05);const Q=Math.max(1,Math.min(pi,Math.round(z.count))),Ie=H.presence*Math.min(1,z.presenceHold/.1),Ze=z.presenceHold*(1-Math.min(1,H.voice)*z.voiceEase*.75),_e=me=>!Wd(be)||me>7.5?me:me>6.5?7:me>2.001?2:me,Le=z.matBlend>.001,le=_e(Le?z.bodyMatA:z.bodyMat),Ve=_e(Le?z.bodyMatB:z.bodyMat),Oe=_e(Le?z.fondMatA:z.fondMat),Ee=_e(Le?z.fondMatB:z.fondMat),Ce=Le?Math.min(1,z.matBlend):0,fn=r.size[0]/Math.max(1,r.size[1]),hn=Math.max(1,Math.ceil(Math.sqrt(Q*fn))),At=Math.max(1,Math.ceil(Q/hn)),Mt=en(),et=Math.max(-1,Math.min(1,z.timeScale)),tn=Math.abs(et)<.02,Gt=fe*et,ut=Math.abs(Gt),Nt=(me,W,We)=>{let ft=[1,1];if(Re){const ot=Re.width/Re.height,En=r.size[0]/Math.max(1,r.size[1]);ft=ot>En?[En/ot,1]:[1,ot/En]}A.set({params:{texel:r.texelSize,exposure:z.exposure,fringe:H.transient*(1-Math.min(1,H.flash)*.75),fringeTint:z.fringeTint,time:i.time,bg:be.bg,grade:be.grade,ink:be.ink,blendMode:z.blendMode,symMode:z.symMode,symN:z.symN,halo:z.halo,paperGrain:z.paperGrain,strobe:z.strobe,ghost:z.ghost,memoryGain:z.memoryGain,symSpin:H.symSpin,rawCam:z.rawCam>.5&&dt?1:0,camScale:ft,camOffset:[(1-ft[0])/2,(1-ft[1])/2],camMirror:z.mirror,compZoom:z.compZoom*(1+Math.min(1.5,H.bass)*.07*z.soundFx),compRot:z.compRot,compBright:z.compBright,compHue:z.compHue+Math.min(1,H.mid)*.05*z.soundFx,contrast:z.contrast,flash:H.flash,corpsLight:be.corpsLight,liveFloor:z.corpsNet,liveGain:Dt},trail:me,field:W,memoryTex:We,cam:mt??Qt,samp:a})};if(tn){Nt(g[1-v],l[1-u],Z[1-ee]),ne.pass({target:r,clear:[0,0,0,1]},me=>me.draw(A));return}Re&&mt&&Re.consumeDirty()&&(n.gpu.queue.copyExternalImageToTexture({source:Re.video},{texture:mt.gpu},{width:Re.width,height:Re.height}),dt=!0);const mn=c[d],Sn=c[1-d],Bt=l[u],St=l[1-u],Lt=g[v],kn=g[1-v];R.set({params:{dt:Gt,time:i.time,force:z.force*H.reactivity,viscosity:z.viscosity,turbulence:z.turbulence,crystal:H.crystal,bass:H.bass,treble:H.treble,transient:H.transient,mid:H.mid*z.soundFx,shockR:H.shockR,shockAmp:H.shockAmp,gridCols:hn,gridRows:At,count:Q,titleMode:H.titleMode,titleCount:Math.max(1,q.count),titleScale:Mt.scale,titleOffset:Mt.offset,chaosAspire:H.chaosAspire,chaosBurst:H.chaosBurst,dissolve:H.dissolve,touch:[H.touchX,H.touchY,H.touchStrength],gust:[H.gustX*z.gustStrength,H.gustY*z.gustStrength],cymMN:[H.cymM,H.cymN],cymatic:H.cymatic*z.cymGain,ember:z.emberGain,filament:z.filament,lifeRate:1/Math.max(5,z.lifeSeconds),ashLevel:Math.min(.95,Math.max(.55,.97-z.ashShare)),sediment:z.sediment,cometGain:z.cometGain,imprintShape:Ne==="shape"?1:0,stagger:q.stagger,depthAmount:z.depthAmount,presence:Ie,bodyMat:le,bodyMatB:Ve,fondMat:Oe,fondMatB:Ee,matBlend:Ce,share:Math.min(1,z.presenceShare+H.welcome),hold:Ze,elastic:z.elastic,margin:z.bodyMargin,fondReact:z.fondReact,push:z.push*(1+H.bass*.35*z.soundFx),danceCos:H.danceCos,danceSin:H.danceSin,danceCx:q.space==="uv"?.5:Mt.offset[0],danceCy:q.space==="uv"?.5:Mt.offset[1],danceDriftX:H.danceDriftX,danceDriftY:H.danceDriftY,danceScale:H.danceScale,danceWarp:H.danceWarp,danceTime:H.danceTime,impShare:z.balance*.55,impFree:Math.min(1,Math.max(0,z.impMode*.5))},src:Be.read,dst:Be.write,titleTargets:ue,field:St,fieldSamp:a}),R.dispatch(Math.ceil(Q/r0)),Be.swap();const pn=dt&&pt>=2?1:0;if(Re&&mt&&dt){const me=Re.width/Re.height,W=r.size[0]/Math.max(1,r.size[1]),We=me>W?[W/me,1]:[1,me/W];M.set({params:{scale:We,offset:[(1-We[0])/2,(1-We[1])/2],mirror:z.mirror},cam:mt,samp:a}),ne.pass({target:mn,clear:[0,0,0,1]},ft=>ft.draw(M)),pt++}const nn=z.bgLearn>.5&&Re!==void 0&&dt,gn=L[T],_n=L[1-T];if(nn){const me=G[T],W=G[1-T],We=H.bgReset>.5||!O||pt<=1||z.mirror!==y?1:0;y=z.mirror,m.set({params:{reset:We},cam:mn,bg:W,mask:_n}),ne.pass({target:D,clear:[1,1,1,1]},ft=>ft.draw(m)),S.set({params:{dt:fe,reset:We,still:H.still},cam:mn,bg:W,maskPrev:_n,gainTex:D}),ne.pass({target:gn,clear:[0,0,0,0]},ft=>ft.draw(S)),C.set({params:{dt:fe,reset:We},cam:mn,bgPrev:W,mask:gn,gainTex:D}),ne.pass({target:me,clear:[0,0,0,0]},ft=>ft.draw(C))}H.bgReset=0,O=nn,k.set({params:{texel:[1/Kn,1/Yn],hasCamera:pn,dt:fe,gain:H.windGain,bgOn:nn?1:0},lumaCurr:mn,lumaPrev:Sn,fieldPrev:St,samp:a,mask:gn}),ne.pass({target:Bt,clear:[0,0,0,0]},me=>me.draw(k));const Me=Z[ee],Ot=Z[1-ee];j.set({params:{keep:Math.exp(-ut/Math.max(1,z.memorySeconds)),clear:H.memoryClear>.5||z.memoryGain<=.001?1:0},memPrev:Ot,field:St,samp:a}),ne.pass({target:Me,clear:[0,0,0,0]},me=>me.draw(j)),H.memoryClear=0;const qe=Math.pow(z.trailDecay,ut*60),Pt=xt>5?1/xt:Math.max(fe,1e-4);gt=Math.exp(-Pt/Zo),Dt=a0*(1-gt)*Lt.size[0]*Lt.size[1]/Q;const zt=Math.max(qe,Math.exp(-ut/Math.max(.3,z.presenceTrail))),rn=Math.max(.04,(1-zt)/Math.max(1e-4,1-qe));E.set({params:{decay:qe,bodyKeep:zt,presence:Ie,liveKeep:gt},trail:kn,field:St,samp:a});const it=me=>{const W=be.stops[Math.min(me,be.stops.length-1)];return[W[0],W[1],W[2],1]};It.set({params:{viewport:[Lt.size[0],Lt.size[1]],pointSize:z.pointSize,crystal:H.crystal,baseAlpha:z.baseAlpha,count:Q,gridCols:hn,gridRows:At,titleMode:H.titleMode,ashLevel:Math.min(.95,Math.max(.55,.97-z.ashShare)),imprintShape:Ne==="shape"?1:0,imprintGlow:.55*Math.min(1.6,Math.max(1,Math.sqrt(q.count/4096))),stop0:it(0),stop1:it(1),stop2:it(2),stop3:it(3),stop4:it(4),stopCount:Math.max(2,Math.min(5,be.stops.length)),colorDriver:z.colorDriver,depthAmount:z.depthAmount,focusLayer:z.focusLayer,dofBlur:z.dofBlur,presence:Ie,presenceSize:z.presenceSize,bodyMat:le,bodyMatB:Ve,fondMat:Oe,fondMatB:Ee,matBlend:Ce,eclatsHue:z.eclatsHue,corpsComp:rn,fondVisible:z.fondVisible,corpsLight:[...be.corpsLight,1],corpsShadow:[...be.corpsShadow,1],hand:H.hand,time:i.time,sparkle:Math.min(1.5,H.treble*z.soundFx),midTint:Math.min(1,H.mid*z.soundFx),bassPulse:Math.min(1.5,H.bass*z.soundFx),impBright:.55+z.balance*.9},particles:Be.read,field:St,prevTrail:kn,fieldSamp:a}),ne.pass({target:Lt,clear:[0,0,0,1]},me=>{me.draw(E),me.draw(It,{instances:Q})}),Nt(Lt,St,Me),ne.pass({target:r,clear:[0,0,0,1]},me=>me.draw(A)),Re&&dt&&(d=1-d),nn&&(T=1-T),u=1-u,v=1-v,ee=1-ee}catch(fe){Rt=fe,console.error("[cinerae] render failed:",fe)}}),{get fps(){return xt},get failure(){return Rt},tuning:z,dynamics:H,look:be,get hasCamera(){return Re!==void 0},attachCamera(ne){mt=n.device.createTexture({size:[ne.width,ne.height],format:"rgba8unorm",usage:["texture_binding","copy_dst","render_attachment"],label:"cinerae-camera"}),Re=ne,dt=!1,pt=0},detachCamera(){Re=void 0,dt=!1,pt=0,mt==null||mt.destroy(),mt=void 0},resetBackground(){H.bgReset=1},async readMask(){const ne=O,fe=new Float32Array(Kn*Yn),Q=new Float32Array(Kn*Yn),Ie=new Float32Array(Kn*Yn);if(ne){const _e=await L[1-T].read(),Le=new Uint16Array(_e.buffer,_e.byteOffset,Math.floor(_e.byteLength/2));for(let le=0;le<fe.length;le++)fe[le]=Xn(Le[le*4]),Ie[le]=Xn(Le[le*4+1]),Q[le]=Xn(Le[le*4+2])}return{mask:fe,conf:Q,ghost:Ie,width:Kn,height:Yn,on:ne}},resetMatter(){const ne=ec(pi);Be.read.write(ne),Be.write.write(ne)},setImprint(ne,fe){q=ne,Ne=fe,ne.count>0&&ue.write(ne.data.subarray(0,ne.count*4))},get imprintCount(){return q.count},async readLuma(){const fe=await l[1-u].read(),Q=new Uint16Array(fe.buffer,fe.byteOffset,Math.floor(fe.byteLength/2)),Ie=new Float32Array(Kn*Yn);for(let Ze=0;Ze<Ie.length;Ze++)Ie[Ze]=Xn(Q[Ze*4+2]);return{data:Ie,width:Kn,height:Yn}},async readLive(){const ne=g[1-v],[fe,Q]=ne.size,Ie=await ne.read(),Ze=new Uint16Array(Ie.buffer,Ie.byteOffset,Math.floor(Ie.byteLength/2)),_e=Math.ceil(fe/8),Le=Math.ceil(Q/8),le=new Float32Array(_e*Le),Ve=new Float32Array(_e*Le);for(let Oe=0;Oe<Q;Oe++)for(let Ee=0;Ee<fe;Ee++){const Ce=(Oe>>3)*_e+(Ee>>3);le[Ce]+=Xn(Ze[(Oe*fe+Ee)*4+3]),Ve[Ce]++}for(let Oe=0;Oe<le.length;Oe++)le[Oe]/=Math.max(1,Ve[Oe]);return{grid:le,gw:_e,gh:Le,gain:Dt}},async readMotion(){const ne=l[1-u];let fe=0;if(O){const le=await L[1-T].read(),Ve=new Uint16Array(le.buffer,le.byteOffset,Math.floor(le.byteLength/2));let Oe=0,Ee=0;for(let Ce=0;Ce+2<Ve.length;Ce+=28)Xn(Ve[Ce])*Xn(Ve[Ce+2])>.5&&Oe++,Ee++;fe=Ee?Oe/Ee:0}const Q=await ne.read(),Ie=new Uint16Array(Q.buffer,Q.byteOffset,Math.floor(Q.byteLength/2));let Ze=0,_e=0,Le=0;for(let le=3;le<Ie.length;le+=148){const Ve=Xn(Ie[le]);Ze+=Ve,Ve>.12&&Le++,_e++}return _e?{avg:Ze/_e,area:Le/_e,body:fe}:{avg:0,area:0,body:fe}},dispose(){bt=!0,Zt(),n.dispose()}}}const Wt=document.getElementById("stage"),La=document.getElementById("overlay"),o0=document.getElementById("overlay-error"),tc=document.getElementById("fatal"),c0=4.5,l0=1.3,d0=.02,dr=[5e4,12e4,2e5,4e5,55e4,7e5,85e4,1e6],u0=.003,nc=.09,f0=4,h0=250,Pa=new URLSearchParams(location.search).has("debug"),m0=2e4,p0=2e4,g0="https://linktr.ee/thomasmaury",rc="cinerae-camera",Fa="cinerae-camera-id",$a="cinerae-mic-id",ic=t=>{try{return localStorage.getItem(t)??""}catch{return""}},Xi=(t,e)=>{try{e?localStorage.setItem(t,e):localStorage.removeItem(t)}catch{}},b0={silenceThreshold:.02,bassGain:1,trebleGain:1,transientGain:1,tonalThreshold:.75},ur=[[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[4,5],[3,6],[5,6],[4,7],[5,8]],Da=t=>t*t*(3-2*t),ac=140,Nr=.25,Ra=[["multi",""],...["volume","forme","math","fractale","ondes"].flatMap(t=>(Ga[t]??[]).map(e=>[t,e]))];function sc(t,e){console.error("[cinerae]",t,e??""),tc.textContent=t,tc.style.display="flex"}async function v0(){var Ut,ln;let t,e;try{e=id(await rd()),t=await s0(Wt,e)}catch(_){sc("WebGPU n'a pas pu démarrer. Il faut un navigateur récent (Chrome/Edge) avec un GPU actif.",_);return}const n={...b0},r={auto:!0,cap:1e6},i={presenceSense:.5,tempoAuto:!1,silenceDelay:24,cameraFacing:(()=>{try{return localStorage.getItem(rc)==="environment"?"environment":"user"}catch{return"user"}})(),cameraId:ic(Fa),micId:ic($a),vitrine:!0},a={cameras:[],mics:[]},o=()=>.0015*Math.pow(4,.5-i.presenceSense),c=()=>8*Math.pow(2,(i.presenceSense-.5)*2),l=structuredClone(Us);let d,u,f,g=i.silenceDelay,v="intro",M=1,k=1/c0,m,S,C=0,G=performance.now(),L=performance.now(),D=0,T=0,O=0,y=0,E=0,A=0,R=0,j=0,Z=0,ee=0,ue=[];const q=ps(0);let Ne=0,z=0,be=0,H=0,Re=4,mt=-1,dt=0,pt=1/0,Qt=0,Be=0,rt=0,It=0,xt=1,gt=0,Dt=-1/0,bt=!1,Rt=-1/0,Zt=0;const en=()=>Be>d0||rt>u0;let ne=-1/0,fe=-1/0,Q=performance.now()+(10+Math.random()*10)*1e3,Ie=1,Ze=0,_e=0,Le=0,le=0,Ve=-1,Oe=0,Ee=dr.indexOf(t.tuning.count);Ee<0&&(Ee=2);let Ce,fn;const hn=()=>{G=performance.now()},At=()=>{G=performance.now(),L=G,Bt&&_n()},Mt=Vd(Wt,{url:g0,mark:"cineræ",loopSeconds:4}),et=document.createElement("section");et.className="cinerae-keep",et.setAttribute("aria-label","Cineræ"),et.innerHTML=`<div class="cinerae-toast" role="status"><span class="cinerae-toast-text"></span><button type="button" class="cinerae-toast-btn"></button></div><div class="cinerae-mark" aria-hidden="true">cineræ</div><div class="cinerae-qr">${Mt.qrSvg()}<span>linktr.ee/thomasmaury</span></div>`,document.body.appendChild(et);const tn=et.querySelector(".cinerae-toast-text"),Gt=et.querySelector(".cinerae-toast-btn");let ut=!1,Nt=1;const mn=()=>{Gt.textContent=p("btn.resume")};Gt.addEventListener("click",()=>{ut&&(ut=!1,et.classList.remove("on"),W.writeDef("timeScale",Nt||1),W.refresh(),At())});async function Sn(){if(ut)return;ut=!0,Bt&&_n(),W.collapse(),et.classList.remove("vitrine"),et.classList.add("on"),Gt.style.display="none",tn.textContent=p("keep.recording");const _=await Mt.capture(N=>{N==="saving"&&(Nt=t.tuning.timeScale,W.writeDef("timeScale",0),tn.textContent=p("keep.saving"))});ut&&(tn.textContent=_.png&&_.webm?p("keep.saved"):_.png?p("keep.savedPng"):p("keep.failed"),Gt.style.display="")}let Bt=!1;const St={...e,coverage:.3,offsetY:.5};let Lt=0,kn=0,pn;const nn=()=>{Bt=!0,W.resetLang(),t.resetBackground(),pn={family:l.family,variant:l.variant},et.classList.add("vitrine","on"),W.collapse(),gn()},gn=()=>{const _=((qe==null?void 0:qe.builtIns)??[]).filter(N=>N.name!=="eclats");if(_.length){const N=_[kn%_.length];kn++,qe==null||qe.apply(structuredClone(N))}ot("titre","",{silent:!0}),Lt=performance.now()+p0},_n=()=>{Bt=!1,et.classList.remove("vitrine"),ut||et.classList.remove("on");const _=pn??{family:"fond",variant:""};pn=void 0,ot(_.family,_.variant,{silent:!0})};let Me,Ot,qe,Pt=!1;const zt=new Set,rn=Cd(Wt),it=Td(),me=(_,N)=>{_.set(N),Me==null||Me.onAuthored(_.key,N),_.imprint&&(Pt=!0),zt.add(_.key)},W=iu(document.body,{tuning:t.tuning,audio:n,quality:r,behavior:i,imprint:l,colors:t.look,devices:a},{onSensor(_,N){_==="camera"?N?On():ii():N?ai():Cn()},onCameraFacing(_){try{localStorage.setItem(rc,_)}catch{}S&&ii().then(()=>On())},onCameraDevice(_){Xi(Fa,_),S&&ii().then(()=>On())},onBgReset(){t.resetBackground()},getCameraStream(){return(S==null?void 0:S.video.srcObject)??null},onMicDevice(_){Xi($a,_),m&&Cn().then(()=>ai())},onKeep(){Sn()},onChaos(){if(ne=performance.now(),Math.random()<.5){const[_,N]=Ra[Math.random()*Ra.length|0];ot(_,N)}},onReset(){t.resetMatter(),C=0,t.tuning.mirror=ms.mirror,t.tuning.rawCam=0,t.tuning.bgLearn=1,t.resetBackground(),i.presenceSense=.5,i.tempoAuto=!1,i.silenceDelay=24,i.vitrine=!0,Me==null||Me.load(void 0),ue=[],Va(t.look,Cr[0]),Object.assign(l,structuredClone(Us)),u=void 0,ot("fond","")},onInteraction:At,onImprintSelect(_,N){ot(_,N)},onImprintText(_){l.text=_,u=void 0,ot("texte","")},onImprintFile(_){En(_)},onImprintParams(){Ui(l,We())!==null&&ot(l.family,l.variant)},onCrossfade(_){qe==null||qe.applyCrossfade(_)},getXfade:()=>(qe==null?void 0:qe.xfade)??0,onPaletteSelect(_){const N=Cr.find(de=>de.name===_);if(!N)return;Va(t.look,N);const ie=W.defs.find(de=>de.key==="blendMode");ie&&me(ie,N.blend),W.refresh()},onCapturePng(){Vs(Wt).then(_=>{_||W.setStatus(p("st.captureFail"))})},onToggleRecord:()=>rn.toggle(),onFullscreen(){it.toggleFullscreen()},onLang(){Di(),sn()},getPresets:()=>qe,getMod:()=>Me,getMidi:()=>Ot});Me=Yd(W.defs),Ot=Hd(W.defs,{onWrite(_,N){Me==null||Me.onAuthored(_,N),zt.add(_)},onChange(){W.refresh()}}),qe=au(W.defs,t.look,l,{writeParam:me,baseValue:_=>Me==null?void 0:Me.centerOf(_),applyImprint(_,N,ie){_==="texte"&&(l.text=ie,u=void 0),ot(_,N,{silent:!0,quiet:!0})},getMod:()=>(Me==null?void 0:Me.serialize())??{lfos:[],links:[]},setMod:_=>Me==null?void 0:Me.load(_),getMidi:()=>(Ot==null?void 0:Ot.serialize())??{},setMidi:_=>Ot==null?void 0:Ot.load(_),onApplied(){W.refresh()}}),W.refresh();function We(){return{time:performance.now()/1e3,screenAspect:window.innerWidth/Math.max(1,window.innerHeight),life:q}}function ft(){const _=Ed(l);_&&f===void 0?f=window.setInterval(()=>{const N=Ui(l,We());N&&t.setImprint(N,"shape")},ac):!_&&f!==void 0&&(window.clearInterval(f),f=void 0)}window.setInterval(()=>{if(!Pt)return;Pt=!1;const _=Ui(l,We());_&&t.setImprint(_,"shape")},ac);async function ot(_,N,ie={}){const de=l;if(_==="titre")de.family="titre",de.variant="",t.setImprint(Bt?St:e,"shape");else if(_==="camera"&&N==="silhouette"){if(!S){W.setStatus(p("st.camInactive")),W.refresh();return}const ke=await t.readLuma(),yt=_d(ke.data,ke.width,ke.height);if(!yt){W.setStatus(p("st.noSilhouette")),W.refresh();return}de.family="camera",de.variant="silhouette",t.setImprint(yt,"shape")}else if(_==="camera")de.family="camera",de.variant="gelee",t.setImprint(e,"camera");else if(_==="texte"){const ke=u??await Sd(de.text);if(!ke){W.setStatus(p("st.emptyText")),W.refresh();return}u=ke,de.family="texte",de.variant="",t.setImprint(ke,"shape")}else if(_==="image"){if(!d){W.setStatus(p("st.dropImage")),W.refresh();return}de.family="image",de.variant="",t.setImprint(d,"shape")}else{de.family=_,de.variant=N;const ke=Ui(de,We());ke&&t.setImprint(ke,"shape")}ft(),ie.quiet||W.refresh(),ie.silent||hn()}async function En(_){try{const N=await kd(_);if(!N){W.setStatus(p("st.badImage"));return}d=N,await ot("image","")}catch(N){console.warn("[cinerae] import image:",N),W.setStatus(p("st.unreadableImage"))}}const ri=document.getElementById("drop-hint");window.addEventListener("dragover",_=>{_.preventDefault(),ri.classList.add("visible")}),window.addEventListener("dragleave",_=>{_.relatedTarget||ri.classList.remove("visible")}),window.addEventListener("drop",_=>{var ie,de;_.preventDefault(),ri.classList.remove("visible");const N=(de=(ie=_.dataTransfer)==null?void 0:ie.files)==null?void 0:de[0];N&&N.type.startsWith("image/")&&En(N)});let an;window.addEventListener("resize",()=>{window.clearTimeout(an),an=window.setTimeout(()=>{l.family==="multi"&&ot("multi","",{silent:!0})},300)});const sn=()=>{const _=[];S||_.push(p("st.camOff")),m||_.push(p("st.micOff")),W.setStatus(_.join(" · ")),W.setSensors(!!S,!!m)},Di=()=>{document.getElementById("overlay-text").textContent=p("overlay.intro"),document.getElementById("start-full").textContent=p("overlay.startFull"),document.getElementById("start-audio").textContent=p("overlay.startAudio"),document.getElementById("drop-hint").textContent=p("overlay.drop"),mn()};Di();let Ri=0;async function Lr(){const _=++Ri,[N,ie]=await Promise.all([Os("videoinput"),Os("audioinput")]);if(_!==Ri)return;const de=yt=>yt.map(dn=>`${dn.id}|${dn.label}`).join(";"),ke=de(N)!==de(a.cameras)||de(ie)!==de(a.mics);a.cameras=N,a.mics=ie,ke&&W.mode==="pro"&&W.refresh()}Lr(),(ln=(Ut=navigator.mediaDevices)==null?void 0:Ut.addEventListener)==null||ln.call(Ut,"devicechange",()=>void Lr());async function On(){if(!S){try{S=await Xl(i.cameraFacing,i.cameraId),t.attachCamera(S),bt=!0,i.cameraId&&S.deviceId&&S.deviceId!==i.cameraId&&(i.cameraId="",Xi(Fa,"")),Lr()}catch(_){console.warn("[cinerae] caméra refusée ou indisponible:",_),W.setStatus(p("st.camRefused"))}sn()}}async function ii(){t.detachCamera(),S==null||S.dispose(),S=void 0,Be=0,rt=0,It=0,xt=1,bt=!1,sn()}async function ai(){if(!m){try{m=await Yl(i.micId),i.micId&&m.deviceId&&m.deviceId!==i.micId&&(i.micId="",Xi($a,"")),Lr()}catch(_){console.warn("[cinerae] micro refusé ou indisponible:",_),W.setStatus(p("st.micRefused"))}sn()}}async function Cn(){m==null||m.dispose(),m=void 0,t.dynamics.bass=0,t.dynamics.lowMid=0,t.dynamics.mid=0,t.dynamics.treble=0,t.dynamics.transient=0,t.dynamics.voice=0,t.dynamics.shockAmp=0,_e=0,Le=0,t.dynamics.cymatic=0,sn()}const wa=window.setTimeout(()=>{v==="intro"&&La.classList.add("shown")},2600);function Gi(_){v==="intro"&&(v="live",window.clearTimeout(wa),La.classList.remove("shown"),La.classList.add("gone"),M=0,k=1/l0,t.dynamics.touchStrength=0,At(),o0.textContent="",W.collapse(),(async()=>(_&&await On(),await ai()))())}document.getElementById("start-full").addEventListener("click",()=>Gi(!0)),document.getElementById("start-audio").addEventListener("click",()=>Gi(!1));const si=(_,N,ie)=>{t.dynamics.touchX=_/window.innerWidth,t.dynamics.touchY=N/window.innerHeight,t.dynamics.touchStrength=ie},vt=new Map;let ct,zn,on=!1;const Un=28,Pr=_=>{var N;return((N=W.defs.find(ie=>ie.key===_))==null?void 0:N.get())??0};Wt.addEventListener("pointerdown",_=>{if(At(),!(_.clientX>window.innerWidth-Un)){try{Wt.setPointerCapture(_.pointerId)}catch{}if(vt.set(_.pointerId,{x:_.clientX,y:_.clientY,x0:_.clientX,y0:_.clientY}),vt.size===2){const[N,ie]=[...vt.values()];ct={d0:Math.max(24,Math.hypot(N.x-ie.x,N.y-ie.y)),base:Pr("miroir")},zn=void 0,t.dynamics.touchStrength=0,on||(W.pushGesture(),on=!0)}else vt.size===1&&si(_.clientX,_.clientY,1)}}),Wt.addEventListener("pointermove",_=>{if(v==="intro"){si(_.clientX,_.clientY,.9);return}const N=vt.get(_.pointerId);if(N){if(At(),N.x=_.clientX,N.y=_.clientY,ct&&vt.size>=2){const[ie,de]=[...vt.values()],ke=Math.hypot(ie.x-de.x,ie.y-de.y),yt=ct.base+(ke-ct.d0)/(window.innerWidth*.35)*8;W.gestureWrite("miroir",Math.max(0,Math.min(8,yt)));return}if(vt.size===1){si(_.clientX,_.clientY,1);const ie=N.y0-N.y,de=Math.abs(N.x-N.x0);if(!zn&&Math.abs(ie)>30&&Math.abs(ie)>1.5*de&&(zn={base:Pr("eclipse")},on||(W.pushGesture(),on=!0)),zn){const ke=zn.base+ie/(window.innerHeight*.6);W.gestureWrite("eclipse",Math.max(0,Math.min(1,ke)))}}}});const Vn=_=>{vt.delete(_.pointerId),vt.size<2&&(ct=void 0),vt.size===0&&(zn=void 0,on=!1,t.dynamics.touchStrength=0)};Wt.addEventListener("pointerup",Vn),Wt.addEventListener("pointercancel",Vn),Wt.addEventListener("pointerleave",_=>{v==="intro"?t.dynamics.touchStrength=0:Vn(_)});let Ni=1;window.addEventListener("keydown",_=>{At();const N=_.target;if(!(N&&["INPUT","SELECT","TEXTAREA"].includes(N.tagName))&&v==="live")switch(_.key.toLowerCase()){case"f":it.toggleFullscreen();break;case"c":W.toggleRawCam();break;case"x":W.chaos();break;case"z":W.undoChaos();break;case"r":W.reset();break;case"p":Vs(Wt).then(ie=>{ie||W.setStatus(p("st.captureFail"))});break;case"v":rn.toggle();break;case" ":{_.preventDefault();const ie=t.tuning.timeScale;Math.abs(ie)<.02?W.writeDef("timeScale",Ni||1):(Ni=ie,W.writeDef("timeScale",0)),W.refresh();break}case"escape":W.toggleCollapsed();break}});let cn=!1;window.setInterval(()=>{!S||cn||(cn=!0,t.readMotion().then(({avg:_,area:N,body:ie})=>{Be=_,rt=N,It=ie,(N>o()||ie>.005)&&(Dt=performance.now()),t.dynamics.still=N>o()?0:1;const de=_/Math.max(N,1e-4);if(Zt=Math.max(0,Math.min(1,(N-.004)/.006))*Math.max(0,Math.min(1,(.06-N)/.04))*Math.min(1,de/.45),en()){hn();const ke=Math.min(f0,Math.max(1,Math.sqrt(nc/Math.max(N,1e-4))));xt+=(ke-xt)*.12}else xt+=(1-xt)*.004;Pa&&(document.documentElement.dataset.cinerae=`m=${Be.toFixed(4)} a=${rt.toFixed(4)} g=${xt.toFixed(2)} c=${C.toFixed(2)} s=${((performance.now()-G)/1e3).toFixed(1)} p=${gt.toFixed(2)} b=${It.toFixed(3)} h=${t.dynamics.hand.toFixed(2)} v=${t.dynamics.voice.toFixed(2)} d=${D.toFixed(2)}`)}).catch(()=>{}).finally(()=>{cn=!1}))},h0);let Bi=performance.now(),oi=0,sr=0;const Pe={until:0,countdown:0,best:0,results:[]};let Fr=0;const Oi=()=>{const _=performance.now(),N=Math.min((_-Bi)/1e3,.1);Bi=_;const ie=S!==void 0&&(_-Dt)/1e3<c(),de=ie?.45:1.4;gt+=((ie?1:0)-gt)*(1-Math.exp(-N/de)),bt&&ie&&(Rt=_,bt=!1);const ke=(_-Rt)/1e3,yt=ke<2?Da(Math.min(1,ke/.3)):Math.max(0,1-Da(Math.min(1,(ke-2)/1.2)));if(t.dynamics.welcome=yt,t.dynamics.presence=Math.max(gt,yt)*(1-t.dynamics.titleMode),t.dynamics.hand+=(Zt*gt-t.dynamics.hand)*(1-Math.exp(-N/.4)),m){const F=m.update(N),K=(n.bassGain+n.trebleGain)/2;t.dynamics.bass=Math.min(1.5,F.bass*n.bassGain),t.dynamics.lowMid=Math.min(1.5,F.lowMid*K),t.dynamics.mid=Math.min(1.5,F.mid*K),t.dynamics.treble=Math.min(1.5,F.treble*n.trebleGain),t.dynamics.transient=Math.min(1.5,F.transient*n.transientGain),F.level>=n.silenceThreshold&&hn();const ce=Math.min(1,Math.max(0,(F.level-n.silenceThreshold)*12)),Se=ce>t.dynamics.voice?.25:1.2;t.dynamics.voice+=(ce-t.dynamics.voice)*(1-Math.exp(-N/Se));const je=F.pitch>0&&F.tonality>n.tonalThreshold&&F.level>=n.silenceThreshold&&F.transient<.5;if(je){Le+=N;const He=69+12*Math.log2(F.pitch/440),Ke=Math.max(0,Math.min(ur.length-1,Math.floor((He-45)/4)));Ke!==le?Ke!==Ve?(Ve=Ke,Oe=_):_-Oe>250&&(le=Ke):Ve=-1}else Le=Math.max(0,Le-N*4);_e=je&&Le>.35?Math.min(1,_e+N/2.2):Math.max(0,_e-N/(F.transient>.4?.3:.8)),t.dynamics.cymatic=_e,t.dynamics.cymM=ur[le][0],t.dynamics.cymN=ur[le][1]}const dn=l.family==="fond";if(t.dynamics.reactivity=dn?.3:1,dn&&(t.dynamics.bass*=Nr,t.dynamics.lowMid*=Nr,t.dynamics.mid*=Nr,t.dynamics.treble*=Nr,t.dynamics.transient*=Nr,t.dynamics.cymatic*=Nr,C=Math.max(0,C-N*1.2)),Me){const F=Math.min(1,rt/nc+t.dynamics.touchStrength*.6);Me.update(N,{bass:t.dynamics.bass,treble:t.dynamics.treble,transient:t.dynamics.transient,gesture:F})&&(Pt=!0);for(const K of Me.activeTargets())zt.add(K)}t.tuning.memoryGain>.001&&t.dynamics.transient>.85&&(t.dynamics.memoryClear=1),oi+=N,oi>.15&&zt.size&&(oi=0,W.syncValues(zt),zt.clear()),v==="live"&&l.family!=="fond"&&(C=Math.min(1,C+N/6)),C=Math.max(0,C-N*t.dynamics.titleMode*.6),t.dynamics.crystal=C;const bn=(_-G)/1e3;if(bn<1)g=i.silenceDelay;else if(l.random&&v==="live"&&bn>g){g+=i.silenceDelay;const F=`${l.family}/${l.variant}`,K=Ra.filter(([je,He])=>`${je}/${He}`!==F),[ce,Se]=K[Math.random()*K.length|0];ot(ce,Se,{silent:!0})}{const F=t.dynamics,K=t.tuning,ce=K.soundFx*.75;T=Math.max(T*Math.exp(-N*3),F.transient*1.1),D+=N*(.03+(F.bass*.4+T*.9)*ce),O+=N*(.25+F.treble*2*ce),y+=(F.bass*.09*ce-y)*(1-Math.exp(-N/.12));const Se=Math.sin(_/1e3*.9+O*.13)*.055*Math.min(1,F.lowMid*1.3)*ce,je=Math.cos(_/1e3*.7+O*.09)*.04*Math.min(1,F.lowMid*1.3)*ce;A+=(Se-A)*(1-Math.exp(-N/.35)),R+=(je-R)*(1-Math.exp(-N/.35)),Z+=(-j*28-Z*5.5)*N,j+=Z*N;const He=(l.family==="titre"?0:D)+K.impRot;F.danceCos=Math.cos(He),F.danceSin=Math.sin(He),F.danceScale=(1+Math.sin(_/1e3*.45)*.02+y+q.amp*.05)*K.impScale,F.danceWarp=.012+(F.treble*.05+F.lowMid*.04)*ce,F.danceTime=O;const Ke=Te=>Math.max(-.45,Math.min(.45,Te));F.danceDriftX=Ke(Math.sin(_/1e3*.11)*.012*(1+ce*.5)+K.impX+A+j),F.danceDriftY=Ke(Math.cos(_/1e3*.13)*.01*(1+ce*.5)+K.impY+R),E+=N*ce*(.04+F.bass*.45+T*.8),F.symSpin=E}{const F=t.dynamics,K=t.tuning.soundFx,ce=_/1e3;q.breath=Math.sin(ce*.3),q.kick=Math.max(q.kick*Math.exp(-N*4),Math.min(1,F.transient*1.1*K)),q.phase+=N*(.35+F.treble*2.2*K),q.spin+=N*(.12+(F.bass*.22+q.kick*.7)*K),q.amp+=(Math.min(1,F.lowMid*1.2*K)-q.amp)*(1-Math.exp(-N/.18)),q.mid+=(Math.min(1,F.mid*1.2*K)-q.mid)*(1-Math.exp(-N/.25)),q.hi+=(Math.min(1,F.treble*K)-q.hi)*(1-Math.exp(-N/.15));const Se=F.transient>.55&&H<=.55;if(Se&&(Ne+=(Math.floor(q.spin*7)%2===0?1:-1)*Math.min(1,F.transient)*2.6*K,Z+=(Math.floor(q.spin*13)%2===0?1:-1)*Math.min(1,F.transient)*.9*K,ee=Math.max(ee,Math.min(1.25,F.transient*.85*K)),i.tempoAuto&&F.transient>.6)){ue.push(_),ue.length>12&&ue.shift();const Te=[];for(let Qe=1;Qe<ue.length;Qe++){const wt=ue[Qe]-ue[Qe-1];if(wt<180||wt>4e3)continue;let xe=6e4/wt;for(;xe<70;)xe*=2;for(;xe>180;)xe/=2;Te.push(xe)}if(Te.length>=5){Te.sort((xe,_t)=>xe-_t);const Qe=Te[Te.length>>1],wt=Te.filter(xe=>Math.abs(xe-Qe)<Qe*.08);if(wt.length>=4){const xe=wt.reduce((te,qn)=>te+qn,0)/wt.length,_t=W.defs.find(te=>te.key==="tempo");_t&&Math.abs(_t.get()-xe)>1.5&&me(_t,xe)}}}ee*=Math.exp(-N*8),F.flash=ee,Ne+=((q.breath*.35-q.tilt)*3-Ne*2.2)*N,q.tilt+=Ne*N;const je=q.breath*.18+F.bass*K*(.55+.45*Math.sin(ce*.7));z+=((je-q.wind)*2.8-z*1.6)*N,q.wind+=z*N,q.windPhase+=N*(.5+F.bass*1.5*K),Se&&(be-=Math.min(1,F.transient)*2.4*K);const He=.93+q.breath*.035;be+=((He-q.fold)*10-be*4.5)*N,q.fold=Math.min(1,Math.max(.55,q.fold+be*N));const Ke=F.bass+F.lowMid+F.mid+F.treble;if(m&&Ke>.08){const Te=(F.treble*1.6+F.mid*.8)/(Ke+.15),Qe=Math.max(0,Math.min(ur.length-1,Math.floor(Te*ur.length*1.4)));Qe!==Re&&q.chladni.blend===0&&(Qe!==mt?(mt=Qe,dt=_):_-dt>600&&(Re=Qe,q.chladni.mB=ur[Re][0],q.chladni.nB=ur[Re][1],q.chladni.blend=1e-4,mt=-1))}q.chladni.blend>0&&(q.chladni.blend=Math.min(1,q.chladni.blend+N/1.4),q.chladni.blend>=1&&(q.chladni.mA=q.chladni.mB,q.chladni.nA=q.chladni.nB,q.chladni.blend=0)),Se&&F.transient>.6&&K>.01&&(pt=0,Qt=Math.min(1,F.transient)*Math.min(1.5,K)),pt<1.6?(pt+=N,F.shockR=pt*.55,F.shockAmp=Qt*Math.exp(-pt*2.4)):F.shockAmp=0,H=F.transient}t.dynamics.windGain=Math.min(5,xt*t.tuning.gestureGain);const Tn=t.dynamics.titleMode,$r=k*N;if(t.dynamics.titleMode=Tn<M?Math.min(M,Tn+$r):Math.max(M,Tn-$r),t.dynamics.dissolve=M===0&&Tn>.02?.4:0,_>=Q){fe=_;const F=Math.random()*Math.PI*2;Ie=Math.cos(F),Ze=Math.sin(F),Q=_+(10+Math.random()*10)*1e3}const ae=(_-fe)/1e3,ve=ae>=0&&ae<5?ae<.8?Da(ae/.8):Math.exp(-(ae-.8)/1.1):0;t.dynamics.gustX=Ie*ve*.7,t.dynamics.gustY=Ze*ve*.7;const se=(_-ne)/1e3;if(t.dynamics.chaosAspire=se>=0&&se<.7?Math.sin(se/.7*Math.PI):0,t.dynamics.chaosBurst=se>=.55&&se<2.2?Math.exp(-(se-.55)*2.6):0,r.auto){const F=t.fps;dr[Ee]>r.cap&&Ee>0&&(Ee--,t.tuning.count=dr[Ee],sn()),F>1&&F<45?(Ce??(Ce=_),fn=void 0,_-Ce>2e3&&Ee>0&&(Ee--,t.tuning.count=dr[Ee],Ce=_,sn())):F>57?(fn??(fn=_),Ce=void 0,_-fn>8e3&&Ee<dr.length-1&&dr[Ee+1]<=r.cap&&(Ee++,t.tuning.count=dr[Ee],fn=_,sn())):(Ce=void 0,fn=void 0)}if(v==="live"&&!ut&&(Bt?_>=Lt&&gn():i.vitrine&&_-L>m0&&gt<.3&&document.visibilityState==="visible"&&nn()),sr+=N,sr>.033){sr=0;const F=t.dynamics;W.setBands([Math.min(1,F.bass),Math.min(1,F.lowMid),Math.min(1,F.mid),Math.min(1,F.treble),Math.min(1,F.transient)]);const K=t.tuning.balance*.55*Math.min(1,C),ce=(1-K)*t.tuning.presenceShare*gt;W.setMatter([ce,K,Math.max(0,1-K-ce)])}if(Pa&&_<Pe.until&&Pe.grab&&Pe.diff){const F=Pe.grab(),K=t.dynamics.transient,ce=K>.6&&Fr<=.6;Pe.prev&&(ce&&(Pe.countdown=3,Pe.best=0),Pe.countdown>0&&(Pe.best=Math.max(Pe.best,Pe.diff(Pe.prev,F)),Pe.countdown--,Pe.countdown===0&&Pe.results.push(Pe.best))),Pe.prev=F,Fr=K}if(W.setFps(t.fps),t.failure){sc("Le rendu GPU s'est arrêté — voir la console pour le détail.");return}requestAnimationFrame(Oi)};if(requestAnimationFrame(Oi),sn(),Pa){const ie=document.createElement("canvas");ie.width=480,ie.height=270;const de=ie.getContext("2d",{willReadFrequently:!0}),ke=new Map,yt=()=>(de.drawImage(Wt,0,0,480,270),de.getImageData(0,0,480,270)),dn=async()=>{let ae=yt();for(let ve=0;ve<5;ve++){ae=await new Promise(F=>requestAnimationFrame(()=>F(yt())));let se=0;for(let F=0;F<ae.data.length;F+=796)se+=ae.data[F];if(se>0)return ae}return ae},bn=(ae,ve,se=10)=>{let F=0;const K=480*270;for(let ce=0;ce<K;ce++){const Se=ce*4;Math.max(Math.abs(ae.data[Se]-ve.data[Se]),Math.abs(ae.data[Se+1]-ve.data[Se+1]),Math.abs(ae.data[Se+2]-ve.data[Se+2]))>se&&F++}return Math.round(F/K*1e3)/10};Pe.grab=yt,Pe.diff=(ae,ve)=>bn(ae,ve,10);const Tn=[],$r=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download&&this.href.startsWith("blob:")){const ae=this.download;fetch(this.href).then(ve=>ve.blob()).then(async ve=>{const se={name:ae,size:ve.size,type:ve.type};if(ve.type==="image/png"){const F=await createImageBitmap(ve);se.w=F.width,se.h=F.height;const K=document.createElement("canvas");K.width=F.width,K.height=F.height;const ce=K.getContext("2d",{willReadFrequently:!0});ce.drawImage(F,0,0);const Se=(Ke,Te,Qe,wt)=>{const xe=ce.getImageData(Ke,Te,Qe,wt).data;let _t=0;for(let te=0;te<xe.length;te+=4)_t+=xe[te]+xe[te+1]+xe[te+2];return _t/(xe.length/4)/3},je=Math.round(F.height*.11),He=Math.round(F.height*.03);se.frameMean=Math.round(Se(0,0,F.width,F.height)),se.qrMean=Math.round(Se(F.width-He-je,F.height-He-je,je,je)),se.tlMean=Math.round(Se(0,0,Math.round(F.width*.1),Math.round(F.height*.1)))}Tn.push(se)})}return $r.call(this)},window.__cinerae={async grab(ae){return ke.set(ae,await dn()),ae},diff(ae,ve,se=10){const F=ke.get(ae),K=ke.get(ve);return!F||!K?-1:bn(F,K,se)},mean(ae,ve,se,F,K){const ce=ke.get(ae);if(!ce)return-1;let Se=0,je=0;for(let He=Math.round(se*270);He<Math.round(K*270);He++)for(let Ke=Math.round(ve*480);Ke<Math.round(F*480);Ke++){const Te=(He*480+Ke)*4;Se+=ce.data[Te]+ce.data[Te+1]+ce.data[Te+2],je++}return je?Math.round(Se/je/3):-1},kick(ae=12){return Pe.until=performance.now()+ae*1e3,Pe.results.length=0,Pe.prev=void 0,"armed"},kickResults(){return[...Pe.results]},async body(ae=.08,ve=3,se=.3){const F=await dn(),{grid:K,gw:ce,gh:Se,gain:je}=await t.readLive(),He=(Fe,tt)=>{let s=0;for(let h=-1;h<=1;h++)for(let b=-1;b<=1;b++){const w=Math.min(479,Math.max(0,Math.round(Fe)+b)),I=(Math.min(269,Math.max(0,Math.round(tt)+h))*480+w)*4;s+=.299*F.data[I]+.587*F.data[I+1]+.114*F.data[I+2]}return s/2295},Ke=new Float32Array(ce*Se);for(let Fe=0;Fe<Ke.length;Fe++)Ke[Fe]=1-Math.exp(-Math.max(0,K[Fe])*je);const Te=(Fe,tt)=>{let s=0;for(let h=-1;h<=1;h++)for(let b=-1;b<=1;b++)s+=Ke[Math.min(Se-1,Math.max(0,tt+h))*ce+Math.min(ce-1,Math.max(0,Fe+b))];return s/9},Qe=480/ce,wt=270/Se;let xe=0,_t=0,te=0,qn=0,In=0,ci=0,An=0,vn=0,un=0;for(let Fe=1;Fe<Se-1;Fe++)for(let tt=1;tt<ce-1;tt++){const s=Te(tt,Fe);if(s<=se)continue;if(ci++,s>.6){const we=He((tt+.5)*Qe,(Fe+.5)*wt);An++,vn+=we,un+=we*we}if(Te(tt-1,Fe)>se&&Te(tt+1,Fe)>se&&Te(tt,Fe-1)>se&&Te(tt,Fe+1)>se)continue;const h=Te(tt+1,Fe)-Te(tt-1,Fe),b=Te(tt,Fe+1)-Te(tt,Fe-1),w=Math.hypot(h,b);if(w<1e-4)continue;const x=h/w,I=b/w,$=(tt+.5)*Qe,U=(Fe+.5)*wt,J=He($+x*ve,U+I*ve),Y=He($-x*ve,U-I*ve),re=[];for(let we=-10;we<=10;we++)re.push(He($+x*we,U+I*we));let ze=0;for(let we=2;we<re.length;we++)ze=Math.max(ze,Math.abs(re[we]-re[we-2]));xe++,te+=J,qn+=Y,In+=ze,ze>=ae&&_t++}return{contour:xe,area:ci,pct:xe?Math.round(_t/xe*1e3)/10:0,step:xe?Math.round(In/xe*1e3)/1e3:0,meanIn:xe?Math.round(te/xe*1e3)/1e3:0,meanOut:xe?Math.round(qn/xe*1e3)/1e3:0,interior:An,inMean:An?Math.round(vn/An*1e3)/1e3:0,inStd:An?Math.round(Math.sqrt(Math.max(0,un/An-(vn/An)**2))*1e3)/1e3:0}},async mask(){const ae=await t.readMask();let ve=0,se=0,F=0;for(let K=0;K<ae.mask.length;K++)ve+=ae.conf[K],ae.mask[K]>.5&&se++,F=Math.max(F,ae.ghost[K]);return{on:ae.on,width:ae.width,height:ae.height,mask:Array.from(ae.mask,K=>Math.round(K*1e3)/1e3),conf:Math.round(ve/ae.mask.length*1e3)/1e3,area:Math.round(se/ae.mask.length*1e4)/1e4,ghostMax:Math.round(F*10)/10,body:It}},devices(){return{cameras:[...a.cameras],mics:[...a.mics]}},async live(){const{grid:ae,gain:ve}=await t.readLive(),se=Array.from(ae,K=>1-Math.exp(-Math.max(0,K)*ve)).filter(K=>K>.02).sort((K,ce)=>K-ce),F=se.length;return{cover:Math.round(F/ae.length*1e3)/1e3,p50:F?Math.round(se[F>>1]*100)/100:0,p90:F?Math.round(se[Math.floor(F*.9)]*100)/100:0,gain:Math.round(ve*10)/10}},downloads(){return[...Tn]}}}}v0();
