const values = [
  "Familiar flavours, carefully cooked",
  "Warm service for every table",
  "Fair prices, clearly shown",
];

export default function Story() {
  return (
    <section id="story" className="section" aria-labelledby="story-heading">
      <h2 id="story-heading" className="section-title">
        Our Story
      </h2>
      <p className="section-note">
        Sample copy for a training project. The real story will come from the
        owner.
      </p>
      <p>
        Spice Route Kitchen began with a simple idea: the food people grew up
        on, cooked with the care and technique of a modern kitchen.
      </p>
      <p>
        We follow the flavours of the old trade routes, from suya spice and
        smoked fish to hibiscus and tigernut, and bring them to one table in
        Wuse 2.
      </p>
      <ul className="story-values">
        {values.map((value) => (
          <li key={value}>{value}</li>
        ))}
      </ul>
    </section>
  );
}