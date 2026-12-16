import Image from "next/image";

// Only 5 of the 8C are visible in the design. Add the other 3 here when known.
const cards = [
  {
    title: "Communication",
    file: "communication",
    tilt: "lg:-rotate-15 lg:translate-y-17",
    imgPos:
      "rotate-[-15deg] translate-y-[-15px] translate-x-[30px] scale-[150%]",
  },
  {
    title: "Computational Logic",
    file: "logic",
    tilt: "lg:-rotate-7 lg:translate-y-4",
    imgPos:
      "rotate-[-15deg] translate-y-[25px] translate-x-[30px] scale-[140%]",
  },
  {
    title: "Creativity",
    file: "creativity",
    tilt: "",
    imgPos:
      "rotate-[-15deg] translate-y-[15px] translate-x-[50px] scale-[110%]",
  },
  {
    title: "Critical Thinking",
    file: "thinking",
    tilt: "lg:rotate-7 lg:translate-y-4",
    imgPos:
      "rotate-[-7.5deg] translate-y-[28px] translate-x-[60px] scale-[120%]",
  },
  {
    title: "Culture",
    file: "culture",
    tilt: "lg:rotate-15 lg:translate-y-17",
    imgPos:
      "rotate-[-15deg] translate-y-[176px] translate-x-[35px] scale-[75%]",
  },
];

export default function CompetencyCards() {
  return (
    <section
      className=""
      style={{
        backgroundImage: "url(/assets/star-bg-1.svg)",
        backgroundSize: "cover",
        backgroundPosition: "0% -15%",
        backgroundRepeat: "no-repeat",
      }}
    >
      <ul className="relative flex snap-x gap-6 overflow-x-auto px-6 pt-4 pb-8 lg:justify-center lg:gap-14 lg:overflow-visible lg:px-0 lg:pb-28">
        {cards.map((c) => (
          <li
            key={c.title}
            className={`relative h-72 w-56 shrink-0 snap-center overflow-hidden rounded-2xl bg-white ${c.tilt}`}
            style={{
              boxShadow: "0px 0px 30px 0px #00000026",
            }}
          >
            <h3 className="font-serif relative z-10 max-w-40 p-4 text-xl leading-tight italic font-medium">
              {c.title}
            </h3>
            <Image
              src={`/assets/competency/shape-${c.file}.svg`}
              alt=""
              width={224}
              height={220}
              className={`absolute right-4 bottom-4 w-[90%]`}
            />
            <Image
              src={`/assets/competency/${c.file}.png`}
              alt=""
              width={224}
              height={220}
              className={`absolute right-0 bottom-0 w-full ${c.imgPos}`}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
