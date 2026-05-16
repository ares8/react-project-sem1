import { useState, useMemo } from "react";
import styles from "./App.module.scss";
import AddProducts from "./components/zaliczenie/AddProducts/AddProducts";
import ProductsFilters from "./components/zaliczenie/ProductsFilters/ProductsFilters";
import ProductsList from "./components/zaliczenie/ProductsList/ProductsList";
import ShopingList from "./components/zaliczenie/ShopingList/ShopingList";
import products from "./common/consts/products";
import useForm from "./hooks/useForm";

function App() {
  const [productsList, setProductsList] = useState(products);
  const [shoppingList, setShoppingList] = useState([]);
  const { data, handleChange, resetData } = useForm({
    name: "",
    category: "All",
    isFood: false
  });

  const addProductToCart = (product) => {
    setShoppingList((prev) => [...prev, product]);
  };

  const removeProductFromCart = (id) => {
    setShoppingList((prev) => prev.filter((el) => el.id !== id));
  };

  const addProductToList = (product) => {
    let isModified = false;

    const listWithModifiedProduct = productsList.map((el) => {
      if (el.name.toLowerCase().trim() === product.name.toLowerCase()) {
        isModified = true;
        return product;
      }
      return el;
    });

    if (isModified) {
      setProductsList(listWithModifiedProduct);
    } else {
      setProductsList((prev) => [...prev, product]);
    }
  };

  const filteredProducts = useMemo(() => {
    return productsList.filter((el) => {
      const matchesName = el.name
        .toLowerCase()
        .trim()
        .startsWith(data.name.toLowerCase());

      const matchesCategory =
        data.category === "All" ||
        el.category.toLowerCase().trim() === data.category;

      const matchesFood = !data.isFood || el.isFood;

      return matchesName && matchesCategory && matchesFood;
    });
  }, [productsList, data]);

  const categories = useMemo(() => [
    ...new Set(productsList.map((el) => el.category.toLowerCase().trim()))
  ], [productsList]);

  return (
    <div className={styles.appWrapper}>
      <AddProducts addProductToList={addProductToList} />
      <ProductsFilters
        filters={data}
        handleChange={handleChange}
        resetFilters={resetData}
        categories={categories}
      />
      <div className={styles.columnsWrapper}>
        <ProductsList
          products={filteredProducts}
          addProductToCart={addProductToCart}
        />
        <ShopingList
          products={shoppingList}
          removeProductFromCart={removeProductFromCart}
        />
      </div>
    </div>
  );
}

export default App;
