import { formatPrice } from '../data/world';

/** Dishes and prices from one restaurant. */
export default function OrderList({ items, currency }) {
  return (
    <ul className="orders">
      {items.map((item) => (
        <li key={item.name}>
          <span>
            {item.name}
            {item.must && <em className="orders__must">Must order</em>}
          </span>
          <strong>{formatPrice(currency, item.price)}</strong>
        </li>
      ))}
    </ul>
  );
}
