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

function SpeciesArchive({ archive, onEvolve }) {
  return (
    <div className="w-full">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-biogreen">คลังข้อมูลในเครื่อง</p>
          <h1 className="mt-2 text-3xl font-black text-white">สายพันธุ์ที่บันทึกไว้</h1>
        </div>
        <p className="rounded-md border border-cyan-300/15 bg-white/5 px-4 py-2 text-sm text-slate-300">
          บันทึกแล้ว {archive.length} รายการ
        </p>
      </div>

      {archive.length === 0 ? (
        <div className="rounded-lg border border-cyan-300/15 bg-slate-950/60 p-8 text-center">
          <p className="text-lg font-bold text-white">ยังไม่มีสายพันธุ์ที่บันทึกไว้</p>
          <p className="mt-2 text-slate-300">เริ่มจำลองและบันทึกผลลัพธ์เพื่อสร้างคลังสายพันธุ์</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {archive.map((species) => (
            <article key={species.id} className="rounded-lg border border-cyan-300/15 bg-slate-950/60 p-5">
              <div className="mb-4 aspect-[16/9] overflow-hidden rounded-md border border-cyan-200/10 bg-slate-950">
                <img
                  src={outcomeImages[species.outcome] || species.environment.image || '/assets/ui/outcome-evolved.jpg'}
                  alt={species.outcome}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-black text-white">{species.speciesName}</h2>
                  <p className="mt-1 text-sm text-slate-400">{new Date(species.createdAt).toLocaleString()}</p>
                </div>
                <span className="rounded-md bg-plasma/15 px-2 py-1 text-xs font-black text-plasma">{species.outcome}</span>
              </div>
              {species.lifeStage && <p className="mt-3 text-sm font-bold text-cyan-100">{species.lifeStage}</p>}
              {species.bodyParts?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {species.bodyParts.map((part) => (
                    <span key={part.id} className="rounded-md border border-biogreen/30 bg-biogreen/10 px-2 py-1 text-xs font-bold text-biogreen">
                      {part.name}
                    </span>
                  ))}
                </div>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {species.traits.map((trait) => (
                  <span key={trait.id} className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-200">
                    {trait.name}
                  </span>
                ))}
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-slate-400">สภาพแวดล้อม</dt>
                  <dd className="font-bold text-white">{species.environment.name}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">โอกาสรอด</dt>
                  <dd className="font-bold text-biogreen">{species.survivalChance}%</dd>
                </div>
                <div>
                  <dt className="text-slate-400">เวลา</dt>
                  <dd className="font-bold text-white">{species.timeRange.label}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">ประชากร</dt>
                  <dd className="font-bold text-white">{species.finalPopulation}</dd>
                </div>
              </dl>
              <button
                onClick={() => onEvolve(species)}
                className="mt-5 w-full rounded-md border border-biogreen/40 bg-biogreen/10 px-4 py-3 font-bold text-biogreen"
              >
                วิวัฒนาการจากสายพันธุ์นี้
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default SpeciesArchive
