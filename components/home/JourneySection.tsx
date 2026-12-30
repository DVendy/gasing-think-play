/* eslint-disable @next/next/no-img-element */
export default function JourneySection() {
  return (
    <div className="journey" id="journey">
      <div className="trail-zone" id="zone2">
        <svg className="trail" aria-hidden="true">
          <path className="base" />
          <path className="ink" />
        </svg>
        <img className="rider" id="star" src="/assets/home/x14.svg" alt="" width={83} height={83} />
      </div>

      <section className="fun">
        <div className="burst" data-p="-.12">
          <img id="burst" src="/assets/home/star-blue.svg" alt="" />
        </div>
        <h2 className="fun-h" data-words>
          Mengubah matematika yang <br className="d" />menakutkan menjadi <em data-letters>Menyenangkan!</em>
        </h2>
        <div className="photos" id="photos">
          <figure className="ph ph1" style={{ "--i": 0, "--tilt": "-5deg" } as React.CSSProperties}>
            <div data-in=".07">
              <img src="/assets/home/photo-1.webp" alt="Tiga siswi berseragam merah putih memegang buku tulis" sizes="(max-width: 899px) 90vw, 21vw" style={{ width: "171%", height: "114%", left: "-34.1%", top: "-7%" }} />
            </div>
          </figure>
          <figure className="ph ph2" style={{ "--i": 1, "--tilt": "4deg" } as React.CSSProperties}>
            <div data-in="-.05">
              <img src="/assets/home/photo-2.webp" alt="Dua guru berkebaya putih menari bersama di kelas" sizes="(max-width: 899px) 90vw, 16vw" style={{ width: "288.6%", height: "121.8%", left: "-98.97%", top: "-19%" }} />
            </div>
          </figure>
          <figure className="ph ph3" style={{ "--i": 2, "--tilt": "-3deg" } as React.CSSProperties}>
            <div data-in=".07">
              <img src="/assets/home/photo-3.webp" alt="Siswa SMP berhitung dengan jari di luar kelas" sizes="(max-width: 899px) 90vw, 24vw" style={{ width: "149.1%", height: "111.75%", left: "-42.74%", top: "-10.25%" }} />
            </div>
          </figure>
          <figure className="ph ph4" style={{ "--i": 3, "--tilt": "5deg" } as React.CSSProperties}>
            <div data-in="-.05">
              <img src="/assets/home/photo-4.webp" alt="Siswi berseragam pramuka berhitung dengan jari" sizes="(max-width: 899px) 90vw, 16vw" style={{ width: "221.3%", height: "110.75%", left: "-71.3%", top: "-10.75%" }} />
            </div>
          </figure>
        </div>
      </section>

      <section className="method">
        <p className="kicker" data-reveal>Apa itu</p>
        <h2 className="method-h" data-letters data-reveal-letters>METODE GASING?</h2>
        <p className="lead" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          Metode GASING (Gampang, Asyik, dan Menyenangkan) adalah metode yang sudah dikembangkan selama 20 tahun oleh Prof. Yohanes Surya, Ph.D.
          <br />
          Metode ini mengembangkan 8 kecerdasan majemuk serta <em>kemampuan 8C.</em>
        </p>
        <div className="wheel" id="wheel" role="group" aria-label="Kartu kemampuan 8C" />
      </section>
    </div>
  );
}
