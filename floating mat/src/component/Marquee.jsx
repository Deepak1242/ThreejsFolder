import React from 'react';

function Marquee() {
  return (
    <div className="h-[10vh] w-full transparent  shadow-yellow-500/20 backdrop-blur-6xl pt-4  shadow-[0px_0px_35px_rgba(0,0,0,0.4)]  overflow-hidden z-50">
      <div className="whitespace-nowrap flex animate-marquee">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="text-white flex text-[2rem] mx-8  gap-5">
            <span className="text-yellow-500"> Creative </span> 
            
            <span className="text-yellow-500"> Innovative </span>
            <span className="text-yellow-500"> Bold</span>
          </span>
        ))}
      </div>
      <style >{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}

export default Marquee;