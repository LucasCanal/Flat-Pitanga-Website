const ALL_ROOM_PHOTOS = import.meta.glob(
    "../assets/quartos-pitanga/**/*.{jpg,jpeg,png,webp}",
    { eager: true, import: "default" }
  );
  
  export function getRoomGallery(folder, prefix, min, max) {
    const fileRegex = new RegExp(`${prefix}-0?(\\d+)\\.(jpe?g|png|webp)$`, "i");
  
    return Object.entries(ALL_ROOM_PHOTOS)
      .filter(([path]) => {
        if (!path.includes(`/quartos-pitanga/${folder}/`)) return false;
        const match = path.match(fileRegex);
        if (!match) return false;
        const num = Number(match[1]);
        return num >= min && num <= max;
      })
      .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
      .map(([, url]) => url);
  }