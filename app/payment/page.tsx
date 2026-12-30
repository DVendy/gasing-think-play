import { Suspense } from "react";
import PageShell from "@/components/layout/PageShell";
import PaymentView from "@/components/payment/PaymentView";

export default function PaymentPage() {
  return (
    <PageShell darkFooter>
      <Suspense
        fallback={
          <div className="mx-auto max-w-xl px-6 pt-12 pb-24 text-center">
            <h1 className="mb-10 text-center text-4xl font-semibold md:text-5xl">
              Pembayaran
            </h1>
          </div>
        }
      >
        <PaymentView />
      </Suspense>
    </PageShell>
  );
}
