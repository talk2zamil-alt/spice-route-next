export default function Footer({ address }: { address: string }) {
  return (
    <footer className="border-t border-line bg-surface px-4 py-8 text-center text-sm text-muted">
      <p>Spice Route Kitchen. {address}.</p>
      <p className="mt-2">A training project, not a real restaurant.</p>
      <p className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-3">
        <a href="#top" className="font-semibold text-accent hover:underline">
          Back to top
        </a>
        <a href="/photo-credits" className="font-semibold text-accent hover:underline">
          Photo credits
        </a>
        <a href="/owner" className="font-semibold text-accent hover:underline">
          Owner login
        </a>
      </p>
    </footer>
  );
}