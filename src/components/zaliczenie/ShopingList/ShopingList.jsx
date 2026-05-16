import { useState } from "react";
import commonColumnsStyles from "../../../common/styles/Columns.module.scss";

function ShopingList({ products, removeProductFromCart }) {
  const [crossedOutProduct, setCrossedOutProduct] = useState([]);

  const handleCrossedOutProduct = (e, id) => {
    e.preventDefault();

    setCrossedOutProduct((prev) =>
      prev.includes(id)
        ? prev.filter((el) => el !== id)
        : [...prev, id]
    );
  };

  return (
    <div className={commonColumnsStyles.App}>
      <header className={commonColumnsStyles.AppHeader}>
        <p>Shopping List</p>
        <ul>
          {products.map((el) => (
            <li
              style={{
                textDecoration: crossedOutProduct.includes(el.id) ? "line-through" : "none"
              }}
              key={el.id}
              onClick={() => removeProductFromCart(el.id)}
              onContextMenu={(e) => handleCrossedOutProduct(e, el.id)}
            >
              {el.name}
            </li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default ShopingList;
