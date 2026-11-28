import { Children, cloneElement } from 'react';

// Line drawings of RSP's machines and services. Each line "draws itself" when it scrolls into
// view (see .line-art in global.css). pathLength={1} lets the CSS animate every path the same way.

const DRAWINGS = {
  excavator: (
    <>
      <rect x="8" y="52" width="54" height="14" rx="7" />
      <circle cx="18" cy="59" r="3" />
      <circle cx="52" cy="59" r="3" />
      <path d="M14 52V36h38v16" />
      <path d="M32 36V20h16v16" />
      <path d="M50 38 78 12l22 18" />
      <path d="m100 30 6 16-14-2z" />
    </>
  ),
  tippers: (
    <>
      <circle cx="28" cy="58" r="7" />
      <circle cx="78" cy="58" r="7" />
      <circle cx="94" cy="58" r="7" />
      <path d="M12 50h96" />
      <path d="M86 50V26h14l8 12v12" />
      <path d="M14 46 20 20h60v26" />
      <path d="M28 20l4-6h36l4 6" />
    </>
  ),
  jcb: (
    <>
      <circle cx="36" cy="52" r="13" />
      <circle cx="86" cy="58" r="8" />
      <path d="M24 44V32h46l8 12v6" />
      <path d="M42 32V12h20v20" />
      <path d="M78 42l20 4 6 14H90" />
      <path d="M24 36 10 16 4 34" />
      <path d="m4 34 10 4" />
    </>
  ),
  tankers: (
    <>
      <circle cx="30" cy="58" r="7" />
      <circle cx="78" cy="58" r="7" />
      <circle cx="94" cy="58" r="7" />
      <path d="M12 50h96" />
      <path d="M86 50V28h14l8 10v12" />
      <rect x="12" y="22" width="68" height="26" rx="13" />
      <path d="M46 22v-6" />
    </>
  ),
  ambulances: (
    <>
      <path d="M8 54V26c0-4 3-6 6-6h62l20 14h10v20z" />
      <circle cx="30" cy="56" r="8" />
      <circle cx="86" cy="56" r="8" />
      <path d="M46 28v16M38 36h16" />
      <path d="M78 24 92 34H78z" />
    </>
  ),
  shoring: (
    <>
      <path d="M6 18h108" />
      <path d="M38 18v50M82 18v50" />
      <path d="M38 32h44M38 50h44" />
      <path d="M10 26l20 20M10 44l20 20M90 26l20 20M90 44l20 20" />
    </>
  ),
  rock: (
    <>
      <path d="M20 64 14 42l14-18 26-6 24 10 12 22-8 14z" />
      <path d="m54 18-6 18 10 8-4 20" />
      <path d="M60 6v14M54 6h12" />
    </>
  ),
  building: (
    <>
      <path d="M30 66V14h44v52" />
      <path d="M30 26h44M30 38h44M30 50h44" />
      <path d="M44 66V56h16v10" />
      <path d="M10 66h100" />
      <path d="M80 66V40h20v26" />
    </>
  ),
  demolition: (
    <>
      <path d="M20 66V20h26v14l8 6-6 8 8 6v12" />
      <path d="M62 66l6-10 14 2 10 8" />
      <path d="M8 66h104" />
      <circle cx="96" cy="24" r="10" />
      <path d="M96 14V4" />
    </>
  ),
};
DRAWINGS.excavators = DRAWINGS.excavator;
DRAWINGS.tipper = DRAWINGS.tippers;
DRAWINGS.tanker = DRAWINGS.tankers;
DRAWINGS.ambulance = DRAWINGS.ambulances;

export default function MachineIcon({ name, className = '' }) {
  const drawing = DRAWINGS[name];
  if (!drawing) return null;
  return (
    <svg viewBox="0 0 120 72" className={`line-art ${className}`} aria-hidden="true" focusable="false">
      {Children.toArray(drawing.props.children).map((part) => cloneElement(part, { pathLength: 1 }))}
    </svg>
  );
}
