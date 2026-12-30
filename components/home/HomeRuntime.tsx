"use client";

import Image from "next/image";
import { useEffect } from "react";
import { useState } from "react";

export default function HomeRuntime() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const previousFontSize = root.style.fontSize;
    let disposed = false;
    root.classList.add("js");
    const data = document.createElement("script");
    data.src = "/assets/home/data.js";
    data.onload = () => {
      if (disposed) return;
      const runtime = document.createElement("script");
      runtime.src = "/assets/home/main.js";
      runtime.onload = () => {
        void document.fonts.ready.then(() => {
          if (!disposed) setReady(true);
        });
      };
      runtime.onerror = () => {
        if (!disposed) setReady(true);
      };
      document.body.append(runtime);
    };
    data.onerror = () => {
      if (!disposed) setReady(true);
    };
    document.body.append(data);

    return () => {
      disposed = true;
      root.style.fontSize = previousFontSize;
    };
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
