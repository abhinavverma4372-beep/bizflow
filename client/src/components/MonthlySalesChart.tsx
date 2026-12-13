import { useState } from "react";
import { MONTHLY_SALES_SERIES } from "../data/sampleData";

interface MonthlySalesChartProps {
  currencyLabel?: string;
}

export function MonthlySalesChart({ currencyLabel = "INR" }: MonthlySalesChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 820;
  const height = 225;
  const padLeft = 64;
  const padRight = 24;
  const padTop = 18;
  const padBottom = 32;

  const minVal = 0;
  const maxVal = 260000;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const points = MONTHLY_SALES_SERIES.map((pt, i) => {
    const x = padLeft + (i / (MONTHLY_SALES_SERIES.length - 1)) * plotW;
    const y = padTop + (1 - (pt.value - minVal) / (maxVal - minVal)) * plotH;
    return { ...pt, x, y };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(" ");
  const yTicks = [0, 65000, 130000, 195000, 260000];

  return (
    <div className="panel">
      <div className="panel-header" style={{ alignItems: "flex-start" }}>
        <div>
          <h2 className="panel-title">Monthly Sales</h2>
          <p className="panel-sub">Sales performance over the last 6 months</p>
        </div>
        <span className="pill pill-green">+20%</span>
      </div>

      <div style={{ width: "100%", overflowX: "auto" }}>
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", minWidth: 540, height: "auto" }}>
          {yTicks.map((tick) => {
            const y = padTop + (1 - (tick - minVal) / (maxVal - minVal)) * plotH;
            const label = tick === 0 ? `${currencyLabel} 0` : `${currencyLabel} ${Math.round(tick / 1000)}K`;
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#3b4758"
                  strokeDasharray="3 3"
                />
                <text x={padLeft - 10} y={y + 4} textAnchor="end" fill="#94a3b8" fontSize="10.5">
                  {label}
                </text>
              </g>
            );
          })}

          <polyline
            fill="none"
            stroke="#14b8a6"
            strokeWidth="2"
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
                r={hoveredIdx === idx ? 5.5 : 3.5}
                fill="#e2e8f0"
                stroke="#14b8a6"
                strokeWidth="1.5"
              />
              <text x={p.x} y={height - 10} textAnchor="middle" fill="#94a3b8" fontSize="11">
                {p.month}
              </text>
              {hoveredIdx === idx && (
                <g transform={`translate(${Math.min(p.x - 52, width - 122)}, ${Math.max(p.y - 36, 4)})`}>
                  <rect width="108" height="25" rx="6" fill="#0f172a" stroke="#14b8a6" strokeWidth="1" />
                  <text x="54" y="16.5" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">
                    {currencyLabel} {p.value.toLocaleString()}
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
