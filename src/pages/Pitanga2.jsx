import { getRoom } from "../data/site";
import { getRoomGallery } from "../data/roomGallery";
import { RoomAbout, RoomGallery, RoomHero, RoomShell } from "../components/RoomSections";

const room = getRoom("pitanga-2");

const title = {
  pt: (
    <>
      Flat contemporâneo
      <br />à beira-mar
    </>
  ),
  en: (
    <>
      Contemporary
      <br />
      beachfront apartment
    </>
  ),
};

const intro = {
  pt: (
    <>
      Um espaço pensado para aproveitar Cambury com conforto e praticidade. No piso térreo, o flat conta com sala integrada e varanda com vista para a piscina, o jardim e o mar.
      <br />
      <br />
      Acomoda até 2 pessoas com conforto, em uma suíte com banheiro privativo e chuveiro duplo, podendo receber uma terceira pessoa mediante acréscimo na diária.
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
  pt: "Cozinha completa | Ar-condicionado | Wi-Fi | TV e Netflix | Secador de cabelos | Limpeza diária | Cadeiras de praia e guarda-sol | Estacionamento | Tomadas 110V e 220V identificadas",
  en: "Full kitchen | Air conditioning | Wi-Fi | TV and Netflix | Hair dryer | Daily cleaning | Beach chairs and umbrella | Parking | Labeled 110V and 220V outlets",
};

const gallery = getRoomGallery("pitanga-02", "P02", 3, 14);
const plan = null;

export default function Pitanga2({ lang, setLang }) {
  return (
    <RoomShell lang={lang} setLang={setLang}>
      <RoomHero room={room} lang={lang} setLang={setLang} />
      <RoomAbout
        room={room}
        lang={lang}
        title={title[lang]}
        text={intro[lang]}
        amenities={amenities[lang]}
        plan={plan}
      />
      <RoomGallery lang={lang} photos={gallery} />
    </RoomShell>
  );
}