import { environments, timeRanges, difficulties } from '../data'
import { calculateSurvivalChance } from '../simulation'
import StatsPanel from './StatsPanel'

function OptionGrid({ title, options, value, onChange }) {
  return (
    <section>
      <h2 className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-cyan-100">{title}</h2>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => onChange(option.id)}
            className={`rounded-lg border p-4 text-left transition ${
              value === option.id
                ? 'border-plasma bg-cyan-300/15 shadow-glow'
                : 'border-white/10 bg-white/5 hover:border-cyan-200/40'
            }`}
          >
            {option.image && (
              <div className="mb-3 aspect-[16/9] overflow-hidden rounded-md border border-cyan-200/10 bg-slate-950/50">
                <img src={option.image} alt={option.name || option.label} className="h-full w-full object-cover" />
              </div>
            )}
            <p className="font-black text-white">{option.name || option.label}</p>
            {option.description && <p className="mt-2 text-sm leading-6 text-slate-300">{option.description}</p>}
          </button>
        ))}
      </div>
    </section>
  )
}

function SimulationSetup({ setup, setSetup, stats, onBack, onRun }) {
  const selectedTime = timeRanges.find((time) => time.id === setup.timeRangeId)
  const survivalChance = calculateSurvivalChance(stats, setup.environmentId, setup.difficultyId)
  const setSetupValue = (key, value) => setSetup((current) => ({ ...current, [key]: value }))

  return (
    <div className="grid w-full gap-6 lg:grid-cols-[1fr_320px]">
      <section className="space-y-6">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-biogreen">ตั้งค่าการจำลอง</p>
          <h1 className="mt-2 text-3xl font-black text-white">เลือกโลกและระยะเวลาที่จะทดสอบชีวิต</h1>
        </div>

        <OptionGrid title="สภาพแวดล้อม" options={environments} value={setup.environmentId} onChange={(value) => setSetupValue('environmentId', value)} />
        <OptionGrid title="ช่วงเวลา" options={timeRanges} value={setup.timeRangeId} onChange={(value) => setSetupValue('timeRangeId', value)} />
        <OptionGrid title="ความยาก" options={difficulties} value={setup.difficultyId} onChange={(value) => setSetupValue('difficultyId', value)} />
      </section>

      <aside className="space-y-4">
        <div className="rounded-lg border border-cyan-300/15 bg-slate-950/60 p-5">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">โอกาสรอดโดยประมาณ</p>
          <p className="mt-3 text-5xl font-black text-biogreen">{survivalChance}%</p>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-green-300" style={{ width: `${survivalChance}%` }} />
          </div>
        </div>
        <StatsPanel stats={stats} />
        <div className="grid grid-cols-2 gap-3">
          <button onClick={onBack} className="rounded-md border border-white/10 bg-white/5 px-4 py-3 font-bold text-slate-200">
            ย้อนกลับ
          </button>
          <button
            onClick={() =>
              onRun({
                environmentId: setup.environmentId,
                timeRange: selectedTime,
                difficultyId: setup.difficultyId
              })
            }
            className="rounded-md bg-plasma px-4 py-3 font-black text-slate-950 shadow-glow"
          >
            เริ่มวิวัฒนาการ
          </button>
        </div>
      </aside>
    </div>
  )
}

export default SimulationSetup
