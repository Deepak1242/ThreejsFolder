import React from 'react';

const HeroComponent = () => {
  return (
    <div className="w-full h-full flex items-center pl-[50%] fixed left-[10%] -top-[5%]">
      <div className="ml-[10%] max-w-[600px]">
        <div className="text-yellow-500 leading-tight" style={{
          textShadow: '0 0 10px rgba(0,0,0,0.5)',
          fontSize: 'clamp(1.5rem, 3vw, 2.5rem)'
        }}>
          Join
        </div>
        <div className="text-yellow-500 leading-tight" style={{
          textShadow: '0 0 10px rgba(0,0,0,0.5)',
          fontSize: 'clamp(2rem, 4vw, 3.5rem)'
        }}>
          This
        </div>
        <div className="text-yellow-500 leading-tight" style={{
          textShadow: '0 0 10px rgba(0,0,0,0.5)',
          fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
          fontWeight: 'bold',
        }}>
          Revolution*
        </div>
      </div>
    </div>
  );
};

export default HeroComponent;