export function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      {name === "sun" && (
        <>
          <circle cx="16" cy="16" r="4.5" />
          <path strokeLinecap="round" d="M16 4.5v3.2M16 24.3v3.2M4.5 16h3.2M24.3 16h3.2M7.4 7.4l2.2 2.2M22.4 22.4l2.2 2.2M24.6 7.4l-2.2 2.2M9.6 22.4l-2.2 2.2" />
        </>
      )}
      {name === "shield" && <path strokeLinejoin="round" d="M16 4.5 26 8.5v7.2c0 6-4 10.2-10 12.3C10 25.9 6 21.7 6 15.7V8.5L16 4.5Z" />}
      {name === "bolt" && <path strokeLinejoin="round" strokeLinecap="round" d="M18 4.5 8.5 17.5h6L13 27.5 23.5 14h-6L18 4.5Z" />}
      {name === "network" && (
        <>
          <circle cx="8" cy="16" r="2.2" />
          <circle cx="24" cy="8" r="2.2" />
          <circle cx="24" cy="24" r="2.2" />
          <path strokeLinecap="round" d="M10 16h8M18 16l5.2-6.5M18 16l5.2 6.5" />
        </>
      )}
      {name === "trade" && (
        <>
          <circle cx="16" cy="16" r="10" />
          <path strokeLinecap="round" d="M6 16h20M16 6c2.6 2.8 3.9 6.2 3.9 10S18.6 23.2 16 26c-2.6-2.8-3.9-6.2-3.9-10S13.4 8.8 16 6Z" />
        </>
      )}
      {name === "plan" && (
        <>
          <rect x="6" y="5" width="20" height="22" rx="1.5" />
          <path strokeLinecap="round" d="M11 12h10M11 17h10M11 22h6" />
        </>
      )}
      {name === "handshake" && (
        <>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15.5 10 12l4 3 4-4 4 3 5-2.5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 12v7.5M14 15v6M18 11v8M22 14v5" />
        </>
      )}
      {name === "signal" && (
        <>
          <circle cx="16" cy="24" r="1.4" fill="currentColor" stroke="none" />
          <path strokeLinecap="round" d="M11.5 19.2a6.2 6.2 0 0 1 9 0M8 15.4a11 11 0 0 1 16 0M4.8 11.6a15.5 15.5 0 0 1 22.4 0" />
        </>
      )}
      {name === "device" && (
        <>
          <rect x="5" y="7" width="22" height="14" rx="1.5" />
          <path strokeLinecap="round" d="M12 25h8M16 21v4" />
        </>
      )}
    </svg>
  );
}
