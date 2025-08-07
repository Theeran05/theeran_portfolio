// import { useCallback } from "react";
// import { loadSlim } from "tsparticles-slim";
// import type { Container, Engine } from "tsparticles-engine";
// import Particles from "react-particles";

// const ParticlesBackground = () => {
//   const particlesInit = useCallback(async (engine: Engine) => {
//     await loadSlim(engine);
//   }, []);

//   const particlesLoaded = useCallback(async (container: Container | undefined) => {
//     console.log("Particles loaded:", container);
//   }, []);

//   return (
//     <Particles
//       id="tsparticles"
//       init={particlesInit}
//       loaded={particlesLoaded}
//       className="absolute inset-0 -z-10"
//       options={{
//         background: {
//           color: {
//             value: "transparent",
//           },
//         },
//         fpsLimit: 120,
//         interactivity: {
//           events: {
//             onClick: {
//               enable: true,
//               mode: "push",
//             },
//             onHover: {
//               enable: true,
//               mode: "repulse",
//             },
//             resize: true,
//           },
//           modes: {
//             push: {
//               quantity: 4,
//             },
//             repulse: {
//               distance: 100,
//               duration: 0.4,
//             },
//           },
//         },
//          particles: {
//             color: {
//               value: ["#00CCFF", "#B347D9", "#4FC3F7", "#E91E63"],
//             },
//             links: {
//               color: "#00CCFF",
//               distance: 150,
//               enable: true,
//               opacity: 0.4,
//               width: 1.5,
//             },
//           move: {
//             direction: "none",
//             enable: true,
//             outModes: {
//               default: "bounce",
//             },
//             random: false,
//             speed: 1,
//             straight: false,
//           },
//           number: {
//             density: {
//               enable: true,
//               area: 800,
//             },
//             value: 80,
//           },
//           opacity: {
//              value: 0.8,
//              random: {
//                enable: true,
//                minimumValue: 0.3,
//              },
//              animation: {
//                enable: true,
//                speed: 1.5,
//                minimumValue: 0.3,
//                sync: false,
//              },
//            },
//           shape: {
//             type: "circle",
//           },
//           size: {
//             value: { min: 1, max: 3 },
//             animation: {
//               enable: true,
//               speed: 2,
//               minimumValue: 0.5,
//               sync: false,
//             },
//           },
//         },
//         detectRetina: true,
//       }}
//     />
//   );
// };

// export default ParticlesBackground;
import { useCallback } from "react";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";
import type { Engine, Container } from "tsparticles-engine";

const ParticlesBackground = () => {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const particlesLoaded = useCallback(async (container: Container | undefined) => {
    console.log("Particles loaded:", container);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      loaded={particlesLoaded}
      className="absolute top-0 left-0 w-full h-screen -z-10"
      options={{
        background: {
          color: { value: "transparent" },
        },
        fpsLimit: 120,
        interactivity: {
          events: {
            onClick: { enable: true, mode: "push" },
            onHover: { enable: true, mode: "repulse" },
            resize: true,
          },
          modes: {
            push: { quantity: 4 },
            repulse: { distance: 100, duration: 0.4 },
          },
        },
        particles: {
          color: { value: ["#00CCFF", "#B347D9", "#4FC3F7", "#E91E63"] },
          links: {
            color: "#00CCFF",
            distance: 150,
            enable: true,
            opacity: 0.4,
            width: 1.5,
          },
          move: {
            enable: true,
            speed: 1,
            direction: "none",
            outModes: { default: "bounce" },
          },
          number: {
            value: 80,
            density: { enable: true, area: 800 },
          },
          opacity: {
            value: 0.8,
            random: { enable: true, minimumValue: 0.3 },
            animation: {
              enable: true,
              speed: 1.5,
              minimumValue: 0.3,
              sync: false,
            },
          },
          shape: { type: "circle" },
          size: {
            value: { min: 1, max: 3 },
            animation: {
              enable: true,
              speed: 2,
              minimumValue: 0.5,
              sync: false,
            },
          },
        },
        detectRetina: true,
      }}
    />
  );
};

export default ParticlesBackground;
