import "server-only";
import { revalidateTag, updateTag } from "next/cache";
import { after } from "next/server";

// Call this after every save, so the public page is built again with the new facts.
export function showOnWebsite() {
  updateTag("site");

  // If a guest opens the page at the very moment of saving, Next.js can keep the
  // page it was still building with the old facts. So we clear it once more.
  after(async () => {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    revalidateTag("site", { expire: 0 });
  });
}
