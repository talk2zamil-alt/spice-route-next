import Image from "next/image";
import { photoAlt } from "../data/photos";

export default function MenuItem({
  name,
  description,
  price,
  photo,
  soldOut,
}: {
  name: string;
  description: string;
  price: number;
  photo: string | null;
  soldOut: boolean;
}) {
  return (
    <li className="menu-item">
      {photo && (
        <Image
          src={photo}
          alt={photoAlt(photo) ?? name}
          width={480}
          height={480}
          sizes="(min-width: 768px) 144px, 112px"
          // Photos from the owner are already made small before they are saved
          unoptimized={!photo.startsWith("/")}
          className={`menu-item-photo ${soldOut ? "opacity-40 grayscale" : ""}`}
        />
      )}
      <div className="menu-item-text">
        <h3>{name}</h3>
        <p className="menu-item-desc">{description}</p>
        <p className="menu-item-price">
          {soldOut ? "Sold out today" : `₦${price.toLocaleString("en-NG")}`}
        </p>
      </div>
    </li>
  );
}
