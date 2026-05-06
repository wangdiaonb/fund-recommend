import type { FundHistory } from '../types/fund';

interface NavChartProps {
  history: FundHistory[];
  width?: number;
  height?: number;
}

export default function NavChart({ history, width = 600, height = 200 }: NavChartProps) {
  if (history.length < 2) return <div>暂无数据</div>;

  const navs = history.map(h => h.nav);
  const minNav = Math.min(...navs);
  const maxNav = Math.max(...navs);
  const range = maxNav - minNav || 1;

  const padding = { top: 20, right: 20, bottom: 30, left: 50 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const points = history.map((h, i) => ({
    x: padding.left + (i / (history.length - 1)) * chartW,
    y: padding.top + chartH - ((h.nav - minNav) / range) * chartH,
    nav: h.nav,
    date: h.date,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  const areaPath = linePath + ` L${points[points.length - 1].x},${padding.top + chartH} L${points[0].x},${padding.top + chartH} Z`;

  // Y-axis ticks
  const yTicks = 4;
  const yTickValues = Array.from({ length: yTicks + 1 }, (_, i) =>
    minNav + (range / yTicks) * i
  );

  // X-axis labels (show ~5 dates)
  const xLabelIndices = [0, Math.floor(history.length / 4), Math.floor(history.length / 2),
    Math.floor(3 * history.length / 4), history.length - 1];

  const isUp = navs[navs.length - 1] >= navs[0];
  const lineColor = isUp ? '#f5222d' : '#52c41a';
  const fillColor = isUp ? 'rgba(245, 34, 45, 0.08)' : 'rgba(82, 196, 26, 0.08)';

  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`} style={{ fontFamily: 'system-ui' }}>
      {/* Grid lines */}
      {yTickValues.map((val, i) => {
        const y = padding.top + chartH - (i / yTicks) * chartH;
        return (
          <g key={i}>
            <line x1={padding.left} y1={y} x2={padding.left + chartW} y2={y} stroke="#f0f0f0" strokeWidth={1} />
            <text x={padding.left - 8} y={y + 4} textAnchor="end" fontSize={10} fill="#999">
              {val.toFixed(2)}
            </text>
          </g>
        );
      })}

      {/* Area fill */}
      <path d={areaPath} fill={fillColor} />

      {/* Line */}
      <path d={linePath} fill="none" stroke={lineColor} strokeWidth={2} />

      {/* X-axis labels */}
      {xLabelIndices.map((idx) => {
        const p = points[idx];
        return (
          <text key={idx} x={p.x} y={height - 5} textAnchor="middle" fontSize={10} fill="#999">
            {p.date}
          </text>
        );
      })}

      {/* Tooltip on hover area - simplified as dots */}
      {points.filter((_, i) => i % Math.max(1, Math.floor(points.length / 12)) === 0 || i === points.length - 1).map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3} fill={lineColor} opacity={0.6} />
      ))}
    </svg>
  );
}
