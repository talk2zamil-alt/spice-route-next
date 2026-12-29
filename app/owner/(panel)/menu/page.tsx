import Link from "next/link";
import Switch from "../../../../components/owner/Switch";
import { categories } from "../../../../data/restaurant";
import { allDishes } from "../../../../lib/dishes";
import { requireOwner } from "../../../../lib/owner";
import { setSoldOut } from "../../actions/menu";

// Always show the newest facts, so wait for the server
export const instant = false;

export default async function Menu() {
  await requireOwner();
  const dishes = await allDishes();
  const hidden = dishes.filter((dish) => !dish.visible).length;

  return (
    <>
      <div className="top">
        <div>
          <h1>Menu</h1>
          <p className="mu">
            {dishes.length - hidden} on the website, {hidden} hidden
          </p>
        </div>
        <Link href="/owner/menu/new" className="btn pri">
          Add a dish
        </Link>
      </div>
      {categories.map((category) => (
        <section key={category}>
          <h2 className="day cap">{category}</h2>
          {dishes
            .filter((dish) => dish.category === category)
            .map((dish) => (
              <div key={dish.id} className={dish.visible ? "md" : "md off"}>
                {dish.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element -- small, and only for the owner
                  <img src={dish.photo} alt="" loading="lazy" />
                ) : (
                  <div className="noimg" />
                )}
                <div className="m">
                  <b>{dish.name}</b>
                  <small>
                    ₦{dish.price.toLocaleString("en-NG")}
                    {!dish.visible && ", hidden"}
                  </small>
                </div>
                <Switch on={dish.soldOut} save={setSoldOut.bind(null, dish.id)}>
                  Sold out today
                </Switch>
                <Link
                  href={`/owner/menu/${dish.id}`}
                  className="btn"
                  aria-label={`Edit ${dish.name}`}
                >
                  Edit
                </Link>
              </div>
            ))}
        </section>
      ))}
    </>
  );
}
