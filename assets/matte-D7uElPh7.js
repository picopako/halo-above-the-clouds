import{i as e,r as t}from"./index-DP984ebg.js";import{Cr as n,Fr as r,Ra as i,Wn as a,Wt as o,_o as s,co as c,lo as l,lr as u,sa as d,sr as f,t as p,tn as m}from"./config-Du3ShP9U.js";var h=1672,g={default:[700,1100],8:[420,620]},_=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,v=class v{static async create(e,t,n,{showW:r=!1}={}){let i=new v(e,t,n,r);return await i.load(),i}constructor(e,t,r,i){this.renderer=e,this.post=t,this.camera=r,this.showW=i,this.tex={},this.proj={},this.view=0,this.strength=1,this.feather=0,this.proxy=!0,this.useForce=!0,this.forceW=1,this.valid=!1;let a=e.getContext();this.type=a.getExtension(`EXT_float_blend`)?o:m,this.accRT=new s(t.w,t.h,{type:this.type,depthBuffer:!1,minFilter:n,magFilter:n}),this.subMat=new d({uniforms:{tDepth:{value:null},tRef:{value:null},uRefSize:{value:new c(h,941)},uLogF:{value:1},uTan:{value:new c(1,1)},uM:{value:new u},uD:{value:new l},uPTan:{value:new c(1,1)},uRamp:{value:new c(700,1100)},uFeather:{value:0},uW:{value:1},uCamY:{value:0},uUpV:{value:new l(0,1,0)},uProxyY:{value:p.top},tForce:{value:null},uForce:{value:0}},vertexShader:_,fragmentShader:`
        precision highp float;
        uniform sampler2D tDepth, tRef; uniform vec2 uRefSize, uTan, uPTan, uRamp; uniform float uLogF, uFeather, uW;
        uniform mat3 uM; uniform vec3 uD, uUpV; uniform float uCamY, uProxyY; varying vec2 vUv;
        uniform sampler2D tForce; uniform float uForce;
        // Catmull-Rom (16 texel fetches): sharp resampling for moving cameras, exact texel values at texel centres
        vec4 cr(float t){ float t2 = t * t, t3 = t2 * t;
          return vec4(-0.5 * t3 + t2 - 0.5 * t, 1.5 * t3 - 2.5 * t2 + 1.0, -1.5 * t3 + 2.0 * t2 + 0.5 * t, 0.5 * t3 - 0.5 * t2); }
        vec4 refAt(vec2 uv){
          vec2 p = uv * uRefSize - 0.5, i = floor(p), f = p - i;
          vec4 wx = cr(f.x), wy = cr(f.y);
          ivec2 mx = ivec2(uRefSize) - 1;
          vec4 c = vec4(0.0);
          for (int y = 0; y < 4; y++) {
            vec4 r = vec4(0.0);
            for (int x = 0; x < 4; x++) {
              ivec2 q = clamp(ivec2(i) + ivec2(x - 1, y - 1), ivec2(0), mx);
              r += texelFetch(tRef, q, 0) * wx[x];
            }
            c += r * wy[y];
          }
          return clamp(c, 0.0, 1.0);
        }
        void main(){
          float d = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r;
          float vz = exp2(d * uLogF) - 1.0;                 // log depth -> view depth (cleared: camera far = sky)
          vec3 vd = vec3((vUv * 2.0 - 1.0) * uTan, -1.0), vp = vd * vz;   // unjittered pixel-centre ray at that depth
          float far = smoothstep(uRamp.x, uRamp.y, length(vp));
          // project from the cloud-sea top where the ray crosses it before our geometry: the ref's cloud sea gets the
          // parallax of a cloud sea for moving cameras (at the exact ref camera any depth along the ray is the identity)
          float dy = dot(uUpV, vd);
          if (dy < -1e-4) { float tz = (uProxyY - uCamY) / dy; if (tz > 0.0 && tz < vz) vp = vd * tz; }
          vec3 q = uM * vp + uD;                            // projector view space
          float w = 0.0; vec3 c = vec3(0.0);
          if (q.z < -1.0) {
            vec2 uv = (q.xy / -q.z) / uPTan * 0.5 + 0.5;
            vec2 e = min(uv, 1.0 - uv) * uRefSize;            // px to the ref frame border
            float ed = min(e.x, e.y);
            float fr = uFeather > 0.0 ? smoothstep(0.0, uFeather, ed) : step(0.0, ed);
            // force-far mask (ref space): sky / far landscape of the ref where our near rock stands (stills)
            float fz = uForce > 0.0 ? textureLod(tForce, uv, 0.0).r * uForce : 0.0;
            w = max(far, fz) * fr;
            // bg alpha: ref-space keep mask (0 where the ref must never show, tools/matte_masks.json 'exclude')
            if (w > 0.0) { vec4 r = refAt(uv); c = r.rgb; w *= r.a; }
          }
          gl_FragColor = vec4(c * w, w) * uW;
        }`,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:201,blendSrcAlpha:201,blendDstAlpha:201}),this.compMat=new d({uniforms:{tAcc:{value:null},uFade:{value:1},uShowW:{value:+!!i}},vertexShader:_,fragmentShader:`
        uniform sampler2D tAcc; uniform float uFade, uShowW; varying vec2 vUv;
        void main(){
          vec4 m = texture2D(tAcc, vUv);
          gl_FragColor = uShowW > 0.5 ? vec4(vec3(m.a), 1.0) : vec4(clamp(m.rgb, 0.0, 1.0) * uFade, clamp(m.a, 0.0, 1.0));
        }`,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201}),this.compW=this.compMat.clone(),this.compW.blending=0,this.compW.uniforms=this.compMat.uniforms;let f=t.setSize.bind(t);t.setSize=(e,t)=>{f(e,t),this.setSize(e,t)}}async load(){let o=new i,s=new r(40,h/941,1,1e3);this.force={};let l=[];try{l=await(await fetch(`data/matte/force.json`)).json()}catch{l=[]}await Promise.all(l.map(async e=>{try{let t=await o.loadAsync(`data/matte/force_${e}.png`);t.colorSpace=``,t.generateMipmaps=!1,t.minFilter=t.magFilter=a,this.force[e]=t}catch{console.warn(`matte: no force mask for view`,e)}})),await Promise.all(Object.keys(t).map(async r=>{let i=+r;try{let e=await o.loadAsync(`data/matte/bg_${i}.png`);e.colorSpace=``,e.generateMipmaps=!1,e.minFilter=e.magFilter=n,this.tex[i]=e}catch{console.warn(`matte: no bg for view`,i);return}e(s,t[i]),s.updateMatrixWorld();let a=Math.tan(f.degToRad(s.fov)/2);this.proj[i]={rot:new u().setFromMatrix4(s.matrixWorldInverse),pos:s.position.clone(),tan:new c(a*h/941,a),ramp:g[i]||g.default}}))}set(e,t=1,n=0,r=1){this.view=this.tex[e]?e:0,this.strength=t,this.feather=n,this.forceW=r}get on(){return this.view>0&&this.strength>0}setSize(e,t){this.accRT.setSize(e,t)}clear(){this.valid=!1;let e=this.renderer;e.setRenderTarget(this.accRT),e.setClearColor(0,0),e.clear(),e.setClearColor(0,1)}sub(e){if(!this.on)return;let t=this.camera,n=this.proj[this.view],r=this.subMat.uniforms,i=Math.tan(f.degToRad(t.fov)/2)/t.zoom;r.tDepth.value=this.post.sceneRT.depthTexture,r.tRef.value=this.tex[this.view],r.uLogF.value=Math.log2(t.far+1),r.uTan.value.set(i*t.aspect,i);let a=new u().setFromMatrix4(t.matrixWorld);r.uM.value.copy(n.rot).multiply(a),r.uD.value.setFromMatrixPosition(t.matrixWorld).sub(n.pos).applyMatrix3(n.rot),r.uPTan.value.copy(n.tan),r.uRamp.value.set(n.ramp[0],n.ramp[1]),r.uFeather.value=this.feather,r.uW.value=e*this.strength;let o=this.useForce?this.force[this.view]:null;r.tForce.value=o||this.tex[this.view],r.uForce.value=o?this.forceW:0,r.uCamY.value=t.matrixWorld.elements[13],r.uProxyY.value=this.proxy?p.top:-1e7,r.uUpV.value.set(a.elements[1],a.elements[4],a.elements[7]),this.post.pass(this.subMat,this.accRT),this.valid=!0}prep(e){let t=this.post;return e===t.accumRT?this.valid:e===t.sceneRT||e===t.cloudRT?(this.clear(),this.sub(1),this.valid):!1}composite(e,t){let n=this.showW?this.compW:this.compMat;n.uniforms.tAcc.value=this.accRT.texture,n.uniforms.uFade.value=t,n.uniforms.uShowW.value=+!!this.showW,this.post.pass(n,e)}};export{v as Matte};