// Google Analytics 4: visitas automáticas + eventos propios (clics y solicitudes de demo).
// No carga nada mientras GA_ID siga siendo el de ejemplo.
import { GA_ID } from './config';

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window { dataLayer: unknown[]; gtag: Gtag }
}

const ACTIVA = /^G-[A-Z0-9]+$/.test(GA_ID) && (GA_ID as string) !== 'G-XXXXXXXXXX';

export function iniciarAnalitica() {
  if (!ACTIVA) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); } as Gtag;
  window.gtag('js', new Date());
  // En localhost los eventos aparecen en "DebugView" de GA4, útil para la demostración.
  window.gtag('config', GA_ID, { debug_mode: location.hostname === 'localhost' });

  // Cada clic en un botón o enlace del menú se registra con su texto y la sección donde está.
  document.addEventListener('click', (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('a.boton, nav a, a.logo, button:not([type="submit"])');
    if (!el) return;
    evento('clic_boton', {
      boton: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 60),
      seccion: el.closest('section[id], header, footer')?.id || el.closest('header, footer')?.tagName.toLowerCase() || 'otra',
    });
  });
}

export function evento(nombre: string, datos: Record<string, string | number> = {}) {
  if (ACTIVA) window.gtag('event', nombre, datos);
}
