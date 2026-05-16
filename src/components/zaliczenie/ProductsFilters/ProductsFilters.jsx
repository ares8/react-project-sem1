import styles from "../../../common/styles/Headers.module.scss";

function ProductsFilters({ filters, handleChange, resetFilters, categories }) {
  return (
    <div className={styles.Headers}>
      <span>Products Filters:</span>
      <form>
        <label>
          by name{" "}
          <input
            name="name"
            type="text"
            placeholder="name"
            value={filters.name}
            onChange={handleChange}
          />
        </label>{" "}
        <label>
          by category{" "}
          <select
            name="category"
            value={filters.category}
            onChange={handleChange}
          >
            <option key="All" value="All">
              All
            </option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>{" "}
        <label>
          food only
          <input
            name="isFood"
            checked={filters.isFood}
            type="checkbox"
            onChange={handleChange}
          />
        </label>
        <button type="button" onClick={resetFilters}>
          Reset filters
        </button>
      </form>
    </div>
  );
}

export default ProductsFilters;
