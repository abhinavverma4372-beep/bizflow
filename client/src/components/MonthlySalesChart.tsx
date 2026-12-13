import { useState } from "react";
import { MONTHLY_SALES_SERIES } from "../data/sampleData";

export function MonthlySalesChart() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 760;
  const height = 240;
  const padLeft = 64;
  const padRight = 24;
  const padTop = 20;
  const padBottom = 34;

  const minVal = 150000;
  const maxVal = 260000;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const points = MONTHLY_SALES_SERIES.map((pt, i) => {
    const x = padLeft + (i / (MONTHLY_SALES_SERIES.length - 1)) * plotW;
    const y = padTop + (1 - (pt.value - minVal) / (maxVal - minVal)) * plotH;
    return { ...pt, x, y };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPath = `M ${points[0].x},${padTop + plotH} ${points.map((p) => `L ${p.x},${p.y}`).join(" ")} L ${points[points.length - 1].x},${padTop + plotH} Z`;

  const yTicks = [160000, 195000, 230000, 260000];

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <h2 className="panel-title">Monthly Sales</h2>
          <p className="panel-sub">Sales performance over the last 6 months</p>
        </div>
        <span className="pill pill-green">+20%</span>
      </div>

      <div style={{ width: "100%", overflowX: "auto" }}>
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", minWidth: 520, height: "auto" }}>
          <defs>
            <linearGradient id="salesArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {yTicks.map((tick) => {
            const y = padTop + (1 - (tick - minVal) / (maxVal - minVal)) * plotH;
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#334155"
                  strokeDasharray="4 4"
                />
                <text x={padLeft - 10} y={y + 4} textAnchor="end" fill="#64748b" fontSize="11">
                  ${Math.round(tick / 1000)}K
                </text>
              </g>
            );
          })}

          <path d={areaPath} fill="url(#salesArea)" />
          <polyline
            fill="none"
            stroke="#14b8a6"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            points={polyline}
          />

          {points.map((p, idx) => (
            <g
              key={p.month}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{ cursor: "pointer" }}
            >
              <circle
                cx={p.x}
                cy={p.y}
                r={hoveredIdx === idx ? 6 : 4}
                fill="#5eead4"
                stroke="#0f172a"
                strokeWidth="2"
              />
              <text x={p.x} y={height - 10} textAnchor="middle" fill="#94a3b8" fontSize="12">
                {p.month}
              </text>
              {hoveredIdx === idx && (
                <g transform={`translate(${Math.min(p.x - 46, width - 115)}, ${Math.max(p.y - 38, 4)})`}>
                  <rect width="98" height="26" rx="6" fill="#0f172a" stroke="#14b8a6" strokeWidth="1" />
                  <text x="49" y="17" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="600">
                    ${p.value.toLocaleString()}
                  </text>
                </g>
              )}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
