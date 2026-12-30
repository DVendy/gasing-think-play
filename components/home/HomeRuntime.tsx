"use client";

import Image from "next/image";
import { useEffect } from "react";
import { useState } from "react";

export default function HomeRuntime() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("js");
    const data = document.createElement("script");
    data.src = "/assets/home/data.js";
    data.onload = () => {
      const runtime = document.createElement("script");
      runtime.src = "/assets/home/main.js";
      runtime.onload = () => {
        void document.fonts.ready.then(() => setReady(true));
      };
      runtime.onerror = () => setReady(true);
      document.body.append(runtime);
    };
    data.onerror = () => setReady(true);
    document.body.append(data);
  }, []);

  if (ready) return null;

  return (
    <div className="home-loader" role="status" aria-live="polite" aria-label="Menyiapkan halaman beranda">
      <div className="home-loader-content">
        <Image src="/assets/home/logo.svg" alt="Gasing Think & Play" width={196} height={65} priority />
        <span className="home-loader-spinner" aria-hidden="true" />
      </div>
    </div>
  );
}
