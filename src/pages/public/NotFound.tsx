import { Link } from "react-router-dom";
import Taeguk from "../../components/ui/Taeguk";
import Button, { Arrow } from "../../components/ui/Button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
      <Taeguk className="mx-auto mb-6 h-16 w-16 opacity-90" />
      <p className="mb-2 font-serif text-6xl font-bold leading-none text-navy/15">404</p>
      <h1 className="mb-3 font-serif text-[clamp(1.6rem,3.4vw,2.4rem)] font-semibold text-ink">
        This page isn't on the mat.
      </h1>
      <p className="mx-auto mb-8 max-w-[32rem] text-[0.95rem] leading-relaxed text-muted">
        The link may be out of date. Try the home page, or send us an enquiry
        and we'll point you the right way.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button to="/" variant="ghost">Back to home</Button>
        <Button to="/enquire" variant="primary">Enquire <Arrow /></Button>
      </div>
    </section>
  );
}