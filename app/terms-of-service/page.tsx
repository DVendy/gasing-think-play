import LegalDocument from "@/components/legal/LegalDocument";
import { termsOfService } from "@/lib/content";

export const metadata = { title: "Syarat & Ketentuan | Gasing Think & Play" };

export default function TermsOfServicePage() {
  return <LegalDocument content={termsOfService} />;
}
