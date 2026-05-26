const labels = {
  energy: 'พลังงาน',
  defense: 'การป้องกัน',
  mobility: 'การเคลื่อนที่',
  reproduction: 'การสืบพันธุ์',
  adaptability: 'การปรับตัว',
  mutationRate: 'อัตรากลายพันธุ์',
  oxygenTolerance: 'ทนออกซิเจน',
  heatResistance: 'ทนความร้อน'
}

function StatsPanel({ stats }) {
  return (
    <div className="rounded-lg border border-cyan-300/15 bg-slate-950/60 p-4">
      <h2 className="mb-4 text-sm font-black uppercase tracking-[0.2em] text-cyan-100">ค่าสถานะเซลล์</h2>
      <div className="space-y-3">
        {Object.entries(stats).map(([key, value]) => (
          <div key={key}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="text-slate-300">{labels[key]}</span>
              <span className="font-bold text-biogreen">{value}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-plasma to-biogreen" style={{ width: `${Math.min(value * 10, 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StatsPanel
