import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen bg-[#030014] mesh-bg text-slate-100 selection:bg-purple-600/30 selection:text-purple-200">
      {/* Background glowing particles/decorations */}
      <div className="absolute top-0 left-0 right-0 h-[800px] overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-100px] left-[50%] -translate-x-[50%] w-[1000px] h-[500px] rounded-full bg-gradient-to-b from-purple-800/10 via-cyan-500/5 to-transparent blur-[120px]" />
        <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-indigo-800/8 blur-[100px] animate-pulse-slow" />
        <div className="absolute top-[50%] right-[10%] w-[350px] h-[350px] rounded-full bg-purple-900/5 blur-[120px] animate-pulse-slow" />
      </div>
      
      <Header />
      <main className="flex-grow relative z-10">{children}</main>
      <Footer />
    </div>
  );
}
