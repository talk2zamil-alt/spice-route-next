import Link from "next/link";
import OwnerForm from "../../../../components/owner/OwnerForm";
import PhotoInput from "../../../../components/owner/PhotoInput";
import { requireOwner } from "../../../../lib/owner";
import { fetchSite } from "../../../../lib/site";
import { saveWords } from "../../actions/site";

// Always show the newest facts, so wait for the server
export const instant = false;

export default async function PageWords() {
  await requireOwner();
  const { words } = await fetchSite();

  return (
    <>
      <div className="top">
        <h1>Page words</h1>
        <Link href="/" prefetch={false} className="btn">
          See the website
        </Link>
      </div>
      <OwnerForm action={saveWords} button="Save page words">
        <section className="panel">
          <h2>First screen</h2>
          <PhotoInput
            name="heroPhoto"
            current={words.heroPhoto || null}
            longest={1400}
            wide
          />
          {words.heroPhoto ? (
            <label className="sw">
              <input type="checkbox" role="switch" name="heroReset" />
              <span>Remove this photo and show the moving dish again</span>
            </label>
          ) : (
            <p className="mu">
              The website shows the moving dish until you choose a photo. A square
              photo on a dark ground looks best, because the edges fade away.
            </p>
          )}
          <label>
            Small line above the headline
            <input name="eyebrow" required defaultValue={words.eyebrow} />
          </label>
          <label>
            Headline
            <input name="headline" required defaultValue={words.headline} />
          </label>
          <label>
            Short introduction
            <textarea name="lead" rows={3} required defaultValue={words.lead} />
          </label>
        </section>

        <section className="panel">
          <h2>Our story</h2>
          <label>
            Story
            <small>Leave an empty line to start a new paragraph.</small>
            <textarea name="story" rows={8} required defaultValue={words.story} />
          </label>
          <label>
            What you stand for
            <small>One on each line.</small>
            <textarea name="values" rows={4} defaultValue={words.values.join("\n")} />
          </label>
        </section>

        <section className="panel">
          <h2>Private dining and events</h2>
          <PhotoInput name="eventsPhoto" current={words.eventsPhoto} longest={1400} wide />
          {[0, 1, 2].map((i) => (
            <div key={i} className="stack pair">
              <label>
                Event {i + 1}
                <input name={`title-${i}`} defaultValue={words.events[i]?.title} />
              </label>
              <label>
                What you offer
                <textarea
                  name={`description-${i}`}
                  rows={2}
                  defaultValue={words.events[i]?.description}
                />
              </label>
            </div>
          ))}
        </section>

        <section className="panel">
          <h2>Common questions</h2>
          <p className="mu">
            The assistant uses these answers too. The answer about opening times
            is added by itself. Leave a question empty to remove it.
          </p>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="stack pair">
              <label>
                Question {i + 1}
                <input name={`question-${i}`} defaultValue={words.faqs[i]?.question} />
              </label>
              <label>
                Answer
                <textarea
                  name={`answer-${i}`}
                  rows={2}
                  defaultValue={words.faqs[i]?.answer}
                />
              </label>
            </div>
          ))}
        </section>

        <section className="panel">
          <h2>Contact</h2>
          <label>
            Address
            <input name="address" required defaultValue={words.address} />
          </label>
          <label>
            WhatsApp number for guests
            <small>
              With the country code, like 234 803... Everybody can see this
              number. Leave it empty to hide the WhatsApp button.
            </small>
            <input name="whatsapp" type="tel" defaultValue={words.whatsapp} />
          </label>
        </section>
      </OwnerForm>
    </>
  );
}
