export default function FiltersBar() {
  return (
    <>
      <div className="price-filter">
        <div className="filter-inputs">
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="Ціна від"
            className="price-input"
          />
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="Ціна до"
            className="price-input"
          />
        </div>

        <div className="filter-actions">
          <button className="btn modalbtn" type="button">
            Фільтр
          </button>
          <button className="btn ghost" type="button">
            Скинути
          </button>
        </div>
      </div>

      <div className="price-filter">
        <div className="filter-inputs">
          <input
            type="text"
            placeholder="Пошук товару по імені"
            id="searchInput"
            className="search-input"
          />
        </div>

        <div className="filter-actions">
          <button className="btn ghost" type="button">
            Скинути пошук
          </button>
        </div>
      </div>
    </>
  );
}