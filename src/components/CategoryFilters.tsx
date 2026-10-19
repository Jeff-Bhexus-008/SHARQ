import type { Category } from '../types'

export function CategoryFilters({
  categories,
  selected,
  onChange,
}: {
  categories: Category[]
  selected: Category
  onChange: (category: Category) => void
}) {
  return (
    <div className="chip-row" aria-label="Video categories">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`chip ${selected === category ? 'chip--active' : ''}`}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
