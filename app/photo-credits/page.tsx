import type { Metadata } from "next";
import Image from "next/image";
import ButtonLink from "../../components/ButtonLink";
import { allPhotos } from "../../data/photos";

export const metadata: Metadata = {
  title: "Photo Credits | Spice Route Kitchen",
};

export default function PhotoCredits() {
  return (
    <main className="container">
      <h1 className="section-title">Photo credits</h1>
      <p className="mb-6 text-muted">
        Thank you to the photographers. These photos are used under the{" "}
        <a
          href="https://creativecommons.org/licenses/by/2.0/"
          className="text-accent underline"
        >
          CC BY 2.0 licence
        </a>
        . We cropped them and made them smaller. They are sample photos, not
        dishes from a real restaurant. The moving dish at the top of the
        home page is a 3D picture made for this site.
      </p>
      <ul className="mb-8 border-t border-line">
        {allPhotos.map((photo) => (
          <li
            key={photo.src}
            className="flex items-center gap-4 border-b border-line py-3"
          >
            <Image
              src={photo.src}
              alt=""
              width={64}
              height={64}
              className="size-16 flex-none rounded-lg object-cover"
            />
            <p className="min-w-0 break-words">
              <a href={photo.link} className="font-semibold underline">
                {photo.title}
              </a>{" "}
              <span className="text-muted">by {photo.by}</span>
            </p>
          </li>
        ))}
      </ul>
      <ButtonLink href="/">Back to the restaurant</ButtonLink>
    </main>
  );
}
