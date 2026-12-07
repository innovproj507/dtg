/**
 * Identificadores de medición y publicidad. Son públicos (viajan al navegador).
 * Vacío = no se carga nada de ese proveedor. Si los tres están vacíos tampoco aparece el aviso de cookies.
 * Después de cambiarlos hay que volver a compilar (npm run build).
 */
export const TRACKING = {
  ga4: "G-0YCSGP8NKL", // Google Analytics 4: "G-XXXXXXXXXX"
  googleAds: "", // Google Ads: "AW-XXXXXXXXXX"
  metaPixel: "", // Meta (Facebook/Instagram) Pixel: solo dígitos
};

export const hayMedicion = Boolean(TRACKING.ga4 || TRACKING.googleAds || TRACKING.metaPixel);

export const CONSENT_KEY = "dtg-cookies";

type W = Window & { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };

/**
 * Registra una conversión. `gtag` y `fbq` solo existen si la persona aceptó las cookies.
 * Nunca se envía nada de lo que la persona escribió en el formulario.
 */
export function registrar(tipo: "formulario" | "whatsapp" | "telefono" | "correo") {
  const w = window as W;
  if (tipo === "formulario") {
    w.gtag?.("event", "generate_lead", { method: tipo });
    w.fbq?.("track", "Lead");
  } else {
    w.gtag?.("event", `contacto_${tipo}`);
    w.fbq?.("track", "Contact");
  }
}
