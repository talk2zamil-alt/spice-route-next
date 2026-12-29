"use server";
import { redirect } from "next/navigation";
import type { Result } from "../../../components/owner/OwnerForm";
import { categories, type Category } from "../../../data/restaurant";
import { restaurantNow } from "../../../lib/bookingRules";
import { database } from "../../../lib/database";
import { requireOwner } from "../../../lib/owner";
import { removePhoto, savePhoto } from "../../../lib/photos";
import { showOnWebsite } from "../../../lib/showOnWebsite";

// "id" is null for a new dish
export async function saveDish(id: number | null, form: FormData): Promise<Result> {
  await requireOwner();
  const text = (name: string) => String(form.get(name) ?? "").trim();
  const no = (message: string) => ({ ok: false, message });

  const name = text("name");
  const description = text("description");
  const price = Number(text("price"));
  const category = text("category") as Category;

  if (name === "" || name.length > 80) return no("Please enter a name.");
  if (description.length > 160) return no("Please keep the description under 160 characters.");
  if (!Number.isInteger(price) || price < 1 || price > 10_000_000) {
    return no("Please enter the price in whole naira.");
  }
  if (!categories.includes(category)) return no("Please choose a part of the menu.");

  let photo: string | null;
  try {
    photo = await savePhoto(form.get("photo"));
  } catch (error) {
    console.error("Photo not saved:", error instanceof Error ? error.message : "");
    return no("The photo could not be saved. Please try another one.");
  }

  const dishes = database().from("dishes");
  const dish = {
    name,
    description,
    price,
    category,
    visible: form.get("visible") === "on",
    ...(photo && { photo }),
  };

  // Remember the old photo, to clean it up after the new one is saved
  const old =
    id && photo
      ? (await database().from("dishes").select("photo").eq("id", id).maybeSingle()).data
      : null;

  const { error } = id
    ? await dishes.update(dish).eq("id", id)
    : await dishes.insert({ ...dish, position: 1000 });
  if (error) {
    console.error("Dish not saved:", error.message);
    await removePhoto(photo);
    return no("Not saved. Please try again.");
  }

  await removePhoto(old?.photo);
  showOnWebsite();
  redirect("/owner/menu");
}

export async function setSoldOut(id: number, soldOut: boolean) {
  await requireOwner();
  const { error } = await database()
    .from("dishes")
    // We keep the date, so it is back on the menu tomorrow without any work
    .update({ sold_out_on: soldOut ? restaurantNow().date : null })
    .eq("id", id);
  if (error) throw new Error("Could not change the dish");
  showOnWebsite();
}

export async function deleteDish(id: number) {
  await requireOwner();
  const { data, error } = await database()
    .from("dishes")
    .delete()
    .eq("id", id)
    .select("photo");
  if (error) throw new Error("Could not delete the dish");
  await removePhoto(data[0]?.photo);
  showOnWebsite();
  redirect("/owner/menu");
}
