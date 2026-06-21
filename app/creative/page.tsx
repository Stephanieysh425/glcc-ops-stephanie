import { getRecords, rm, m } from '@/lib/records'
import Empty from '@/app/_components/Empty'

export const dynamic = 'force-dynamic'

// Creative briefs, proposals & pitches. category === 'creative'. Extra fields
// (type, client, the 3 schedule dates, manpower) live in `meta` — no schema change.
export default async function Creative() {
  const all = await getRecords()
  const rows = all.filter(r => r.category === 'creative')
  const inProgress = rows.filter(r => r.status === 'in_progress').length
  const approved = rows.filter(r => r.status === 'approved').length
  const budget = rows.reduce((s, r) => s + Number(r.amount || 0), 0)

  const cards: [string, string | number][] = [
    ['Total', rows.length],
    ['In progress', inProgress],
    ['Approved', approved],
    ['Total budget', rm(budget)],
  ]

  return (
    <>
      <h1 className="ph">Creative</h1>
      <p className="cap">Creative briefs, proposals &amp; pitches</p>
      <div className="grid">
        {cards.map(([l, v]) => (
          <div className="stat" key={l}><p className="l">{l}</p><p className="v">{v}</p></div>
        ))}
      </div>
      {rows.length === 0 ? <Empty /> : (
        <table className="tbl">
          <thead><tr><th>Title</th><th>Type</th><th>Client</th><th>Budget</th><th>Schedule</th><th>Delivery</th><th>Manpower</th><th>Status</th></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id}>
                <td>{r.title}</td>
                <td>{m(r, 'type')}</td>
                <td>{m(r, 'client')}</td>
                <td>{r.amount ? rm(r.amount) : '—'}</td>
                <td>
                  Meeting: {m(r, 'meeting')}<br />
                  Shoot: {m(r, 'shoot')}<br />
                  Post: {m(r, 'post')}
                </td>
                <td>{r.due_date ?? '—'}</td>
                <td>{m(r, 'manpower')}</td>
                <td><span className={`pill ${r.status}`}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}
