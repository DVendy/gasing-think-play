/* eslint-disable @next/next/no-img-element */
import Image from "next/image";

const stats = [
  { value: "8.400+", label: "Sekolah", icon: "sekolah" },
  { value: "12.500+", label: "Guru", icon: "guru" },
  { value: "130+", label: "Kota / Kabupaten", icon: "indo" },
  { value: "14.300+", label: "Siswa", icon: "siswa" },
];

export default function Impact() {
  return (
    <section className="relative bg-[#141834] pt-10 pb-20 text-white">
      <Image
        src="/assets/impact/vector-1.svg"
        alt=""
        width={1920}
        height={480}
        className="pointer-events-none absolute bottom-33 left-1/2 w-[1920px] max-w-none -translate-x-1/2"
      />
      <div className="relative mx-auto max-w-[1560px] px-6">
        <h2 className="w-fit text-center text-3xl leading-normal md:text-4xl">
          Teruji lebih dari{" "}
          <em className="font-serif text-4xl text-[#b7c8ff]">
            <span className="text-7xl">20</span> tahun
          </em>
          <br />
          di seluruh Indonesia
        </h2>
        <dl className="mt-16 grid grid-cols-2 gap-10 text-center lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center">
              <Image
                src={`/assets/impact/${s.icon}.png`}
                alt=""
                width={180}
                height={100}
                className="h-24 w-auto"
              />
              <dt className="order-last mt-2 text-lg text-slate-300">
                {s.label}
              </dt>
              <dd className="mt-4 font-serif text-4xl md:text-6xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-20 grid items-end lg:grid-cols-[2fr_3fr]">
          <p className="self-start text-lg font-light text-slate-300">
            Metode GASING terus menerus diperluas untuk melatih guru dan siswa.
            Hingga saat ini, Metode GASING terus berinovasi dan berkontribusi
            secara signifikan dalam meningkatkan kualitas pendidikan di
            Indonesia.
          </p>
          {/* Shapes are positioned relative to the photo, so they move and scale with it */}
          <div className="relative">
            <img
              src="/assets/impact/shape-blue.svg"
              alt=""
              className="pointer-events-none absolute top-0 left-[46%] w-[14%]"
            />
            <img
              src="/assets/impact/shape-orange.svg"
              alt=""
              className="pointer-events-none absolute top-[9%] left-[76%] w-[25%]"
            />
            <Image
              src="/assets/impact/students-teacher.png"
              alt="Guru dan dua siswa belajar bersama"
              width={820}
              height={520}
              className="relative h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
