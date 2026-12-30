import Checkout from "@/components/checkout/Checkout";
import PageShell from "@/components/layout/PageShell";

export default function CheckoutPage() {
  return (
    <PageShell bgColor="#F8F9FF" darkFooter>
      <div className="mx-auto w-full max-w-[1920px] px-32 pt-8 pb-16">
        <h1 className="mb-6 text-2xl font-bold">Checkout</h1>
        <Checkout />
      </div>
    </PageShell>
  );
}
