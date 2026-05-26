import { motion } from 'framer-motion'
import { cellModels } from '../data'

function CellPreview({ selectedTraits, cellModel = 'core' }) {
  const hasFlagella = selectedTraits.includes('flagella')
  const hasMembrane = selectedTraits.includes('thick-membrane')
  const hasPhoto = selectedTraits.includes('photosynthesis')
  const model = cellModels.find((item) => item.id === cellModel) || cellModels[0]

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center">
      {hasFlagella && (
        <motion.div
          animate={{ rotate: [0, 9, -9, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="absolute right-2 top-1/2 h-3 w-32 origin-left rounded-full bg-cyan-200/70 shadow-glow"
        />
      )}
      <motion.div
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        className={`relative h-56 w-56 border bg-slate-950/40 shadow-cell ${model.className} ${
          hasMembrane ? 'border-cyan-100 ring-8 ring-cyan-300/15' : 'border-biogreen/50'
        }`}
      >
        <div className={`cell-core h-full w-full ${model.className}`} />
        <div className="absolute left-1/2 top-1/2 h-10 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/35 blur-sm" />
        {cellModel === 'colony' && (
          <>
            <div className="absolute -left-5 bottom-8 h-20 w-20 rounded-full border border-plasma/40 bg-cyan-300/20" />
            <div className="absolute -right-4 top-10 h-16 w-16 rounded-full border border-biogreen/40 bg-green-300/20" />
          </>
        )}
        {cellModel === 'spike' && <div className="absolute -inset-4 rounded-[35%] border-4 border-dotted border-cyan-200/35" />}
        {hasPhoto && <div className="absolute left-14 top-12 h-9 w-16 rounded-full bg-lime-300/70 blur-[1px]" />}
        <div className="absolute bottom-12 right-12 h-12 w-12 rounded-full bg-plasma/60" />
        <div className="absolute left-20 top-24 h-8 w-8 rounded-full bg-white/70" />
      </motion.div>
    </div>
  )
}

export default CellPreview
