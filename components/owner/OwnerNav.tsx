"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  { href: "/owner", name: "Today", short: "Today" },
  { href: "/owner/bookings", name: "Bookings", short: "Bookings" },
  { href: "/owner/menu", name: "Menu", short: "Menu" },
  { href: "/owner/hours", name: "Opening hours", short: "Hours" },
  { href: "/owner/page-words", name: "Page words", short: "Page" },
];

export default function OwnerNav({
  waiting,
  logOut,
}: {
  waiting: number;
  logOut: () => Promise<void>;
}) {
  const path = usePathname();
  return (
    <nav aria-label="Owner">
      <b className="brand">Spice Route Kitchen</b>
      {pages.map((page) => {
        const here =
          page.href === "/owner" ? path === page.href : path.startsWith(page.href);
        return (
          <Link
            key={page.href}
            href={page.href}
            aria-current={here ? "page" : undefined}
          >
            <span className="long">{page.name}</span>
            <span className="short">{page.short}</span>
            {page.href === "/owner/bookings" && waiting > 0 && (
              <i className="n">
                {waiting}
                <span className="sr-only"> waiting for your answer</span>
              </i>
            )}
          </Link>
        );
      })}
      <div className="out">
        <Link href="/" prefetch={false}>See the website</Link>
        <form action={logOut}>
          <button>Log out</button>
        </form>
      </div>
    </nav>
  );
}
