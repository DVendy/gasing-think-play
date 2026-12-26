import FaqView from "@/components/faq/FaqView";
import { faq } from "@/lib/content";

export const metadata = { title: "FAQ | Gasing Think & Play" };

export default function FaqPage() {
  return <FaqView content={faq} />;
}
