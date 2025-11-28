


import React from 'react'

const Hero = () => {
  return (
    <div>
        <div className="flex flex-col justify-center max-w-xl space-y-6">
  <h1 className="text-4xl font-bold text-white leading-tight">
    Shaping the Future with <span className="text-yellow-400">Immersive Digital Experiences</span>
  </h1>
  <p className="text-gray-300 text-lg">
    We blend <span className="font-semibold">innovation, design, and technology</span> 
    to craft solutions that empower businesses in the digital era.
  </p>
  <p className="text-gray-400">
    From <span className="font-medium">AI-driven insights</span> to 
    <span className="font-medium"> immersive virtual environments</span>, 
    we help brands stay ahead of the curve.
  </p>
  <div className="flex space-x-4">
    <button className="px-6 py-3 rounded-lg bg-yellow-500 text-black font-semibold hover:bg-yellow-400">
      Get Started
    </button>
    <button className="px-6 py-3 rounded-lg border border-gray-500 text-white hover:bg-gray-800">
      Learn More
    </button>
  </div>
</div>
    </div>
  )
}

export default Hero