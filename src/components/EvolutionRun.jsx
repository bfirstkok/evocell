import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { advancedTraits, baseStats, difficulties, environments, traits } from '../data'
import { calculateSurvivalChance } from '../simulation'
import StatsPanel from './StatsPanel'

const stageNames = [
  'เคมีก่อกำเนิด',
  'เซลล์แรกเริ่ม',
  'อาณานิคมเซลล์',
  'หลายเซลล์',
  'สัตว์น้ำยุคแรก',
  'สัตว์บกยุคแรก',
  'สัตว์บกปรับตัว',
  'นักล่าบกยุคแรก',
  'สิ่งมีชีวิตฉลาดยุคแรก'
]

const postLandTraits = [
  {
    id: 'dry-skin',
    name: 'ผิวทนแห้ง',
    cost: 6,
    summary: '+ทนความร้อน +การป้องกัน',
    unlockStage: 6,
    stats: { heatResistance: 3, defense: 2 },
    image: '/assets/ui/life-land-animal.jpg'
  },
  {
    id: 'strong-jaw',
    name: 'กรามแข็งแรง',
    cost: 6,
    summary: '+พลังงาน +การป้องกัน',
    unlockStage: 6,
    stats: { energy: 2, defense: 2 },
    image: '/assets/ui/creature-land-predator.jpg'
  },
  {
    id: 'keen-senses',
    name: 'ประสาทสัมผัสไว',
    cost: 7,
    summary: '+การปรับตัว +การเคลื่อนที่',
    unlockStage: 7,
    stats: { adaptability: 3, mobility: 2 },
    image: '/assets/ui/creature-land-predator.jpg'
  },
  {
    id: 'social-pack',
    name: 'พฤติกรรมรวมฝูง',
    cost: 8,
    summary: '+การปรับตัว +การสืบพันธุ์',
    unlockStage: 7,
    stats: { adaptability: 3, reproduction: 2 },
    image: '/assets/ui/life-cell-colony.jpg'
  },
  {
    id: 'proto-intelligence',
    name: 'สติปัญญาแรกเริ่ม',
    cost: 10,
    summary: '+การปรับตัวสูง +เอาตัวรอด',
    unlockStage: 8,
    stats: { adaptability: 5, defense: 1, mobility: 1 },
    image: '/assets/ui/outcome-evolved.jpg'
  }
]

const bodyParts = [
  {
    id: 'cilia',
    name: 'ขนเซลล์',
    cost: 3,
    unlockStage: 1,
    description: 'ช่วยเคลื่อนที่ในน้ำระดับจุลชีพ',
    stats: { mobility: 1, adaptability: 1 }
  },
  {
    id: 'adhesive-cells',
    name: 'เซลล์ยึดเกาะ',
    cost: 4,
    unlockStage: 2,
    description: 'ทำให้อยู่เป็นอาณานิคมและแบ่งหน้าที่ได้ดีขึ้น',
    stats: { defense: 1, adaptability: 2 },
    stageBoost: 1
  },
  {
    id: 'soft-tissue',
    name: 'เนื้อเยื่ออ่อน',
    cost: 5,
    unlockStage: 3,
    description: 'เปิดทางสู่ร่างกายหลายเซลล์',
    stats: { reproduction: 1, adaptability: 2 },
    stageBoost: 1
  },
  {
    id: 'gills-part',
    name: 'เหงือก',
    cost: 6,
    unlockStage: 4,
    description: 'หายใจในน้ำได้มีประสิทธิภาพขึ้น',
    stats: { oxygenTolerance: 2, energy: 2 }
  },
  {
    id: 'fins-part',
    name: 'ครีบ',
    cost: 6,
    unlockStage: 4,
    description: 'ว่ายน้ำเร็วขึ้น หลบผู้ล่าและล่าอาหารได้ดีขึ้น',
    stats: { mobility: 3, energy: 1 },
    stageBoost: 1
  },
  {
    id: 'proto-lung-part',
    name: 'ปอดแรกเริ่ม',
    cost: 7,
    unlockStage: 5,
    description: 'เริ่มเอาตัวรอดบนบกได้นานขึ้น',
    stats: { oxygenTolerance: 3, adaptability: 1 },
    stageBoost: 1
  },
  {
    id: 'legs-part',
    name: 'ขา',
    cost: 8,
    unlockStage: 5,
    description: 'เดินบนโคลนและพื้นดินได้ เป็นก้าวสำคัญแบบ Spore',
    stats: { mobility: 3, heatResistance: 1 },
    stageBoost: 1
  },
  {
    id: 'jaw-part',
    name: 'กราม',
    cost: 8,
    unlockStage: 6,
    description: 'เปลี่ยนจากกินง่าย ๆ เป็นล่าและต่อสู้ได้',
    stats: { energy: 2, defense: 2 }
  },
  {
    id: 'eyes-part',
    name: 'ดวงตา',
    cost: 9,
    unlockStage: 6,
    description: 'มองเห็นภัยและอาหาร เพิ่มความฉลาดเชิงพฤติกรรม',
    stats: { adaptability: 3, mobility: 1 },
    stageBoost: 1
  },
  {
    id: 'brain-part',
    name: 'สมองใหญ่ขึ้น',
    cost: 10,
    unlockStage: 7,
    description: 'เริ่มเรียนรู้ วางแผน และอยู่เป็นฝูงได้ดี',
    stats: { adaptability: 5 },
    stageBoost: 1
  }
]

const challengePool = [
  {
    id: 'nutrient-loss',
    title: 'สารอาหารลดลง',
    description: 'แหล่งพลังงานเดิมเริ่มหายไป ประชากรต้องหาเส้นทางใหม่ในการอยู่รอด',
    image: '/assets/ui/creature-competitor-colony.jpg',
    choices: [
      { label: 'ปรับเมตาบอลิซึม', detail: '+พลังงาน +การปรับตัว', stats: { energy: 1, adaptability: 1 }, population: 8, dna: 2 },
      { label: 'สืบพันธุ์ให้เร็วขึ้น', detail: '+การสืบพันธุ์ +เสี่ยงกลายพันธุ์', stats: { reproduction: 1, mutationRate: 1 }, population: 12, dna: 1 },
      { label: 'ลดกิจกรรมเพื่อประหยัดพลังงาน', detail: '+การป้องกัน -การเคลื่อนที่', stats: { defense: 1, mobility: -1 }, population: -4, dna: 2 }
    ]
  },
  {
    id: 'microbe-predator',
    title: 'ผู้ล่าจุลชีพปรากฏตัว',
    description: 'สิ่งมีชีวิตอื่นเริ่มใช้เซลล์ของคุณเป็นอาหาร การป้องกันและการเคลื่อนที่สำคัญขึ้น',
    image: '/assets/ui/creature-microbe-predator.jpg',
    choices: [
      { label: 'สร้างผนังเซลล์แข็งแรง', detail: '+การป้องกัน -พลังงาน', stats: { defense: 2, energy: -1 }, population: 2, dna: 2 },
      { label: 'หนีด้วยการเคลื่อนที่เร็ว', detail: '+การเคลื่อนที่', stats: { mobility: 2 }, population: 6, dna: 2 },
      { label: 'รวมกลุ่มเป็นอาณานิคม', detail: '+การปรับตัว +การป้องกัน', stats: { adaptability: 1, defense: 1 }, population: 10, dna: 2, stageBoost: 1 }
    ]
  },
  {
    id: 'complex-body',
    title: 'โอกาสสู่ร่างกายซับซ้อน',
    description: 'เซลล์บางกลุ่มเริ่มแบ่งหน้าที่กัน ทำให้เกิดโครงสร้างที่ใหญ่และทนทานขึ้น',
    image: '/assets/ui/life-multicellular.jpg',
    choices: [
      { label: 'เชี่ยวชาญการทำงานร่วมกัน', detail: '+หลายเซลล์ +การปรับตัว', stats: { adaptability: 2, defense: 1 }, population: 8, dna: 3, stageBoost: 2 },
      { label: 'เน้นว่ายน้ำและหาอาหาร', detail: '+การเคลื่อนที่ +พลังงาน', stats: { mobility: 2, energy: 1 }, population: 10, dna: 2, stageBoost: 1 },
      { label: 'สร้างเนื้อเยื่อป้องกัน', detail: '+การป้องกัน +ทนออกซิเจน', stats: { defense: 2, oxygenTolerance: 1 }, population: 5, dna: 2 }
    ]
  },
  {
    id: 'shoreline',
    title: 'ขึ้นสู่ชายฝั่ง',
    description: 'น้ำตื้นและโคลนชายฝั่งเปิดทางให้สิ่งมีชีวิตบางกลุ่มเริ่มออกจากน้ำชั่วคราว',
    image: '/assets/ui/life-land-animal.jpg',
    choices: [
      { label: 'พัฒนาปอดดึกดำบรรพ์', detail: '+ทนออกซิเจน +การปรับตัว', stats: { oxygenTolerance: 2, adaptability: 1 }, population: 4, dna: 3, stageBoost: 1 },
      { label: 'ใช้ครีบพยุงตัวบนโคลน', detail: '+การเคลื่อนที่ +ทนความร้อน', stats: { mobility: 2, heatResistance: 1 }, population: 2, dna: 3, stageBoost: 1 },
      { label: 'อยู่ใกล้น้ำต่อไป', detail: '+การป้องกัน แต่ขึ้นบกช้าลง', stats: { defense: 2 }, population: 8, dna: 2 }
    ]
  },
  {
    id: 'dry-land',
    title: 'โลกบนบกแห้งแล้ง',
    description: 'หลังขึ้นฝั่ง รังสี ความแห้ง และอุณหภูมิแปรปรวนกลายเป็นแรงคัดเลือกหลัก',
    image: '/assets/ui/creature-land-predator.jpg',
    minStage: 5,
    choices: [
      { label: 'สร้างผิวทนแห้ง', detail: '+ทนความร้อน +การป้องกัน', stats: { heatResistance: 2, defense: 1 }, population: 5, dna: 3, stageBoost: 1 },
      { label: 'ขุดหลบในดินชื้น', detail: '+การปรับตัว -การเคลื่อนที่', stats: { adaptability: 2, mobility: -1 }, population: 7, dna: 2 },
      { label: 'ออกหากินกลางคืน', detail: '+การปรับตัว +การเคลื่อนที่', stats: { adaptability: 1, mobility: 1 }, population: 3, dna: 3 }
    ]
  },
  {
    id: 'land-competition',
    title: 'การแข่งขันบนบก',
    description: 'สัตว์บกกลุ่มอื่นเริ่มแย่งอาหารและพื้นที่ สายพันธุ์ต้องเลือกว่าจะล่า หนี หรืออยู่รวมกัน',
    image: '/assets/ui/creature-land-predator.jpg',
    minStage: 6,
    choices: [
      { label: 'พัฒนากรามและเขี้ยว', detail: '+พลังงาน +การป้องกัน', stats: { energy: 2, defense: 1 }, population: 6, dna: 3, stageBoost: 1 },
      { label: 'วิ่งเร็วขึ้น', detail: '+การเคลื่อนที่สูง', stats: { mobility: 3 }, population: 5, dna: 3 },
      { label: 'อยู่เป็นฝูง', detail: '+การปรับตัว +สืบพันธุ์', stats: { adaptability: 2, reproduction: 1 }, population: 10, dna: 3, stageBoost: 1 }
    ]
  },
  {
    id: 'acid-rain',
    title: 'ฝนกรดจากชั้นบรรยากาศ',
    description: 'สารเคมีจากอากาศละลายลงน้ำ ทำให้เยื่อหุ้มและระบบซ่อมแซมถูกทดสอบ',
    image: '/assets/ui/env-volcanic-coast.jpg',
    choices: [
      { label: 'หนาเยื่อหุ้มเซลล์', detail: '+การป้องกัน -พลังงาน', stats: { defense: 2, energy: -1 }, population: 3, dna: 2 },
      { label: 'เร่งซ่อมแซมโมเลกุล', detail: '+การปรับตัว +ทนความร้อน', stats: { adaptability: 2, heatResistance: 1 }, population: 5, dna: 2 },
      { label: 'อพยพตามกระแสน้ำ', detail: '+การเคลื่อนที่', stats: { mobility: 2 }, population: 1, dna: 3 }
    ]
  },
  {
    id: 'light-window',
    title: 'แสงเปิดช่องพลังงานใหม่',
    description: 'แสงผ่านลงมาถึงผิวน้ำมากขึ้น สายพันธุ์ที่เก็บพลังงานได้ดีจะโตเร็ว',
    image: '/assets/ui/env-shallow-pond.jpg',
    choices: [
      { label: 'พัฒนาเม็ดสีรับแสง', detail: '+พลังงาน +การปรับตัว', stats: { energy: 2, adaptability: 1 }, population: 10, dna: 2 },
      { label: 'หลบแสงแรงในตะกอน', detail: '+การป้องกัน +ทนความร้อน', stats: { defense: 1, heatResistance: 1 }, population: 4, dna: 2 },
      { label: 'แบ่งตัวช่วงกลางวัน', detail: '+การสืบพันธุ์ +อัตรากลายพันธุ์', stats: { reproduction: 2, mutationRate: 1 }, population: 8, dna: 1 }
    ]
  },
  {
    id: 'viral-wave',
    title: 'คลื่นไวรัสจุลชีพ',
    description: 'ไวรัสเริ่มโจมตีเซลล์ที่เหมือนกันมากเกินไป ความหลากหลายจึงมีค่า',
    image: '/assets/ui/outcome-mutated.jpg',
    choices: [
      { label: 'เพิ่มความหลากหลาย', detail: '+อัตรากลายพันธุ์ +การปรับตัว', stats: { mutationRate: 2, adaptability: 1 }, population: 2, dna: 3 },
      { label: 'สร้างสารต้านไวรัส', detail: '+การป้องกัน', stats: { defense: 3 }, population: 6, dna: 2 },
      { label: 'ลดการรวมกลุ่มชั่วคราว', detail: '+การเคลื่อนที่ -การสืบพันธุ์', stats: { mobility: 2, reproduction: -1 }, population: -2, dna: 3 }
    ]
  },
  {
    id: 'intelligence',
    title: 'สัญญาณของสติปัญญา',
    description: 'การจำเส้นทาง จดจำภัย และร่วมมือกันเริ่มสร้างข้อได้เปรียบเหนือพละกำลังเพียงอย่างเดียว',
    image: '/assets/ui/outcome-evolved.jpg',
    minStage: 7,
    choices: [
      { label: 'พัฒนาการเรียนรู้', detail: '+การปรับตัวสูง', stats: { adaptability: 4 }, population: 6, dna: 4, stageBoost: 1 },
      { label: 'สื่อสารในฝูง', detail: '+การสืบพันธุ์ +การป้องกัน', stats: { reproduction: 2, defense: 1 }, population: 8, dna: 4, stageBoost: 1 },
      { label: 'ใช้สิ่งแวดล้อมเป็นเครื่องมือ', detail: '+พลังงาน +การปรับตัว', stats: { energy: 2, adaptability: 2 }, population: 4, dna: 5, stageBoost: 1 }
    ]
  }
]

const clamp = (value, min, max) => Math.max(min, Math.min(max, value))
const allTraits = [...traits, ...advancedTraits, ...postLandTraits]

const statLabels = {
  energy: 'พลังงาน',
  defense: 'การป้องกัน',
  mobility: 'การเคลื่อนที่',
  reproduction: 'การสืบพันธุ์',
  adaptability: 'การปรับตัว',
  mutationRate: 'อัตรากลายพันธุ์',
  oxygenTolerance: 'ทนออกซิเจน',
  heatResistance: 'ทนความร้อน'
}

const formatStatChanges = (stats) =>
  Object.entries(stats)
    .map(([key, value]) => `${value > 0 ? '+' : ''}${value} ${statLabels[key] || key}`)
    .join(', ')

const mutationCatalog = [
  {
    id: 'efficient-metabolism',
    name: 'Efficient metabolism',
    description: 'Cells waste less energy while dividing.',
    stats: { energy: 1, reproduction: 1 },
    population: 6
  },
  {
    id: 'stress-proteins',
    name: 'Stress proteins',
    description: 'A protective protein fold helps the species survive harsh swings.',
    stats: { adaptability: 1, heatResistance: 1 },
    population: 4
  },
  {
    id: 'thin-wall-drift',
    name: 'Thin wall drift',
    description: 'A faster cell wall saves energy but makes the species easier to damage.',
    stats: { energy: 1, defense: -1 },
    population: -3
  },
  {
    id: 'oxygen-enzyme',
    name: 'Oxygen enzyme',
    description: 'A new enzyme reduces oxygen stress in unstable water.',
    stats: { oxygenTolerance: 2 },
    population: 5
  },
  {
    id: 'signal-chemistry',
    name: 'Signal chemistry',
    description: 'Cells coordinate better and begin acting like a loose colony.',
    stats: { adaptability: 2 },
    population: 7,
    stageBoost: 1
  }
]

const environmentalIncidents = [
  {
    id: 'nutrient-bloom',
    title: 'Nutrient bloom',
    description: 'Extra minerals flood the habitat for one short evolutionary window.',
    population: 10,
    stat: 'energy'
  },
  {
    id: 'predator-surge',
    title: 'Predator surge',
    description: 'A competing lineage starts hunting weaker cells.',
    population: -14,
    stat: 'defense'
  },
  {
    id: 'temperature-shock',
    title: 'Temperature shock',
    description: 'Heat and cold swing quickly enough to test membrane stability.',
    population: -12,
    stat: 'heatResistance'
  },
  {
    id: 'oxygen-pulse',
    title: 'Oxygen pulse',
    description: 'Reactive oxygen rises and rewards tolerant chemistry.',
    population: -10,
    stat: 'oxygenTolerance'
  },
  {
    id: 'current-shift',
    title: 'Current shift',
    description: 'Moving water opens a new niche for mobile species.',
    population: -8,
    stat: 'mobility'
  },
  {
    id: 'mineral-crash',
    title: 'Mineral crash',
    description: 'Useful chemicals drop suddenly and only efficient cells keep dividing.',
    population: -11,
    stat: 'energy'
  },
  {
    id: 'shelter-pocket',
    title: 'Shelter pocket',
    description: 'A calm pocket of habitat lets stable colonies rebuild population.',
    population: 8,
    stat: 'adaptability'
  },
  {
    id: 'membrane-toxin',
    title: 'Membrane toxin',
    description: 'New toxins attack weak membranes and reward defensive chemistry.',
    population: -13,
    stat: 'defense'
  },
  {
    id: 'warm-current',
    title: 'Warm current',
    description: 'A warm current changes the habitat faster than slow lineages can follow.',
    population: -9,
    stat: 'heatResistance'
  }
]

const createId = () => {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
  return `species-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

const mergeStats = (traitIds, bonusStats) => {
  const stats = { ...baseStats, ...bonusStats }
  traitIds.forEach((traitId) => {
    const trait = allTraits.find((item) => item.id === traitId)
    Object.entries(trait?.stats || {}).forEach(([key, value]) => {
      stats[key] = Math.max(0, (stats[key] || 0) + value)
    })
  })
  return stats
}

const pickOutcome = (population, stageIndex, survivalChance) => {
  if (population <= 0 || survivalChance < 18) return 'สูญพันธุ์'
  if (stageIndex >= 8) return 'สิ่งมีชีวิตฉลาดยุคแรก'
  if (stageIndex >= 7) return 'นักล่าบกยุคแรก'
  if (stageIndex >= 6) return 'สัตว์บกปรับตัว'
  if (stageIndex >= 5) return 'สัตว์บกยุคแรก'
  if (stageIndex >= 4) return 'สัตว์น้ำยุคแรก'
  if (stageIndex >= 3) return 'กลายเป็นหลายเซลล์'
  if (stageIndex >= 2) return 'วิวัฒนาการ'
  return 'รอดชีวิต'
}

const stageFromLifeStage = (lifeStage) => {
  const index = stageNames.indexOf(lifeStage)
  return index >= 1 ? index : 1
}

function EvolutionRun({ speciesName, initialTraitIds, initialCellModel = 'core', initialLifeStage, initialBodyParts = [], setup, onFinish, onBack }) {
  const environment = environments.find((item) => item.id === setup.environmentId)
  const difficulty = difficulties.find((item) => item.id === setup.difficultyId)
  const totalSteps = Math.max(6, Math.min(12, setup.timeRange.eventCount + 2))
  const [step, setStep] = useState(0)
  const [traitIds, setTraitIds] = useState(initialTraitIds)
  const [bonusStats, setBonusStats] = useState({})
  const [dnaPoints, setDnaPoints] = useState(3)
  const [population, setPopulation] = useState(110)
  const [stageIndex, setStageIndex] = useState(stageFromLifeStage(initialLifeStage))
  const [cellModel, setCellModel] = useState(initialCellModel)
  const [ownedBodyParts, setOwnedBodyParts] = useState(initialBodyParts)
  const [usedChallengeIds, setUsedChallengeIds] = useState([])
  const [usedIncidentIds, setUsedIncidentIds] = useState([])
  const [usedMutationIds, setUsedMutationIds] = useState([])
  const [timeline, setTimeline] = useState([])
  const [mutations, setMutations] = useState([])

  const stats = useMemo(() => mergeStats(traitIds, bonusStats), [traitIds, bonusStats])
  const survivalChance = calculateSurvivalChance(stats, setup.environmentId, setup.difficultyId)
  const eligibleChallenges = challengePool.filter((item) => !item.minStage || stageIndex >= item.minStage)
  const freshChallenges = eligibleChallenges.filter((item) => !usedChallengeIds.includes(item.id))
  const challenge = (freshChallenges.length > 0 ? freshChallenges : eligibleChallenges)[step % (freshChallenges.length || eligibleChallenges.length)]
  const freshIncidents = environmentalIncidents.filter((item) => !usedIncidentIds.includes(item.id))
  const incidentPool = freshIncidents.length > 0 ? freshIncidents : environmentalIncidents
  const incident = incidentPool[(step + stageIndex + traitIds.length) % incidentPool.length]
  const year = Math.round(((step + 1) / totalSteps) * setup.timeRange.years)
  const availableTraits = allTraits.filter((trait) => !traitIds.includes(trait.id) && (!trait.unlockStage || trait.unlockStage <= stageIndex))
  const lockedTraits = allTraits.filter((trait) => !traitIds.includes(trait.id) && trait.unlockStage && trait.unlockStage > stageIndex)
  const availableBodyParts = bodyParts.filter((part) => !ownedBodyParts.some((owned) => owned.id === part.id) && part.unlockStage <= stageIndex)
  const lockedBodyParts = bodyParts.filter((part) => !ownedBodyParts.some((owned) => owned.id === part.id) && part.unlockStage > stageIndex)

  const formatYear = (value) => {
    if (value >= 1_000_000_000) return '1 พันล้านปี'
    return `${Math.max(1, Math.round(value / 1_000_000))} ล้านปี`
  }

  const applyChoice = (choice) => {
    const pressure = Math.round(environment.volatility * difficulty.risk * (6 + Math.random() * 10))
    const statSupport = Math.round((stats.adaptability + stats.defense + stats.energy + stats.mobility) / 4)
    const incidentSupport = Math.round((stats[incident.stat] || 0) * 2.4)
    const incidentChange = Math.round(clamp(incident.population + incidentSupport - pressure / 2, -28, 24))
    const mutationChance = clamp(18 + stats.mutationRate * 7 + stats.adaptability * 2 - difficulty.risk * 6, 8, 78)
    const mutationHit = Math.random() * 100 < mutationChance
    const freshMutations = mutationCatalog.filter((item) => !usedMutationIds.includes(item.id))
    const mutationPool = freshMutations.length > 0 ? freshMutations : mutationCatalog
    const mutation = mutationHit ? mutationPool[(step + stats.mutationRate + traitIds.length) % mutationPool.length] : null
    const mutationPopulation = mutation?.population || 0
    const populationChange = Math.round(clamp(choice.population + statSupport - pressure + incidentChange + mutationPopulation, -54, 50))
    const nextPopulation = clamp(population + populationChange, 0, 280)
    const nextBonusStats = { ...bonusStats }

    Object.entries(choice.stats).forEach(([key, value]) => {
      nextBonusStats[key] = Math.max(0, (nextBonusStats[key] || 0) + value)
    })

    if (mutation) {
      Object.entries(mutation.stats).forEach(([key, value]) => {
        nextBonusStats[key] = Math.max(0, (nextBonusStats[key] || 0) + value)
      })
    }

    const complexityGain =
      (choice.stageBoost || 0) +
      (mutation?.stageBoost || 0) +
      (stats.adaptability >= 8 ? 1 : 0) +
      (stats.mobility >= 8 && stageIndex >= 4 ? 1 : 0) +
      (stats.energy >= 9 && stageIndex >= 6 ? 1 : 0)

    const nextStage = clamp(stageIndex + complexityGain, 1, stageNames.length - 1)
    const nextMutations = mutation
      ? [
          ...mutations,
          {
            ...mutation,
            year: formatYear(year),
            populationChange: mutationPopulation
          }
        ]
      : mutations
    const nextTimeline = [
      ...timeline,
      {
        year: formatYear(year),
        title: challenge.title,
        description: `${challenge.description} คุณเลือก "${choice.label}"`,
        effect: choice.detail,
        choiceLabel: choice.label,
        populationChange,
        population: nextPopulation,
        stage: stageNames[nextStage],
        incidentChange,
        incident,
        mutationPopulation,
        mutation
      }
    ]

    setBonusStats(nextBonusStats)
    setPopulation(nextPopulation)
    setDnaPoints((current) => current + choice.dna + (populationChange > 0 ? 1 : 0))
    setStageIndex(nextStage)
    setMutations(nextMutations)
    setUsedIncidentIds((current) => {
      const next = [...current, incident.id]
      return next.length >= environmentalIncidents.length ? [] : next
    })
    if (mutation) {
      setUsedMutationIds((current) => {
        const next = [...current, mutation.id]
        return next.length >= mutationCatalog.length ? [] : next
      })
    }
    setUsedChallengeIds((current) => {
      const next = [...current, challenge.id]
      return next.length >= eligibleChallenges.length ? [] : next
    })
    setTimeline(nextTimeline)

    if (nextPopulation <= 0 || step + 1 >= totalSteps) {
      finishRun(nextTimeline, nextPopulation, nextStage, nextBonusStats, traitIds, nextMutations)
      return
    }

    setStep((current) => current + 1)
  }

  const buyTrait = (trait) => {
    if (dnaPoints < trait.cost || traitIds.includes(trait.id)) return
    setTraitIds((current) => [...current, trait.id])
    setDnaPoints((current) => current - trait.cost)
  }

  const buyBodyPart = (part) => {
    if (dnaPoints < part.cost || ownedBodyParts.some((owned) => owned.id === part.id)) return
    const nextBonusStats = { ...bonusStats }
    Object.entries(part.stats).forEach(([key, value]) => {
      nextBonusStats[key] = Math.max(0, (nextBonusStats[key] || 0) + value)
    })
    setBonusStats(nextBonusStats)
    setOwnedBodyParts((current) => [...current, part])
    setDnaPoints((current) => current - part.cost)
    if (part.stageBoost) setStageIndex((current) => clamp(current + part.stageBoost, 1, stageNames.length - 1))
  }

  const finishRun = (
    finalTimeline = timeline,
    finalPopulation = population,
    finalStage = stageIndex,
    finalBonus = bonusStats,
    finalTraits = traitIds,
    finalMutations = mutations
  ) => {
    const finalStats = mergeStats(finalTraits, finalBonus)
    const finalSurvival = calculateSurvivalChance(finalStats, setup.environmentId, setup.difficultyId)
    const outcome = pickOutcome(finalPopulation, finalStage, finalSurvival)
    const finalTraitObjects = finalTraits.map((id) => allTraits.find((trait) => trait.id === id)).filter(Boolean)

    onFinish(
      {
        id: createId(),
        speciesName,
        createdAt: new Date().toISOString(),
        traits: finalTraitObjects,
        stats: finalStats,
        environment,
        difficulty,
        timeRange: setup.timeRange,
        survivalChance: finalSurvival,
        outcome,
        lifeStage: stageNames[finalStage],
        cellModel,
        bodyParts: ownedBodyParts,
        mutations: finalMutations,
        finalPopulation: outcome === 'สูญพันธุ์' ? 0 : finalPopulation,
        events: finalTimeline
      },
      finalTraits,
      cellModel
    )
  }

  return (
    <div className="grid w-full gap-6 lg:grid-cols-[1fr_340px]">
      <section className="space-y-5">
        <div className="overflow-hidden rounded-lg border border-cyan-300/15 bg-slate-950/65">
          <div className="relative min-h-[300px]">
            <img src={challenge.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
            <div className="relative z-10 max-w-3xl p-6">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-biogreen">
                ยุคที่ {step + 1}/{totalSteps} · {formatYear(year)}
              </p>
              <h1 className="mt-3 text-4xl font-black text-white">{challenge.title}</h1>
              <p className="mt-3 max-w-2xl text-slate-300">{challenge.description}</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-md border border-cyan-300/15 bg-slate-950/55 p-3">
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">Goal</p>
                  <p className="mt-1 text-sm font-bold text-white">Keep population alive and push to the next life stage.</p>
                </div>
                <div className="rounded-md border border-cyan-300/15 bg-slate-950/55 p-3">
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">Spend DNA</p>
                  <p className="mt-1 text-sm font-bold text-white">Buy traits or body parts between events.</p>
                </div>
                <div className="rounded-md border border-cyan-300/15 bg-slate-950/55 p-3">
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">Watch pressure</p>
                  <p className="mt-1 text-sm font-bold text-white">Each event has one stat that counters it.</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-md bg-plasma/15 px-3 py-1 text-sm font-bold text-plasma">
                  ขั้นวิวัฒนาการ: {stageNames[stageIndex]}
                </span>
                <span className="rounded-md bg-biogreen/15 px-3 py-1 text-sm font-bold text-biogreen">
                  ประชากร {population}
                </span>
                <span className="rounded-md bg-white/10 px-3 py-1 text-sm font-bold text-cyan-100">
                  DNA {dnaPoints}
                </span>
              </div>
              <div className="mt-5 max-w-2xl rounded-lg border border-yellow-200/20 bg-yellow-200/10 p-4">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-yellow-100">Current event</p>
                <h2 className="mt-1 text-lg font-black text-white">{incident.title}</h2>
                <p className="mt-1 text-sm leading-6 text-slate-300">{incident.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-md bg-slate-950/50 px-2 py-1 text-xs font-bold text-yellow-50">
                    ใช้ {statLabels[incident.stat]} ต้านเหตุการณ์นี้
                  </span>
                  <span className={`rounded-md px-2 py-1 text-xs font-bold ${incident.population >= 0 ? 'bg-biogreen/15 text-biogreen' : 'bg-hazard/15 text-hazard'}`}>
                    แรงกดดันพื้นฐาน {incident.population >= 0 ? '+' : ''}{incident.population}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-3 p-4 md:grid-cols-3">
            {challenge.choices.map((choice) => (
              <motion.button
                key={choice.label}
                whileHover={{ y: -3 }}
                onClick={() => applyChoice(choice)}
                className="rounded-lg border border-cyan-300/15 bg-white/5 p-4 text-left transition hover:border-plasma hover:bg-plasma/10"
              >
                <h2 className="font-black text-white">{choice.label}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-300">{choice.detail}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className={`rounded-md px-2 py-1 text-xs font-black ${choice.population >= 0 ? 'bg-biogreen/15 text-biogreen' : 'bg-hazard/15 text-hazard'}`}>
                    ประชากร {choice.population >= 0 ? '+' : ''}{choice.population}
                  </span>
                  <span className="rounded-md bg-plasma/15 px-2 py-1 text-xs font-black text-plasma">DNA +{choice.dna}</span>
                  {choice.stageBoost ? (
                    <span className="rounded-md bg-cyan-300/15 px-2 py-1 text-xs font-black text-cyan-100">stage +{choice.stageBoost}</span>
                  ) : null}
                </div>
                <p className="mt-3 text-xs leading-5 text-slate-400">{formatStatChanges(choice.stats)}</p>
              </motion.button>
            ))}
          </div>
        </div>

        <section>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-sm font-black uppercase tracking-[0.2em] text-cyan-100">ปลดล็อก trait ระหว่างวิวัฒนาการ</h2>
            <span className="text-sm font-bold text-biogreen">DNA เหลือ {dnaPoints}</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {availableTraits.slice(0, 4).map((trait) => (
              <button
                key={trait.id}
                onClick={() => buyTrait(trait)}
                disabled={dnaPoints < trait.cost}
                className="overflow-hidden rounded-lg border border-cyan-300/15 bg-slate-950/60 text-left transition hover:border-plasma disabled:opacity-40"
              >
                <img src={trait.image || '/assets/ui/life-single-cell.jpg'} alt={trait.name} className="h-24 w-full object-cover" />
                <div className="p-3">
                  <p className="font-black text-white">{trait.name}</p>
                  <p className="mt-1 text-xs text-slate-300">{trait.summary}</p>
                  <p className="mt-2 text-xs font-black text-plasma">{trait.cost} DNA</p>
                </div>
              </button>
            ))}
          </div>
          {lockedTraits.length > 0 && (
            <div className="mt-3 rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">trait ขั้นสูงที่ยังล็อก</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {lockedTraits.slice(0, 8).map((trait) => (
                  <span key={trait.id} className="rounded-md border border-white/10 bg-slate-950/60 px-2 py-1 text-xs text-slate-300">
                    {trait.name} · ต้องถึง {stageNames[trait.unlockStage]}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="rounded-lg border border-cyan-300/15 bg-slate-950/60 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-sm font-black uppercase tracking-[0.2em] text-cyan-100">พัฒนาชิ้นส่วนร่างกาย</h2>
            <span className="text-sm font-bold text-biogreen">เหมือน Spore-lite</span>
          </div>
          {ownedBodyParts.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {ownedBodyParts.map((part) => (
                <span key={part.id} className="rounded-md border border-biogreen/30 bg-biogreen/10 px-2 py-1 text-xs font-bold text-biogreen">
                  {part.name}
                </span>
              ))}
            </div>
          )}
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {availableBodyParts.slice(0, 6).map((part) => (
              <button
                key={part.id}
                onClick={() => buyBodyPart(part)}
                disabled={dnaPoints < part.cost}
                className="rounded-lg border border-cyan-300/15 bg-white/5 p-3 text-left transition hover:border-plasma disabled:opacity-40"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-black text-white">{part.name}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-300">{part.description}</p>
                  </div>
                  <span className="rounded-md bg-plasma/15 px-2 py-1 text-xs font-black text-plasma">{part.cost}</span>
                </div>
              </button>
            ))}
          </div>
          {lockedBodyParts.length > 0 && (
            <p className="mt-3 text-xs text-slate-400">
              ล็อกอยู่: {lockedBodyParts.slice(0, 5).map((part) => `${part.name} (${stageNames[part.unlockStage]})`).join(', ')}
            </p>
          )}
        </section>

        <section className="rounded-lg border border-cyan-300/15 bg-slate-950/60 p-4">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-cyan-100">ผังวิวัฒนาการ</h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {stageNames.slice(1).map((stage, index) => {
              const realIndex = index + 1
              const active = realIndex <= stageIndex
              return (
                <div
                  key={stage}
                  className={`rounded-md border p-3 text-center text-xs font-bold ${
                    active ? 'border-biogreen bg-biogreen/15 text-biogreen' : 'border-white/10 bg-white/5 text-slate-400'
                  }`}
                >
                  {stage}
                </div>
              )
            })}
          </div>
        </section>
      </section>

      <aside className="space-y-4">
        <div className="rounded-lg border border-cyan-300/15 bg-slate-950/60 p-5">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">โอกาสรอดตอนนี้</p>
          <p className="mt-2 text-5xl font-black text-biogreen">{survivalChance}%</p>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-plasma to-biogreen" style={{ width: `${survivalChance}%` }} />
          </div>
        </div>
        <StatsPanel stats={stats} />
        <div className="rounded-lg border border-cyan-300/15 bg-slate-950/60 p-4">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-cyan-100">Mutation log</p>
          {mutations.length === 0 ? (
            <p className="mt-3 text-sm leading-6 text-slate-400">No stable mutation has fixed in the population yet.</p>
          ) : (
            <div className="mt-3 space-y-3">
              {mutations.slice(-4).map((mutation) => (
                <div key={`${mutation.id}-${mutation.year}`} className="rounded-md border border-plasma/20 bg-plasma/10 p-3">
                  <p className="text-xs font-bold text-plasma">{mutation.year}</p>
                  <p className="mt-1 font-black text-white">{mutation.name}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-300">{mutation.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={onBack} className="rounded-md border border-white/10 bg-white/5 px-4 py-3 font-bold text-slate-200">
            ย้อนกลับ
          </button>
          <button onClick={() => finishRun()} className="rounded-md bg-plasma px-4 py-3 font-black text-slate-950 shadow-glow">
            จบการจำลอง
          </button>
        </div>
      </aside>
    </div>
  )
}

export default EvolutionRun
