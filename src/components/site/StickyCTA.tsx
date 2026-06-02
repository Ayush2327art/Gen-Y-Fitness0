export function StickyCTA() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3">
      <a
        href="https://wa.me/919999999999?text=Hi%20Gen%20Y%20Fitness%2C%20I%27d%20like%20to%20know%20more"
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp"
        className="w-14 h-14 grid place-items-center bg-[#25D366] text-white rounded-full shadow-lg hover:scale-110 transition-transform"
      >
        <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor"><path d="M20.52 3.48A11.78 11.78 0 0012.05 0C5.5 0 .2 5.3.2 11.85c0 2.09.55 4.13 1.6 5.93L0 24l6.4-1.68a11.83 11.83 0 005.65 1.44h.01c6.55 0 11.85-5.3 11.85-11.85 0-3.17-1.24-6.15-3.39-8.43zM12.06 21.8h-.01a9.95 9.95 0 01-5.07-1.39l-.36-.22-3.8 1 1.01-3.7-.24-.38a9.86 9.86 0 01-1.5-5.26c0-5.46 4.44-9.9 9.91-9.9a9.83 9.83 0 017.01 2.9 9.83 9.83 0 012.9 7c0 5.46-4.44 9.95-9.85 9.95zm5.43-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.34z"/></svg>
      </a>
      <a
        href="tel:+919999999999"
        aria-label="Call"
        className="w-14 h-14 grid place-items-center bg-primary text-primary-foreground rounded-full shadow-lg hover:scale-110 transition-transform glow-red"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor"><path d="M20 15.5a16 16 0 01-5-1 1.4 1.4 0 00-1.4.3l-2.2 2.2a15.1 15.1 0 01-6.6-6.6L7 8.2a1.4 1.4 0 00.3-1.4 16 16 0 01-1-5A1.5 1.5 0 004.8 0H1.5A1.5 1.5 0 000 1.5 20 20 0 0020 22a1.5 1.5 0 001.5-1.5v-3.4a1.5 1.5 0 00-1.5-1.6z"/></svg>
      </a>
    </div>
  );
}
