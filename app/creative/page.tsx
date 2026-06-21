import { getRecords, rm, m } from '@/lib/records'
import Empty from '@/app/_components/Empty'

export const dynamic = 'force-dynamic'

// Creative / production jobs. category === 'creative'. The production milestones
// (PPM, recce, FPPM, shoot) and crew live in `meta` — no schema change needed.
export default async function Creative() {
  const all = await getRecords()
  const rows = all.filter(r => r.category === 'creative')
  const confirmed = rows.filter(r => r.status === 'confirmed').length
  const inProgress = rows.filter(r => r.status === 'in_progress').length
  const budget = rows.reduce((s, r) => s + Number(r.amount || 0), 0)

  const cards: [string, string | number][] = [
    ['Total', rows.length],
    ['Confirmed', confirmed],
    ['In progress', inProgress],
    ['Total budget', rm(budget)],
  ]

  return (
    <>
      <h1 className="ph">Creative</h1>
      <p className="cap">Production jobs — briefs, proposals &amp; shoots</p>
      <div className="grid">
        {cards.map(([l, v]) => (
          <div className="stat" key={l}><p className="l">{l}</p><p className="v">{v}</p></div>
        ))}
      </div>
      {rows.length === 0 ? <Empty /> : (
        <table className="tbl">
          <thead>
            <tr>
              <th>Title</th><th>Client</th><th>Budget</th>
              <th>PPM</th><th>Recce</th><th>FPPM</th><th>Shoot</th>
              <th>Delivery</th><th>Manpower</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id}>
                <td>{r.title}</td>
                <td>{m(r, 'client')}</td>
                <td>{r.amount ? rm(r.amount) : '—'}</td>
                <td>{m(r, 'ppm')}</td>
                <td>{m(r, 'recce')}</td>
                <td>{m(r, 'fppm')}</td>
                <td>{m(r, 'shoot')}</td>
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
