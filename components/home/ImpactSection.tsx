import Image from "next/image";
import FooterV2 from "@/components/layout/FooterV2";

const stats = [
  {
    image: "stat-school.webp",
    imageStyle: { height: "98.49%", left: "-2.82%", top: ".7%", width: "107.83%" },
    iconSize: ["14.6em", "14.6em"],
    count: "8400",
    label: "8.400",
    name: "Sekolah",
  },
  {
    image: "stat-teacher.webp",
    imageStyle: { height: "113.62%", left: "-7.13%", top: "-7.75%", width: "119.36%" },
    iconSize: ["12.9em", "12.9em"],
    count: "12500",
    label: "12.500",
    name: "Guru",
  },
  {
    image: "stat-map.webp",
    imageStyle: { height: "144.16%", left: "-1.85%", top: "-22%", width: "104.12%" },
    iconSize: ["24.4em", "9em"],
    count: "130",
    label: "130",
    name: "Kota / Kabupaten",
  },
  {
    image: "stat-students.webp",
    imageStyle: { height: "82.07%", left: "-4.91%", top: "9.26%", width: "110.12%" },
    iconSize: ["13.9em", "13.8em"],
    count: "14300",
    label: "14.300",
    name: "Siswa",
  },
];

export default function ImpactSection() {
  return (
    <div className="deep">
      <Image className="wave" src="/assets/home/dark-wave.svg" alt="" width={3830} height={2376} data-x="-.05" />
      <section className="dark" id="dark">
        <div className="trail-zone" id="zone3">
          <svg className="trail light" aria-hidden="true">
            <path className="base" />
            <path className="ink" />
          </svg>
          <Image className="rider rider-heart" id="heart" src="/assets/home/heart-red.svg" alt="" width={83} height={83} />
        </div>
        <h2 className="proof" data-reveal>
          <span className="p1">Teruji lebih dari</span>
          <span className="p20" data-count="20">20</span>
          <span className="pt">tahun</span>
          <span className="p2">di seluruh Indonesia</span>
        </h2>
        <div className="stats">
          {stats.map((stat, index) => (
            <div className="st" data-reveal key={stat.name} style={{ "--i": index } as React.CSSProperties}>
              <div className="ic" style={{ width: stat.iconSize[0], height: stat.iconSize[1] }}>
                <Image src={`/assets/home/${stat.image}`} alt="" width={500} height={500} style={stat.imageStyle} />
              </div>
              <b><i data-count={stat.count}>{stat.label}</i><s>+</s></b>
              <span>{stat.name}</span>
            </div>
          ))}
        </div>
        <p className="more" data-reveal>
          Metode GASING terus menerus diperluas untuk melatih guru dan siswa. Hingga saat ini, Metode GASING terus berinovasi dan berkontribusi secara signifikan dalam meningkatkan kualitas pendidikan di Indonesia.
        </p>
        <div className="crew">
          <div className="c-blob" data-p="-.14">
            <Image className="sway" src="/assets/home/dark-blob.svg" alt="" fill style={{ "--r": "75deg" } as React.CSSProperties} />
          </div>
          <div className="c-star" data-p="-.08">
            <Image src="/assets/home/dark-star.svg" alt="" fill data-spin=".14" />
          </div>
          <div className="who kids" data-p=".05">
            <Image src="/assets/home/kids-mono.webp" alt="Dua siswa memperhatikan guru" fill />
            <Image className="col" src="/assets/home/kids.webp" alt="" fill />
          </div>
          <div className="who teacher" data-p=".02">
            <Image src="/assets/home/teacher-mono.webp" alt="Guru membaca papan catatan" fill />
            <Image className="col" src="/assets/home/teacher.webp" alt="" fill />
          </div>
        </div>
      </section>
      <FooterV2 />
    </div>
  );
}
