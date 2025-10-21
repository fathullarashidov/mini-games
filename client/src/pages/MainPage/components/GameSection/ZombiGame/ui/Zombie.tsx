// src/components/ZombieGame/Zombie.tsx
import React, { useState, useEffect } from 'react';
import { ZombieContainer, ZombieImage, HealthBar } from './Zombie.style';

interface ZombieProps {
  type: 'normal' | 'disco' | 'girl' | 'giant';
  onClick: () => void;
  clicksNeeded: number;
  currentClicks: number;
}

const Zombie: React.FC<ZombieProps> = ({ 
  type, 
  onClick,
  clicksNeeded,
  currentClicks
}) => {
  const [position, setPosition] = useState(0);
  
  useEffect(() => {
    const moveInterval = setInterval(() => {
      setPosition(prev => {
        const newPos = prev + 1;
        return newPos > 80 ? 80 : newPos;
      });
    }, 50);
    
    return () => clearInterval(moveInterval);
  }, []);
  
  const handleClick = () => {
    const newClicks = currentClicks + 1;
    if (newClicks >= clicksNeeded) {
      onClick();
    }
  };
  
  const getZombieImage = () => {
    switch (type) {
      case 'normal': return '/zombies/normal.png';
      case 'disco': return '/zombies/disco.png';
      case 'girl': return '/zombies/girl.png';
      case 'giant': return '/zombies/giant.png';
      default: return '/zombies/normal.png';
    }
  };
  
  return (
    <ZombieContainer 
      style={{ bottom: `${position}%` }}
      onClick={handleClick}
      data-type={type}
    >
      <ZombieImage src={getZombieImage()} alt="zombie" />
      {clicksNeeded > 1 && (
        <HealthBar>
          <div style={{ 
            width: `${(currentClicks / clicksNeeded) * 100}%`,
            backgroundColor: currentClicks >= clicksNeeded ? 'green' : 'red'
          }} />
        </HealthBar>
      )}
    </ZombieContainer>
  );
};

export default Zombie;