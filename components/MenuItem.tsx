export default function MenuItem({
  name,
  description,
  price,
}: {
  name: string;
  description: string;
  price: number;
}) {
  return (
    <li className="menu-item">
      <div>
        <h3>{name}</h3>
        <p className="menu-item-desc">{description}</p>
      </div>
      <span className="menu-item-price">₦{price.toLocaleString()}</span>
    </li>
  );
}