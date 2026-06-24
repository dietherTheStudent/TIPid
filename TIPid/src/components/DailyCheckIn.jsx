export default function DailyCheckIn({ visible, onDismiss }) {
  if (!visible) return null

  return (
    <section className="checkin-banner" role="status">
      <div>
        <strong>Daily check-in</strong>
        <p>You haven&apos;t logged an expense today yet.</p>
      </div>
      <button type="button" className="btn btn-outline btn-small" onClick={onDismiss}>
        Dismiss
      </button>
    </section>
  )
}
