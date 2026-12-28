// src/pages/Pitanga3.jsx
import { getRoom } from "../data/site";
import { getRoomGallery } from "../data/roomGallery";
import { RoomAbout, RoomGallery, RoomHero, RoomShell } from "../components/RoomSections";

const room = getRoom("pitanga-3");

const title = {
  pt: (
    <>
      Flat com Varanda Privativa e ofurô
      <br />
    </>
  ),
  en: (
    <>
      Apartment with Private Balcony and Ofuro
      <br />
    </>
  ),
};

const intro = {
  pt: (
    <>
      Um ambiente acolhedor, ideal para momentos a dois. Localizado no piso térreo, o at conta com cozinha integrada e varanda privativa com ofurô, além de um banheiro amplo com chuveiro duplo e acesso integrado ao ofurô.
      <br />
      <br />
      Ideal para casais, oferece conforto e privacidade para uma estadia especial.
    </>
  ),
  en: (
    <>
      A welcoming space, perfect for couples. Located on the ground floor, the apartment features an integrated kitchen and a private balcony with an ofurô (Japanese-style soaking tub), as well as a spacious bathroom with a double shower and direct access to the tub.
      <br />
      <br />
      Ideal for couples, offering comfort and privacy for a special stay.
    </>
  ),
};

const amenities = {
  pt: "Ar-condicionado | Wi-Fi | TV e Netflix | Secador de cabelos | Limpeza diária | Cadeiras de praia e guarda-sol | Estacionamento | Tomadas 110V e 220V identificadas",
  en: "Air conditioning | Wi-Fi | TV and Netflix | Hair dryer | Daily cleaning | Beach chairs and umbrella | Parking | Labeled 110V and 220V outlets",
};

const gallery = getRoomGallery("pitanga-03", "P03", 1, 13);
const plan = null;

export default function Pitanga3({ lang, setLang }) {
  return (
    <RoomShell lang={lang} setLang={setLang}>
      <RoomHero room={room} lang={lang} setLang={setLang} />
      <RoomAbout room={room} lang={lang} title={title[lang]} text={intro[lang]} amenities={amenities[lang]} plan={plan} />
      <RoomGallery lang={lang} photos={gallery} />
    </RoomShell>
  );
}