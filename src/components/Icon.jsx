const paths = {
  dashboard: <><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></>,
  map: <><path d="M9 4 L3 6 V20 L9 18 L15 20 L21 18 V4 L15 6 Z"/><path d="M9 4 V18"/><path d="M15 6 V20"/></>,
  book: <><path d="M4 5 a2 2 0 0 1 2-2 h12 v16 H6 a2 2 0 0 0-2 2 V5z"/><path d="M4 19 a2 2 0 0 0 2 2 h12"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10 H21 M8 3 V7 M16 3 V7"/></>,
  quiz: <><circle cx="12" cy="12" r="9"/><path d="M9.5 9 a2.5 2.5 0 1 1 3.5 2.5 c-1 .5-1 1.5-1 2 M12 17 h.01"/></>,
  rocket: <><path d="M5 19 c0-3 2-5 5-5 l4-4 c2-2 5-3 7-3 c0 2-1 5-3 7 l-4 4 c0 3-2 5-5 5"/><circle cx="14.5" cy="9.5" r="1.5"/><path d="M9 14 l1 1 M5 19 l3-1"/></>,
  notes: <><path d="M14 3 H6 a2 2 0 0 0-2 2 V19 a2 2 0 0 0 2 2 H18 a2 2 0 0 0 2-2 V9 z"/><path d="M14 3 V9 H20"/></>,
  badge: <><path d="M12 2 L15 8 L21 9 L16.5 13.5 L18 20 L12 17 L6 20 L7.5 13.5 L3 9 L9 8 Z"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19 12 a7 7 0 0 0-.1-1.2 l2-1.6 -2-3.4 -2.4.8 a7 7 0 0 0-2-1.2 L14 3 H10 l-.5 2.4 a7 7 0 0 0-2 1.2 L5 5.8 3 9.2 l2 1.6 a7 7 0 0 0 0 2.4 l-2 1.6 2 3.4 2.4-.8 a7 7 0 0 0 2 1.2 L10 21 H14 l.5-2.4 a7 7 0 0 0 2-1.2 l2.4.8 2-3.4 -2-1.6 A7 7 0 0 0 19 12 Z"/></>,
  check: <><path d="M5 12 L10 17 L19 7"/></>,
  chevron: <><path d="M9 6 L15 12 L9 18"/></>,
  chevronDown: <><path d="M6 9 L12 15 L18 9"/></>,
  arrowRight: <><path d="M5 12 H19 M13 6 L19 12 L13 18"/></>,
  lock: <><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11 V7 a4 4 0 0 1 8 0 V11"/></>,
  play: <><path d="M7 5 L19 12 L7 19 Z"/></>,
  flame: <><path d="M12 2 c2 4 6 6 6 11 a6 6 0 0 1-12 0 c0-2 1-3 2-4 c0 2 1 3 2 3 c-1-3 0-7 2-10 z"/></>,
  sparkle: <><path d="M12 3 L13.5 9 L20 10.5 L13.5 12 L12 18 L10.5 12 L4 10.5 L10.5 9 Z"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="M20 20 L16 16"/></>,
  external: <><path d="M14 3 H21 V10 M21 3 L12 12 M19 14 V19 a2 2 0 0 1-2 2 H5 a2 2 0 0 1-2-2 V7 a2 2 0 0 1 2-2 H10"/></>,
  github: <><path d="M12 2 a10 10 0 0 0-3.2 19.5 c.5.1.7-.2.7-.5 V19 c-2.8.6-3.4-1.3-3.4-1.3 c-.5-1.2-1.1-1.5-1.1-1.5 c-.9-.6.1-.6.1-.6 c1 .1 1.5 1 1.5 1 c.9 1.5 2.3 1.1 2.9.8 c.1-.6.3-1.1.6-1.3 c-2.2-.3-4.6-1.1-4.6-5 c0-1.1.4-2 1-2.7 c-.1-.3-.4-1.3.1-2.7 c0 0 .8-.3 2.7 1 c.8-.2 1.6-.3 2.5-.3 c.8 0 1.7.1 2.5.3 c1.9-1.3 2.7-1 2.7-1 c.5 1.4.2 2.4.1 2.7 c.6.7 1 1.6 1 2.7 c0 3.9-2.4 4.7-4.6 5 c.4.3.7.9.7 1.8 V21 c0 .3.2.6.7.5 A10 10 0 0 0 12 2"/></>,
  target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></>,
  bolt: <><path d="M13 2 L4 14 H11 L10 22 L20 10 H13 Z"/></>,
  download: <><path d="M12 4 V16 M7 11 L12 16 L17 11 M5 20 H19"/></>,
  upload: <><path d="M12 20 V8 M7 13 L12 8 L17 13 M5 4 H19"/></>,
  trash: <><path d="M5 7 H19 M9 7 V4 H15 V7 M7 7 L8 20 H16 L17 7"/></>,
  close: <><path d="M6 6 L18 18 M18 6 L6 18"/></>,
  menu: <><path d="M4 7 H20 M4 12 H20 M4 17 H20"/></>,
};

export default function Icon({ name, size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {paths[name] || null}
    </svg>
  );
}
