import React from 'react';
import { ThreeEvent } from '@react-three/fiber';
import { ObjectId } from '../data/studioCatalog';
import { useStudioStore } from '../store/useStudioStore';

interface InteractiveGroupProps {
  id: ObjectId;
  children: React.ReactNode;
  position?: [number, number, number];
  rotation?: [number, number, number];
  onInteract?: () => void;
}

export const InteractiveGroup: React.FC<InteractiveGroupProps> = ({
  id,
  children,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  onInteract,
}) => {
  const focusObjectIn3D = useStudioStore((s) => s.focusObjectIn3D);
  const setHoveredObject = useStudioStore((s) => s.setHoveredObject);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    focusObjectIn3D(id, false);
    if (onInteract) onInteract();
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    setHoveredObject(id);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    setHoveredObject(null);
  };

  return (
    <group
      position={position}
      rotation={rotation}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {children}
    </group>
  );
};
