export const baseStats = {
  energy: 4,
  defense: 2,
  mobility: 2,
  reproduction: 3,
  adaptability: 2,
  mutationRate: 2,
  oxygenTolerance: 0,
  heatResistance: 0
}

export const traits = [
  {
    id: 'thick-membrane',
    name: 'เยื่อหุ้มหนา',
    cost: 2,
    summary: '+การป้องกัน, -พลังงาน',
    stats: { defense: 3, energy: -1 },
    hue: 'from-cyan-400 to-emerald-300',
    image: '/assets/ui/trait-thick-membrane.png'
  },
  {
    id: 'flagella',
    name: 'แฟลเจลลา',
    cost: 2,
    summary: '+การเคลื่อนที่, -การป้องกัน',
    stats: { mobility: 3, defense: -1 },
    hue: 'from-sky-400 to-cyan-300',
    image: '/assets/ui/trait-flagella.png'
  },
  {
    id: 'photosynthesis',
    name: 'สังเคราะห์แสง',
    cost: 3,
    summary: '+พลังงานในสภาพแวดล้อมที่มีแสง',
    stats: { energy: 3, adaptability: 1 },
    hue: 'from-lime-300 to-green-400',
    image: '/assets/ui/trait-photosynthesis.png'
  },
  {
    id: 'fast-reproduction',
    name: 'สืบพันธุ์เร็ว',
    cost: 2,
    summary: '+การสืบพันธุ์, +ความเสี่ยงกลายพันธุ์',
    stats: { reproduction: 3, mutationRate: 2 },
    hue: 'from-emerald-300 to-teal-300'
  },
  {
    id: 'dna-repair',
    name: 'ซ่อมแซม DNA',
    cost: 3,
    summary: '+การปรับตัว, -การสืบพันธุ์',
    stats: { adaptability: 4, reproduction: -1, mutationRate: -1 },
    hue: 'from-indigo-300 to-cyan-300',
    image: '/assets/ui/trait-dna-repair.png'
  },
  {
    id: 'toxin-defense',
    name: 'ต้านพิษ',
    cost: 2,
    summary: '+การป้องกัน, -พลังงาน',
    stats: { defense: 2, energy: -1, adaptability: 1 },
    hue: 'from-teal-300 to-green-300',
    image: '/assets/ui/trait-toxin-defense.png'
  },
  {
    id: 'heat-resistance',
    name: 'ทนความร้อน',
    cost: 2,
    summary: '+ความทนทานต่ออุณหภูมิ',
    stats: { heatResistance: 4, adaptability: 1 },
    hue: 'from-orange-300 to-cyan-300',
    image: '/assets/ui/trait-heat-resistance.png'
  },
  {
    id: 'oxygen-tolerance',
    name: 'ทนออกซิเจน',
    cost: 2,
    summary: '+ความทนทานต่อออกซิเจน',
    stats: { oxygenTolerance: 4, defense: 1 },
    hue: 'from-blue-300 to-emerald-300',
    image: '/assets/ui/trait-oxygen-tolerance.png'
  }
]

export const environments = [
  {
    id: 'warm-ocean',
    name: 'มหาสมุทรอุ่น',
    description: 'เคมีค่อนข้างเสถียร มีแสงแดด และผู้ล่าระดับปานกลาง',
    pressure: { energy: 2, mobility: 1, defense: 1 },
    light: true,
    heat: 1,
    oxygen: 0,
    volatility: 0.8,
    image: '/assets/ui/env-warm-ocean.jpg'
  },
  {
    id: 'deep-sea-vent',
    name: 'ปล่องน้ำร้อนใต้ทะเลลึก',
    description: 'แร่ธาตุสูง มีคลื่นความร้อนรุนแรง และไม่มีแสงแดด',
    pressure: { heatResistance: 3, defense: 1, adaptability: 1 },
    light: false,
    heat: 4,
    oxygen: 0,
    volatility: 1.25,
    image: '/assets/ui/env-deep-sea-vent.jpg'
  },
  {
    id: 'shallow-pond',
    name: 'บ่อน้ำตื้น',
    description: 'มีแสงและสารอาหาร แต่เสี่ยงต่อวัฏจักรแห้งแล้ง',
    pressure: { energy: 2, adaptability: 2, reproduction: 1 },
    light: true,
    heat: 2,
    oxygen: 1,
    volatility: 1.1,
    image: '/assets/ui/env-shallow-pond.jpg'
  },
  {
    id: 'frozen-ocean',
    name: 'มหาสมุทรเยือกแข็ง',
    description: 'พลังงานต่ำ เติบโตช้า แต่มีน้ำแข็งช่วยปกป้อง',
    pressure: { energy: 3, adaptability: 2, defense: 1 },
    light: false,
    heat: -2,
    oxygen: 0,
    volatility: 0.95,
    image: '/assets/ui/env-frozen-ocean.jpg'
  },
  {
    id: 'volcanic-coast',
    name: 'ชายฝั่งภูเขาไฟ',
    description: 'มีสารอาหารและแสงแดด แต่เผชิญแรงกระแทกจากภูเขาไฟ',
    pressure: { heatResistance: 2, defense: 2, adaptability: 2 },
    light: true,
    heat: 3,
    oxygen: 1,
    volatility: 1.45,
    image: '/assets/ui/env-volcanic-coast.jpg'
  }
]

export const advancedTraits = [
  {
    id: 'neural-net',
    name: 'ระบบประสาทพื้นฐาน',
    cost: 4,
    summary: '+การปรับตัว +การเคลื่อนที่',
    unlockStage: 3,
    stats: { adaptability: 2, mobility: 1 },
    image: '/assets/ui/outcome-evolved.jpg'
  },
  {
    id: 'muscle-fibers',
    name: 'เส้นใยกล้ามเนื้อ',
    cost: 4,
    summary: '+การเคลื่อนที่ +การป้องกัน',
    unlockStage: 3,
    stats: { mobility: 2, defense: 1 },
    image: '/assets/ui/outcome-mutated.jpg'
  },
  {
    id: 'hard-shell',
    name: 'เปลือกแข็ง',
    cost: 4,
    summary: '+การป้องกัน -พลังงาน',
    unlockStage: 3,
    stats: { defense: 3, energy: -1 },
    image: '/assets/ui/trait-thick-membrane.png'
  },
  {
    id: 'gills',
    name: 'เหงือกดึกดำบรรพ์',
    cost: 5,
    summary: '+พลังงาน +ทนออกซิเจน',
    unlockStage: 4,
    stats: { energy: 2, oxygenTolerance: 2 },
    image: '/assets/ui/outcome-evolved.jpg'
  },
  {
    id: 'fins',
    name: 'ครีบแรกเริ่ม',
    cost: 5,
    summary: '+การเคลื่อนที่ +การสืบพันธุ์',
    unlockStage: 4,
    stats: { mobility: 3, reproduction: 1 },
    image: '/assets/ui/trait-flagella.png'
  },
  {
    id: 'proto-lungs',
    name: 'ปอดดึกดำบรรพ์',
    cost: 6,
    summary: '+ทนออกซิเจน +การปรับตัว',
    unlockStage: 5,
    stats: { oxygenTolerance: 3, adaptability: 2 },
    image: '/assets/ui/outcome-multicellular.jpg'
  },
  {
    id: 'proto-legs',
    name: 'ขาแรกเริ่ม',
    cost: 6,
    summary: '+การเคลื่อนที่ +ทนความร้อน',
    unlockStage: 5,
    stats: { mobility: 3, heatResistance: 2 },
    image: '/assets/ui/outcome-multicellular.jpg'
  }
]

export const cellModels = [
  {
    id: 'core',
    name: 'แกนเรืองแสง',
    description: 'สมดุล เหมาะกับการเริ่มต้น',
    className: 'rounded-full'
  },
  {
    id: 'spike',
    name: 'เซลล์หนาม',
    description: 'ดูแข็งแรงและเน้นป้องกัน',
    className: 'rounded-[38%_62%_45%_55%]'
  },
  {
    id: 'runner',
    name: 'นักว่ายน้ำ',
    description: 'รูปร่างยาว เหมาะกับสายเคลื่อนที่',
    className: 'rounded-[55%_45%_55%_45%] scale-x-125'
  },
  {
    id: 'colony',
    name: 'อาณานิคม',
    description: 'หลายก้อนเซลล์รวมตัวกัน',
    className: 'rounded-[45%_55%_42%_58%]'
  }
]

export const timeRanges = [
  { id: 1, label: '1 ล้านปี', years: 1_000_000, eventCount: 5 },
  { id: 10, label: '10 ล้านปี', years: 10_000_000, eventCount: 6 },
  { id: 100, label: '100 ล้านปี', years: 100_000_000, eventCount: 7 },
  { id: 500, label: '500 ล้านปี', years: 500_000_000, eventCount: 9 },
  { id: 1000, label: '1 พันล้านปี', years: 1_000_000_000, eventCount: 10 }
]

export const difficulties = [
  { id: 'calm', name: 'สงบ', risk: 0.75, bonus: 9 },
  { id: 'normal', name: 'ปกติ', risk: 1, bonus: 0 },
  { id: 'harsh', name: 'โหดร้าย', risk: 1.35, bonus: -10 },
  { id: 'catastrophic', name: 'ภัยพิบัติ', risk: 1.8, bonus: -22 }
]
