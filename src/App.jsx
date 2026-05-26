import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import HomePage from './components/HomePage'
import CellCreator from './components/CellCreator'
import SimulationSetup from './components/SimulationSetup'
import EvolutionRun from './components/EvolutionRun'
import SimulationResult from './components/SimulationResult'
import SpeciesArchive from './components/SpeciesArchive'
import { advancedTraits, baseStats, traits } from './data'

const savedKey = 'evocell-archive'

const readArchive = () => {
  try {
    return JSON.parse(localStorage.getItem(savedKey)) || []
  } catch {
    return []
  }
}

function App() {
  const [screen, setScreen] = useState('home')
  const [speciesName, setSpeciesName] = useState('โปรโตฟอร์ม อัลฟา')
  const [selectedTraits, setSelectedTraits] = useState([])
  const [cellModel, setCellModel] = useState('core')
  const [setup, setSetup] = useState({
    environmentId: 'warm-ocean',
    timeRangeId: 100,
    difficultyId: 'normal'
  })
  const [activeRunSetup, setActiveRunSetup] = useState(null)
  const [result, setResult] = useState(null)
  const [archive, setArchive] = useState(readArchive)

  const stats = useMemo(() => {
    return selectedTraits.reduce(
      (current, traitId) => {
        const trait = [...traits, ...advancedTraits].find((item) => item.id === traitId)
        Object.entries(trait?.stats || {}).forEach(([stat, value]) => {
          current[stat] = Math.max(0, current[stat] + value)
        })
        return current
      },
      { ...baseStats }
    )
  }, [selectedTraits])

  const startSimulation = (payload) => {
    setSetup({
      environmentId: payload.environmentId,
      timeRangeId: payload.timeRange.id,
      difficultyId: payload.difficultyId
    })
    setActiveRunSetup(payload)
    setScreen('run')
  }

  const finishEvolutionRun = (simulation, finalTraitIds, finalCellModel = cellModel) => {
    setSelectedTraits(finalTraitIds)
    setCellModel(finalCellModel)
    setResult(simulation)
    setScreen('result')
  }

  const saveSpecies = (species) => {
    const nextArchive = [species, ...archive.filter((item) => item.id !== species.id)].slice(0, 24)
    setArchive(nextArchive)
    localStorage.setItem(savedKey, JSON.stringify(nextArchive))
  }

  const evolveFromSpecies = (species) => {
    setSpeciesName(`${species.speciesName} รุ่นที่ 2`)
    setSelectedTraits(species.traits.map((trait) => trait.id))
    setCellModel(species.cellModel || 'core')
    setSetup({
      environmentId: species.environment.id,
      timeRangeId: species.timeRange.id,
      difficultyId: species.difficulty.id
    })
    setScreen('creator')
  }

  return (
    <main className="grid-field min-h-screen overflow-hidden text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-cyan-300/15 pb-4">
          <button
            className="text-left text-lg font-black tracking-[0.22em] text-plasma"
            onClick={() => setScreen('home')}
          >
            EVOCELL
          </button>
          <nav className="flex flex-wrap gap-2">
            {[
              ['creator', 'สร้างเซลล์'],
              ['setup', 'ตั้งค่า'],
              ['run', 'จำลอง'],
              ['archive', 'คลังสายพันธุ์']
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => setScreen(id)}
                disabled={id === 'run' && !activeRunSetup}
                className={`rounded-md border px-3 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                  screen === id
                    ? 'border-plasma bg-plasma/15 text-white shadow-glow'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-cyan-200/40'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </header>

        <AnimatePresence mode="wait">
          <motion.section
            key={screen}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="flex flex-1"
          >
            {screen === 'home' && <HomePage onStart={() => setScreen('creator')} onArchive={() => setScreen('archive')} />}
            {screen === 'creator' && (
              <CellCreator
                speciesName={speciesName}
                setSpeciesName={setSpeciesName}
                selectedTraits={selectedTraits}
                setSelectedTraits={setSelectedTraits}
                cellModel={cellModel}
                setCellModel={setCellModel}
                stats={stats}
                onNext={() => setScreen('setup')}
              />
            )}
            {screen === 'setup' && (
              <SimulationSetup
                setup={setup}
                setSetup={setSetup}
                stats={stats}
                onBack={() => setScreen('creator')}
                onRun={startSimulation}
              />
            )}
            {screen === 'run' && activeRunSetup && (
              <EvolutionRun
                speciesName={speciesName}
                initialTraitIds={selectedTraits}
                initialCellModel={cellModel}
                initialLifeStage={result?.lifeStage}
                initialBodyParts={result?.bodyParts || []}
                setup={activeRunSetup}
                onBack={() => setScreen('setup')}
                onFinish={finishEvolutionRun}
              />
            )}
            {screen === 'result' && result && (
              <SimulationResult
                result={result}
                onSave={() => saveSpecies(result)}
                onAgain={() => setScreen('setup')}
                onEvolve={() => evolveFromSpecies(result)}
                onContinue={() => {
                  setActiveRunSetup({
                    environmentId: result.environment.id,
                    timeRange: result.timeRange,
                    difficultyId: result.difficulty.id
                  })
                  setScreen('run')
                }}
              />
            )}
            {screen === 'archive' && <SpeciesArchive archive={archive} onEvolve={evolveFromSpecies} />}
          </motion.section>
        </AnimatePresence>
      </div>
    </main>
  )
}

export default App
