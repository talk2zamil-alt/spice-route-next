import "server-only";
import { randomUUID } from "node:crypto";
import { database } from "./database";

const MAX_BYTES = 1_500_000;

// Save a photo from the owner's form. The browser has already made it a small JPEG,
// but we check again, because a form can be faked.
// Gives the photo's address, null if there is no new photo, or an error.
export async function savePhoto(value: FormDataEntryValue | null) {
  const text = String(value ?? "");
  if (text === "") return null;

  const start = "data:image/jpeg;base64,";
  const file = Buffer.from(text.slice(start.length), "base64");
  const isJpeg = text.startsWith(start) && file[0] === 0xff && file[1] === 0xd8;
  if (!isJpeg || file.length > MAX_BYTES) throw new Error("Not a usable photo");

  const bucket = database().storage.from("photos");
  const name = `${randomUUID()}.jpg`;
  const { error } = await bucket.upload(name, file, {
    contentType: "image/jpeg",
    // The name is new every time, so browsers may keep it for a year
    cacheControl: "31536000",
  });
  if (error) throw new Error(error.message);
  return bucket.getPublicUrl(name).data.publicUrl;
}

// Remove a photo that the site no longer uses. The sample photos stay.
export async function removePhoto(address: string | null | undefined) {
  const name = address?.match(/\/public\/photos\/([\w-]+\.jpg)$/)?.[1];
  if (!name) return;
  const { error } = await database().storage.from("photos").remove([name]);
  // An old photo that stays behind does no harm
  if (error) console.error("Could not remove an old photo:", error.message);
}
