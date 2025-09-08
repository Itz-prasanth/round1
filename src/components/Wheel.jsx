import React, { useRef, useState, useEffect } from "react";

const colors = ["#031716", "#0C969C"];

export default function Wheel({ onFinish }) {
  const canvasRef = useRef(null);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);

  // numbers currently shown on the wheel
  const [numbers, setNumbers] = useState(
    Array.from({ length: 75 }, (_, i) => i + 1)
  );

  // last spin result (will be removed only when you press Spin again)
  const [lastResult, setLastResult] = useState(null);

  // draw wheel using the supplied list (so drawing & winning calc use the same array)
  const drawWheel = (rotationDeg, list) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const radius = 150;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // empty states
    if (!list || list.length === 0) {
      // draw only pointer
      ctx.fillStyle = "black";
      ctx.beginPath();
      ctx.moveTo(200, 20);
      ctx.lineTo(190, 0);
      ctx.lineTo(210, 0);
      ctx.closePath();
      ctx.fill();
      return;
    }

    const arc = (2 * Math.PI) / list.length;

    ctx.save();
    ctx.translate(200, 200);
    // rotate wheel by rotationDeg (degrees -> radians)
    ctx.rotate((rotationDeg * Math.PI) / 180);

    for (let i = 0; i < list.length; i++) {
      ctx.beginPath();
      ctx.fillStyle = colors[i % colors.length];
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, i * arc, (i + 1) * arc);
      ctx.closePath();
      ctx.fill();

      // draw label along slice
      
    }

    ctx.restore();

    // draw pointer (fixed, not rotated)
    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.moveTo(200, 20);
    ctx.lineTo(190, 0);
    ctx.lineTo(210, 0);
    ctx.closePath();
    ctx.fill();
  };

  // draw whenever numbers or rotation change (idle)
  useEffect(() => {
    drawWheel(rotation, numbers);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [numbers, rotation]);

  // compute the winning index for a given rotationDeg and list length
  const computeWinningIndex = (rotationDeg, listLength) => {
    // normalize rotation to [0,360)
    const normalized = ((rotationDeg % 360) + 360) % 360;
    const pointerAngle = 270; // top pointer (pointing down to center) => 270°
    const sliceAngle = 360 / listLength;

    // angle of pointer in the wheel's original coordinate system
    const angleFromZero = (pointerAngle - normalized + 360) % 360;

    const index = Math.floor(angleFromZero / sliceAngle) % listLength;
    // ensure non-negative
    return (index + listLength) % listLength;
  };

  const spin = () => {
    if (spinning) return;

    // Build the list for THIS spin: remove lastResult only now (on pressing Spin)
    let usedNumbers = numbers;
    if (lastResult !== null) {
      usedNumbers = numbers.filter((n) => n !== lastResult);
      setNumbers(usedNumbers); // reflect removal visually before/while spinning
      setLastResult(null);
    }

    if (usedNumbers.length === 0) return;

    setSpinning(true);

    let currentRotation = rotation;
    const spinAngle = Math.random() * 2000 + 2000; // 2000–4000 deg
    const duration = 4000;
    const start = performance.now();

    const animate = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      currentRotation = rotation + easeOut * spinAngle;
      setRotation(currentRotation);
      // draw using the fixed list for this spin
      drawWheel(currentRotation, usedNumbers);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setSpinning(false);

        // compute winner with the same usedNumbers array
        const slices = usedNumbers.length;
        const winningIndex = computeWinningIndex(currentRotation, slices);
        const winningNumber = usedNumbers[winningIndex];

        // store result to be removed on next spin press
        setLastResult(winningNumber);
        if (onFinish) onFinish(winningNumber);
      }
    };

    requestAnimationFrame(animate);
  };

  return (
    <div className="flex flex-col items-center">
      <canvas ref={canvasRef} width="400" height="400"></canvas>

      <button
        onClick={spin}
        disabled={spinning || numbers.length === 0}
        className="btn mt-4 bg-green-600 hover:bg-green-700"
      >
        {numbers.length === 0
          ? "No Numbers Left"
          : spinning
          ? "Spinning..."
          : "Spin"}
      </button>

      {lastResult !== null && (
        <p className="mt-2 text-lg font-bold">
           Result: {lastResult}
        </p>
      )}
    </div>
  );
}
