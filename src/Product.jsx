import Price from "./price.jsx";
import "./Product.css";
export default function Product({ title, idx }) {
  let oldPrices = ["12,495", "11,900", "1,599", "599"];
  let newPrices = ["8,999", "9,199", "899", "278"];

  let descriptions = [
    ["8,000 DPI", "intuitive surface", "designed for iPad Pro", "wireless"],
    ["programmable buttons", "ergonomic design", "wireless"],
    ["HD sound", "noise cancellation", "lightweight"],
    ["fast charging", "compact design", "durable"],
  ];

  return (
    <div className="Product">
      <h4>{title}</h4>

      <ul>
        {descriptions[idx].map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <Price
        oldPrice={oldPrices[idx]}
        newPrice={newPrices[idx]}
      />
    </div>
  );
}
