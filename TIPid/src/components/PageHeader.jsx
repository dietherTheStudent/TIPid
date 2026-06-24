import { getGreeting, formatLongDate } from '../utils/displayHelpers'

export default function PageHeader({
  userName,
  title,
  subtitle,
  showGreeting = false,
  action,
}) {
  if (showGreeting) {
    return (
      <header className="page-header greeting-header">
        <div>
          <h2>
            {getGreeting()}, {userName}! 👋
          </h2>
          <p>{formatLongDate()}</p>
        </div>
        {action}
      </header>
    )
  }

  return (
    <header className="page-header">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </header>
  )
}
