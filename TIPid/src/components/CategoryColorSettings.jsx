import { getCategoryIcon } from '../utils/displayHelpers'

export default function CategoryColorSettings({ categories, onColorChange }) {
  return (
    <section className="panel-surface color-settings-panel">
      <div className="panel-header">
        <h3>Chart colors</h3>
        <p>Pick a color for each category on the pie chart.</p>
      </div>

      <ul className="color-settings-list">
        {categories.map((category) => (
          <li key={category.id} className="color-settings-item">
            <div className="color-settings-label">
              <span className="category-emoji">{getCategoryIcon(category.name)}</span>
              <strong>{category.name}</strong>
            </div>
            <label className="color-picker-field">
              <span className="visually-hidden">Color for {category.name}</span>
              <input
                type="color"
                value={category.chartColor}
                onChange={(event) => onColorChange(category.id, event.target.value)}
              />
              <span className="color-picker-value">{category.chartColor}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  )
}
