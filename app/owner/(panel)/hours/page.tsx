import ActionButton from "../../../../components/owner/ActionButton";
import OwnerForm from "../../../../components/owner/OwnerForm";
import { days, niceDate, restaurantNow } from "../../../../lib/bookingRules";
import { requireOwner } from "../../../../lib/owner";
import { fetchSite } from "../../../../lib/site";
import { addClosedDay, removeClosedDay, saveHours } from "../../actions/site";

// Always show the newest facts, so wait for the server
export const instant = false;

export default async function Hours() {
  await requireOwner();
  const { schedule } = await fetchSite();
  const today = restaurantNow().date;
  const closedDays = schedule.closedDays.filter((day) => day.date >= today);

  return (
    <>
      <div className="top">
        <h1>Opening hours</h1>
      </div>
      <OwnerForm action={saveHours} button="Save hours" className="panel stack">
        <p className="mu">
          Guests can only book inside these hours. The website and the assistant
          use them too.
        </p>
        <div>
          {schedule.hours.map((day, i) => (
            <div key={days[i]} className="hd">
              <b>{days[i]}</b>
              <label className="sw">
                <input
                  type="checkbox"
                  role="switch"
                  name={`open-${i}`}
                  defaultChecked={day.open}
                  aria-label={`${days[i]} open`}
                />
                <span>Open</span>
              </label>
              <input
                type="time"
                name={`from-${i}`}
                required
                defaultValue={day.from}
                aria-label={`${days[i]} opening time`}
              />
              <input
                type="time"
                name={`to-${i}`}
                required
                defaultValue={day.to}
                aria-label={`${days[i]} closing time`}
              />
            </div>
          ))}
        </div>
      </OwnerForm>

      <section className="panel">
        <h2>Days you are closed</h2>
        <p className="mu">
          For holidays and private events. The website shows the date, but not
          the reason.
        </p>
        <ul className="hrs">
          {closedDays.length === 0 && <li className="mu">No closed days.</li>}
          {closedDays.map((day) => (
            <li key={day.date}>
              <span>
                {niceDate(day.date)}
                {day.reason && <small className="mu">{day.reason}</small>}
              </span>
              <ActionButton action={removeClosedDay.bind(null, day.date)}>
                Open again
              </ActionButton>
            </li>
          ))}
        </ul>
        <OwnerForm
          action={addClosedDay}
          button="Close this day"
          className="form"
          clearAfter
        >
          <label>
            Date
            <input name="date" type="date" required min={today} />
          </label>
          <label>
            Reason, only you see it
            <input name="reason" maxLength={60} />
          </label>
        </OwnerForm>
      </section>
    </>
  );
}
