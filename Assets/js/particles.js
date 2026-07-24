   tsParticles.load("tsparticles", {
        particles: {
        number: { value: 80, density: { enable: true, value_area: 800 } },
        color: { value: "#00ff88" },
        links: { enable: true, distance: 150, color: "#00ff88", opacity: 0.4, width: 1 },
        move: { enable: true, speed: 2 },
        size: { value: { min: 1, max: 3 } },
        opacity: { value: 0.5 }
      }
    });