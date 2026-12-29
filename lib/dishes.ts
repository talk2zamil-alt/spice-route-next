import "server-only";
import type { Dish } from "../data/restaurant";
import { restaurantNow } from "./bookingRules";
import { database } from "./database";

export type OwnerDish = Dish & { visible: boolean };

// All dishes for the owner, hidden ones too
export async function allDishes(): Promise<OwnerDish[]> {
  const { data, error } = await database()
    .from("dishes")
    .select("id, name, description, price, category, photo, visible, sold_out_on")
    .order("position")
    .order("id");
  if (error) throw new Error(error.message);
  const today = restaurantNow().date;
  return data.map(({ sold_out_on, ...dish }) => ({
    ...dish,
    soldOut: sold_out_on === today,
  }));
}
