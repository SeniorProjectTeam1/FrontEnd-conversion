
// src/ideation.js
/** @typedef {{tech:number,resources:number,timeline:number,price_rating:number,notes?:string}} Feasibility */
/** @typedef {{pain_point:string,target_users:string,competitors:string[],moat:string,risks:string[]}} Market */
/** @typedef {{title:string,elevator_pitch:string,innovation_level:'practical'|'balanced'|'radical',feasibility:Feasibility,market:Market,market_rating:number,mvp_scope:string[]}} Idea */

export const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
export const randInt = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;

export const defaultThresholds = {
  minTech: 6,
  minResources: 6,
  minTimelineSpeed: 6,
  maxPrice: 6,
  minMarket: 7
};

export class IdeationModel {
  constructor(opts = {}) {
    this.thresholds = { ...defaultThresholds, ...(opts.thresholds || {}) };
  }

  /** @param {string} title @param {{radical?:boolean}} [opt] @returns {Idea} */
  makeIdea(title, opt = {}) {
    const radical = !!opt.radical;
    const tech = clamp(randInt(5, 10) - (radical ? 1 : 0), 1, 10);
    const resources = randInt(5, 10);
    const timeline = randInt(5, 10);
    const price = randInt(3, 9) + (radical ? 1 : 0);
    const mBase = 6 + (radical ? 1 : 0) + (Math.random() > 0.5 ? 1 : 0);
    const market_rating = clamp(Math.round(mBase + (Math.random() > 0.7 ? 1 : 0)), 1, 10);

    return {
      title,
      elevator_pitch: radical
        ? "Bold concept that challenges current tools; higher risk, higher potential."
        : "Practical idea aimed at quick value with low risk.",
      innovation_level: radical ? "radical" : "balanced",
      feasibility: { tech, resources, timeline, price_rating: price, notes: "6–10 weeks, 2–3 devs." },
      market: {
        pain_point: "Students lack structured focus & task visibility across courses.",
        target_users: "College students; secondary: advisors/TAs",
        competitors: ["Notion","Todoist","Forest","Google Tasks"].slice(0, randInt(1,3)),
        moat: radical ? "Unique data/insights; step-change UX" : "Tight integrations & habit loops",
        risks: ["Crowded space","Retention post-semester","Data access"].slice(0, randInt(1,3))
      },
      market_rating,
      mvp_scope: ["Auth + profiles","Idea wizard","Scorecards","Export one-pager"]
    };
  }

  /** @param {number} innovation 0..100 */
  generate(innovation = 50) {
    const radical = innovation >= 66;
    const titles = [
      "Course Compass: syllabus-to-planner",
      "Focus Pods: Pomodoro + peer matcher",
      "Smart Office-Hours balancer",
      "IoT occupancy heatmap for labs",
      "Grade-to-Task checklist bridge",
      "Study Streaks: habit loops & rewards",
      "TA Queue: live triage & FAQs",
      "Auto-Flashcards from lecture PDFs",
      "Skill Map: tasks → competencies",
      "Group-Work Radar: teammate reliability"
    ];
    return { ideas: titles.map((t, i) => this.makeIdea(t, { radical: radical && i % 3 === 0 })) };
  }

  /** @param {Idea} idea @param {Partial<typeof defaultThresholds>} [override] */
  passes(idea, override = {}) {
    const t = { ...this.thresholds, ...override };
    const f = idea.feasibility;
    const okTech  = f.tech         >= t.minTech;
    const okRes   = f.resources    >= t.minResources;
    const okTime  = f.timeline     >= t.minTimelineSpeed;
    const okPrice = f.price_rating <= t.maxPrice;
    const okMkt   = idea.market_rating >= t.minMarket;
    return { okTech, okRes, okTime, okPrice, okMkt, all: okTech && okRes && okTime && okPrice && okMkt };
  }

  /** @param {{ideas:Idea[]}} results @param {Partial<typeof defaultThresholds>} [override] */
  filter(results, override = {}) {
    if (!results) return [];
    return results.ideas.filter(i => this.passes(i, override).all);
  }

  /** @param {Idea[]} ideas @param {{ timeline?: number, tech?: number, market?: number, price?: number }} weights */
  rank(ideas, weights = { timeline: 0.3, tech: 0.3, market: 0.3, price: 0.1 }) {
    const W = { timeline: 0.3, tech: 0.3, market: 0.3, price: 0.1, ...weights };
    const toScore = (it) => {
      const f = it.feasibility;
      const timeline = f.timeline / 10;
      const tech = f.tech / 10;
      const market = it.market_rating / 10;
      const price = 1 - (f.price_rating / 10);
      return 100 * (W.timeline * timeline + W.tech * tech + W.market * market + W.price * price);
    };
    return ideas
      .map(idea => ({ idea, score: Math.round(toScore(idea)) }))
      .sort((a, b) => b.score - a.score);
  }
}
