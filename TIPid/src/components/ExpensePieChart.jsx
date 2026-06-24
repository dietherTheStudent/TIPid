import { formatCurrency, getCategoryBreakdown } from '../utils/budgetCalculations'
import { getCategoryChartColor } from '../utils/categoryColors'
import { getCategoryIcon } from '../utils/displayHelpers'

function polarToCartesian(cx, cy, radius, angleDegrees) {
  const angleRadians = ((angleDegrees - 90) * Math.PI) / 180
  return {
    x: cx + radius * Math.cos(angleRadians),
    y: cy + radius * Math.sin(angleRadians),
  }
}

function describeSlice(cx, cy, radius, startAngle, endAngle) {
  if (endAngle - startAngle >= 359.999) {
    return `M ${cx} ${cy - radius} A ${radius} ${radius} 0 1 1 ${cx - 0.001} ${cy - radius} Z`
  }

  const start = polarToCartesian(cx, cy, radius, endAngle)
  const end = polarToCartesian(cx, cy, radius, startAngle)
  const largeArc = endAngle - startAngle > 180 ? 1 : 0

  return [
    `M ${cx} ${cy}`,
    `L ${end.x} ${end.y}`,
    `A ${radius} ${radius} 0 ${largeArc} 1 ${start.x} ${start.y}`,
    'Z',
  ].join(' ')
}

function buildSlicePaths(slices, categories) {
  let currentAngle = 0
  const categoryIndex = Object.fromEntries(categories.map((category, index) => [category.id, index]))

  return slices.map((slice) => {
    const sweep = (slice.percentage / 100) * 360
    const startAngle = currentAngle
    const endAngle = currentAngle + sweep
    currentAngle = endAngle

    return {
      ...slice,
      color: getCategoryChartColor(slice.category, categoryIndex[slice.category.id] ?? 0),
      path: describeSlice(100, 100, 88, startAngle, endAngle),
    }
  })
}

export default function ExpensePieChart({ categories, expenses }) {
  const { slices, totalSpent } = getCategoryBreakdown(categories, expenses)
  const chartSlices = buildSlicePaths(slices, categories)

  if (chartSlices.length === 0) {
    return (
      <section className="panel-surface pie-chart-panel">
        <div className="panel-header">
          <h3>Spending breakdown</h3>
          <p>See how your expenses are split across categories.</p>
        </div>
        <div className="empty-state">Log some expenses to see your pie chart.</div>
      </section>
    )
  }

  return (
    <section className="panel-surface pie-chart-panel">
      <div className="panel-header">
        <h3>Spending breakdown</h3>
        <p>Total spent: {formatCurrency(totalSpent)}</p>
      </div>

      <div className="pie-chart-layout">
        <div className="pie-chart-wrap">
          <svg viewBox="0 0 200 200" className="pie-chart-svg" role="img" aria-label="Expense breakdown pie chart">
            {chartSlices.map((slice) => (
              <path
                key={slice.category.id}
                d={slice.path}
                fill={slice.color}
                className="pie-slice"
              />
            ))}
            <circle cx="100" cy="100" r="46" className="pie-chart-hole" />
            <text x="100" y="94" textAnchor="middle" className="pie-chart-center-label">
              Total
            </text>
            <text x="100" y="114" textAnchor="middle" className="pie-chart-center-value">
              {formatCurrency(totalSpent)}
            </text>
          </svg>
        </div>

        <ul className="pie-chart-legend">
          {chartSlices.map((slice) => (
            <li key={slice.category.id} className="pie-legend-item">
              <span className="pie-legend-swatch" style={{ backgroundColor: slice.color }} />
              <span className="pie-legend-icon">{getCategoryIcon(slice.category.name)}</span>
              <div className="pie-legend-copy">
                <strong>{slice.category.name}</strong>
                <span>
                  {formatCurrency(slice.amount)} · {slice.percentage.toFixed(1)}%
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
