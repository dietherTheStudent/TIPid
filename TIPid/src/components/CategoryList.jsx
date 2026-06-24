import CategoryCard from './CategoryCard'

export default function CategoryList({ categories, expenses, onUpdate, onDelete }) {
  return (
    <div className="category-manage-grid">
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
          expenses={expenses}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
