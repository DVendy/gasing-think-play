import { Suspense } from "react";
import PageShell from "@/components/layout/PageShell";
import TrackingView from "@/components/tracking/TrackingView";

type Props = { params: Promise<{ trackingId: string }> };

export default function TrackingPage({ params }: Props) {
  // params is request-time data, so it is read inside Suspense
  return (
    <Suspense fallback={<div className="min-h-96" />}>
      <TrackingContent params={params} />
    </Suspense>
  );
}

async function TrackingContent({ params }: Props) {
  const { trackingId } = await params;
  const id = decodeURIComponent(trackingId);
  return (
    <PageShell>
      {/* key resets the search box when the user tracks another number */}
      <TrackingView key={id} trackingId={id} />
    </PageShell>
  );
}
