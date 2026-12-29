import type { Words } from "../data/restaurant";

export default function Story({ words }: { words: Words }) {
  return (
    <section id="story" className="section" aria-labelledby="story-heading">
      <h2 id="story-heading" className="section-title">
        Our Story
      </h2>
      <p className="section-note">
        Sample copy for a training project. The real story will come from the
        owner.
      </p>
      {/* An empty line in the owner's text starts a new paragraph */}
      {words.story.split(/\n\s*\n/).map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <ul className="story-values">
        {words.values.map((value) => (
          <li key={value}>{value}</li>
        ))}
      </ul>
    </section>
  );
}
