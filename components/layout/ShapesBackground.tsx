import Image from "next/image";

// Individual shapes (not one big image) so they can be animated one by one later.
// x is a percentage of the page width, y is in px from the top of the content area.
const shapes = [
  {
    src: "/assets/shapes/flower-purple.svg",
    className: "top-[150px] left-[82%] w-16",
  },
  {
    src: "/assets/shapes/cloud-blue.svg",
    className: "top-[360px] left-[88%] w-24",
  },
  {
    src: "/assets/shapes/heart-red.svg",
    className: "top-[560px] left-[79%] w-14",
  },
];

/** Reusable decorative background for the info pages */
export default function ShapesBackground({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative mx-auto w-full max-w-[1920px] px-32">
      {shapes.map(({ src, className }) => (
        <Image
          key={src}
          src={src}
          alt=""
          width={100}
          height={100}
          className={`pointer-events-none absolute -z-10 hidden h-auto md:block ${className}`}
        />
      ))}
      {children}
    </div>
  );
}
