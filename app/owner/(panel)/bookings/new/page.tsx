import Link from "next/link";
import OwnerForm from "../../../../../components/owner/OwnerForm";
import { restaurantNow } from "../../../../../lib/bookingRules";
import { guestOptions } from "../../../../../lib/bookings";
import { requireOwner } from "../../../../../lib/owner";
import { addBooking } from "../../../actions/bookings";

// Always show the newest facts, so wait for the server
export const instant = false;

export default async function NewBooking() {
  await requireOwner();
  const today = restaurantNow().date;
  return (
    <>
      <Link href="/owner/bookings" className="btn">
        Back to bookings
      </Link>
      <h1 className="under">Add a phone booking</h1>
      <OwnerForm action={addBooking} button="Save booking" className="panel form">
        <label>
          Name
          <input name="name" required maxLength={80} />
        </label>
        <label>
          Phone number
          <input name="phone" type="tel" required />
        </label>
        <label>
          Date
          <input name="date" type="date" required min={today} defaultValue={today} />
        </label>
        <label>
          Time
          <input name="time" type="time" required />
        </label>
        <label>
          Number of guests
          <select name="guests" defaultValue="2">
            {guestOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label>
          Notes (optional)
          <input name="notes" maxLength={200} />
        </label>
      </OwnerForm>
    </>
  );
}
