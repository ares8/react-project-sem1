import commonColumnsStyles from "../../../common/styles/Columns.module.scss";

function ProductsList({ products, addProductToCart }) {
  return (
    <div className={commonColumnsStyles.App}>
      <header className={commonColumnsStyles.AppHeader}>
        <p>Products list</p>
        <ul>
          {products.map((el) => (
            <li key={el.name} onClick={() => addProductToCart({ ...el, id: crypto.randomUUID() })}>
              {el.name}
            </li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default ProductsList;
