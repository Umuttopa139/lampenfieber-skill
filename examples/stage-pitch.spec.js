// Beispiel: Business-Pitch (Stil: stage – wie „Dortmund becomes the stage“)
module.exports = {
  theme: "stage",
  brand: { name: "K&P" },
  meta: { title: "Dortmund becomes the stage", author: "Umut Topaloglu", file: "Stage_Pitch" },
  slides: [
    { type: "title", headline: "Dortmund becomes the stage.", sub: "We turn a visit into a brand statement", presenters: "Umut / Leon / Levi" },
    { type: "split", title: "Organization of the Business Meeting", items: ["Strategic executive meeting", "Focus: long-term partnership", "Image marketing proposal", "Decision-oriented format"], highlight: 1 },
    { type: "split", title: "Invitation Strategy", imageSide: "right", items: ["Personalized executive invitation", "Clear objective and agenda", "Professional, value-driven positioning"] },
    { type: "timeline", title: "Visit Framework", steps: [["TbPlane", "Arrival", "11:45"], ["TbUsers", "Meeting", "12:00"], ["TbToolsKitchen2", "Dinner", "19:30"], ["TbBulb", "Strategy", "9:30"], ["TbFlag", "Decision", "12:30", true]] },
    { type: "stats", title: "Market Trends", stats: [{ value: "+8 %", num: 8, label: "Premium segment" }, { value: "5th", num: 5, label: "Generation" }, { value: "3", num: 3, label: "Proposals" }], proportional: false, foot: "Platzhalterzahlen – durch echte Werte ersetzen." },
    { type: "cards", title: "Three Proposals", cards: [["TbFlame", "Heritage Branding", "Campaign „Fifth Generation Legacy“."], ["TbGlass", "Premium Experience", "Exclusive tastings in key cities."], ["TbMovie", "Image Film", "Brand storytelling for digital channels."]] },
    { type: "statement", text: "Irish Roots. Global Reach.", sub: "Premium Brand." },
    { type: "end", lines: ["Distilled", "to its", "Essence."], side: "Thank you!" },
  ],
};
