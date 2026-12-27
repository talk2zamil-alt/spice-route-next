export default function Header() {
  return (
    <>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a href="#top" className="logo">
            Spice Route Kitchen
          </a>
          <a href="#reserve" className="header-cta">
            Reserve a Table
          </a>
        </div>
      </header>
    </>
  );
}