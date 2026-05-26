import { environments, difficulties } from './data'

const eventPool = [
  {
    title: 'สารอาหารเพิ่มสูง',
    description: 'สารเคมีที่อุดมสมบูรณ์ทำให้แหล่งพลังงานขยายตัว',
    base: 18,
    need: 'energy'
  },
  {
    title: 'แรงกดดันจากผู้ล่า',
    description: 'จุลชีพคู่แข่งเริ่มกินเซลล์ที่อ่อนแอกว่า',
    base: -22,
    need: 'defense'
  },
  {
    title: 'อุณหภูมิเปลี่ยนฉับพลัน',
    description: 'ความร้อนและความเย็นที่แกว่งเร็วทดสอบความเสถียรของเยื่อหุ้ม',
    base: -18,
    need: 'heatResistance'
  },
  {
    title: 'ออกซิเจนพุ่งสูง',
    description: 'สารประกอบออกซิเจนที่ว่องไวรั่วเข้าสู่ถิ่นอาศัย',
    base: -16,
    need: 'oxygenTolerance'
  },
  {
    title: 'ถิ่นอาศัยเคลื่อนตัว',
    description: 'กระแสน้ำและเคมีผลักประชากรไปสู่ช่องว่างทางนิเวศใหม่',
    base: -10,
    need: 'mobility'
  },
  {
    title: 'ก้าวกระโดดทางพันธุกรรม',
    description: 'ความผิดพลาดในการจำลองตัวสร้างเส้นทางเมตาบอลิซึมใหม่ที่มีประโยชน์',
    base: 13,
    need: 'mutationRate'
  },
  {
    title: 'ที่หลบภัยสงบนิ่ง',
    description: 'พื้นที่ปลอดภัยช่วยให้ผู้รอดชีวิตที่เสถียรฟื้นจำนวนประชากร',
    base: 11,
    need: 'adaptability'
  },
  {
    title: 'การสืบพันธุ์ระเบิดตัว',
    description: 'การแบ่งตัวเร็วเปลี่ยนข้อได้เปรียบเล็กน้อยให้เป็นการขยายตัวครั้งใหญ่',
    base: 16,
    need: 'reproduction'
  }
]

const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

const createId = () => {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
  return `species-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

const formatYears = (year) => {
  if (year >= 1_000_000_000) return '1.0 พันล้านปี'
  if (year >= 1_000_000) return `${Math.round(year / 1_000_000)} ล้านปี`
  return `${year.toLocaleString()} ปี`
}

const weightedScore = (stats, environment) => {
  const pressureScore = Object.entries(environment.pressure).reduce(
    (sum, [stat, weight]) => sum + (stats[stat] || 0) * weight,
    0
  )
  const lightBonus = environment.light && stats.energy >= 6 ? 8 : 0
  const heatPenalty = environment.heat > 2 ? Math.max(0, environment.heat * 3 - stats.heatResistance * 2) : 0
  const oxygenPenalty = environment.oxygen > 0 ? Math.max(0, environment.oxygen * 4 - stats.oxygenTolerance * 2) : 0

  return (
    stats.energy * 3 +
    stats.defense * 3 +
    stats.mobility * 2 +
    stats.reproduction * 2.5 +
    stats.adaptability * 3 +
    pressureScore +
    lightBonus -
    heatPenalty -
    oxygenPenalty
  )
}

export function calculateSurvivalChance(stats, environmentId, difficultyId) {
  const environment = environments.find((item) => item.id === environmentId)
  const difficulty = difficulties.find((item) => item.id === difficultyId)
  const raw = 28 + weightedScore(stats, environment) + difficulty.bonus - environment.volatility * difficulty.risk * 8
  return Math.round(clamp(raw, 4, 96))
}

export function runSimulation({ speciesName, stats, traits, environmentId, timeRange, difficultyId }) {
  const environment = environments.find((item) => item.id === environmentId)
  const difficulty = difficulties.find((item) => item.id === difficultyId)
  const survivalChance = calculateSurvivalChance(stats, environmentId, difficultyId)
  const events = []
  let population = 100
  let evolved = false
  let mutated = false

  for (let index = 0; index < timeRange.eventCount; index += 1) {
    const template = eventPool[Math.floor(Math.random() * eventPool.length)]
    const year = Math.round(((index + 1) / timeRange.eventCount) * timeRange.years)
    const stat = stats[template.need] || 0
    const adaptation = stat * 4 + stats.adaptability * 1.8
    const mutationSwing = Math.round((Math.random() - 0.35) * stats.mutationRate * 5)
    const environmentalRisk = Math.round(environment.volatility * difficulty.risk * (8 + Math.random() * 14))
    const logicalEffect = template.base + adaptation + mutationSwing - (template.base < 0 ? environmentalRisk : environmentalRisk / 2)
    const populationChange = Math.round(clamp(logicalEffect, -48, 42))

    population = clamp(population + populationChange, 0, 220)
    if (template.need === 'mutationRate' && populationChange > 5) mutated = true
    if (stats.adaptability + stats.mutationRate > 10 && populationChange > 8) evolved = true

    events.push({
      year: formatYears(year),
      title: template.title,
      description: template.description,
      effect: populationChange >= 0 ? 'ปรับตัวได้ดีขึ้น' : 'สูญเสียจากการคัดเลือก',
      populationChange,
      population
    })

    if (population <= 0) break
  }

  const survived = population > 0 && Math.random() * 100 < survivalChance + (population - 90) * 0.12
  const canBecomeMulticellular =
    survived &&
    timeRange.years >= 500_000_000 &&
    stats.reproduction >= 6 &&
    stats.adaptability >= 5 &&
    survivalChance >= 62 &&
    population >= 95

  let outcome = 'รอดชีวิต'
  if (!survived || population <= 0) outcome = 'สูญพันธุ์'
  else if (canBecomeMulticellular) outcome = 'กลายเป็นหลายเซลล์'
  else if (evolved || stats.adaptability + stats.mutationRate >= 11) outcome = 'วิวัฒนาการ'
  else if (mutated || stats.mutationRate >= 5) outcome = 'กลายพันธุ์'

  if (outcome === 'สูญพันธุ์') population = 0

  return {
    id: createId(),
    speciesName,
    createdAt: new Date().toISOString(),
    traits,
    stats,
    environment,
    difficulty,
    timeRange,
    survivalChance,
    outcome,
    finalPopulation: population,
    events
  }
}
