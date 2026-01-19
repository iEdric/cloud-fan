const STATIC_AI_TIPS = [
  "心中有风，处处清凉。",
  "心静自然凉。",
  "意念制冷中，请配合脑补。",
  "望梅止渴，看扇止热。",
  "正在虚拟北极环境中...",
  "每一转都是精神的慰藉。",
  "拒绝空调病，从意念开始。",
  "您的心理温度已下降 0.5 度。",
  "想象自己在雪山之巅。",
  "心如止水，波澜不惊。",
  "月光如水，清凉入骨。",
  "竹林清风，拂面而来。",
  "云端漫步，四季如春。",
  "禅定一刻，万物皆空。",
  "星辰大海，宇宙清凉。"
];

export async function fetchPsychologicalCoolingTip() {
  const randomIndex = Math.floor(Math.random() * STATIC_AI_TIPS.length);
  return STATIC_AI_TIPS[randomIndex];
}