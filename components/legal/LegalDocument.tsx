import RichText from "@/components/common/RichText";
import PageShell from "@/components/layout/PageShell";
import PageHero from "@/components/layout/PageHero";
import ShapesBackground from "@/components/layout/ShapesBackground";
import type { LegalBlock, LegalContent } from "@/lib/content";

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "h":
      return <h3 className="font-bold">{block.text}</h3>;
    case "p":
      return <p><RichText text={block.text} /></p>;
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List className={`${List === "ul" ? "list-disc" : "list-decimal"} space-y-1 pl-6`}>
          {block.items.map((item) => <li key={item}><RichText text={item} /></li>)}
        </List>
      );
    }
  }
}

export default function LegalDocument({ content }: { content: LegalContent }) {
  return (
    <PageShell>
      <PageHero {...content.hero} />
      <ShapesBackground>
        <article className="mx-auto w-full max-w-[1920px] px-32 pt-12">
          <div className="max-w-3xl space-y-6 text-sm leading-relaxed text-slate-600">
            <div className="space-y-1">
              <p><RichText text={content.meta} /></p>
              <p>{content.intro}</p>
            </div>
            {content.sections.map((s) => (
              <section key={s.heading} className="space-y-2">
                <h2 className="font-bold text-slate-900">{s.heading}</h2>
                {s.blocks.map((b, i) => <Block key={i} block={b} />)}
              </section>
            ))}
          </div>
        </article>
      </ShapesBackground>
    </PageShell>
  );
}
