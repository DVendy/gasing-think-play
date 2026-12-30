/**
 * One background for the whole bottom of the homepage (competency cards + impact).
 * - the navy fill spans the full screen width, so there is no gap beside a 1920px layout
 * - the wavy top edge (star-bg-1.svg) stays centred at max 1920px wide
 * - the content stays limited to 1920px
 * Distances use min(vw, px): they scale with the screen up to the 1920px design width.
 */
export default function BottomBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[min(11.9vw,228px)] bottom-0 bg-[url(/assets/star-bg-1.svg)] bg-top bg-no-repeat bg-size-[min(100%,1920px)_auto]"
      />
      {/* solid fill starts below the wave, so wide screens have no empty sides */}
      <div aria-hidden className="absolute inset-x-0 top-[min(24vw,460px)] bottom-0 bg-[#141832]" />
      <div className="relative mx-auto max-w-[1920px]">{children}</div>
    </div>
  );
}
