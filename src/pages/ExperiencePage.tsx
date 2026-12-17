import React from 'react';
import { StudioCanvas } from '../three/StudioScene';
import { StudioHUD } from '../components/StudioHUD';

export const ExperiencePage: React.FC = () => {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#040509]">
      <StudioCanvas interactive={true} autoOrbit={false} />
      <StudioHUD />
    </div>
  );
};
