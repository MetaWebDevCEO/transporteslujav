import Image from "next/image";
import Banner from "@/app/inicio/components/banner";
import Navbar from "@/app/inicio/components/navbar";
import Hero from "@/app/inicio/components/hero";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-black font-sans">
      <Banner className="fixed inset-x-0 top-0 z-50" />
      <Navbar />
      <Hero />
    </div>
  );
}
