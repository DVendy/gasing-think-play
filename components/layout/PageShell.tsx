import Footer from "./Footer";
import Header from "./Header";

export default function PageShell({
  children,
  bgColor,
  variant = "default",
  darkFooter = false,
}: {
  children: React.ReactNode;
  bgColor?: string;
  variant?: "default" | "v2";
  darkFooter?: boolean;
}) {
  return (
    <div
      className="flex min-h-dvh w-full flex-col overflow-clip"
      style={bgColor ? { backgroundColor: bgColor } : undefined}
    >
      <Header cartCount={9} />
      <main
        className={`flex flex-1 flex-col ${variant === "v2" ? "" : "pb-24 md:pb-80"}`}
      >
        {children}
      </main>
      <Footer dark={darkFooter} />
    </div>
  );
}
