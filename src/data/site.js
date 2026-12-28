/* ------------------------------------------------------------------ */
/*  DADOS DO SITE – links, quartos e textos (PT / EN)                  */
/* ------------------------------------------------------------------ */
export const WHATS_URL = "https://wa.me/5512996231787";
export const INSTA_URL = "https://instagram.com/flatpitanga";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Flat+Pitanga+Camburi+Sao+Sebastiao";
export const BOOKING_URL =
  "https://book.securebookings.net/roomrate?id=c5e6b645-6ca3-1742999748-4bcb-bfd8-8a916e55cb28&lang=br";

// Fotos dos quartos: lê TODAS as imagens de src/assets/Pitanga-fotos/ em ordem numérica
// (pitanga-1, pitanga-2, ... pitanga-10). A 1ª foto vai para o 1º quarto, a 2ª para o 2º etc.
const FOTOS = Object.entries(
  import.meta.glob("../assets/Pitanga-fotos/*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
  })
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, url]) => url);

// Nomes dos quartos. "slug" vira o endereço da página: /quartos/<slug>
// type: "sea" | "balcony" | "suite" (usado nos filtros da lista)
export const ROOMS = [
  {
    slug: "pitanga-1",
    name: "Pitanga 1",
    type: "sea",
    about: {
      pt: "Acorde com o mar como paisagem neste flat de clima leve e contemporâneo.",
      en: "Wake up to the sea in this light, contemporary flat.",
    },
  },
  {
    slug: "pitanga-2",
    name: "Pitanga 2",
    type: "balcony",
    about: {
      pt: "Uma varanda para começar o dia sem pressa e relaxar depois da praia.",
      en: "A balcony for slow mornings and relaxing after the beach.",
    },
  },
  {
    slug: "pitanga-3",
    name: "Pitanga 3",
    type: "suite",
    about: {
      pt: "Uma suíte aconchegante, pensada para noites tranquilas em Cambury.",
      en: "A cozy suite designed for peaceful nights in Cambury.",
    },
  },
  {
    slug: "pitanga-4",
    name: "Pitanga 4",
    type: "sea",
    about: {
      pt: "A vista para o mar é a protagonista deste refúgio de linhas simples.",
      en: "The sea view takes center stage in this simple, elegant retreat.",
    },
  },
  {
    slug: "pitanga-5",
    name: "Pitanga 5",
    type: "balcony",
    about: {
      pt: "Com varanda, é um convite para ler, descansar e curtir o fim de tarde.",
      en: "With its balcony, it invites you to read, rest and enjoy the late afternoon.",
    },
  },
  {
    slug: "pitanga-6",
    name: "Pitanga 6",
    type: "suite",
    about: {
      pt: "Conforto e privacidade em uma suíte de decoração contemporânea.",
      en: "Comfort and privacy in a suite with contemporary décor.",
    },
  },
  {
    slug: "pitanga-7",
    name: "Pitanga 7",
    type: "sea",
    about: {
      pt: "Um flat para desacelerar olhando o mar, do café da manhã ao anoitecer.",
      en: "A flat for slowing down by the sea view, from breakfast to nightfall.",
    },
  },
  {
    slug: "pitanga-8",
    name: "Pitanga 8",
    type: "balcony",
    about: {
      pt: "Sua varanda particular para sentir a brisa e o ritmo calmo da praia.",
      en: "Your private balcony to enjoy the breeze and the calm pace of the beach.",
    },
  },
  {
    slug: "pitanga-9",
    name: "Pitanga 9",
    type: "suite",
    about: {
      pt: "Uma suíte serena para dias a dois de descanso e tranquilidade.",
      en: "A serene suite for restful, quiet days for two.",
    },
  },
].map((room, i) => ({ ...room, photo: FOTOS[i] }));

export const TEXT = {
  pt: {
    about:
      "À beira-mar, em uma das mais belas praias do litoral norte de São Paulo, o hotel oferece flats amplos e confortáveis, com arquitetura clean e decoração contemporânea assinadas pela arquiteta Patricia Keller. Com apenas 9 acomodações, proporciona uma experiência intimista, cercada por um belo jardim, piscina e sauna com vista para o mar. A combinação entre a comodidade dos serviços de hotelaria e o aconchego de uma casa cria o cenário ideal para dias de descanso e tranquilidade em Cambury.",
    eventsTitle: "Eventos",
    events:
      "Um cenário especial para celebrar bons momentos. Recebemos casamentos, eventos e encontros especiais em um ambiente cercado pela natureza e de frente para o mar. Oferecemos opções personalizadas, com serviço completo de buffet ou apenas o espaço, para que cada ocasião seja única.",
    roomsTitle: "Quartos",
    roomsAll: "Todos os quartos",
    types: { sea: "Vista mar", balcony: "Varanda", suite: "Suíte" },
    dronePlaceholder: "(Vídeo de drone)",
    reservationsTitle: "Reservas",
    reservationsText: "Fale direto com a gente para escolher o quarto e as datas.",
    bookWhats: "Reservar pelo WhatsApp",
    followInsta: "Seguir no Instagram",
    locationTitle: "Localização",
    faqTitle: "FAQ",
    faq: [
      { q: "O flat aceita crianças?", a: "Não. O Flat Pitanga é somente para adultos." },
      { q: "Tem acesso à praia?", a: "Sim, o acesso à praia é direto." },
      { q: "Tem piscina?", a: "Sim, temos piscina externa." },
      { q: "Como faço uma reserva?", a: "Fale com a gente pelo WhatsApp e escolha o quarto e as datas." },
    ],
    rights: "Todos os direitos reservados",
    // página do quarto
    reserve: "Reservar",
    backToRooms: "Todos os quartos",
    backHome: "Voltar para a home",
    roomAbout: "Sobre o quarto",
    features: ["Somente para adultos", "Acesso direto à praia", "Piscina externa"],
    planTitle: "Planta do hotel",
    planPlaceholder: "(Planta do hotel)",
    photoPlaceholder: "(Foto)",
  },
  en: {
    about:
      "Located beachfront on one of the most beautiful beaches along the northern coast of São Paulo, the hotel offers spacious, comfortable accommodations featuring a clean architectural style and contemporary décor, designed by architect Patricia Keller. With only 9 units, it provides an intimate experience, surrounded by a lovely garden, a swimming pool, and a sauna—all with an ocean view. The blend of hotel-style amenities and the cozy, welcoming atmosphere of a private home creates the perfect setting for a restful and tranquil getaway in Cambury.",
    eventsTitle: "Events",
    events:
      "A special setting for celebrating wonderful moments. We host weddings, events, and special gatherings in an environment surrounded by nature and facing the sea. We offer customized options—ranging from full-service event packages to venue-only rentals—ensuring that every occasion is truly unique.",
    roomsTitle: "Rooms",
    roomsAll: "All rooms",
    types: { sea: "Sea view", balcony: "Balcony", suite: "Suite" },
    dronePlaceholder: "(Drone video)",
    reservationsTitle: "Reservations",
    reservationsText: "Talk to us directly to choose your room and dates.",
    bookWhats: "Book on WhatsApp",
    followInsta: "Follow on Instagram",
    locationTitle: "Location",
    faqTitle: "FAQ",
    faq: [
      { q: "Are children allowed?", a: "No. Flat Pitanga is adults only." },
      { q: "Is there beach access?", a: "Yes, you have direct access to the beach." },
      { q: "Is there a pool?", a: "Yes, we have an outdoor pool." },
      { q: "How do I book?", a: "Message us on WhatsApp and choose your room and dates." },
    ],
    rights: "All rights reserved",
    // room page
    reserve: "Reserve",
    backToRooms: "All rooms",
    backHome: "Back to home",
    roomAbout: "About the room",
    features: ["Adults only", "Direct beach access", "Outdoor pool"],
    planTitle: "Hotel plan",
    planPlaceholder: "(Hotel plan)",
    photoPlaceholder: "(Photo)",
  },
};

// Busca um quarto pelo slug (usado dentro de cada página de quarto)
export const getRoom = (slug) => ROOMS.find((r) => r.slug === slug);