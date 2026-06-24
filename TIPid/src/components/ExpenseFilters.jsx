export default function ExpenseFilters({ categories, filters, onChange }) {
  function handleChange(event) {
    const { name, value } = event.target
    onChange({ ...filters, [name]: value })
  }

  function handleClear() {
    onChange({ categoryId: '', startDate: '', endDate: '' })
  }

  return (
    <section className="filters-bar panel-surface">
      <label className="field compact">
        <span>Category</span>
        <select name="categoryId" value={filters.categoryId} onChange={handleChange}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <label className="field compact">
        <span>From</span>
        <input type="date" name="startDate" value={filters.startDate} onChange={handleChange} />
      </label>

      <label className="field compact">
        <span>To</span>
        <input type="date" name="endDate" value={filters.endDate} onChange={handleChange} />
      </label>

      <button type="button" className="btn btn-ghost btn-small" onClick={handleClear}>
        Clear filters
      </button>
    </section>
  )
}
