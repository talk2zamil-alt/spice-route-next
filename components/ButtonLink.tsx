export default function ButtonLink({
  href,
  variant = "outline",
  newTab = false,
  children,
}: {
  href: string;
  variant?: "primary" | "outline";
  newTab?: boolean;
  children: React.ReactNode;
}) {
  const look =
    variant === "primary"
      ? "border-accent bg-accent text-[#17110d] hover:opacity-90"
      : "border-line hover:border-accent";

  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener" : undefined}
      className={`inline-block rounded-full border px-5 py-3 font-semibold transition ${look}`}
    >
      {children}
    </a>
  );
}