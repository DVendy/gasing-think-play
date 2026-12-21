// MOCK ONLY: replace with a real API later (provinces -> cities -> districts).
const raw: Record<string, Record<string, string[]>> = {
  "DKI Jakarta": {
    "Jakarta Selatan": ["Kebayoran Baru", "Tebet", "Pasar Minggu"],
    "Jakarta Pusat": ["Menteng", "Gambir", "Tanah Abang"],
    "Jakarta Barat": ["Kebon Jeruk", "Palmerah", "Cengkareng"],
  },
  "Jawa Barat": {
    "Kota Bandung": ["Coblong", "Lengkong", "Cicendo"],
    "Kota Bekasi": ["Bekasi Barat", "Bekasi Timur", "Jatiasih"],
    "Kabupaten Bogor": ["Cibinong", "Sentul", "Cisarua"],
  },
  Bali: {
    "Kota Denpasar": ["Denpasar Barat", "Denpasar Timur", "Denpasar Selatan"],
    "Kabupaten Badung": ["Kuta", "Mengwi", "Petang"],
    "Kabupaten Gianyar": ["Ubud", "Sukawati", "Blahbatuh"],
  },
};

const slug = (s: string) => s.toLowerCase().replace(/\W+/g, "-");
type Named = { id: string; name: string };
export type Province = Named & { cities: (Named & { districts: Named[] })[] };

export const provinces: Province[] = Object.entries(raw).map(([p, cities]) => ({
  id: slug(p),
  name: p,
  cities: Object.entries(cities).map(([c, districts]) => ({
    id: slug(c),
    name: c,
    districts: districts.map((d) => ({ id: slug(d), name: d })),
  })),
}));

export const findProvince = (id: string) => provinces.find((p) => p.id === id);
export const findCity = (provinceId: string, id: string) => findProvince(provinceId)?.cities.find((c) => c.id === id);
export const findDistrict = (provinceId: string, cityId: string, id: string) =>
  findCity(provinceId, cityId)?.districts.find((d) => d.id === id);
