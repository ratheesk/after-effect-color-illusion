class ColorAftereffectIllusion {
  constructor() {
    this.canvas = document.getElementById('canvas');
    this.isRunning = false;
    this.animationId = null;
    this.circles = [];
    this.rotation = 0;

    this.settings = {
      circleCount: 3,
      dotCount: 12,
      rotationSpeed: 3,
      gapCount: 1,
      primaryColor: '#ff00ff',
    };

    this.colors = ['#ff00ff', '#00ff00', '#ff0000', '#0080ff'];
    this.setupEventListeners();
    this.initializeCircles();
  }

  setupEventListeners() {
    document.getElementById('circleCount').addEventListener('change', (e) => {
      this.settings.circleCount = parseInt(e.target.value);
      this.initializeCircles();
    });

    document.getElementById('dotCount').addEventListener('input', (e) => {
      this.settings.dotCount = parseInt(e.target.value);
      document.getElementById('dotCountValue').textContent = e.target.value;
      this.initializeCircles();
    });

    document.getElementById('rotationSpeed').addEventListener('input', (e) => {
      this.settings.rotationSpeed = parseInt(e.target.value);
      document.getElementById('speedValue').textContent = e.target.value;
    });

    document.getElementById('gapCount').addEventListener('input', (e) => {
      this.settings.gapCount = parseInt(e.target.value);
      document.getElementById('gapValue').textContent = e.target.value;
      this.initializeCircles();
    });

    document.getElementById('primaryColor').addEventListener('change', (e) => {
      this.settings.primaryColor = e.target.value;
      this.initializeCircles();
    });

    document.getElementById('startStop').addEventListener('click', () => {
      this.toggleAnimation();
    });

    document.getElementById('resetAnimation').addEventListener('click', () => {
      this.resetAnimation();
    });
  }

  initializeCircles() {
    this.circles = [];
    const centerX = this.canvas.offsetWidth / 2;
    const centerY = this.canvas.offsetHeight / 2;
    const maxRadius = Math.min(centerX, centerY) - 60;

    for (let i = 0; i < this.settings.circleCount; i++) {
      const radius = maxRadius - i * 40;
      const color =
        i === 0
          ? this.settings.primaryColor
          : this.colors[i % this.colors.length];

      this.circles.push({
        radius: radius,
        color: color,
        dots: this.createDots(centerX, centerY, radius, this.settings.dotCount),
      });
    }

    this.render();
  }

  createDots(centerX, centerY, radius, count) {
    const dots = [];
    const angleStep = (2 * Math.PI) / count;

    for (let i = 0; i < count; i++) {
      const angle = i * angleStep;
      dots.push({
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle),
        angle: angle,
        visible: true,
      });
    }
    return dots;
  }

  toggleAnimation() {
    const button = document.getElementById('startStop');
    if (this.isRunning) {
      this.stopAnimation();
      button.innerHTML = '<i class="fas fa-play me-2"></i>Start Animation';
      button.classList.remove('btn-danger');
      button.classList.add('btn-primary');
    } else {
      this.startAnimation();
      button.innerHTML = '<i class="fas fa-stop me-2"></i>Stop Animation';
      button.classList.remove('btn-primary');
      button.classList.add('btn-danger');
    }
  }

  startAnimation() {
    this.isRunning = true;
    this.animate();
  }

  stopAnimation() {
    this.isRunning = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }

  resetAnimation() {
    this.stopAnimation();
    this.rotation = 0;
    const button = document.getElementById('startStop');
    button.innerHTML = '<i class="fas fa-play me-2"></i>Start Animation';
    button.classList.remove('btn-danger');
    button.classList.add('btn-primary');
    this.render();
  }

  animate() {
    if (!this.isRunning) return;

    this.rotation += this.settings.rotationSpeed * 0.02;
    this.updateDotVisibility();
    this.render();

    this.animationId = requestAnimationFrame(() => this.animate());
  }

  updateDotVisibility() {
    this.circles.forEach((circle, circleIndex) => {
      const gapSize = (2 * Math.PI) / this.settings.dotCount;

      circle.dots.forEach((dot, dotIndex) => {
        dot.visible = true;

        // Create gaps
        for (let g = 0; g < this.settings.gapCount; g++) {
          const gapAngle =
            this.rotation + g * ((2 * Math.PI) / this.settings.gapCount);
          const normalizedGapAngle =
            ((gapAngle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
          const dotAngle =
            ((dot.angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

          const angleDiff = Math.abs(normalizedGapAngle - dotAngle);
          const minDiff = Math.min(angleDiff, 2 * Math.PI - angleDiff);

          if (minDiff < gapSize / 2) {
            dot.visible = false;
            break;
          }
        }
      });
    });
  }

  render() {
    // Clear canvas
    this.canvas.innerHTML = '<div class="fixation-cross">+</div>';

    this.circles.forEach((circle) => {
      circle.dots.forEach((dot) => {
        if (dot.visible) {
          const dotElement = document.createElement('div');
          dotElement.style.cssText = `
                                position: absolute;
                                width: 20px;
                                height: 20px;
                                background-color: ${circle.color};
                                border-radius: 50%;
                                left: ${dot.x - 10}px;
                                top: ${dot.y - 10}px;
                                box-shadow: 0 0 15px ${circle.color}40;
                                transition: opacity 0.1s ease;
                            `;
          this.canvas.appendChild(dotElement);
        }
      });
    });
  }
}

// Initialize the illusion when page loads
document.addEventListener('DOMContentLoaded', () => {
  new ColorAftereffectIllusion();
});

// Add some interactive effects
document.addEventListener('DOMContentLoaded', () => {
  // Pulse animation for important elements
  const fixationCross = document.querySelector('.fixation-cross');
  if (fixationCross) {
    setInterval(() => {
      fixationCross.classList.add('pulse-animation');
      setTimeout(() => {
        fixationCross.classList.remove('pulse-animation');
      }, 2000);
    }, 10000);
  }

  // Smooth scrolling for better UX
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    });
  });
});
