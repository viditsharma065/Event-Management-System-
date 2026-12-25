import { useState } from "react";

export default function Card3D({ children, className = "" }) {
  const [transform, setTransform] = useState(
    "rotateX(0deg) rotateY(0deg) translateZ(0px)"
  );

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -10;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    setTransform(`rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(12px)`);
  };

  const reset = () =>
    setTransform("rotateX(0deg) rotateY(0deg) translateZ(0px)");

  return (
    <div className="perspective-1000">
      <div
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ transform }}
        className={`glass-3d rounded-2xl transition-transform duration-200 ease-out preserve-3d ${className}`}
      >
        {children}
      </div>
    </div>
  );
}