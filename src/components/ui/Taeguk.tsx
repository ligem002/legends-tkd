type Props = { className?: string; title?: string };

export default function Taeguk({ className, title }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <circle cx="50" cy="50" r="48" fill="#14427a" />
      <path
        d="M50 2a48 48 0 0 1 0 96 24 24 0 0 1 0-48 24 24 0 0 0 0-48Z"
        fill="#c1121f"
      />
      <circle
        cx="50"
        cy="50"
        r="48"
        fill="none"
        stroke="rgba(201,162,39,.6)"
        strokeWidth="1.6"
      />
    </svg>
  );
}