import{V as a,g as f,Q as g,E as v}from"./shaders-PW1iWrVs.js";function p(t){let n=t>>>0;return()=>{n+=1831565813;let e=n;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function m(t){const n=[];for(let e=0;e<t;e+=1)for(let i=0;i<t;i+=1)for(let o=0;o<t;o+=1){const r=Math.max(t-1,1);n.push(new a(e/r*2-1,i/r*2-1,o/r*2-1))}return n}function s(){return m(2)}function x(){return[...s(),...h()]}function y(){const t=[];for(let n=0;n<3;n+=1)for(const e of[-1,1])for(const i of[-1,1]){const o=[e,i],r=new a;let l=0;for(let c=0;c<3;c+=1)r.setComponent(c,c===n?0:o[l++]);t.push(r)}return[...s(),...t]}function w(){return[new a(1,1,1),new a(1,-1,-1),new a(-1,1,-1),new a(-1,-1,1)].map(t=>t.normalize())}function h(){return[new a(1,0,0),new a(-1,0,0),new a(0,1,0),new a(0,-1,0),new a(0,0,1),new a(0,0,-1)]}function b(){const t=h().map(e=>e.multiplyScalar(1.18)),n=s().map(e=>e.normalize().multiplyScalar(.76));return[...t,...n]}function u(){const t=(1+Math.sqrt(5))/2,n=[];for(const e of[-1,1])for(const i of[-1,1])n.push(new a(0,e,i*t).normalize(),new a(e,i*t,0).normalize(),new a(e*t,0,i).normalize());return n}function M(){const t=u(),n=new g().setFromEuler(new v(.46,.31,.18)),e=u().map(i=>i.multiplyScalar(.56).applyQuaternion(n));return[...t,...e,new a(0,0,0)]}function I(t){const n=t*t*2+6,e=Math.PI*(3-Math.sqrt(5));return Array.from({length:n},(i,o)=>{const r=1-o/Math.max(n-1,1)*2,l=Math.sqrt(Math.max(0,1-r*r)),c=o*e;return new a(Math.cos(c)*l,r,Math.sin(c)*l)})}function z(t){const n=t*4,e=Math.max(2,t-1),i=[];for(let o=0;o<n;o+=1)for(let r=0;r<e;r+=1){const l=o/n*Math.PI*2,c=r/e*Math.PI*2,d=.72+Math.cos(c)*.28;i.push(new a(Math.cos(l)*d,Math.sin(c)*.28,Math.sin(l)*d))}return i}function P(t){switch(t.arrangement){case"cube":return s();case"cubeFaces":return x();case"cubeEdges":return y();case"tetrahedron":return w();case"octahedron":return h();case"stellatedOctahedron":return b();case"icosahedron":return u();case"icosaCore":return M();case"fibonacci":return I(t.density);case"torus":return z(t.density);default:return m(t.density)}}function N(t){const n=p(t.seed),e=t.arrangement==="lattice"?1:1.12;return P(t).map(o=>{o.multiplyScalar(t.spacing*e),o.add(new a(n()-.5,n()-.5,n()-.5).multiplyScalar(t.jitter));const r=f.clamp(.5+o.z*.14-o.y*.08+(n()-.5)*.12,0,1);return{position:o,tone:r}}).sort((o,r)=>o.position.z-r.position.z)}const C=`
  attribute vec3 aBarycentric;
  attribute float aInstanceTone;
  attribute float aInstanceHighlight;
  attribute float aInstanceAccent;
  attribute float aInstanceDepthFade;
  attribute vec4 aNeighborLight0;
  attribute vec4 aNeighborLight1;

  uniform float uFieldExtent;
  uniform float uCenterRadius;
  uniform float uDepthRange;
  uniform float uSpillFocus;

  varying vec3 vBarycentric;
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  varying vec3 vLocalPosition;
  varying vec3 vInstancePosition;
  varying vec4 vInstanceData;
  varying float vNeighborGlow;
  varying float vInstanceHighlight;
  varying float vInstanceAccent;
  varying float vInstanceDepthFade;

  float neighborLobe(vec4 light, vec3 localNormal) {
    float enabled = step(0.0001, light.w);
    vec3 direction = light.xyz * inversesqrt(max(dot(light.xyz, light.xyz), 0.0001));
    return enabled * light.w * pow(max(dot(localNormal, direction), 0.0), uSpillFocus);
  }

  void main() {
    vBarycentric = aBarycentric;
    vInstanceHighlight = aInstanceHighlight;
    vInstanceAccent = aInstanceAccent;
    vInstanceDepthFade = aInstanceDepthFade;
    vLocalPosition = position;
    vInstancePosition = instanceMatrix[3].xyz;
    float instanceScale = length(instanceMatrix[0].xyz);

    float extent = max(uFieldExtent, 0.001);
    float centerProximity = 1.0 - smoothstep(0.025, max(uCenterRadius, 0.03), length(vInstancePosition) / extent);
    vec3 fieldWorldCenter = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    vec3 instanceWorldCenter = (modelMatrix * vec4(vInstancePosition, 1.0)).xyz;
    vec3 fieldToCamera = normalize(cameraPosition - fieldWorldCenter);
    float fieldWorldScale = max(length(modelMatrix[0].xyz), 0.001);
    float relativeDepth = dot(instanceWorldCenter - fieldWorldCenter, fieldToCamera) / (extent * fieldWorldScale);
    float depthRange = max(uDepthRange, 0.04);
    float frontness = smoothstep(-depthRange, depthRange, relativeDepth);
    vInstanceData = vec4(aInstanceTone, instanceScale, centerProximity, frontness);
    vec3 localNormal = normalize(normal);
    vNeighborGlow = neighborLobe(aNeighborLight0, localNormal) + neighborLobe(aNeighborLight1, localNormal);
    vNormal = normalize(normalMatrix * normal);

    vec4 instancePosition = instanceMatrix * vec4(position, 1.0);
    vec4 worldPosition = modelMatrix * instancePosition;
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,D={noise:0,vertical:1,radial:2,helix:3,cellular:4},E={clean:0,plasma:1,electric:2,chromatic:3};export{E,D as T,N as c,C as m};
