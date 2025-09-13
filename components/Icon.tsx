import React from 'react';

type IconName = 'health' | 'upload' | 'scan' | 'checkCircle' | 'warning' | 'danger' | 'chevron-up' | 'chevron-down' | 'beaker' | 'shield' | 'cube' | 'dots' | 'leaf' | 'fire' | 'question' | 'hash' | 'camera' | 'speaker-on' | 'speaker-off' | 'x-close';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName;
}

const iconPaths: Record<IconName, React.ReactNode> = {
  health: <path strokeLinecap="round" strokeLinejoin="round" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />,
  upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></>,
  scan: <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.5a3.75 3.75 0 0 0-3.75 3.75v1.5c0 1.534.996 2.827 2.37 3.235v1.01A3.75 3.75 0 0 0 7.5 21h9a3.75 3.75 0 0 0 3.75-3.75v-1.01c1.373-.408 2.37-1.701 2.37-3.235v-1.5A3.75 3.75 0 0 0 18.75 4.5h-13.5Z" />,
  checkCircle: <><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></>,
  warning: <><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></>,
  danger: <><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></>,
  'chevron-up': <path d="m18 15-6-6-6 6" />,
  'chevron-down': <path d="m6 9 6 6 6-6" />,
  beaker: <><path d="M4.5 3h15"/><path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3"/><path d="M6 14h12"/></>,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>,
  cube: <><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></>,
  dots: <><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></>,
  leaf: <><path d="M11 20A7 7 0 0 1 4 13V8a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1a2 2 0 0 0-2 2z"/><path d="M9 18a3 3 0 0 0 3-3V9a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v4a3 3 0 0 0 3 3h2z"/></>,
  fire: <path d="M14.5 4.5c.2-.8.5-1.5.9-2.2.3-.5.4-1.1.6-1.7a2 2 0 0 1 1.8-1.5c.5 0 1.1.2 1.5.6.4.4.6 1 .6 1.5a2 2 0 0 1-1.5 1.8c-.6.2-1.2.3-1.7.6-.7.4-1.4.7-2.2.9-.8.2-1.5.5-2.2.9-.5.3-1.1.4-1.7.6a2 2 0 0 1-1.8 1.5c-1 0-1.5-.6-1.5-1.5a2 2 0 0 1 1.8-1.5c.6-.2 1.1-.3 1.7-.6.7-.4 1.4-.7 2.2-.9z" />,
  question: <><path d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75"/><path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/><path d="M12 17h.01"/></>,
  hash: <><line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/></>,
  camera: <><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></>,
  'speaker-on': <><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></>,
  'speaker-off': <><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9"x2="23" y2="15"/></>,
  'x-close': <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
};

export const Icon: React.FC<IconProps> = ({ name, className, ...props }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className={className || 'w-6 h-6'}
      {...props}
    >
      {iconPaths[name]}
    </svg>
  );
};