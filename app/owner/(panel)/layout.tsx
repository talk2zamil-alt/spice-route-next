import Link from "next/link";
import { Suspense } from "react";
import OwnerNav from "../../../components/owner/OwnerNav";
import { countWaiting } from "../../../lib/bookings";
import { requireOwner } from "../../../lib/owner";
import { logOut } from "../actions/bookings";

async function Nav() {
  await requireOwner();
  return <OwnerNav waiting={await countWaiting()} logOut={logOut} />;
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="own">
      <aside className="side">
        <Suspense>
          <Nav />
        </Suspense>
      </aside>
      <main className="desk">
        <Suspense fallback={<p className="mu">Loading...</p>}>{children}</Suspense>
        {/* On phones the bottom menu has no room for these two */}
        <div className="phone-out">
          <Link href="/" prefetch={false} className="btn">
            See the website
          </Link>
          <form action={logOut}>
            <button>Log out</button>
          </form>
        </div>
      </main>
    </div>
  );
}
