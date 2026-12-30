import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="hero" id="hero">
      <div className="quote" data-p=".22" data-o="top" aria-hidden="true">
        <Image src="/assets/home/quote-l.svg" alt="" width={94} height={134} />
        <Image src="/assets/home/quote-r.svg" alt="" width={94} height={134} />
      </div>
      <div className="copy" data-p=".1" data-o="top">
        <h1
          id="type"
          aria-label="Tidak ada anak yang bodoh, yang ada hanya mereka yang belum mendapat kesempatan belajar dari guru dan metode yang baik."
        >
          <span aria-hidden="true">
            <span className="ln">Tidak ada anak yang bodoh, yang ada hanya </span>
            <span className="ln">mereka yang belum mendapat kesempatan </span>
            <span className="ln">
              <span>belajar dari </span>
              <em>guru dan metode yang baik.</em>
            </span>
          </span>
        </h1>
        <p className="by">
          <Image src="/assets/home/dash.webp" alt="" width={17} height={2} />
          <span>Prof. Yohanes Surya, Ph.D.</span>
        </p>
      </div>
      <div className="trail-zone" id="zone1">
        <svg className="trail" aria-hidden="true">
          <path className="base" />
          <path className="ink" />
        </svg>
      </div>
      <div className="cast">
        <div className="sh sh-flower" data-p=".16" data-o="top">
          <Image className="spin-slow" src="/assets/home/hero-flower.svg" alt="" fill />
        </div>
        <div className="sh sh-square" data-p=".38" data-o="top">
          <Image className="sway" src="/assets/home/hero-square.svg" alt="" fill style={{ "--r": "-30deg" } as React.CSSProperties} />
        </div>
        <div className="sh sh-heart" data-p=".26" data-o="top">
          <Image className="beat" src="/assets/home/hero-heart.svg" alt="" fill style={{ "--r": "15deg" } as React.CSSProperties} />
        </div>
        <div className="sh sh-scallop" data-p=".3" data-o="top">
          <Image className="spin-slow rev" src="/assets/home/hero-scallop.svg" alt="" fill />
        </div>
        <div className="prof" data-p=".07" data-o="top">
          <Image
            src="/assets/home/prof.webp"
            alt="Prof. Yohanes Surya tersenyum sambil memegang mikrofon"
            fill
            sizes="(max-width: 899px) 62.5rem, 32.6vw"
          />
        </div>
      </div>
      <svg className="curve" viewBox="0 0 1920 125" preserveAspectRatio="none" aria-hidden="true">
        <path d="M1920 4C1289.46 159.63 630.54 159.63 0 4V140H1920Z" fill="#fff" />
      </svg>
    </section>
  );
}
