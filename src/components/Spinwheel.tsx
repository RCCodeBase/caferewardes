import { forwardRef, useImperativeHandle, useRef, useState } from "react";

export interface Segment {
  label: string;
  color: string;
  win: boolean;
  amount?: number;
}

interface SpinWheelProps {
  onSpinStart?: () => void;
  onSpinEnd?: (result: Segment) => void;
}

export interface SpinWheelHandle {
  spin: () => void;
}

const SEGMENTS: Segment[] = [
  { label: "Next time", color: "#E5484D", win: false },
  { label: "\u20B910 back", color: "#F2994A", win: true, amount: 10 },
  { label: "Next time", color: "#F2C94C", win: false },
  { label: "\u20B950 back", color: "#27AE60", win: true, amount: 50 },
  { label: "Next time", color: "#2F80ED", win: false },
  { label: "\u20B920 back", color: "#9B51E0", win: true, amount: 20 },
];

const SEGMENT_ANGLE = 360 / SEGMENTS.length;
const WHEEL_SIZE = 340;
const RADIUS = WHEEL_SIZE / 2;

// Build an SVG path for one pie slice, angles measured clockwise from top (12 o'clock).
function describeSlice(index: number): string {
  const startAngle = index * SEGMENT_ANGLE;
  const endAngle = startAngle + SEGMENT_ANGLE;

  const toXY = (angleDeg: number): [number, number] => {
    const rad = ((angleDeg - 90) * Math.PI) / 180; // -90 so 0deg points up
    return [RADIUS + RADIUS * Math.cos(rad), RADIUS + RADIUS * Math.sin(rad)];
  };

  const [x1, y1] = toXY(startAngle);
  const [x2, y2] = toXY(endAngle);
  const largeArc = SEGMENT_ANGLE > 180 ? 1 : 0;

  return `M ${RADIUS} ${RADIUS} L ${x1} ${y1} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${x2} ${y2} Z`;
}

const SpinWheel = forwardRef<SpinWheelHandle, SpinWheelProps>(function SpinWheel(
  { onSpinStart, onSpinEnd },
  ref,
) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<Segment | null>(null);
  const hasSpunRef = useRef(false);

  function handleSpin() {
    if (spinning || hasSpunRef.current) return;

    const winningIndex = Math.floor(Math.random() * SEGMENTS.length);
    const segmentCenter = winningIndex * SEGMENT_ANGLE + SEGMENT_ANGLE / 2;

    // Add extra random offset within the segment so it doesn't always land dead-center.
    const jitter = (Math.random() - 0.5) * (SEGMENT_ANGLE * 0.6);

    const fullSpins = 6 + Math.floor(Math.random() * 3); // 6-8 full rotations
    hasSpunRef.current = true;

    // Rotation needed so that (segmentCenter + jitter) lands under the top pointer.
    const targetOffset = (360 - segmentCenter - jitter + 360) % 360;
    const newRotation = rotation - (rotation % 360) + fullSpins * 360 + targetOffset;

    setResult(null);
    setSpinning(true);
    onSpinStart?.();
    setRotation(newRotation);

    const spinDurationMs = 4200;
    window.setTimeout(() => {
      setSpinning(false);
      const outcome = SEGMENTS[winningIndex];
      setResult(outcome);
      if (onSpinEnd) onSpinEnd(outcome);
    }, spinDurationMs);
  }

  useImperativeHandle(ref, () => ({ spin: handleSpin }));

  return (
    <div className="flex flex-col items-center gap-5 font-sans">
      <div
        className="relative"
        style={{ width: WHEEL_SIZE, height: WHEEL_SIZE }}
      >
        {/* Pointer */}
        <div
          className="absolute left-1/2 -translate-x-1/2 -top-6 z-10 w-0 h-0 drop-shadow-lg"
          style={{
            borderLeft: "24px solid transparent",
            borderRight: "24px solid transparent",
            borderTop: "38px solid #E50000",
          }}
        />

        <svg
          width={WHEEL_SIZE}
          height={WHEEL_SIZE}
          viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`}
          className="block rounded-full drop-shadow-xl"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning
              ? "transform 4.2s cubic-bezier(0.17, 0.67, 0.12, 0.99)"
              : "none",
          }}
        >
          {SEGMENTS.map((seg, i) => {
            const midAngle = i * SEGMENT_ANGLE + SEGMENT_ANGLE / 2;
            const textRadius = RADIUS * 0.62;
            const rad = ((midAngle - 90) * Math.PI) / 180;
            const tx = RADIUS + textRadius * Math.cos(rad);
            const ty = RADIUS + textRadius * Math.sin(rad);

            return (
              <g key={i}>
                <path
                  d={describeSlice(i)}
                  fill={seg.color}
                  stroke="#fff"
                  strokeWidth={2}
                />
                <text
                  x={tx}
                  y={ty}
                  fill="#fff"
                  fontSize={13}
                  fontWeight={600}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  transform={`rotate(${midAngle}, ${tx}, ${ty})`}
                  className="select-none"
                >
                  {seg.label}
                </text>
              </g>
            );
          })}

          <circle
            cx={RADIUS}
            cy={RADIUS}
            r={RADIUS - 2}
            fill="none"
            stroke="#fff"
            strokeWidth={4}
          />
        </svg>

        <div
          className="absolute top-1/2 left-1/2 z-20 h-[78px] w-[78px] -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-gray-100 bg-white shadow-lg"
        />
      </div>

      {result && (
        <div
          className={`text-white font-semibold text-sm px-6 py-2.5 rounded-full shadow-md
            ${result.win ? "bg-green-600" : "bg-gray-700"}`}
        >
          {result.win ? `You won ${result.label}!` : "Next time!"}
        </div>
      )}
    </div>
  );
});

export default SpinWheel;