import React from "react";
import {
  Landmark,
  House,
  BriefcaseBusiness,
  Stethoscope,
  CalendarCheck,
  Wind,
  MapPin,
  Camera,
  Thermometer,
  ScanLine,
  Layers,
  UserRoundCheck,
} from "lucide-react";

const ink = "#191a18";
const designs = [
  [
    [Camera, "RGB"],
    [Thermometer, "Thermal"],
    [ScanLine, "LiDAR"],
    [Layers, "Gated fusion"],
    [ScanLine, "YOLO"],
  ],
  [
    [Wind, "Air sensors"],
    [MapPin, "Local hotspots"],
    [Wind, "Air quality"],
  ],
  [
    [Landmark, "Bank"],
    [House, "Doorstep booking"],
    [BriefcaseBusiness, "Employment portal"],
  ],
  [
    [Stethoscope, "Find a specialist"],
    [CalendarCheck, "Book a slot"],
    [UserRoundCheck, "Doctor profile"],
  ],
];
function Node({ item: [Icon, label], x, y, active }) {
  return (
    <g transform={"translate(" + x + " " + y + ")"}>
      <circle r="57" fill={ink} stroke="currentColor" strokeWidth="2" />
      <circle r="48" fill={active ? "currentColor" : ink} />
      <Icon
        x="-26"
        y="-26"
        width="52"
        height="52"
        strokeWidth="1.5"
        color={active ? ink : "currentColor"}
      />
      <text y="89">{label}</text>
    </g>
  );
}
function City({ x }) {
  return (
    <>
      <circle cx="400" cy="310" r="226" fill="currentColor" opacity=".06" />
      {Array.from({ length: 19 }, (_, j) => {
        const h = 50 + ((j * 73) % 155);
        return (
          <g
            key={j}
            transform={"translate(" + (60 + 36 * j) + " " + (446 - h) + ")"}
          >
            <rect
              width="33"
              height={h}
              stroke="currentColor"
              opacity=".55"
              fill={ink}
            />
            {Array.from({ length: Math.floor(h / 18) }, (_, k) => (
              <path
                key={k}
                d={"M7 " + (10 + 18 * k) + "h7m5 0h7"}
                stroke="currentColor"
                strokeWidth="5"
                opacity={(k + j) % 3 === 0 ? 0.65 : 0.16}
              />
            ))}
          </g>
        );
      })}
      {Array.from({ length: 12 }, (_, j) => (
        <path
          key={j}
          d={
            "M25 " + (200 + j * 6) + " q150 " + (-110 + x) + " 335 -20 t405 -45"
          }
          stroke="currentColor"
          opacity=".65"
          fill="none"
        />
      ))}
      {[170, 400, 630].map((cx, j) => (
        <g key={cx}>
          <circle
            cx={cx}
            cy="331"
            r={38 + Math.abs(x - cx / 8) * 0.6}
            fill="currentColor"
            opacity=".14"
          />
          <circle cx={cx} cy="331" r="9" fill="currentColor" />
        </g>
      ))}
      <Wind x="360" y="45" width="80" height="80" strokeWidth="1.2" />
      <text x="400" y="500">
        Air sensors → Hotspot analysis → Ward insights
      </text>
    </>
  );
}
export default function Figures({ i, x }) {
  const items = designs[i];
  const nodes =
    i === 0
      ? [
          [115, 98],
          [115, 276],
          [115, 454],
          [413, 276],
          [687, 276],
        ]
      : [
          [400, 140],
          [205, 401],
          [595, 401],
        ];
  const edges =
    i === 0
      ? [
          [0, 3],
          [1, 3],
          [2, 3],
          [3, 4],
        ]
      : [
          [0, 1],
          [0, 2],
        ];
  return (
    <svg className="diagram" viewBox="0 0 800 600" aria-hidden="true">
      <defs>
        <pattern
          id={"dots" + i}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.3" fill="currentColor" opacity=".25" />
        </pattern>
      </defs>
      <rect
        x="20"
        y="20"
        width="760"
        height="560"
        fill={"url(#dots" + i + ")"}
      />
      {i === 1 ? (
        <City x={x} />
      ) : (
        <>
          {edges.map(([a, b]) => {
            const [u, v] = nodes[a],
              [w, z] = nodes[b];
            return (
              <g key={a + "-" + b}>
                <path
                  d={"M" + u + " " + v + " L" + w + " " + z}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="6 7"
                  strokeDashoffset={-x}
                />
                <circle
                  cx={(u + w) / 2}
                  cy={(v + z) / 2}
                  r="6"
                  fill="currentColor"
                />
              </g>
            );
          })}
          {nodes.map(([u, v], j) => (
            <Node
              key={j}
              item={items[j]}
              x={u}
              y={v}
              active={Math.abs(u - x * 8) < 100}
            />
          ))}
        </>
      )}
    </svg>
  );
}
