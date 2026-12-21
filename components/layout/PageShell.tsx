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
      className="mx-auto w-full max-w-[1920px] overflow-x-clip"
      style={bgColor ? { backgroundColor: bgColor } : undefined}
    >
      <Header cartCount={9} />
      {/* bottom padding offsets the footer's negative margin */}
      <main className="pb-24 md:pb-80">{children}</main>
      <Footer />
    </div>
  );
}
