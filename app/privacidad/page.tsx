import type { Metadata } from "next";
import Link from "next/link";
import CambiarCookies from "@/components/CambiarCookies";
import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Qué datos recoge bordadosdtg.com, para qué se usan, qué cookies hay y cómo ejercer tus derechos.",
  alternates: { canonical: "/privacidad" },
};

const h2 = "mt-8 text-xl font-black";

export default function Privacidad() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] px-5 py-12 text-[#0f1e2b]">
      <article className="mx-auto max-w-2xl leading-relaxed">
        <Link href="/" className="text-sm font-bold text-[#0f5f73] underline">← Volver al inicio</Link>
        <h1 className="mt-4 text-3xl font-black tracking-tight">Política de privacidad</h1>
        <p className="mt-4">
          Bordados DTG, S. A. ({CONTACT.address}, Panamá) es responsable de los datos que nos envías a través de este sitio.
        </p>

        <h2 className={h2}>Datos que nos das</h2>
        <p className="mt-2">
          Al enviar el formulario recibimos tu nombre, correo, el mensaje y, si los escribes, empresa, teléfono y cantidad
          aproximada. Los usamos para responderte y cotizar. Llegan por correo a las personas de la empresa que atienden
          las solicitudes. No los vendemos. Si nos escribes por WhatsApp, aplican además las condiciones de WhatsApp.
        </p>

        <h2 className={h2}>Datos técnicos</h2>
        <p className="mt-2">
          Para proteger el sitio y el formulario contra abusos se procesan datos como tu dirección IP. Usamos proveedores
          de alojamiento, correo y seguridad que tratan datos por encargo nuestro.
        </p>

        <h2 className={h2}>Cookies de medición y publicidad</h2>
        <p className="mt-2">
          Solo si las aceptas, usamos Google Analytics, Google Ads y el píxel de Meta (Facebook e Instagram) para saber
          cuántas visitas hay, qué anuncios generan consultas y mostrar anuncios a quienes visitaron el sitio. Esos
          proveedores pueden tratar datos fuera de Panamá. Si las rechazas, el sitio funciona igual.
        </p>
        <p className="mt-3"><CambiarCookies /></p>

        <h2 className={h2}>Tus derechos</h2>
        <p className="mt-2">
          Conforme a la Ley 81 de 2019 de protección de datos personales de Panamá, puedes pedir acceso, rectificación,
          cancelación, oposición y portabilidad de tus datos escribiendo a{" "}
          <a href={`mailto:${CONTACT.email}`} className="font-bold underline">{CONTACT.email}</a>.
        </p>
      </article>
    </main>
  );
}
