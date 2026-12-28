import { useState } from "react";
import { Link } from "react-router-dom";
import videoHero from "../assets/pitanga-videos/video-banner-header.mp4";
import paisagem from "../assets/Paisagem-footer.jpeg";
import { MAPS_URL, ROOMS, TEXT } from "../data/site";
import { SiteHeader, SiteFooter } from "./Shared";

/* ------------------------------------------------------------------ */
/* CONFIG                                                              */
/* ------------------------------------------------------------------ */

// Link do motor de reservas (botão sobre o vídeo do topo)
const RESERVA_URL =
  "https://book.securebookings.net/roomrate?id=c5e6b645-6ca3-1742999748-4bcb-bfd8-8a916e55cb28&lang=br";

// Fotos de src/assets/eventos/ em ordem numérica
const FOTOS_EVENTOS = Object.entries(
  import.meta.glob("../assets/eventos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
    eager: true,
    import: "default",
  })
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, url]) => url);

// Foto de fundo do bloco Eventos: 0 = primeira, 1 = segunda...
const FOTO_EVENTO = FOTOS_EVENTOS[0];

// Filtros: Varanda = Pitanga 3 e 7; Vista mar = todos os outros
const VARANDA = ["pitanga-3", "pitanga-7"];
const QUARTOS = ROOMS.map((room) => ({
  ...room,
  type: VARANDA.includes(room.slug) ? "balcony" : "sea",
}));

// Cores das seções
const BRANCO = "bg-white";
const GELO = "bg-[#E3EAE5]";
const CREME = "bg-[#F6F7F2]";

/* Linha da lista de quartos */
function RoomRow({ slug, photo, name, typeLabel }) {
  return (
    <Link
      to={`/quartos/${slug}`}
      className="group relative flex h-[88px] items-center justify-center overflow-hidden border-t border-black/10 transition-[height] duration-500 ease-out last:border-b md:h-[112px] md:hover:h-48 md:focus-visible:h-48"
    >
      {photo && (
        <>
          <img
            src={photo}
            alt=""
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
          />

          <div className="pointer-events-none absolute inset-0 bg-black/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
        </>
      )}

      <div className="relative text-center">
        <span
          className={`font-display block text-4xl font-extralight uppercase tracking-[0.08em] text-neutral-800 transition-colors duration-500 md:text-6xl ${
            photo ? "group-hover:text-white group-focus-visible:text-white" : ""
          }`}
        >
          {name}
        </span>

        <span
          className={`mt-1 hidden text-[10px] font-medium uppercase tracking-[0.2em] text-transparent transition-colors duration-500 md:block ${
            photo
              ? "group-hover:text-white/90 group-focus-visible:text-white/90"
              : "group-hover:text-neutral-500 group-focus-visible:text-neutral-500"
          }`}
        >
          {typeLabel}
        </span>
      </div>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* PÁGINA                                                               */
/* ------------------------------------------------------------------ */

export default function Home({ lang, setLang }) {
  const [filter, setFilter] = useState("all");
  const t = TEXT[lang];

  return (
    <div className="font-body text-neutral-900 antialiased">
      <SiteHeader lang={lang} setLang={setLang} />

      {/* 1. HERO */}
      <section className="sticky top-0 z-0 h-screen min-h-[560px] w-full overflow-hidden bg-neutral-900">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={videoHero}
          autoPlay
          muted
          loop
          playsInline
        />

        <div className="absolute inset-0 bg-black/30" />

        {/* botão de reserva */}
        <div className="absolute inset-x-0 bottom-12 flex justify-center md:bottom-16">
          <a
            href={RESERVA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/70 px-10 py-3 text-xs uppercase tracking-[0.3em] text-white transition hover:bg-white hover:text-black"
          >
            {t.reserve}
          </a>
        </div>
      </section>

      {/* Conteúdo principal */}
      <div className="relative z-10">

        {/* 2. FLAT PITANGA */}
        <section
          id="flat"
          className={`${CREME} pt-24 text-[#30322D] md:pt-36`}
        >
          <div className="mx-auto grid max-w-[1400px] gap-10 px-[8%] md:grid-cols-[1.3fr_1fr] md:items-stretch md:gap-x-16 md:px-[10%]">
            <div className="order-2 text-[11px] uppercase leading-[2] tracking-[0.2em] md:order-1">
              <p className="max-w-xl">{t.about}</p>
            </div>

            <div className="order-1 flex flex-col gap-8 md:order-2 md:items-end md:justify-between md:pr-[5%]">
              <h2 className="font-display text-3xl font-normal uppercase leading-tight md:text-right md:text-4xl">
                Flat Pitanga
              </h2>

              <address className="mt-4 text-[10px] not-italic uppercase leading-[1.9] tracking-[0.22em] opacity-75 md:text-right">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir localização do Flat Pitanga no Google Maps"
                  className="transition-opacity hover:opacity-100"
                >
                  <span className="mb-2 block">
                    Camburi - São Paulo
                  </span>
                  23°46&apos;40.31&quot;S
                  <br />
                  45°39&apos;08.79&quot;W
                </a>
              </address>
            </div>
          </div>

          <div className="mx-[4%] mt-14 border-t border-black md:mt-16" />
        </section>

        {/* 3. QUARTOS */}
        <section
          id="quartos"
          className={`${CREME} pb-16 pt-20 md:pb-24 md:pt-28`}
        >
          <h2 className="font-display mb-10 text-center text-4xl font-light md:text-5xl">
            {t.roomsTitle}
          </h2>

          <div className="border-t border-black/10">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 px-6 py-5 text-[12px] font-medium uppercase tracking-wide">
              {["all", "sea", "balcony"].map((key) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  aria-pressed={filter === key}
                  className={`transition-colors ${
                    filter === key
                      ? "text-neutral-900"
                      : "text-neutral-400 hover:text-neutral-700"
                  }`}
                >
                  {key === "all" ? t.roomsAll : t.types[key]}
                </button>
              ))}
            </div>
          </div>

          <nav aria-label={t.roomsTitle}>
            {QUARTOS.map((room) =>
              filter === "all" || room.type === filter ? (
                <RoomRow
                  key={room.slug}
                  slug={room.slug}
                  photo={room.photo}
                  name={room.name}
                  typeLabel={t.types[room.type]}
                />
              ) : null
            )}
          </nav>
        </section>

        {/* 4. EVENTOS – foto única com moldura branca */}
        <section id="eventos" className={`${BRANCO} p-5 md:p-10`}>
          <div className="relative flex min-h-[560px] items-end overflow-hidden bg-neutral-700 md:h-[90vh]">
            {FOTO_EVENTO && (
              <img
                src={FOTO_EVENTO}
                alt="Evento no Flat Pitanga"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}

            {/* escurece só a base, para o texto aparecer */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />

            <div className="relative p-6 text-white md:p-12">
              <h2 className="font-display text-3xl font-normal uppercase md:text-4xl">
                {t.eventsTitle}
              </h2>
              <p className="mt-4 max-w-xl text-[11px] uppercase leading-[2] tracking-[0.2em] text-white/90">
                {t.events}
              </p>
            </div>
          </div>
        </section>

        {/* 5. PAISAGEM – foto inteira, sem cortes */}
        <section id="paisagem">
          <img
            src={paisagem}
            alt="Flat Pitanga entre o jardim"
            loading="lazy"
            className="block h-auto w-full"
          />
        </section>

        {/* 6. FOOTER */}
        <SiteFooter lang={lang} setLang={setLang} />

      </div>
    </div>
  );
}