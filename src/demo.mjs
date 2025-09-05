// demo.mjs
import { IdeationModel } from './ideation.mjs';
console.log('Running demo.mjs...');


const model = new IdeationModel({
  topic: "Campus productivity for engineering students",
  category: "EdTech",
  thresholds: { minTech: 6, minResources: 6, minTimelineSpeed: 6, maxPrice: 6, minMarket: 7 }
});

const { ideas } = model.generate(70);          // innovation slider 0..100
const filtered = model.filter({ ideas });      // apply your sliders
const ranked = model.rank(filtered);           // compute score & sort

console.log(`Matching ideas: ${filtered.length}/10\n`);
ranked.slice(0, 3).forEach(({ idea, score }, i) => {
  console.log(`${i + 1}. ${idea.title} — ${score}/100`);
  console.log(`   ${idea.elevator_pitch}\n`);
});
