import { motion } from 'framer-motion'

const outcomeImages = {
  รอดชีวิต: '/assets/ui/life-single-cell.jpg',
  สูญพันธุ์: '/assets/ui/outcome-extinct.jpg',
  วิวัฒนาการ: '/assets/ui/life-cell-colony.jpg',
  กลายพันธุ์: '/assets/ui/outcome-mutated.jpg',
  กลายเป็นหลายเซลล์: '/assets/ui/life-multicellular.jpg',
  สัตว์น้ำยุคแรก: '/assets/ui/life-aquatic-animal.jpg',
  สัตว์บกยุคแรก: '/assets/ui/life-land-animal.jpg',
  สัตว์บกปรับตัว: '/assets/ui/life-land-animal.jpg',
  นักล่าบกยุคแรก: '/assets/ui/creature-land-predator.jpg',
  สิ่งมีชีวิตฉลาดยุคแรก: '/assets/ui/outcome-evolved.jpg'
}

const outcomeStyles = {
  รอดชีวิต: 'border-biogreen/40 text-biogreen',
  สูญพันธุ์: 'border-hazard/50 text-hazard',
  วิวัฒนาการ: 'border-plasma/50 text-plasma',
  กลายพันธุ์: 'border-yellow-300/50 text-yellow-200',
  กลายเป็นหลายเซลล์: 'border-fuchsia-300/50 text-fuchsia-200',
  สัตว์น้ำยุคแรก: 'border-sky-300/50 text-sky-200',
  สัตว์บกยุคแรก: 'border-lime-300/50 text-lime-200',
  สัตว์บกปรับตัว: 'border-emerald-300/50 text-emerald-200',
  นักล่าบกยุคแรก: 'border-red-300/50 text-red-200',
  สิ่งมีชีวิตฉลาดยุคแรก: 'border-yellow-300/50 text-yellow-200'
}

function SimulationResult({ result, onSave, onAgain, onEvolve, onContinue }) {
  return (
    <div className="grid w-full gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <aside className="space-y-4">
        <div className={`rounded-lg border bg-slate-950/65 p-6 ${outcomeStyles[result.outcome] || 'border-plasma/40 text-plasma'}`}>
          <div className="mb-5 aspect-[16/9] overflow-hidden rounded-md border border-cyan-200/10 bg-slate-950">
            <img
              src={outcomeImages[result.outcome] || '/assets/ui/outcome-evolved.jpg'}
              alt={result.outcome}
              className="h-full w-full object-cover"
            />
          </div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-cyan-100">ผลลัพธ์สุดท้าย</p>
          <h1 className="mt-3 text-4xl font-black text-current">{result.outcome}</h1>
          <p className="mt-3 text-slate-300">
            {result.speciesName} ผ่านการจำลอง {result.timeRange.label} ใน {result.environment.name} ภายใต้ระดับความยาก {result.difficulty.name}
          </p>
          {result.lifeStage && (
            <p className="mt-3 rounded-md bg-white/10 px-3 py-2 text-sm font-bold text-cyan-100">
              ขั้นวิวัฒนาการสุดท้าย: {result.lifeStage}
            </p>
          )}
          {result.bodyParts?.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {result.bodyParts.map((part) => (
                <span key={part.id} className="rounded-md border border-biogreen/30 bg-biogreen/10 px-2 py-1 text-xs font-bold text-biogreen">
                  {part.name}
                </span>
              ))}
            </div>
          )}
          {result.mutations?.length > 0 && (
            <div className="mt-4 rounded-md border border-yellow-200/20 bg-yellow-200/10 p-3">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-yellow-100">Fixed mutations</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {result.mutations.slice(-5).map((mutation) => (
                  <span key={`${mutation.id}-${mutation.year}`} className="rounded-md border border-yellow-200/20 bg-slate-950/40 px-2 py-1 text-xs font-bold text-yellow-100">
                    {mutation.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="rounded-lg border border-cyan-300/15 bg-slate-950/60 p-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">โอกาสรอดชีวิต</p>
              <p className="mt-2 text-4xl font-black text-biogreen">{result.survivalChance}%</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-400">ประชากรสุดท้าย</p>
              <p className="text-2xl font-black text-white">{result.finalPopulation}</p>
            </div>
          </div>
          <div className="mt-5 h-4 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(result.finalPopulation / 2.2, 100)}%` }}
              className="h-full rounded-full bg-gradient-to-r from-plasma to-biogreen"
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          <button onClick={onSave} className="rounded-md bg-biogreen px-4 py-3 font-black text-slate-950 shadow-glow">
            บันทึกสายพันธุ์
          </button>
          {result.outcome !== 'สูญพันธุ์' && (
            <button onClick={onContinue} className="rounded-md bg-plasma px-4 py-3 font-black text-slate-950 shadow-glow">
              เล่นต่อจากร่างนี้
            </button>
          )}
          <button onClick={onAgain} className="rounded-md border border-cyan-200/30 bg-white/5 px-4 py-3 font-bold text-cyan-100">
            จำลองอีกครั้ง
          </button>
          <button onClick={onEvolve} className="rounded-md border border-biogreen/40 bg-biogreen/10 px-4 py-3 font-bold text-biogreen">
            วิวัฒนาการต่อจากสายพันธุ์นี้
          </button>
        </div>
      </aside>

      <section>
        <div className="mb-4">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-biogreen">ไทม์ไลน์วิวัฒนาการ</p>
          <h2 className="mt-2 text-3xl font-black text-white">เหตุการณ์สำคัญ</h2>
        </div>
        <div className="relative space-y-4 before:absolute before:bottom-0 before:left-4 before:top-2 before:w-px before:bg-cyan-200/20">
          {result.events.map((event, index) => (
            <motion.article
              key={`${event.year}-${event.title}-${index}`}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.06 }}
              className="relative ml-10 rounded-lg border border-cyan-300/15 bg-slate-950/60 p-4"
            >
              <div className="absolute -left-[31px] top-5 h-4 w-4 rounded-full border border-plasma bg-slate-950 shadow-glow" />
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-plasma">{event.year}</p>
                  <h3 className="mt-1 text-lg font-black text-white">{event.title}</h3>
                </div>
                <span className={`rounded-md px-2 py-1 text-sm font-black ${event.populationChange >= 0 ? 'bg-green-300/15 text-biogreen' : 'bg-red-300/15 text-hazard'}`}>
                  {event.populationChange >= 0 ? '+' : ''}
                  {event.populationChange}
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-300">{event.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-md bg-white/10 px-2 py-1 text-xs font-bold text-cyan-100">
                  เลือก: {event.choiceLabel || event.effect}
                </span>
                {typeof event.incidentChange === 'number' && (
                  <span className={`rounded-md px-2 py-1 text-xs font-bold ${event.incidentChange >= 0 ? 'bg-biogreen/15 text-biogreen' : 'bg-hazard/15 text-hazard'}`}>
                    event {event.incidentChange >= 0 ? '+' : ''}{event.incidentChange}
                  </span>
                )}
                {event.mutation && (
                  <span className={`rounded-md px-2 py-1 text-xs font-bold ${(event.mutationPopulation || 0) >= 0 ? 'bg-plasma/15 text-plasma' : 'bg-hazard/15 text-hazard'}`}>
                    mutation {(event.mutationPopulation || 0) >= 0 ? '+' : ''}{event.mutationPopulation || 0}
                  </span>
                )}
              </div>
              {event.incident && (
                <p className="mt-2 rounded-md border border-yellow-200/15 bg-yellow-200/10 px-3 py-2 text-xs leading-5 text-yellow-50">
                  {event.incident.title}: {event.incident.description}
                </p>
              )}
              {event.mutation && (
                <p className="mt-2 rounded-md border border-plasma/20 bg-plasma/10 px-3 py-2 text-xs leading-5 text-plasma">
                  Mutation fixed: {event.mutation.name} - {event.mutation.description}
                </p>
              )}
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-cyan-100">
                {event.effect} · ประชากร {event.population}
                {event.stage ? ` · ${event.stage}` : ''}
              </p>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default SimulationResult
