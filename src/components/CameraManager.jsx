import { useRef, useLayoutEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import PropTypes from 'prop-types';

const CameraManager = ({
  activeSpline,
  setCurrentSection,
  screenTargets,
  modelTransformKey,
  isMobile,
  onAnimatingChange,
}) => {
  const { camera, invalidate, size } = useThree();
  const cameraRef = useRef(camera);
  const progressRef = useRef(0);
  const cameraPosition = useRef(new THREE.Vector3());
  const previousTransition = useRef(null);
  const [curve, setCurve] = useState(null);
  const [targetPosition, setTargetPosition] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const animationDuration = 5;

  useLayoutEffect(() => {
    cameraRef.current.near = 0.01;
    const isShortLandscape = size.height <= 500 && size.width > size.height;

    if (isShortLandscape) {
      cameraRef.current.position.set(0, 5.2, 8.5);
    } else if (isMobile) {
      cameraRef.current.position.set(0, 4.5, 10.5);
    } else {
      cameraRef.current.position.set(0, 5.53789, 10.4679);
    }
    cameraRef.current.lookAt(isMobile && !isShortLandscape ? 0.5 : 0, 0, 0);
    cameraRef.current.updateProjectionMatrix();
    invalidate();
  }, [isMobile, invalidate, size.height, size.width]);

  useLayoutEffect(() => {
    if (activeSpline === null) {
      return;
    }

    const targetObject = screenTargets[activeSpline]?.current;
    if (!targetObject?.geometry) {
      console.error(`Écran cible introuvable pour ${activeSpline}`);
      setIsAnimating(false);
      onAnimatingChange?.(false);
      return;
    }

    targetObject.updateWorldMatrix(true, false);
    targetObject.geometry.computeBoundingBox();
    const target = targetObject.localToWorld(
      targetObject.geometry.boundingBox.getCenter(new THREE.Vector3())
    );
    const screenNormal = new THREE.Vector3(0, 0, 1)
      .transformDirection(targetObject.matrixWorld);
    const approachPosition = target.clone().addScaledVector(screenNormal, 0.8);
    const startPosition = cameraRef.current.position.clone();
    const firstControlPoint = startPosition.clone()
      .lerp(approachPosition, 0.3)
      .add(new THREE.Vector3(0, 2.2, 0));
    const secondControlPoint = target.clone()
      .addScaledVector(screenNormal, 4.2)
      .add(new THREE.Vector3(0, 0.6, 0));
    const transitionKey = `${activeSpline}:${modelTransformKey}`;

    if (previousTransition.current !== transitionKey) {
      progressRef.current = 0;
      previousTransition.current = transitionKey;
    }

    setCurve(new THREE.CubicBezierCurve3(
      startPosition,
      firstControlPoint,
      secondControlPoint,
      approachPosition
    ));
    setTargetPosition(target);
    setIsAnimating(true);
    onAnimatingChange?.(true);
    invalidate();
  }, [activeSpline, screenTargets, modelTransformKey, onAnimatingChange, invalidate]);

  useFrame((state, delta) => {
    if (isAnimating && curve && targetPosition) {
      const speed = delta / animationDuration;
      const newProgress = Math.min(progressRef.current + speed, 1);
      progressRef.current = newProgress;

      curve.getPointAt(newProgress, cameraPosition.current);
      cameraRef.current.position.copy(cameraPosition.current);

      cameraRef.current.lookAt(targetPosition);

      if (newProgress >= 1) {
        setIsAnimating(false);
        onAnimatingChange?.(false);
        setCurrentSection(`#${activeSpline}`);
        setCurve(null);
        setTargetPosition(null);
      }
    }
  });

  return null;
};

CameraManager.propTypes = {
  activeSpline: PropTypes.string,
  setCurrentSection: PropTypes.func.isRequired,
  screenTargets: PropTypes.object.isRequired,
  modelTransformKey: PropTypes.string.isRequired,
  isMobile: PropTypes.bool,
  onAnimatingChange: PropTypes.func,
};

export default CameraManager;
