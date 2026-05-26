import { motion } from 'framer-motion'
import { cellModels, traits } from '../data'
import CellPreview from './CellPreview'
import StatsPanel from './StatsPanel'

const dnaBudget = 10

function CellCreator({ speciesName, setSpeciesName, selectedTraits, setSelectedTraits, cellModel, setCellModel, stats, onNext }) {
  const spent = selectedTraits.reduce((sum, traitId) => sum + traits.find((trait) => trait.id === traitId).cost, 0)
  const remaining = dnaBudget - spent

  const toggleTrait = (trait) => {
    const selected = selectedTraits.includes(trait.id)
    if (selected) {
      setSelectedTraits(selectedTraits.filter((id) => id !== trait.id))
      return
    }
    if (remaining >= trait.cost) setSelectedTraits([...selectedTraits, trait.id])
  }

  return (
    <div className="grid w-full gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-biogreen">สร้างเซลล์</p>
            <h1 className="mt-2 text-3xl font-black text-white">ออกแบบสายพันธุ์ดึกดำบรรพ์</h1>
          </div>
          <div className="rounded-md border border-plasma/30 bg-plasma/10 px-4 py-3 text-right">
            <p className="text-xs uppercase tracking-[0.18em] text-cyan-100">แต้ม DNA</p>
            <p className="text-2xl font-black text-plasma">{remaining}/10</p>
          </div>
        </div>

        <label className="mb-5 block">
          <span className="mb-2 block text-sm font-semibold text-slate-300">ชื่อสายพันธุ์</span>
          <input
            value={speciesName}
            onChange={(event) => setSpeciesName(event.target.value)}
            className="w-full rounded-md border border-cyan-300/20 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-plasma"
          />
        </label>

        <section className="mb-5">
          <h2 className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-cyan-100">โมเดลเซลล์</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {cellModels.map((model) => (
              <button
                key={model.id}
                onClick={() => setCellModel(model.id)}
                className={`rounded-lg border p-3 text-left transition ${
                  cellModel === model.id ? 'border-plasma bg-plasma/15 shadow-glow' : 'border-white/10 bg-white/5 hover:border-cyan-200/40'
                }`}
              >
                <div className="mb-3 flex h-20 items-center justify-center rounded-md bg-slate-950/70">
                  <div className={`h-12 w-16 border border-biogreen/60 bg-cyan-300/20 shadow-cell ${model.className}`} />
                </div>
                <p className="font-black text-white">{model.name}</p>
                <p className="mt-1 text-xs leading-5 text-slate-300">{model.description}</p>
              </button>
            ))}
          </div>
        </section>

        <div className="grid gap-3 sm:grid-cols-2">
          {traits.map((trait) => {
            const selected = selectedTraits.includes(trait.id)
            const disabled = !selected && remaining < trait.cost
            return (
              <motion.button
                key={trait.id}
                whileHover={{ y: disabled ? 0 : -3 }}
                onClick={() => toggleTrait(trait)}
                disabled={disabled}
                className={`rounded-lg border p-4 text-left transition ${
                  selected
                    ? 'border-plasma bg-cyan-300/15 shadow-glow'
                    : disabled
                      ? 'border-white/5 bg-white/[0.03] opacity-45'
                      : 'border-white/10 bg-white/5 hover:border-cyan-200/40'
                }`}
              >
                <div className="mb-4 aspect-[5/2] overflow-hidden rounded-md border border-cyan-200/10 bg-slate-950/50">
                  <img src={trait.image || '/assets/ui/cell-base.png'} alt={trait.name} className="h-full w-full object-cover" />
                </div>
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-black text-white">{trait.name}</h3>
                    <p className="text-sm text-slate-300">{trait.summary}</p>
                  </div>
                  <span className={`rounded-md bg-gradient-to-r ${trait.hue} px-2 py-1 text-xs font-black text-slate-950`}>
                    {trait.cost} DNA
                  </span>
                </div>
                <p className="text-xs uppercase tracking-[0.16em] text-cyan-100">{selected ? 'เลือกแล้ว' : 'เลือกได้'}</p>
              </motion.button>
            )
          })}
        </div>
      </section>

      <aside className="space-y-5">
        <div className="rounded-lg border border-cyan-300/15 bg-slate-950/50 p-5">
          <CellPreview selectedTraits={selectedTraits} cellModel={cellModel} />
        </div>
        <StatsPanel stats={stats} />
        <button
          onClick={onNext}
          disabled={!speciesName.trim() || selectedTraits.length === 0}
          className="w-full rounded-md bg-biogreen px-5 py-3 font-black text-slate-950 shadow-glow transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-40"
        >
          ไปเลือกสภาพแวดล้อม
        </button>
      </aside>
    </div>
  )
}

export default CellCreator
