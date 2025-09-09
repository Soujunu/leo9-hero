import React from "react";

const Hero = () => {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Animated Sketch Background */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          {/* Moving dashed lines */}
          <line
            x1="0" y1="50" x2="100%" y2="100"
            stroke="#E0E0E0" strokeWidth="2"
            strokeDasharray="5 5"
            className="animate-drawLine"
          />
          <line
            x1="0" y1="200" x2="100%" y2="300"
            stroke="#F0E68C" strokeWidth="2"
            strokeDasharray="5 5"
            className="animate-drawLine delay-2000"
          />
          <circle
            cx="80%" cy="20%" r="30"
            stroke="#D8BFD8" strokeWidth="2"
            fill="none"
            strokeDasharray="4 4"
            className="animate-drawCircle"
          />
          <circle
            cx="15%" cy="70%" r="50"
            stroke="#ADD8E6" strokeWidth="2"
            fill="none"
            strokeDasharray="6 6"
            className="animate-drawCircle delay-1000"
          />
        </svg>
      </div>

      {/* Hero Text */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
          Design. Build. Launch.
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          We craft beautiful, responsive, and engaging digital experiences.
        </p>
      </div>

      {/* Tailwind Animations */}
      <style jsx>{`
        @keyframes drawLine {
          0% { stroke-dashoffset: 1000; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes drawCircle {
          0% { stroke-dashoffset: 200; }
          100% { stroke-dashoffset: 0; }
        }
        .animate-drawLine {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: drawLine 3s linear forwards;
        }
        .animate-drawCircle {
          stroke-dasharray: 200;
          stroke-dashoffset: 200;
          animation: drawCircle 3s linear forwards;
        }
        .delay-2000 {
          animation-delay: 2s;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </section>
  );
};

export default Hero;
