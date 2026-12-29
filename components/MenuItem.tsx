import Image from "next/image";
import type { Photo } from "../data/photos";

export default function MenuItem({
  name,
  description,
  price,
  photo,
}: {
  name: string;
  description: string;
  price: number;
  photo?: Photo;
}) {
  return (
    <li className="menu-item">
      {photo && (
        <Image
          src={photo.src}
          alt={photo.alt}
          width={480}
          height={480}
          sizes="(min-width: 768px) 144px, 112px"
          className="menu-item-photo"
        />
      )}
      <div className="menu-item-text">
        <h3>{name}</h3>
        <p className="menu-item-desc">{description}</p>
        <p className="menu-item-price">₦{price.toLocaleString()}</p>
      </div>
    </li>
  );
}
