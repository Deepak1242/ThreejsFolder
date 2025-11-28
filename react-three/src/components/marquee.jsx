import React from 'react';

function Marquee() {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-black py-4 overflow-hidden z-50">
      <div className="whitespace-nowrap animate-marquee">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="text-white text-[3rem] mx-8 flex gap-2">
            <span className="text-yellow-500"> Creative </span> 
            <span className="text-yellow-500"> Innovative </span>
            <span className="text-yellow-500"> Bold </span>
          </span>
        ))}
      </div>
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-block;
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