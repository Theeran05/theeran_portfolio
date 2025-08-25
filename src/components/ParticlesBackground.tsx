// src/components/Particles.tsx
import React from "react";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";
import type { Engine } from "tsparticles-engine";
import { useCallback } from "react";

interface ParticleBackgroundProps {
  theme: "light" | "dark";  // <-- add props type
}
// const ParticleBackground: React.FC = () => {
//   const particlesInit = useCallback(async (engine: Engine) => {
//     await loadSlim(engine);
//   }, []);
const ParticleBackground: React.FC<ParticleBackgroundProps> = ({ theme }) => {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full min-h-screen -z-10">
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: {
            enable: true, // ✅ This makes it fill the whole screen by default
            zIndex: -1,   // ✅ Pushes it behind everything else
          },
          // background: { color: { value: "transparent" } },
          // background: { color: { value: "#F4F4F4" } },
          background: {
            color: { value: theme === "light" ? "#F4F4F4" : "#0F172A" },
          },
          particles: {
            number: { value: 100, density: { enable: true, area: 800 } },
            color: { value: "#00CCFF" },
            shape: { type: "circle" },
            size: { value: { min: 0.5, max: 2 } }, // Smaller particles
            opacity: { value: 0.2 },              // Softer transparency

            links: {
              enable: true,
              distance: 130,
              color: "#00CCFF",
              opacity: 0.5, // Much softer lines
              width: 0.5,   // Thinner connection lines
            },
            move: {
              enable: true,
              speed: 2,
              direction: "none",
              outModes: { default: "bounce" },
            },
          },
          interactivity: {
            events: {
              onHover: { enable: true, mode: "repulse" },
            },
            modes: {
              repulse: { distance: 299, duration: 0.4 },
            },
          },
          detectRetina: true,
        }}
      />
    </div>
  );
};


export default ParticleBackground;
