import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CONTACT, waLink } from "@/lib/contact";
import { SITE } from "@/lib/site";
import { SERVICIOS, getServicio } from "@/lib/servicios";

const TEAL = "#199cb5";
const DEEP = "#0f5f73";
const GOLD = "#d4a03c";
const INK = "#0f1e2b";

export function generateStaticParams() {
  return SERVICIOS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getServicio(slug);
  if (!s) return {};
  const url = `/servicios/${s.slug}`;
  return {
    title: s.titulo,
    description: s.descripcion,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "es_PA",
      url: `${SITE.url}${url}`,
      siteName: SITE.name,
      title: `${s.titulo} | ${SITE.name}`,
      description: s.descripcion,
      images: [{ url: s.imagen, alt: s.alt }],
    },
    twitter: { card: "summary_large_image", title: s.titulo, description: s.descripcion, images: [s.imagen] },
  };
}

export default async function ServicioPage({ params }: PageProps<"/servicios/[slug]">) {
  const { slug } = await params;
  const s = getServicio(slug);
  if (!s) notFound();

  const url = `${SITE.url}/servicios/${s.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#servicio`,
        name: s.nombre,
        description: s.descripcion,
        url,
        image: `${SITE.url}${s.imagen}`,
        serviceType: s.nombre,
        areaServed: { "@type": "Country", name: "Panamá" },
        provider: { "@id": `${SITE.url}/#negocio` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Servicios", item: `${SITE.url}/#servicios` },
          { "@type": "ListItem", position: 3, name: s.nombre, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  const wrap = "mx-auto w-full max-w-5xl px-5 md:px-8";
  const cta = waLink(s.waTexto);

  return (
    <div className="bg-[#f7f6f2] text-[#0f1e2b]">
      <header className="border-b border-slate-200 bg-white">
        <div className={`${wrap} flex items-center justify-between gap-4 py-3`}>
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="DTG Bordados" width={44} height={47} className="h-11 w-auto" />
            <span className="font-black tracking-tight">Bordados DTG</span>
          </Link>
          <a
            href={cta}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-md"
            style={{ background: DEEP }}
          >
            Cotizar por WhatsApp
          </a>
        </div>
      </header>

      <main>
        <section className="py-10 md:py-16">
          <div className={wrap}>
            <nav aria-label="Ruta" className="text-sm text-slate-500">
              <Link href="/" className="hover:text-[#199cb5]">Inicio</Link> ›{" "}
              <Link href="/#servicios" className="hover:text-[#199cb5]">Servicios</Link> ›{" "}
              <span className="font-semibold text-slate-700">{s.nombre}</span>
            </nav>
            <div className="mt-6 grid items-center gap-8 md:grid-cols-[1.2fr_1fr] md:gap-12">
              <div>
                <h1 className="text-4xl font-black leading-tight tracking-tight md:text-5xl">{s.h1}</h1>
                <p className="mt-5 text-lg leading-relaxed text-slate-600">{s.intro}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={cta}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full px-7 py-3.5 font-bold text-white shadow-lg"
                    style={{ background: TEAL }}
                  >
                    Cotizar por WhatsApp
                  </a>
                  <Link
                    href="/#contacto"
                    className="rounded-full border-2 px-7 py-3.5 font-bold"
                    style={{ borderColor: DEEP, color: DEEP }}
                  >
                    Enviar solicitud
                  </Link>
                </div>
              </div>
              <Image
                src={s.imagen}
                alt={s.alt}
                width={900}
                height={700}
                priority
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
              />
            </div>
          </div>
        </section>

        <section className="pb-12">
          <div className={wrap}>
            <h2 className="text-2xl font-black tracking-tight md:text-3xl">Por qué elegir nuestro servicio</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {s.beneficios.map(([t, d]) => (
                <div key={t} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="font-bold" style={{ color: DEEP }}>{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-12">
          <div className={`${wrap} grid gap-6 md:grid-cols-2`}>
            <div className="rounded-3xl p-7 text-white" style={{ background: INK }}>
              <h2 className="text-xl font-black">Ideal para</h2>
              <ul className="mt-4 space-y-2 text-white/85">
                {s.paraQuien.map((x) => (
                  <li key={x} className="flex gap-3"><span style={{ color: GOLD }}>✦</span>{x}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-7">
              <h2 className="text-xl font-black">Para cotizar necesitamos</h2>
              <ul className="mt-4 space-y-2 text-slate-600">
                {s.necesitamos.map((x) => (
                  <li key={x} className="flex gap-3"><span style={{ color: TEAL }}>✓</span>{x}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-slate-500">Con eso te respondemos con una cotización a la medida de tu proyecto.</p>
            </div>
          </div>
        </section>

        <section className="pb-12">
          <div className={wrap}>
            <h2 className="text-2xl font-black tracking-tight md:text-3xl">Preguntas frecuentes</h2>
            <div className="mt-6 space-y-3">
              {s.faq.map(([q, a]) => (
                <details key={q} className="group rounded-2xl border border-slate-200 bg-white p-5">
                  <summary className="cursor-pointer list-none font-bold">{q}</summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-16">
          <div className={wrap}>
            <h2 className="text-xl font-black">Otros servicios</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {s.relacionados.map((r) => {
                const o = getServicio(r)!;
                return (
                  <li key={r}>
                    <Link
                      href={`/servicios/${o.slug}`}
                      className="inline-block rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold hover:border-[#199cb5] hover:text-[#199cb5]"
                    >
                      {o.nombre} →
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link href="/" className="inline-block rounded-full px-5 py-2.5 text-sm font-bold text-slate-600 underline">
                  Conoce nuestra historia
                </Link>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="bg-white py-8">
        <address className={`${wrap} text-center text-sm not-italic leading-relaxed text-slate-600`}>
          <strong className="block text-base text-[#0f1e2b]">Bordados DTG, S. A.</strong>
          {CONTACT.address && <span className="block">{CONTACT.address}, Panamá</span>}
          {CONTACT.email && <a href={`mailto:${CONTACT.email}`} className="block hover:text-[#199cb5]">{CONTACT.email}</a>}
          {CONTACT.instagram && (
            <a href={`https://www.instagram.com/${CONTACT.instagram}`} target="_blank" rel="noopener noreferrer" className="block hover:text-[#199cb5]">
              Instagram @{CONTACT.instagram}
            </a>
          )}
          <Link href="/privacidad" className="block underline hover:text-[#199cb5]">Política de privacidad</Link>
        </address>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
