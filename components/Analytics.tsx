"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { CONSENT_KEY, TRACKING, hayMedicion, registrar } from "@/lib/tracking";

const EVENTO = "dtg-cookies";

function suscribir(avisar: () => void) {
  window.addEventListener(EVENTO, avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(EVENTO, avisar);
    window.removeEventListener("storage", avisar);
  };
}

// Respaldo en memoria por si el navegador bloquea localStorage.
let enMemoria = "";
function leer() {
  try {
    return localStorage.getItem(CONSENT_KEY) ?? enMemoria;
  } catch {
    return enMemoria;
  }
}

function decidir(valor: "si" | "no") {
  enMemoria = valor;
  try {
    localStorage.setItem(CONSENT_KEY, valor);
  } catch {}
  window.dispatchEvent(new Event(EVENTO));
}

/** Google Analytics, Google Ads y Meta Pixel. No se carga nada hasta que la persona acepta. */
export default function Analytics() {
  // En el servidor devuelve null: ni aviso ni scripts en el HTML.
  const consentimiento = useSyncExternalStore(suscribir, leer, () => null);

  // Un solo escuchador para todos los enlaces de WhatsApp, teléfono y correo del sitio.
  useEffect(() => {
    function alHacerClic(e: MouseEvent) {
      const href = (e.target as Element | null)?.closest?.("a")?.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/")) registrar("whatsapp");
      else if (href.startsWith("tel:")) registrar("telefono");
      else if (href.startsWith("mailto:")) registrar("correo");
    }
    document.addEventListener("click", alHacerClic, true);
    return () => document.removeEventListener("click", alHacerClic, true);
  }, []);

  if (!hayMedicion || consentimiento === null) return null;

  const { ga4, googleAds, metaPixel } = TRACKING;
  const idGoogle = ga4 || googleAds;

  if (consentimiento === "si") {
    return (
      <>
        {idGoogle && (
          <>
            <Script id="gtag-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());${[ga4, googleAds]
                .filter(Boolean)
                .map((id) => `gtag('config',${JSON.stringify(id)});`)
                .join("")}`}
            </Script>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${idGoogle}`} strategy="afterInteractive" />
          </>
        )}
        {metaPixel && (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(metaPixel)});fbq('track','PageView');`}
          </Script>
        )}
      </>
    );
  }

  if (consentimiento === "no") return null;

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-24 z-[70] rounded-2xl border border-slate-200 bg-white p-4 text-sm text-[#0f1e2b] shadow-2xl sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-sm"
    >
      <p>
        Usamos cookies de Google y Meta para medir visitas y anuncios, solo si las aceptas.{" "}
        <Link href="/privacidad" className="font-bold underline">
          Política de privacidad
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => decidir("no")} className="flex-1 rounded-full border-2 border-[#0f5f73] py-2 font-bold text-[#0f5f73]">
          Rechazar
        </button>
        <button type="button" onClick={() => decidir("si")} className="flex-1 rounded-full border-2 border-[#0f5f73] bg-[#0f5f73] py-2 font-bold text-white">
          Aceptar
        </button>
      </div>
    </div>
  );
}
