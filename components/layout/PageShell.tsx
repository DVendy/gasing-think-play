import Footer from "./Footer";
import Header from "./Header";

export default function PageShell({
  children,
  bgColor,
}: {
  children: React.ReactNode;
  bgColor?: string;
}) {
  return (
    <div
      className="flex min-h-dvh w-full flex-col overflow-clip"
      style={bgColor ? { backgroundColor: bgColor } : undefined}
    >
      <Header cartCount={9} />
      {/* bottom padding offsets the footer's negative margin */}
      <main className="flex flex-1 flex-col pb-24 md:pb-80">{children}</main>
      <div className="mx-auto w-full max-w-[1920px]">
        <Footer />
      </div>
    </div>
  );
}
