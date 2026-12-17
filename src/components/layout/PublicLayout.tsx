import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function PublicLayout() {
  return (
    <>
      <a
        href="#main"
        className="absolute -top-24 left-4 z-[100] rounded-b-xl bg-ink px-5 py-3 font-semibold text-paper transition-all focus:top-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}