import Link from "next/link";
import { Suspense } from "react";

const problems: Record<string, string> = {
  login: "That email or password is not right. Please try again.",
  settings: "Login does not work right now. Please try again in a minute.",
};

async function Problem({
  searchParams,
}: {
  searchParams: PageProps<"/owner/login">["searchParams"];
}) {
  const { problem } = await searchParams;
  const text = problems[String(problem)];
  return text ? (
    <p role="alert" className="say no">
      {text}
    </p>
  ) : null;
}

export default function Login({ searchParams }: PageProps<"/owner/login">) {
  return (
    <main className="login">
      <h1>Owner login</h1>
      <form action="/api/owner/login" method="post" className="stack">
        <label>
          Email
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>
        <Suspense>
          <Problem searchParams={searchParams} />
        </Suspense>
        <button className="pri">Log in</button>
      </form>
      <Link href="/" prefetch={false} className="mu">
        Back to the website
      </Link>
    </main>
  );
}
