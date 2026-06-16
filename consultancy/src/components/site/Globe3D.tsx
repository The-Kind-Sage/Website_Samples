import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function useImageTexture(url: string): THREE.Texture | null {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.crossOrigin = "anonymous";
    loader.load(
      url,
      (t) => {
        t.colorSpace = THREE.SRGBColorSpace;
        t.minFilter = THREE.LinearMipMapLinearFilter;
        t.magFilter = THREE.LinearFilter;
        t.generateMipmaps = true;
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.ClampToEdgeWrapping;
        t.needsUpdate = true;
        setTex(t);
      },
      undefined,
      () => {}
    );
  }, [url]);
  return tex;
}

const VS = `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
void main(){
  vUv=uv;
  vNormal=normalize((modelMatrix*vec4(normal,0.)).xyz);
  vec4 wp=modelMatrix*vec4(position,1.);
  vWorldPos=wp.xyz;
  gl_Position=projectionMatrix*viewMatrix*wp;
}`;

const FS = `
uniform sampler2D uDay;
uniform sampler2D uNight;
uniform sampler2D uSpec;
uniform sampler2D uBump;
uniform sampler2D uClouds;
uniform vec3 uSun;
uniform vec3 uCam;
uniform float uHasDay;
uniform float uHasNight;
uniform float uHasClouds;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
void main(){
  vec3 N=normalize(vNormal);
  float bs=0.035;
  vec2 ts=vec2(1./4096.,1./2048.);
  float bL=texture2D(uBump,vUv-vec2(ts.x,0.)).r;
  float bR=texture2D(uBump,vUv+vec2(ts.x,0.)).r;
  float bD=texture2D(uBump,vUv-vec2(0.,ts.y)).r;
  float bU=texture2D(uBump,vUv+vec2(0.,ts.y)).r;
  vec3 bN=normalize(N+bs*vec3(bL-bR,bD-bU,0.));
  float NdL=dot(bN,uSun);
  float diff=max(0.,NdL);
  float term=smoothstep(-.12,.22,NdL);
  vec4 day=texture2D(uDay,vUv);
  if(uHasDay<.5) day=vec4(.15,.25,.12,1.);
  day.rgb=pow(day.rgb,vec3(2.2));
  // Boost blues (oceans) and greens (land) for a vibrant lit-Earth look
  float sp0=texture2D(uSpec,vUv).r; // water mask: 1=water
  vec3 oceanTint=vec3(.05,.55,.95);
  vec3 landTint=vec3(.25,.95,.45);
  vec3 tinted=mix(day.rgb*landTint*1.35, day.rgb*oceanTint*1.5, sp0);
  day.rgb=mix(day.rgb, tinted, .75);
  vec3 amb=vec3(.10,.18,.28);
  vec3 sun=vec3(1.,.98,.94);
  vec3 lit=day.rgb*(amb+sun*diff*1.55);
  float sp=sp0;
  vec3 V=normalize(uCam-vWorldPos);
  vec3 H=normalize(uSun+V);
  float spec=pow(max(0.,dot(bN,H)),110.)*sp*1.1;
  lit+=spec*vec3(.8,.95,1.);
  if(uHasClouds>.5){
    float cl=texture2D(uClouds,vUv).r;
    float cLight=smoothstep(-.1,.4,NdL);
    vec3 cCol=vec3(cl)*(.15+cLight*1.0);
    lit=mix(lit,cCol,cl*.4*term);
  }
  vec4 night=texture2D(uNight,vUv);
  if(uHasNight<.5) night=vec4(0.);
  // Add a faint blue glow on the night side so it still reads as "lit up"
  vec3 nightCol=night.rgb*night.a*1.8 + vec3(.02,.08,.18)*(1.-sp0)*.4 + vec3(.0,.05,.15)*sp0*.5;
  float nMix=1.-term;
  vec3 final=mix(lit,nightCol,nMix);
  float fres=pow(1.-max(0.,dot(N,V)),3.);
  final+=vec3(.2,.55,1.)*fres*.35;
  final=pow(final,vec3(1./2.2));
  gl_FragColor=vec4(final,1.);
}`;

const ATMO_VS = `
varying vec3 vWP;varying vec3 vWN;
void main(){
  vec4 wp=modelMatrix*vec4(position,1.);
  vWP=wp.xyz;vWN=normalize((modelMatrix*vec4(normal,0.)).xyz);
  gl_Position=projectionMatrix*viewMatrix*wp;
}`;
const ATMO_FS = `
uniform vec3 uSun;uniform vec3 uCam;
varying vec3 vWP;varying vec3 vWN;
void main(){
  vec3 V=normalize(uCam-vWP);vec3 N=normalize(vWN);
  float rim=1.-max(0.,dot(N,V));float rp=pow(rim,2.6);
  float sf=max(0.,dot(N,uSun));
  vec3 col=mix(vec3(.15,.7,.85),vec3(.55,1.,.8),sf*.6);
  float t=pow(max(0.,1.-abs(dot(N,uSun))),4.);
  col=mix(col,vec3(.3,1.,.6),t*.5*rp);
  float a=min(rp*1.6,.95)*clamp(dot(N,uSun)+.55,.4,1.);
  gl_FragColor=vec4(col,a);
}`;

const TEX_DAY = "https://unpkg.com/three-globe@2.41.12/example/img/earth-blue-marble.jpg";
const TEX_NIGHT = "https://unpkg.com/three-globe@2.41.12/example/img/earth-night.jpg";
const TEX_BUMP = "https://unpkg.com/three-globe@2.41.12/example/img/earth-topology.png";
const TEX_SPEC = "https://unpkg.com/three-globe@2.41.12/example/img/earth-water.png";
const TEX_CLOUDS = "https://unpkg.com/three-globe@2.41.12/example/img/earth-clouds.png";

function Earth({ autoRotate = true }: { autoRotate?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const cloudRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();
  const sun = useRef(new THREE.Vector3(5, 3, 4).normalize());

  const dayTex = useImageTexture(TEX_DAY);
  const nightTex = useImageTexture(TEX_NIGHT);
  const cloudTex = useImageTexture(TEX_CLOUDS);
  const bumpTex = useImageTexture(TEX_BUMP);
  const specTex = useImageTexture(TEX_SPEC);

  const whiteTex = useMemo(() => {
    const d = new Uint8Array([128, 128, 128, 255]);
    const t = new THREE.DataTexture(d, 1, 1, THREE.RGBAFormat);
    t.needsUpdate = true;
    return t;
  }, []);

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uDay: { value: whiteTex },
          uNight: { value: whiteTex },
          uSpec: { value: whiteTex },
          uBump: { value: whiteTex },
          uClouds: { value: whiteTex },
          uSun: { value: sun.current },
          uCam: { value: new THREE.Vector3() },
          uHasDay: { value: 0 },
          uHasNight: { value: 0 },
          uHasClouds: { value: 0 },
        },
        vertexShader: VS,
        fragmentShader: FS,
      }),
    [whiteTex]
  );

  useEffect(() => { if (dayTex) { mat.uniforms.uDay.value = dayTex; mat.uniforms.uHasDay.value = 1; } }, [dayTex, mat]);
  useEffect(() => { if (nightTex) { mat.uniforms.uNight.value = nightTex; mat.uniforms.uHasNight.value = 1; } }, [nightTex, mat]);
  useEffect(() => { if (cloudTex) { mat.uniforms.uClouds.value = cloudTex; mat.uniforms.uHasClouds.value = 1; } }, [cloudTex, mat]);
  useEffect(() => { if (bumpTex) { mat.uniforms.uBump.value = bumpTex; } }, [bumpTex, mat]);
  useEffect(() => { if (specTex) { mat.uniforms.uSpec.value = specTex; } }, [specTex, mat]);

  const atmoMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uSun: { value: sun.current }, uCam: { value: new THREE.Vector3() } },
        vertexShader: ATMO_VS,
        fragmentShader: ATMO_FS,
        transparent: true,
        depthWrite: false,
        side: THREE.BackSide,
      }),
    []
  );

  useFrame((_s, dt) => {
    if (!groupRef.current) return;
    if (autoRotate) groupRef.current.rotation.y += dt * 0.06;
    mat.uniforms.uCam.value.copy(camera.position);
    atmoMat.uniforms.uCam.value.copy(camera.position);
    if (cloudRef.current) cloudRef.current.rotation.y += dt * 0.008;
  });

  return (
    <group ref={groupRef}>
      <mesh material={mat}>
        <sphereGeometry args={[2, 192, 96]} />
      </mesh>
      <mesh ref={cloudRef}>
        <sphereGeometry args={[2.018, 64, 32]} />
        <meshBasicMaterial
          map={cloudTex}
          transparent
          opacity={cloudTex ? 0.28 : 0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh material={atmoMat}>
        <sphereGeometry args={[2.12, 96, 48]} />
      </mesh>
    </group>
  );
}

export function Globe3D() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="relative aspect-square w-full max-w-[560px] mx-auto">
      <div className="absolute inset-0 rounded-full bg-aurora opacity-60 blur-2xl" />
      {mounted && (
        <Canvas
          className="relative !h-full !w-full"
          camera={{ position: [0, 0, 5.5], fov: 45 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.6} />
          <Earth autoRotate />
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            autoRotate={false}
            rotateSpeed={0.5}
          />
        </Canvas>
      )}
    </div>
  );
}

export default Globe3D;
