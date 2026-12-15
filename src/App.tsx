import { useState } from "react";
import { StoreProvider, useStore } from "./store";
import Intro from "./components/Intro";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Editorial from "./components/Editorial";
import Story from "./components/Story";
import { Footer, Newsletter } from "./components/Footer";
import Customizer from "./components/Customizer";
import CartDrawer from "./components/CartDrawer";

function Toast() {
  const { toast, bagOpen } = useStore();
  if (!toast || bagOpen) return null;
  return (
    <div role="status" className="fade-in fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-[#1c130d] px-6 py-3 text-sm font-semibold text-white shadow-2xl">
      {toast}
    </div>
  );
}

export default function App() {
  const [ready, setReady] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  return (
    <StoreProvider>
      <Nav />
      <main>
        <Hero ready={ready} />
        <Menu />
        <Editorial />
        <Story />
        <Newsletter />
      </main>
      <Footer />
      <Customizer />
      <CartDrawer />
      <Toast />
      {!introDone && <Intro onReveal={() => setReady(true)} onDone={() => setIntroDone(true)} />}
    </StoreProvider>
  );
}
