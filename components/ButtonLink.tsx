export default function ButtonLink({
  href,
  variant = "outline",
  children,
}: {
  href: string;
  variant?: "primary" | "outline";
  children: React.ReactNode;
}) {
  const look =
    variant === "primary"
      ? "border-accent bg-accent text-[#17110d] hover:opacity-90"
      : "border-line hover:border-accent";

  return (
    <a
      href={href}
      className={`inline-block rounded-full border px-5 py-3 font-semibold transition ${look}`}
    >
      {children}
    </a>
  );
}