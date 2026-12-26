import LegalDocument from "@/components/legal/LegalDocument";
import { privacyPolicy } from "@/lib/content";

export const metadata = { title: "Kebijakan Privasi | Gasing Think & Play" };

export default function PrivacyPolicyPage() {
  return <LegalDocument content={privacyPolicy} />;
}
