'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, useTexture } from '@react-three/drei';
import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import type { ThreeEvent } from '@react-three/fiber';

const ASSET_BASE = '/portfolio_new/assets/images/optimized/';

class ViewerErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error('3D viewer failed to initialize:', error);
  }

  render() {
    if (this.state.failed) {
      return <div className="viewer-fallback">3D-Ansicht nicht verfügbar</div>;
    }
    return this.props.children;
  }
}


type MotionHandlers = {
  onPointerDown: (event: ThreeEvent<PointerEvent>) => void;
  onPointerMove: (event: ThreeEvent<PointerEvent>) => void;
  onPointerUp: (event: ThreeEvent<PointerEvent>) => void;
  onPointerCancel: () => void;
};

function useSculptureMotion(
  ref: React.MutableRefObject<THREE.Group | null>,
  enabled: boolean,
  baseRotation: [number, number, number]
): MotionHandlers {
  const drag = useRef({ active: false, x: 0, y: 0 });

  useFrame((state, delta) => {
    if (!ref.current) return;
    if (enabled && !drag.current.active) ref.current.rotation.y += delta * 0.18;

    const targetX = baseRotation[0] + (enabled ? state.pointer.y * 0.035 : 0);
    const targetZ = baseRotation[2] + (enabled ? -state.pointer.x * 0.025 : 0);
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, targetX, 0.04);
    ref.current.rotation.z = THREE.MathUtils.lerp(ref.current.rotation.z, targetZ, 0.04);
  });

  return {
    onPointerDown: (event) => {
      event.stopPropagation();
      drag.current = {
        active: true,
        x: event.nativeEvent.clientX,
        y: event.nativeEvent.clientY
      };
    },
    onPointerMove: (event) => {
      if (!drag.current.active || !ref.current) return;
      const dx = event.nativeEvent.clientX - drag.current.x;
      const dy = event.nativeEvent.clientY - drag.current.y;
      ref.current.rotation.y += dx * 0.005;
      ref.current.rotation.x += dy * 0.005;
      drag.current = {
        active: true,
        x: event.nativeEvent.clientX,
        y: event.nativeEvent.clientY
      };
    },
    onPointerUp: () => {
      drag.current.active = false;
    },
    onPointerCancel: () => {
      drag.current.active = false;
    }
  };
}

function TextureSetup({ textures }: { textures: THREE.Texture[] }) {
  useEffect(() => {
    textures.forEach((texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 4;
      texture.needsUpdate = true;
    });
  }, [textures]);
  return null;
}

function GoldAward({ enabled, centered = false }: { enabled: boolean; centered?: boolean }) {
  const group = useRef<THREE.Group>(null);
  const textures = useTexture({
    frame: '/portfolio_new/assets/images/rahmen.jpg',
    plaque: ASSET_BASE + 'goldplatte.jpg',
    back: ASSET_BASE + 'goldplattehinten.jpg'
  });
  const motion = useSculptureMotion(group, enabled, [0.1, -0.3, 0]);

  return (
    <group ref={group} position={[centered ? 0 : -2.5, 0.42, 0]} rotation={[0.1, -0.3, 0]} {...motion}>
      <TextureSetup textures={[textures.frame, textures.plaque, textures.back]} />
      <mesh position={[0, 2.1, 0.15]}>
        <boxGeometry args={[3.5, 0.3, 0.3]} />
        <meshBasicMaterial map={textures.frame} color="#ffffff" />
      </mesh>
      <mesh position={[0, -2.1, 0.15]}>
        <boxGeometry args={[3.5, 0.3, 0.3]} />
        <meshBasicMaterial map={textures.frame} color="#ffffff" />
      </mesh>
      <mesh position={[-1.6, 0, 0.15]}>
        <boxGeometry args={[0.3, 4.1, 0.3]} />
        <meshBasicMaterial map={textures.frame} color="#ffffff" />
      </mesh>
      <mesh position={[1.6, 0, 0.15]}>
        <boxGeometry args={[0.3, 4.1, 0.3]} />
        <meshBasicMaterial map={textures.frame} color="#ffffff" />
      </mesh>
      <mesh position={[0, 0, -0.025]}>
        <boxGeometry args={[3.5, 4.5, 0.05]} />
        <meshStandardMaterial map={textures.back} color="#ffffff" roughness={0.1} metalness={0} emissive="#101010" emissiveIntensity={0.05} />
      </mesh>
      <mesh position={[0, 0, 0.15]}>
        <boxGeometry args={[2.762, 3.9, 0.02]} />
        <meshStandardMaterial map={textures.plaque} color="#ffffff" roughness={0.1} metalness={0} emissive="#101010" emissiveIntensity={0.05} />
      </mesh>
    </group>
  );
}

const baseFaces = ['boden-vorne.jpg', 'boden-hinten.jpg', 'boden-vorne.jpg', 'boden-unten.jpg', 'boden-links.jpg', 'boden-rechts.jpg'];
const lidFaces = ['deckel-vorne.jpg', 'deckel-hinten.jpg', 'deckel-oben.jpg', 'deckel-links.jpg', 'deckel-links.jpg', 'deckel-links.jpg'];

function DeluxeBox({ enabled, centered = false }: { enabled: boolean; centered?: boolean }) {
  const group = useRef<THREE.Group>(null);
  const baseTextures = useTexture(
    Object.fromEntries(baseFaces.map((file, index) => [String(index), ASSET_BASE + 'deluxebox/' + file]))
  );
  const lidTextures = useTexture(
    Object.fromEntries(lidFaces.map((file, index) => [String(index), ASSET_BASE + 'deluxebox/' + file]))
  );
  const motion = useSculptureMotion(group, enabled, [0, (3 * Math.PI) / 2 - 0.3, -Math.PI / 2]);
  const allTextures = [...Object.values(baseTextures), ...Object.values(lidTextures)];

  const baseMaterials = baseFaces.map((_, index) => (
    <meshStandardMaterial
      key={'base-' + index}
      attach={'material-' + index}
      map={baseTextures[String(index)]}
      color="#ffffff"
      metalness={0.2}
      roughness={0.7}
    />
  ));

  const lidMaterials = lidFaces.map((_, index) => (
    index === 3 ? (
      <meshStandardMaterial key={'lid-' + index} attach={'material-' + index} color="#eeeeee" roughness={0.8} metalness={0.1} emissive="#202020" emissiveIntensity={0.2} />
    ) : (
      <meshStandardMaterial
        key={'lid-' + index}
        attach={'material-' + index}
        map={lidTextures[String(index)]}
        color="#ffffff"
        metalness={0.2}
        roughness={0.7}
      />
    )
  ));

  return (
    <group ref={group} position={[centered ? 0 : 2.5, 0.42, 0]} rotation={[0, (3 * Math.PI) / 2 - 0.3, -Math.PI / 2]} {...motion}>
      <TextureSetup textures={allTextures} />
      <mesh>
        <boxGeometry args={[3.4, 0.9, 2.8]} />
        {baseMaterials}
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <boxGeometry args={[3.5, 0.4, 2.9]} />
        {lidMaterials}
      </mesh>
    </group>
  );
}

function useViewerVisibility(ref: React.MutableRefObject<HTMLDivElement | null>) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '320px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  return visible;
}

function useScrollPause() {
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    let timeout: number | undefined;

    const handleScroll = () => {
      setScrolling(true);
      if (timeout) window.clearTimeout(timeout);
      timeout = window.setTimeout(() => setScrolling(false), 140);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeout) window.clearTimeout(timeout);
    };
  }, []);

  return scrolling;
}

function Scene({ variant, enabled }: { variant: 'award' | 'box' | 'both'; enabled: boolean }) {
  const { viewport } = useThree();
  const compact = viewport.width < 8;
  const objectScale = compact ? 0.72 : 1;

  return (
    <>
      {variant !== 'box' && (
        <group scale={variant === 'award' ? (compact ? 0.82 : 1.05) : objectScale}>
          <GoldAward enabled={enabled} centered={variant === 'award'} />
        </group>
      )}
      {variant !== 'award' && (
        <group scale={objectScale}>
          <DeluxeBox enabled={enabled} centered={variant === 'box'} />
        </group>
      )}
      <ContactShadows frames={1} resolution={256} position={[0, -2.5, 0]} opacity={0.22} scale={9} blur={2.2} far={4} />
    </>
  );
}

export function ObjectViewer({ variant = 'both', label }: { variant?: 'award' | 'box' | 'both'; label?: string }) {
  const shellRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const pointerStart = useRef({ x: 0, y: 0 });
  const scrolling = useScrollPause();

  useEffect(() => {
    if (!expanded) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [expanded]);
  const visible = useViewerVisibility(shellRef);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 640px)');
    const syncMobile = () => setMobile(media.matches);
    syncMobile();
    media.addEventListener('change', syncMobile);
    return () => media.removeEventListener('change', syncMobile);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setEnabled(!media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  return (
    <ViewerErrorBoundary>
      <div
        ref={shellRef}
        className={'viewer-shell' + (expanded ? ' viewer-shell-expanded' : '')}
        aria-label={label || 'Interaktiver 3D-Viewer'}
        onPointerDown={(event) => {
          pointerStart.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={(event) => {
          const moved = Math.hypot(
            event.clientX - pointerStart.current.x,
            event.clientY - pointerStart.current.y
          );

          if (event.target instanceof HTMLCanvasElement && moved < 6) {
            setExpanded(true);
          }
        }}
      >
        <button
          className="viewer-expand-button"
          type="button"
          aria-label={expanded ? '3D-Ansicht schließen' : '3D-Ansicht vergrößern'}
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? '×' : '↗'}
        </button>
        {!visible && <div className="viewer-loading">3D-Ansicht wird geladen</div>}
        {visible && <Canvas
        dpr={[1, 1.5]}
        camera={{ fov: 45, position: [0, 0.5, 10] }}
        frameloop={scrolling ? 'never' : 'always'}
        gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1;
          gl.outputColorSpace = THREE.SRGBColorSpace;
        }}
      >
        <ambientLight intensity={2} />
        <pointLight intensity={1.2} position={[5, 5, 5]} />
        <hemisphereLight intensity={1.2} color="#ffffff" groundColor="#444444" position={[0, 5, 0]} />
        <spotLight intensity={2.5} position={[5, 10, 10]} />
        <pointLight color="#D4AF37" intensity={0.8} position={[-8, -2, 5]} />
        <directionalLight intensity={0.9} position={[0, 5, -10]} />
          <Scene variant={variant} enabled={enabled} />
        </Canvas>}
      </div>
    </ViewerErrorBoundary>
  );
}