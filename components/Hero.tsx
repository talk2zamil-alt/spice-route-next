import ButtonLink from "./ButtonLink";

export default function Hero() {
  return (
    <section className="hero">
      <p className="hero-eyebrow">Nigerian-fusion dining in Wuse 2, Abuja</p>
      <h1 className="hero-title">Where Abuja Gathers for Dinner and Brunch</h1>
      <p className="hero-lead">
        Familiar Nigerian flavours cooked with global technique, for dinner
        dates, family tables and slow weekend brunches.
      </p>
      <div className="hero-actions">
        <ButtonLink href="#reserve" variant="primary">
          Reserve a Table
        </ButtonLink>
        <ButtonLink href="#menu">View the Menu</ButtonLink>
                <ButtonLink href="#contact">Find Us</ButtonLink>
      </div>
    </section>
  );
}