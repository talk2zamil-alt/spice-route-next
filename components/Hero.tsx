import Image from "next/image";
import ButtonLink from "./ButtonLink";
import HeroVideo from "./HeroVideo";
import { heroDish } from "../data/photos";
import type { Words } from "../data/restaurant";

export default function Hero({ words }: { words: Words }) {
  return (
    <section className="hero">
      {words.heroPhoto ? (
        // The owner has chosen an own photo
        <div className="hero-dish">
          <Image
            src={words.heroPhoto}
            alt="Spice Route Kitchen"
            width={900}
            height={900}
            preload
            unoptimized
            className="hero-video object-cover"
          />
        </div>
      ) : (
        <HeroVideo
          src={heroDish.video}
          still={heroDish.still}
          alt={heroDish.alt}
        />
      )}
      <div className="hero-words">
        <p className="hero-eyebrow">{words.eyebrow}</p>
        <h1 className="hero-title">{words.headline}</h1>
        <p className="hero-lead">{words.lead}</p>
        <div className="hero-actions">
          <ButtonLink href="#reserve" variant="primary">
            Reserve a Table
          </ButtonLink>
          <ButtonLink href="#menu">View the Menu</ButtonLink>
          <ButtonLink href="#contact">Find Us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
