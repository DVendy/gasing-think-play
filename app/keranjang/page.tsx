import Cart from "@/components/cart/Cart";
import PageShell from "@/components/layout/PageShell";

export default function CartPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-[1184px] px-6 pt-8">
        <h1 className="mb-6 text-2xl font-bold">Keranjang</h1>
        <Cart />
      </div>
    </PageShell>
  );
}
