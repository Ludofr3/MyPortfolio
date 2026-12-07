import { createRef, useEffect, useLayoutEffect, useMemo } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Suspense } from 'react';
import { useGLTF } from '@react-three/drei';
import PropTypes from 'prop-types';
import { baseUrl } from '../config';
import CameraManager from '../components/CameraManager';
import CanvasLoader from '../components/CanvasLoader';
import { OldComputers } from '../components/OldComputers';
import SpotLightWithTarget from '../components/SpotLightWithTarget';

const WebGLContextMonitor = ({ onSceneError }) => {
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    const handleContextLost = (event) => {
      event.preventDefault();
      onSceneError(new Error('The WebGL context was lost.'));
    };

    gl.domElement.addEventListener('webglcontextlost', handleContextLost);
    return () => gl.domElement.removeEventListener('webglcontextlost', handleContextLost);
  }, [gl, onSceneError]);

  return null;
};

WebGLContextMonitor.propTypes = {
  onSceneError: PropTypes.func.isRequired,
};

const HeroScene = ({
  sizes,
  activeSpline,
  setCurrentSection,
  isMobile,
  prefersReducedMotion,
  onScreenClick,
  onAnimatingChange,
  onSceneError,
}) => {
  const { nodes, materials } = useGLTF(`${baseUrl}assets/models/OldComputers.glb`);
  const invalidate = useThree((state) => state.invalidate);
  const screenTargets = useMemo(() => ({
    Work: createRef(),
    About: createRef(),
    Contact: createRef(),
    Projects: createRef(),
  }), []);
  const modelTransformKey = `${sizes.deskPosition.join(',')}:${sizes.deskScale}`;

  useLayoutEffect(() => {
    invalidate();
  }, [nodes, invalidate]);

  return (
    <>
      <CameraManager
        activeSpline={activeSpline}
        setCurrentSection={setCurrentSection}
        screenTargets={screenTargets}
        modelTransformKey={modelTransformKey}
        isMobile={isMobile}
        onAnimatingChange={onAnimatingChange}
      />
      <group position={sizes.deskPosition} scale={sizes.deskScale}>
        <OldComputers
          nodes={nodes}
          materials={materials}
          screenTargets={screenTargets}
          prefersReducedMotion={prefersReducedMotion}
          onScreenClick={onScreenClick}
          onSceneError={onSceneError}
          isMobile={isMobile}
        />
      </group>
      <ambientLight intensity={0.22} />
      <SpotLightWithTarget
        position={[0, 10, 0]}
        targetHeight={[0, 0, -2]}
        distance={32}
        angle={Math.PI / 6}
        attenuation={16}
        anglePower={3}
        radiusTop={0.6}
        radiusBottom={16}
        color="#ffffff"
        intensity={8}
      />
    </>
  );
};

HeroScene.propTypes = {
  sizes: PropTypes.object.isRequired,
  activeSpline: PropTypes.string,
  setCurrentSection: PropTypes.func.isRequired,
  isMobile: PropTypes.bool,
  prefersReducedMotion: PropTypes.bool,
  onScreenClick: PropTypes.func.isRequired,
  onAnimatingChange: PropTypes.func.isRequired,
  onSceneError: PropTypes.func.isRequired,
};

const HeroCanvas = ({
  sizes,
  activeSpline,
  setCurrentSection,
  isMobile,
  isAnimating,
  prefersReducedMotion,
  onScreenClick,
  onAnimatingChange,
  onSceneError,
}) => (
  <Canvas
    className="w-full h-full"
    dpr={isMobile ? 1 : [1, 1.5]}
    frameloop={isAnimating ? 'always' : 'demand'}
    gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
  >
    <WebGLContextMonitor onSceneError={onSceneError} />
    <Suspense fallback={<CanvasLoader />}>
      <HeroScene
        sizes={sizes}
        activeSpline={activeSpline}
        setCurrentSection={setCurrentSection}
        isMobile={isMobile}
        prefersReducedMotion={prefersReducedMotion}
        onScreenClick={onScreenClick}
        onAnimatingChange={onAnimatingChange}
        onSceneError={onSceneError}
      />
    </Suspense>
  </Canvas>
);

HeroCanvas.propTypes = {
  sizes: PropTypes.object.isRequired,
  activeSpline: PropTypes.string,
  setCurrentSection: PropTypes.func.isRequired,
  isMobile: PropTypes.bool,
  isAnimating: PropTypes.bool,
  prefersReducedMotion: PropTypes.bool,
  onScreenClick: PropTypes.func.isRequired,
  onAnimatingChange: PropTypes.func.isRequired,
  onSceneError: PropTypes.func.isRequired,
};

export default HeroCanvas;
