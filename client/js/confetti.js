const confettiCanvas = document.getElementById('confettiCanvas');
let confettiCtx;
let confettiPieces = [];
let confettiAnimationFrame;

const createConfettiPiece = (width, height) => {
  const colors = [
    '#60a5fa',
    '#a5b4fc',
    '#fbbf24',
    '#f472b6',
    '#34d399',
    '#f97316'
  ];

  return {
    x: Math.random() * width,
    y: Math.random() * -height,
    rotation: Math.random() * 2 * Math.PI,
    size: 6 + Math.random() * 8,
    speed: 2 + Math.random() * 4,
    swing: 0.5 + Math.random() * 1.5,
    color: colors[Math.floor(Math.random() * colors.length)],
    spin: (Math.random() - 0.5) * 0.2
  };
};

const resizeCanvas = () => {
  if (!confettiCanvas) return;
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
};

if (confettiCanvas) {
  confettiCtx = confettiCanvas.getContext('2d');
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
}

const drawConfetti = () => {
  if (!confettiCtx || !confettiCanvas) return;
  const { width, height } = confettiCanvas;

  confettiCtx.clearRect(0, 0, width, height);

  confettiPieces.forEach((piece) => {
    piece.y += piece.speed;
    piece.x += Math.sin(piece.y * 0.03) * piece.swing;
    piece.rotation += piece.spin;

    if (piece.y > height + 20) {
      piece.y = -10;
      piece.x = Math.random() * width;
    }

    confettiCtx.save();
    confettiCtx.translate(piece.x, piece.y);
    confettiCtx.rotate(piece.rotation);
    confettiCtx.fillStyle = piece.color;
    confettiCtx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 1.4);
    confettiCtx.restore();
  });

  confettiAnimationFrame = requestAnimationFrame(drawConfetti);
};

const startConfetti = (durationMs = 2500) => {
  if (!confettiCanvas || !confettiCtx) return;

  const { width, height } = confettiCanvas;
  confettiPieces = [];

  const count = Math.floor((width * height) / 16000);
  for (let i = 0; i < count; i += 1) {
    confettiPieces.push(createConfettiPiece(width, height));
  }

  if (confettiAnimationFrame) {
    cancelAnimationFrame(confettiAnimationFrame);
  }
  drawConfetti();

  setTimeout(() => {
    if (confettiAnimationFrame) {
      cancelAnimationFrame(confettiAnimationFrame);
    }
    if (confettiCtx && confettiCanvas) {
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }, durationMs);
};

window.startConfetti = startConfetti;

