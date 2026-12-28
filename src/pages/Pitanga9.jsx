// src/pages/Pitanga9.jsx
import { getRoom } from "../data/site";
import { getRoomGallery } from "../data/roomGallery";
import { RoomAbout, RoomGallery, RoomHero, RoomShell } from "../components/RoomSections";

const room = getRoom("pitanga-9");

const title = {
  pt: (
    <>
      Apartamento com vista para o mar
      <br />
    </>
  ),
  en: (
    <>
      Apartment with Ocean View
      <br />
    </>
  ),
};

const intro = {
  pt: (
    <>
      Localizado no primeiro pavimento, o Pitanga 4 oferece ambientes amplos e integrados, com sala, cozinha e uma bela varanda com vista privilegiada para a praia de Cambury.
      <br />
      <br />
      Com duas suítes arejadas e varandas integradas, o apartamento acomoda até 4 pessoas com conforto e privacidade. Os hóspedes também podem desfrutar da piscina de uso comum, à beira-mar.
    </>
  ),
  en: (
    <>
      Located on the first floor, Pitanga 4 offers spacious, open-plan interiors, featuring a living room, kitchen, and a beautiful balcony with stunning views of Cambury Beach.
      <br />
      <br />
      With two airy en-suite bedrooms and connected balconies, the apartment comfortably accommodates up to 4 guests, offering both comfort and privacy. Guests can also enjoy the shared swimming pool by the sea.
    </>
  ),
};

const amenities = {
  pt: "Ar-condicionado | Wi-Fi | TV e Netflix | Secador de cabelos | Limpeza diária | Cadeiras de praia e guarda-sol | Estacionamento | Tomadas 110V e 220V identificadas",
  en: "Air conditioning | Wi-Fi | TV and Netflix | Hair dryer | Daily cleaning | Beach chairs and umbrella | Parking | Labeled 110V and 220V outlets",
};

const gallery = getRoomGallery("pitanga-09", "P09", 1, 15);
const plan = null;

export default function Pitanga9({ lang, setLang }) {
  return (
    <RoomShell lang={lang} setLang={setLang}>
      <RoomHero room={room} lang={lang} setLang={setLang} />
      <RoomAbout room={room} lang={lang} title={title[lang]} text={intro[lang]} amenities={amenities[lang]} plan={plan} />
      <RoomGallery lang={lang} photos={gallery} />
    </RoomShell>
  );
}