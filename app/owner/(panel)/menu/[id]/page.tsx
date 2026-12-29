import Link from "next/link";
import { notFound } from "next/navigation";
import ActionButton from "../../../../../components/owner/ActionButton";
import OwnerForm from "../../../../../components/owner/OwnerForm";
import PhotoInput from "../../../../../components/owner/PhotoInput";
import { categories } from "../../../../../data/restaurant";
import { allDishes } from "../../../../../lib/dishes";
import { requireOwner } from "../../../../../lib/owner";
import { deleteDish, saveDish } from "../../../actions/menu";

// Always show the newest facts, so wait for the server
export const instant = false;

// One page for both jobs: /owner/menu/new adds a dish, /owner/menu/3 changes dish 3
export default async function EditDish({ params }: PageProps<"/owner/menu/[id]">) {
  await requireOwner();
  const { id } = await params;
  const dish =
    id === "new"
      ? null
      : (await allDishes()).find((item) => String(item.id) === id);
  if (dish === undefined) notFound();

  return (
    <>
      <Link href="/owner/menu" className="btn">
        Back to menu
      </Link>
      <h1 className="under">{dish ? dish.name : "Add a dish"}</h1>
      <OwnerForm
        action={saveDish.bind(null, dish?.id ?? null)}
        button="Save dish"
        className="panel stack"
      >
        <PhotoInput name="photo" current={dish?.photo ?? null} longest={960} />
        <label>
          Name
          <input name="name" required maxLength={80} defaultValue={dish?.name} />
        </label>
        <label>
          What is in it
          <input
            name="description"
            maxLength={160}
            defaultValue={dish?.description}
          />
        </label>
        <div className="form">
          <label>
            Price in naira
            <input
              name="price"
              type="number"
              inputMode="numeric"
              required
              min={1}
              step={1}
              defaultValue={dish?.price}
            />
          </label>
          <label>
            Part of the menu
            <select name="category" className="cap" defaultValue={dish?.category}>
              {categories.map((category) => (
                <option key={category} className="cap">
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="sw">
          <input
            type="checkbox"
            role="switch"
            name="visible"
            defaultChecked={dish?.visible ?? true}
          />
          <span>Show on the website</span>
        </label>
      </OwnerForm>
      {dish && (
        <p className="next">
          <ActionButton
            action={deleteDish.bind(null, dish.id)}
            sure="Yes, delete for good"
          >
            Delete this dish
          </ActionButton>
        </p>
      )}
    </>
  );
}
