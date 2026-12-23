import PageShell from "@/components/layout/PageShell";
import OrdersView from "@/components/orders/OrdersView";
import { Suspense } from "react";

export default function OrdersPage() {
  return (
    <PageShell>
      <Suspense>
        <OrdersView />
      </Suspense>
    </PageShell>
  );
}
