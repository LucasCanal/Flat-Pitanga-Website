import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import plantaHotel from "../assets/plantas/planta-hotel.png";
import { BOOKING_URL, TEXT } from "../data/site";
import { LangSwitch, SiteFooter, SiteHeader, Social } from "./Shared";

const BRANCO = "bg-white";
const GELO = "bg-[#E3EAE5]";
const ESCURO = "bg-[#1E2521]";

// Galeria de fotos dos quartos ativa
const MOSTRAR_GALERIA = true;

/* Casca da página: header (aparece ao rolar) + conteúdo + footer.
   footer="simple" (padrão) = só "@ Flat Pitanga | Todos os direitos reservados"
   footer="full" = footer completo com Reservas, Localização, FAQ, redes e idioma */
export function RoomShell({ lang, setLang, footer = "simple", children }) {
  return (
    <div className="font-body text-neutral-900 antialiased">
      <SiteHeader lang={lang} setLang={setLang} />
      {children}
      {footer === "full" ? (
        <SiteFooter lang={lang} setLang={setLang} />
      ) : (
        <RoomFooter lang={lang} />
      )}
    </div>
  );
}

/* 1. FOTO PRINCIPAL – nome do quarto no centro; embaixo PT|EN à esquerda e RESERVE + redes à direita */
export function RoomHero({ room, lang, setLang }) {
  const t = TEXT[lang];
  return (
    <section className="relative h-screen min-h-[560px] w-full overflow-hidden bg-neutral-800">
      {room.photo && (
        <img
          src={room.photo}
          alt={room.name}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}
      <div className="absolute inset-0 bg-black/30" />

      {/* voltar para a home (minimalista) */}
      <Link
        to="/"
        className="absolute left-6 top-6 z-20 text-[10px] uppercase tracking-[0.2em] text-white/80 transition-opacity hover:text-white md:left-12"
      >
        ← {t.backHome}
      </Link>

      {/* nome do quarto */}
      <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-end px-6 pb-28 text-center md:pb-32">
        <h1 className="font-display text-4xl font-light uppercase tracking-[0.08em] text-white md:text-7xl">
          {room.name}
        </h1>
      </div>

      {/* barra inferior */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between border-t border-white/25 px-6 py-5 text-white md:px-12">
        <LangSwitch lang={lang} setLang={setLang} />
        <div className="flex items-center gap-5">
          <Social divider />
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/70 px-4 py-1.5 text-xs uppercase tracking-[0.15em] transition hover:bg-white hover:text-black"
          >
            {t.reserve}
          </a>
        </div>
      </div>
    </section>
  );
}

/* PLANTA – posição de cada quarto sobre o desenho: [esquerda, topo, largura, altura] em % + metragem */
const PLANTA = {
  "pitanga-1": { pos: [56.3, 37, 19.6, 8.5], m2: 50, superior: false },
  "pitanga-2": { pos: [56.3, 28.5, 19.6, 8.3], m2: 46, superior: false },
  "pitanga-3": { pos: [76.1, 33.1, 6.7, 14.6], m2: 35, superior: false },
  "pitanga-4": { pos: [55.8, 78.9, 25.8, 15.9], m2: 150, superior: true },
  "pitanga-5": { pos: [54.9, 16, 19.2, 7.7], m2: 46, superior: false },
  "pitanga-6": { pos: [54.9, 7.6, 19.2, 8.2], m2: 46, superior: false },
  "pitanga-7": { pos: [74.1, 7.6, 9.8, 16.1], m2: 48, superior: false },
  "pitanga-8": { pos: [54.5, 57.3, 18.1, 8.1], m2: 65, superior: true },
  "pitanga-9": { pos: [54.5, 65.6, 18.4, 7.8], m2: 40, superior: true },
};

/* Desenho com o quarto da página destacado */
function PlanDrawing({ slug, alt }) {
  const info = PLANTA[slug];
  return (
    <span className="relative block">
      <img src={plantaHotel} alt={alt} className="block w-full" />
      {info && (
        <span
          className="pointer-events-none absolute bg-[#C8553D]/35 mix-blend-multiply"
          style={{
            left: `${info.pos[0]}%`,
            top: `${info.pos[1]}%`,
            width: `${info.pos[2]}%`,
            height: `${info.pos[3]}%`,
          }}
        />
      )}
    </span>
  );
}

/* Planta na página: clique para ampliar */
function RoomPlan({ room, lang }) {
  const t = TEXT[lang];
  const [open, setOpen] = useState(false);
  const info = PLANTA[room.slug];
  const floor = info?.superior
    ? lang === "pt"
      ? "Pavimento superior"
      : "Upper floor"
    : lang === "pt"
    ? "Pavimento térreo"
    : "Ground floor";

  return (
    <figure className="w-full">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="block w-full cursor-zoom-in"
      >
        <PlanDrawing slug={room.slug} alt={t.planTitle} />
      </button>
      {info && (
        <figcaption className="mt-5 text-center text-[10px] uppercase tracking-[0.25em] text-neutral-500">
          {room.name} | {info.m2} m² | {floor}
        </figcaption>
      )}
      {open && (
        <div
          role="dialog"
          aria-label={t.planTitle}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex cursor-zoom-out overflow-auto bg-white p-4"
        >
          <div className="m-auto w-[min(100%,115vh)] min-w-[700px]">
            <PlanDrawing slug={room.slug} alt={t.planTitle} />
          </div>
          <button
            type="button"
            className="fixed right-5 top-4 text-2xl font-light"
            aria-label={lang === "pt" ? "Fechar" : "Close"}
          >
            ×
          </button>
        </div>
      )}
    </figure>
  );
}

/* 2. TEXTO (esquerda) + DESENHO DA PLANTA (direita) – fundo branco
   "title" é o título particular do quarto; sem ele aparece "Sobre o quarto" */
export function RoomAbout({ room, lang, title, text, features, amenities, plan }) {
  const t = TEXT[lang];
  const list = features ?? t.features;
  return (
    <section className={`${BRANCO} px-6 py-20 md:px-12 md:py-28`}>
      <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-[1fr_1.3fr] md:gap-24 lg:gap-32">
        <div>
          <h2 className="font-display text-3xl font-medium uppercase tracking-wide md:text-4xl">
            {title ?? t.roomAbout}
          </h2>
          <p className="mt-8 max-w-md whitespace-pre-line leading-relaxed text-neutral-700">
            {text}
          </p>
          {amenities ? (
            <div className="mt-10 max-w-md border-t border-neutral-200 pt-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-400">
                {lang === "pt" ? "Comodidades" : "Amenities"}
              </p>
              <p className="mt-3 text-[9px] font-light leading-[2] tracking-[0.04em] text-neutral-500">
                {amenities}
              </p>
            </div>
          ) : (
            <p className="mt-8 text-[11px] uppercase leading-[2] tracking-[0.2em] text-neutral-500">
              {[t.types[room.type], ...list].join("  |  ")}
            </p>
          )}
        </div>

        <div className="w-full">
          {plan ? (
            <img src={plan} alt={t.planTitle} className="w-full object-contain" />
          ) : (
            <RoomPlan room={room} lang={lang} />
          )}
        </div>
      </div>
    </section>
  );
}

/* 3. CARROSSEL DE FOTOS – 3 fotos lado a lado no desktop (1 no mobile) + setas, bolinhas e lightbox */
export function RoomGallery({ lang, photos = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );

  const total = photos.length;

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const visibleCount = isDesktop ? 3 : 1;
  const maxIndex = Math.max(0, total - visibleCount);

  useEffect(() => {
    setActiveIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) => (i === null ? null : i === 0 ? total - 1 : i - 1));
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) => (i === null ? null : i === total - 1 ? 0 : i + 1));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, total]);

  if (!MOSTRAR_GALERIA || !total) return null;

  const stepPercent = 100 / visibleCount;
  const prev = () => setActiveIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const next = () => setActiveIndex((i) => (i >= maxIndex ? 0 : i + 1));

  const prevLightbox = (e) => {
    e.stopPropagation();
    setLightboxIndex((i) => (i === null ? null : i === 0 ? total - 1 : i - 1));
  };
  const nextLightbox = (e) => {
    e.stopPropagation();
    setLightboxIndex((i) => (i === null ? null : i === total - 1 ? 0 : i + 1));
  };

  return (
    <section
      aria-label={lang === "en" ? "Photo gallery" : "Galeria de fotos"}
      className={`${GELO} px-4 py-16 md:px-10 md:py-24`}
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="relative">
          {/* Janela do carrossel */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${activeIndex * stepPercent}%)`,
              }}
            >
              {photos.map((src, idx) => (
                <div
                  key={idx}
                  className="w-full shrink-0 px-0 md:w-1/3 md:px-2.5"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={
                      lang === "en"
                        ? `Expand photo ${idx + 1} of ${total}`
                        : `Ampliar foto ${idx + 1} de ${total}`
                    }
                    className="group relative block aspect-[16/11] w-full cursor-zoom-in overflow-hidden bg-neutral-900"
                  >
                    <img
                      src={src}
                      alt={
                        lang === "en"
                          ? `Apartment photo ${idx + 1} of ${total}`
                          : `Foto ${idx + 1} de ${total} do quarto`
                      }
                      loading={idx < 3 ? "eager" : "lazy"}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Setas do carrossel */}
          {total > visibleCount && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label={lang === "en" ? "Previous photo" : "Foto anterior"}
                className="absolute -left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-xl text-white backdrop-blur-sm transition hover:bg-black/85 md:left-4"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={lang === "en" ? "Next photo" : "Próxima foto"}
                className="absolute -right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-xl text-white backdrop-blur-sm transition hover:bg-black/85 md:right-4"
              >
                ›
              </button>
            </>
          )}
        </div>

        {/* Bolinhas abaixo */}
        {maxIndex > 0 && (
          <div
            role="tablist"
            aria-label={lang === "en" ? "Select photo" : "Selecionar foto"}
            className="mt-6 flex flex-wrap items-center justify-center gap-2"
          >
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={
                    lang === "en"
                      ? `Show photos starting at ${idx + 1}`
                      : `Mostrar a partir da foto ${idx + 1}`
                  }
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-6 bg-[#1E2521]"
                      : "w-2 bg-[#1E2521]/25 hover:bg-[#1E2521]/55"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox (foto expandida) */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === "en" ? "Expanded photo" : "Foto ampliada"}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-10"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label={lang === "en" ? "Close" : "Fechar"}
            className="fixed right-5 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl font-light text-white transition hover:bg-white/20"
          >
            ×
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={prevLightbox}
                aria-label={lang === "en" ? "Previous photo" : "Foto anterior"}
                className="fixed left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/25 md:left-6"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={nextLightbox}
                aria-label={lang === "en" ? "Next photo" : "Próxima foto"}
                className="fixed right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/25 md:right-6"
              >
                ›
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] max-w-[92vw] flex-col items-center"
          >
            <img
              src={photos[lightboxIndex]}
              alt={
                lang === "en"
                  ? `Apartment photo ${lightboxIndex + 1} of ${total}`
                  : `Foto ${lightboxIndex + 1} de ${total} do quarto`
              }
              className="max-h-[82vh] w-auto max-w-full object-contain"
            />
            <span className="mt-3 text-xs tracking-[0.2em] text-white/75">
              {lightboxIndex + 1} / {total}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}

/* Footer simples: apenas "@ Flat Pitanga | Todos os direitos reservados" */
export function RoomFooter({ lang }) {
  const t = TEXT[lang];
  return (
    <footer
      className={`${ESCURO} px-6 py-6 text-center text-xs text-white/75 md:px-12`}
    >
      <p>@ Flat Pitanga &nbsp;|&nbsp; {t.rights}</p>
    </footer>
  );
}