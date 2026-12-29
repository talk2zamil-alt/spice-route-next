export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface px-4 py-8 text-center text-sm text-muted">
      <p>Spice Route Kitchen. Wuse 2, Abuja.</p>
      <p className="mt-2">A training project, not a real restaurant.</p>
      <p className="mt-4 flex justify-center gap-6">
        <a href="#top" className="font-semibold text-accent hover:underline">
          Back to top
        </a>
        <a href="/photo-credits" className="font-semibold text-accent hover:underline">
          Photo credits
        </a>
      </p>
    </footer>
  );
}