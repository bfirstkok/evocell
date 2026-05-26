import { motion } from 'framer-motion'

function HomePage({ onStart, onArchive }) {
  return (
    <div className="relative grid w-full items-center gap-10 overflow-hidden rounded-lg border border-cyan-300/15 bg-slate-950/50 p-6 lg:grid-cols-[1fr_0.9fr] lg:p-10">
      <img src="/assets/ui/home-background.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/25" />
      <div className="relative z-10 max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-biogreen"
        >
          เครื่องจำลองต้นกำเนิดชีวิต
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="text-5xl font-black leading-tight text-white sm:text-6xl lg:text-7xl"
        >
          EvoCell Simulator
        </motion.h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
          สร้างเซลล์ดึกดำบรรพ์ ปล่อยลงสู่โลกยุคแรก แล้วค่อย ๆ วิวัฒนาการผ่านเหตุการณ์หลายยุค
          จนมีโอกาสกลายเป็นสิ่งมีชีวิตหลายเซลล์ สัตว์น้ำ หรือสัตว์บกยุคแรก
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={onStart}
            className="rounded-md bg-plasma px-6 py-3 font-black text-slate-950 shadow-glow transition hover:scale-[1.02]"
          >
            เริ่มสร้างชีวิต
          </button>
          <button
            onClick={onArchive}
            className="rounded-md border border-cyan-200/30 bg-white/5 px-6 py-3 font-bold text-cyan-100 transition hover:bg-white/10"
          >
            คลังสายพันธุ์
          </button>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 mx-auto aspect-square w-full max-w-md rounded-full border border-cyan-200/20 bg-cyan-300/5 p-8 shadow-cell"
      >
        <div className="cell-core h-full w-full rounded-full border border-biogreen/50" />
        <div className="absolute left-1/2 top-1/2 h-20 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/35 blur-sm" />
        <div className="absolute inset-8 rounded-full border border-dashed border-plasma/30" />
      </motion.div>
    </div>
  )
}

export default HomePage
