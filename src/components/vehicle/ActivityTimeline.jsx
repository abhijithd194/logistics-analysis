import { useMemo } from 'react';

// Mock data points matching the Figma line chart
const CHART_DATA = [
  { time: '10:30 Am', value: 40 },
  { time: '10:40 AM', value: 75 },
  { time: '10:50 AM', value: 30 },
  { time: '12:50 PM', value: 85 },
  { time: '01:15 PM', value: 55 },
  { time: '04:20 PM', value: 65 },
];

const ANNOTATIONS = [
  { label: 'Trip Ended', x: 15 },
  { label: 'Vehicle Start Moving', x: 45 },
  { label: 'Trip Sarted', x: 75 },
];

export default function ActivityTimeline() {
  const chartW = 804;
  const chartH = 279;
  const gridLines = 6;

  // Generate smooth SVG path from data using cubic bezier curves
  const generateSmoothPath = (points) => {
    if (points.length === 0) return '';
    let d = `M${points[0].x},${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i];
      const p2 = points[i + 1];
      const cx = (p1.x + p2.x) / 2;
      d += ` C ${cx},${p1.y} ${cx},${p2.y} ${p2.x},${p2.y}`;
    }
    return d;
  };

  const pathD = useMemo(() => {
    const pts = CHART_DATA.map((d, i) => {
      const x = (i / (CHART_DATA.length - 1)) * chartW;
      const y = chartH - (d.value / 100) * (chartH - 20);
      return { x, y };
    });
    return generateSmoothPath(pts);
  }, []);

  // Generate area path (fill under the line)
  const areaD = useMemo(() => {
    const pts = CHART_DATA.map((d, i) => {
      const x = (i / (CHART_DATA.length - 1)) * chartW;
      const y = chartH - (d.value / 100) * (chartH - 20);
      return { x, y };
    });
    const linePath = generateSmoothPath(pts);
    return `${linePath} L${chartW},${chartH} L0,${chartH} Z`;
  }, []);

  return (
    // Frame 1000006435 (left) — 878×416, rounded:10, bg:#fff
    <div className="flex flex-col h-full w-full rounded-[10px] bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-[20px] pt-[20px] pb-[10px]">
        <span style={{ color: '#000000', fontSize: '24px', fontWeight: 600 }} className="leading-none">
          Today's Activity
        </span>
        <span style={{ color: '#777e85', fontSize: '16px', fontWeight: 600 }} className="leading-none cursor-pointer">
          View all
        </span>
      </div>

      {/* Chart Area */}
      <div className="flex-1 px-[20px] pb-[10px]">
        <svg width="100%" viewBox={`0 0 ${chartW} ${chartH + 30}`} preserveAspectRatio="xMidYMid meet" className="w-full">
          {/* Horizontal grid lines */}
          {Array.from({ length: gridLines }).map((_, i) => {
            const y = 6 + (i * (chartH - 12)) / (gridLines - 1);
            return (
              <line
                key={i}
                x1="0"
                y1={y}
                x2={chartW}
                y2={y}
                stroke="#00001a"
                strokeOpacity="0.08"
                strokeWidth="1"
              />
            );
          })}

          {/* Gradient fill under line */}
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#605bff" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#605bff" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={areaD} fill="url(#areaGrad)" />

          {/* Line */}
          <path d={pathD} fill="none" stroke="#605bff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Data dots */}
          {CHART_DATA.map((d, i) => {
            const x = (i / (CHART_DATA.length - 1)) * chartW;
            const y = chartH - (d.value / 100) * (chartH - 20);
            return <circle key={i} cx={x} cy={y} r="4" fill="#605bff" stroke="#fff" strokeWidth="2" />;
          })}

          {/* Annotations */}
          {ANNOTATIONS.map((a, i) => {
            const x = (a.x / 100) * chartW;
            return (
              <text key={i} x={x} y={chartH + 20} fill="#000000" fontSize="10" fontWeight="400" textAnchor="middle">
                {a.label}
              </text>
            );
          })}
        </svg>
      </div>

      {/* X-Axis labels */}
      <div className="flex justify-between px-[49px] pb-[16px]">
        {CHART_DATA.map((d, i) => (
          <span key={i} style={{ color: '#000000', fontSize: '12px', fontWeight: 400 }} className="text-center">
            {d.time}
          </span>
        ))}
      </div>
    </div>
  );
}
