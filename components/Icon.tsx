
import React from 'react';

type IconName = 'health' | 'upload' | 'scan' | 'checkCircle' | 'warning' | 'danger' | 'chevron-up' | 'chevron-down' | 'beaker' | 'shield' | 'cube' | 'dots' | 'leaf' | 'fire' | 'question';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName;
}

const iconPaths: Record<IconName, React.ReactNode> = {
  health: <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />,
  upload: <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />,
  scan: <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.5a3.75 3.75 0 0 0-3.75 3.75v1.5c0 1.534.996 2.827 2.37 3.235v1.01A3.75 3.75 0 0 0 7.5 21h9a3.75 3.75 0 0 0 3.75-3.75v-1.01c1.373-.408 2.37-1.701 2.37-3.235v-1.5A3.75 3.75 0 0 0 18.75 4.5h-13.5Z" />,
  checkCircle: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
  warning: <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />,
  danger: <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />,
  'chevron-up': <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />,
  'chevron-down': <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />,
  beaker: <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 5.25a5.236 5.236 0 0 1 4.25 2.188m-13.5-.018a5.236 5.236 0 0 1 4.25-2.188m-4.25 2.188L2.25 15.75h19.5L18.75 7.428M10.092 9.006a2.25 2.25 0 1 0 3.816 0l-1.908-3.766-1.908 3.766Z" />,
  shield: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286Zm0 13.036h.008v.008H12v-.008Z" />,
  cube: <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />,
  dots: <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm0 0v.008H6.75v-.008Zm0 0H6.75m.008 0a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v.008h-.008v-.008Zm0 0h.008m-4.5.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v.008h-.008v-.008Zm0 0h.008m9-3.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v.008h-.008v-.008Zm0 0h.008Z" />,
  leaf: <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.475 2.118 2.25 2.25 0 0 0-2.458 2.383c.045.352.27.696.638.893a1.8 1.8 0 0 0 2.424-1.843 2.25 2.25 0 0 0-1.823-2.105 2.25 2.25 0 0 1-1.636-2.188 3 3 0 0 0 5.78-1.128 2.25 2.25 0 0 1 2.475-2.118 2.25 2.25 0 0 0 2.458-2.383c-.045-.352-.27-.696-.638-.893a1.8 1.8 0 0 0-2.424 1.843 2.25 2.25 0 0 0 1.823 2.105 2.25 2.25 0 0 1 1.636 2.188Z" />,
  fire: <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />,
  question: <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />,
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
