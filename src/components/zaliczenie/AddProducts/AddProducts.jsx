import styles from "../../../common/styles/Headers.module.scss";
import useForm from "../../../hooks/useForm";

function AddProducts({ addProductToList }) {
  const { data, handleChange, resetData } = useForm({
    name: "",
    category: "",
    isFood: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addProductToList({
      ...data,
      name: data.name.trim(),
      category: data.category.trim()
    });

    resetData();
  };

  return (
    <div className={styles.Headers}>
      <span>Add products:</span>
      <form onSubmit={handleSubmit}>
        <label>
          name{" "}
          <input
            name="name"
            type="text"
            placeholder="name"
            value={data.name}
            onChange={handleChange}
          />
        </label>{" "}
        <label>
          category{" "}
          <input
            name="category"
            type="text"
            placeholder="category"
            value={data.category}
            onChange={handleChange}
          />
        </label>{" "}
        <label>
          food product
          <input
            name="isFood"
            checked={data.isFood}
            type="checkbox"
            onChange={handleChange}
          />
        </label>
        <button type="submit" disabled={!data.name.trim() || !data.category}>
          Add product
        </button>
      </form>
    </div>
  );
}

export default AddProducts;
