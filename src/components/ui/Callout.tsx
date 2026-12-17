import Button, { Arrow } from "./Button";

interface Props {
  title: string;
  text: string;
  to: string;
  cta: string;
}

export default function Callout({ title, text, to, cta }: Props) {
  return (
    <div className="mt-14 rounded-[18px] border border-ink/10 bg-white p-8 text-center shadow-sm sm:p-10">
      <h2 className="mb-2 font-serif text-2xl font-semibold text-ink">{title}</h2>
      <p className="mx-auto mb-6 max-w-[34rem] text-[0.95rem] leading-relaxed text-muted">{text}</p>
      <Button to={to} variant="primary">{cta} <Arrow /></Button>
    </div>
  );
}