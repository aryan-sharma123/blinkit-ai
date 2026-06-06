import { useState, useEffect } from "react";

// ─────────────────────────────────────────────
// CONFIG — Replace keys for Vercel deployment
// ─────────────────────────────────────────────
const CLAUDE_API_KEY = "YOUR_CLAUDE_API_KEY";   // console.anthropic.com
const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY";   // aistudio.google.com
const USE_ARTIFACT_MODE = true; // Set false when deploying to Vercel

// ─────────────────────────────────────────────
// MOCK PRODUCT CATALOG (40 items)
// ─────────────────────────────────────────────
const CATALOG = [
  { id: "chicken-500g",      name: "Fresh Chicken",       price: 180, unit: "500g",    cat: "Protein",     emoji: "🍗" },
  { id: "eggs-6",            name: "Farm Eggs",            price: 65,  unit: "6 pcs",  cat: "Protein",     emoji: "🥚" },
  { id: "paneer-200g",       name: "Fresh Paneer",         price: 85,  unit: "200g",   cat: "Dairy",       emoji: "🧀" },
  { id: "toor-dal-500g",     name: "Toor Dal",             price: 80,  unit: "500g",   cat: "Protein",     emoji: "🫘" },
  { id: "rajma-500g",        name: "Rajma",                price: 75,  unit: "500g",   cat: "Protein",     emoji: "🫘" },
  { id: "tomatoes-500g",     name: "Tomatoes",             price: 25,  unit: "500g",   cat: "Vegetables",  emoji: "🍅" },
  { id: "onion-1kg",         name: "Onions",               price: 30,  unit: "1 kg",   cat: "Vegetables",  emoji: "🧅" },
  { id: "potato-1kg",        name: "Potatoes",             price: 35,  unit: "1 kg",   cat: "Vegetables",  emoji: "🥔" },
  { id: "garlic-100g",       name: "Garlic",               price: 25,  unit: "100g",   cat: "Vegetables",  emoji: "🧄" },
  { id: "ginger-100g",       name: "Ginger",               price: 20,  unit: "100g",   cat: "Vegetables",  emoji: "🫚" },
  { id: "spinach-250g",      name: "Fresh Spinach",        price: 25,  unit: "250g",   cat: "Vegetables",  emoji: "🥬" },
  { id: "capsicum-250g",     name: "Capsicum",             price: 40,  unit: "250g",   cat: "Vegetables",  emoji: "🫑" },
  { id: "cauliflower",       name: "Cauliflower",          price: 35,  unit: "1 pc",   cat: "Vegetables",  emoji: "🥦" },
  { id: "peas-500g",         name: "Green Peas",           price: 45,  unit: "500g",   cat: "Vegetables",  emoji: "🫛" },
  { id: "carrot-500g",       name: "Carrots",              price: 30,  unit: "500g",   cat: "Vegetables",  emoji: "🥕" },
  { id: "green-chilli-50g",  name: "Green Chillies",       price: 15,  unit: "50g",    cat: "Vegetables",  emoji: "🌶️" },
  { id: "lemon-6",           name: "Lemons",               price: 25,  unit: "6 pcs",  cat: "Vegetables",  emoji: "🍋" },
  { id: "coriander-bunch",   name: "Fresh Coriander",      price: 15,  unit: "1 bunch",cat: "Vegetables",  emoji: "🌿" },
  { id: "milk-500ml",        name: "Full Cream Milk",      price: 30,  unit: "500ml",  cat: "Dairy",       emoji: "🥛" },
  { id: "cream-200ml",       name: "Fresh Cream",          price: 55,  unit: "200ml",  cat: "Dairy",       emoji: "🫙" },
  { id: "butter-100g",       name: "Amul Butter",          price: 55,  unit: "100g",   cat: "Dairy",       emoji: "🧈" },
  { id: "yogurt-400g",       name: "Curd / Yogurt",        price: 40,  unit: "400g",   cat: "Dairy",       emoji: "🥛" },
  { id: "rice-1kg",          name: "Basmati Rice",         price: 120, unit: "1 kg",   cat: "Grains",      emoji: "🌾" },
  { id: "atta-1kg",          name: "Wheat Flour (Atta)",   price: 65,  unit: "1 kg",   cat: "Grains",      emoji: "🌾" },
  { id: "bread",             name: "Whole Wheat Bread",    price: 45,  unit: "1 loaf", cat: "Grains",      emoji: "🍞" },
  { id: "oil-1l",            name: "Sunflower Oil",        price: 150, unit: "1 L",    cat: "Oils",        emoji: "🫙" },
  { id: "ghee-200g",         name: "Pure Ghee",            price: 180, unit: "200g",   cat: "Oils",        emoji: "🫙" },
  { id: "turmeric-100g",     name: "Turmeric Powder",      price: 35,  unit: "100g",   cat: "Spices",      emoji: "🟡" },
  { id: "cumin-100g",        name: "Cumin Seeds",          price: 40,  unit: "100g",   cat: "Spices",      emoji: "🌿" },
  { id: "coriander-pwd-100g",name: "Coriander Powder",     price: 35,  unit: "100g",   cat: "Spices",      emoji: "🌿" },
  { id: "garam-masala-50g",  name: "Garam Masala",         price: 45,  unit: "50g",    cat: "Spices",      emoji: "🌶️" },
  { id: "chilli-pwd-100g",   name: "Red Chilli Powder",    price: 40,  unit: "100g",   cat: "Spices",      emoji: "🌶️" },
  { id: "kasuri-methi-50g",  name: "Kasuri Methi",         price: 30,  unit: "50g",    cat: "Spices",      emoji: "🌿" },
  { id: "mustard-seeds-100g",name: "Mustard Seeds",        price: 30,  unit: "100g",   cat: "Spices",      emoji: "🌿" },
  { id: "cardamom-50g",      name: "Cardamom (Elaichi)",   price: 60,  unit: "50g",    cat: "Spices",      emoji: "🌿" },
  { id: "bay-leaves",        name: "Bay Leaves",           price: 20,  unit: "10g",    cat: "Spices",      emoji: "🌿" },
  { id: "salt-1kg",          name: "Iodized Salt",         price: 25,  unit: "1 kg",   cat: "Essentials",  emoji: "🧂" },
  { id: "sugar-1kg",         name: "Sugar",                price: 45,  unit: "1 kg",   cat: "Essentials",  emoji: "🍚" },
  { id: "tomato-puree-200g", name: "Tomato Puree",         price: 35,  unit: "200g",   cat: "Cooking",     emoji: "🍅" },
  { id: "coconut-milk-200ml",name: "Coconut Milk",         price: 65,  unit: "200ml",  cat: "Cooking",     emoji: "🥥" },
];
const CATALOG_SUMMARY = CATALOG.map(p => `${p.name} (₹${p.price}/${p.unit})`).join(", ");

// ─────────────────────────────────────────────
// AI LAYER — Claude primary, Gemini fallback
// ─────────────────────────────────────────────
const parseAIJson = (raw) => {
  const cleaned = raw.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  return JSON.parse(cleaned.slice(start, end + 1));
};

const callGemini = async (prompt) => {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    }
  );
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return { text: data.candidates[0].content.parts[0].text, model: "gemini" };
};

const callClaude = async (prompt) => {
  const headers = {
    "Content-Type": "application/json",
    "anthropic-version": "2023-06-01",
  };
  if (!USE_ARTIFACT_MODE) headers["x-api-key"] = CLAUDE_API_KEY;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers,
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return { text: data.content[0].text, model: "claude" };
};

const callAI = async (prompt, setModelUsed) => {
  try {
    const result = await callClaude(prompt);
    setModelUsed("claude");
    return result.text;
  } catch (e) {
    console.warn("Claude failed, using Gemini fallback:", e.message);
    const result = await callGemini(prompt);
    setModelUsed("gemini");
    return result.text;
  }
};

// ─────────────────────────────────────────────
// PROMPTS
// ─────────────────────────────────────────────
const recipePrompt = (dish, servings) => `
You are a culinary AI for Blinkit, India's quick commerce app.
User wants to cook: "${dish}" for ${servings} people.

Available products: ${CATALOG_SUMMARY}

Return ONLY valid JSON (no markdown, no explanation):
{
  "dish": "dish name",
  "servings": ${servings},
  "cook_time": "30 mins",
  "difficulty": "Easy",
  "tip": "one helpful cooking tip",
  "ingredients": [
    {
      "ingredient": "ingredient name",
      "quantity": "exact amount needed",
      "product_id": "closest catalog product id",
      "product_name": "exact product name from catalog",
      "price": product_price_number,
      "note": "optional substitution note or empty string"
    }
  ]
}
Map every ingredient to the closest catalog product. Include 6-10 ingredients.`;

const plannerPrompt = (form) => `
You are a meal planning AI for Blinkit, India's quick commerce app.
Family profile:
- Size: ${form.familySize} people
- Dietary restrictions: ${form.restrictions.length ? form.restrictions.join(", ") : "None"}
- Cuisine preference: ${form.cuisine}
- Weekly budget: ₹${form.budget}

Create a 7-day meal plan. Then build a consolidated grocery list (deduplicate across all meals).

Return ONLY valid JSON (no markdown):
{
  "plan": {
    "monday": {"breakfast": "dish", "lunch": "dish", "dinner": "dish"},
    "tuesday": {"breakfast": "dish", "lunch": "dish", "dinner": "dish"},
    "wednesday": {"breakfast": "dish", "lunch": "dish", "dinner": "dish"},
    "thursday": {"breakfast": "dish", "lunch": "dish", "dinner": "dish"},
    "friday": {"breakfast": "dish", "lunch": "dish", "dinner": "dish"},
    "saturday": {"breakfast": "dish", "lunch": "dish", "dinner": "dish"},
    "sunday": {"breakfast": "dish", "lunch": "dish", "dinner": "dish"}
  },
  "grocery_list": [
    {
      "product_id": "catalog_id",
      "product_name": "name from catalog",
      "quantity_needed": "total for week",
      "price": price_number,
      "emoji": "emoji"
    }
  ],
  "total_cost": number,
  "nutrition_note": "one sentence about nutritional balance"
}
Keep total_cost within ₹${form.budget}. Include 12-18 grocery items.`;

const pantryPrompt = (items) => `
You are a pantry intelligence AI for Blinkit, India's quick commerce app.
User currently has at home: "${items}"

Available products to order: ${CATALOG_SUMMARY}

Suggest 3 dishes they can make. For each dish, identify ONLY the missing ingredients.

Return ONLY valid JSON (no markdown):
{
  "dishes": [
    {
      "name": "dish name",
      "cook_time": "25 mins",
      "difficulty": "Easy",
      "match_percent": 85,
      "already_have": ["onion", "tomato"],
      "missing": [
        {
          "ingredient": "ingredient name",
          "quantity": "amount",
          "product_id": "catalog_id",
          "product_name": "catalog product name",
          "price": price_number,
          "emoji": "emoji"
        }
      ]
    }
  ]
}
Order dishes from most complete (fewest missing) to least. Max 4 missing items per dish.`;

// ─────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────
const G = "#0C831F";
const styles = {
  app: { fontFamily: "'Segoe UI', sans-serif", background: "#F5F5F5", minHeight: "100vh", maxWidth: 430, margin: "0 auto", position: "relative", paddingBottom: 70 },
  header: { background: G, padding: "12px 16px", position: "sticky", top: 0, zIndex: 50 },
  headerTop: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  logo: { color: "#fff", fontWeight: 800, fontSize: 22, letterSpacing: -0.5 },
  logoSub: { color: "#90EE90", fontSize: 10, fontWeight: 400 },
  deliveryBadge: { background: "#F8D442", borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 700, color: "#000" },
  searchBar: { background: "#fff", borderRadius: 8, padding: "9px 14px", marginTop: 10, display: "flex", alignItems: "center", gap: 8, cursor: "pointer" },
  searchText: { color: "#999", fontSize: 13 },
  card: { background: "#fff", borderRadius: 12, padding: 16, margin: "10px 12px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" },
  btn: { background: G, color: "#fff", border: "none", borderRadius: 8, padding: "12px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer", width: "100%" },
  btnOutline: { background: "#fff", color: G, border: `1.5px solid ${G}`, borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer" },
  bottomNav: { position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "#fff", borderTop: "1px solid #eee", display: "flex", zIndex: 100 },
  navItem: { flex: 1, padding: "10px 0", textAlign: "center", cursor: "pointer" },
  navIcon: { fontSize: 22 },
  navLabel: { fontSize: 10, fontWeight: 600, marginTop: 2 },
  tag: { background: "#E8F5E9", color: G, borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 600, display: "inline-block" },
  badge: { background: "#FF6B35", color: "#fff", borderRadius: 10, padding: "2px 8px", fontSize: 11, fontWeight: 700 },
  input: { width: "100%", border: "1.5px solid #ddd", borderRadius: 8, padding: "11px 14px", fontSize: 14, outline: "none", boxSizing: "border-box" },
  ingredientCard: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f0f0f0" },
  modelBadge: (m) => ({ background: m === "claude" ? "#E8F0FF" : "#FFF3E0", color: m === "claude" ? "#1a73e8" : "#E65100", borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 700 }),
  sectionTitle: { fontSize: 16, fontWeight: 700, color: "#1E1E1E", marginBottom: 12 },
  dayRow: { marginBottom: 10 },
  dayLabel: { background: G, color: "#fff", borderRadius: 6, padding: "3px 10px", fontSize: 12, fontWeight: 700, display: "inline-block", marginBottom: 6 },
  mealRow: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 4 },
  mealChip: { background: "#F5F5F5", borderRadius: 6, padding: "4px 10px", fontSize: 12, color: "#444" },
  emptyCart: { textAlign: "center", padding: "60px 20px", color: "#999" },
  cartItem: { display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid #f0f0f0" },
  qtyControl: { display: "flex", alignItems: "center", gap: 8, background: "#F5F5F5", borderRadius: 8, padding: "4px 10px" },
  qtyBtn: { background: G, color: "#fff", border: "none", borderRadius: 4, width: 22, height: 22, fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" },
};

// ─────────────────────────────────────────────
// COMPONENTS
// ─────────────────────────────────────────────
const Spinner = () => (
  <div style={{ textAlign: "center", padding: 40 }}>
    <div style={{ width: 40, height: 40, border: `4px solid #E8F5E9`, borderTop: `4px solid ${G}`, borderRadius: "50%", margin: "0 auto 16px", animation: "spin 0.8s linear infinite" }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    <p style={{ color: G, fontWeight: 600, fontSize: 14 }}>AI is cooking up your results…</p>
  </div>
);

const ModelTag = ({ model }) => model ? (
  <span style={styles.modelBadge(model)}>
    {model === "claude" ? "⚡ Claude Haiku" : "🔄 Gemini Fallback"}
  </span>
) : null;

const AddBtn = ({ item, cart, setCart }) => {
  const inCart = cart.find(c => c.id === item.product_id);
  return inCart ? (
    <div style={styles.qtyControl}>
      <button style={styles.qtyBtn} onClick={() => setCart(c => c.map(x => x.id === item.product_id ? { ...x, qty: Math.max(0, x.qty - 1) } : x).filter(x => x.qty > 0))}>−</button>
      <span style={{ fontWeight: 700, fontSize: 14 }}>{inCart.qty}</span>
      <button style={styles.qtyBtn} onClick={() => setCart(c => c.map(x => x.id === item.product_id ? { ...x, qty: x.qty + 1 } : x))}>+</button>
    </div>
  ) : (
    <button style={{ ...styles.btnOutline, width: "auto", padding: "6px 16px", fontSize: 12 }}
      onClick={() => setCart(c => [...c, { id: item.product_id, name: item.product_name, price: item.price, emoji: item.emoji || "🛒", qty: 1 }])}>
      ADD
    </button>
  );
};

// ─────────────────────────────────────────────
// SCREENS
// ─────────────────────────────────────────────

const HomeScreen = ({ setScreen }) => {
  const categories = [
    { emoji: "🥦", label: "Vegetables" }, { emoji: "🥛", label: "Dairy" },
    { emoji: "🍗", label: "Meat" }, { emoji: "🌾", label: "Grains" },
    { emoji: "🌶️", label: "Spices" }, { emoji: "🍫", label: "Snacks" },
  ];
  const featured = CATALOG.slice(0, 6);

  return (
    <div>
      {/* AI Kitchen Banner */}
      <div onClick={() => setScreen("ai-kitchen")} style={{ background: "linear-gradient(135deg, #0C831F 0%, #1aad2e 100%)", margin: "10px 12px", borderRadius: 14, padding: 18, cursor: "pointer", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -10, top: -10, fontSize: 80, opacity: 0.15 }}>🤖</div>
        <div style={{ background: "#F8D442", borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 800, color: "#000", display: "inline-block", marginBottom: 8 }}>✨ NEW — AI KITCHEN</div>
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 18, lineHeight: 1.3 }}>Tell us what to cook.<br />We'll get everything.</div>
        <div style={{ color: "#90EE90", fontSize: 13, marginTop: 6 }}>Recipe → Ingredients → Cart in 10 seconds</div>
        <div style={{ background: "#fff", color: G, borderRadius: 8, padding: "8px 20px", fontWeight: 700, fontSize: 13, display: "inline-block", marginTop: 12 }}>Try AI Kitchen →</div>
      </div>

      {/* Categories */}
      <div style={{ padding: "0 12px" }}>
        <p style={styles.sectionTitle}>Shop by Category</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
          {categories.map(c => (
            <div key={c.label} style={{ background: "#fff", borderRadius: 10, padding: "14px 10px", textAlign: "center", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", cursor: "pointer" }}>
              <div style={{ fontSize: 28 }}>{c.emoji}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#333", marginTop: 6 }}>{c.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured */}
      <div style={{ padding: "16px 12px 0" }}>
        <p style={styles.sectionTitle}>Quick Picks</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {featured.map(p => (
            <div key={p.id} style={{ background: "#fff", borderRadius: 10, padding: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: 36, textAlign: "center", marginBottom: 8 }}>{p.emoji}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#222" }}>{p.name}</div>
              <div style={{ fontSize: 11, color: "#888", marginBottom: 8 }}>{p.unit}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 800, color: "#1E1E1E" }}>₹{p.price}</span>
                <button style={{ background: G, color: "#fff", border: "none", borderRadius: 6, padding: "5px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>+</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AIKitchenScreen = ({ setScreen }) => {
  const features = [
    { id: "recipe", emoji: "🍳", title: "Recipe to Cart", desc: "Tell us what dish you want to cook. AI identifies every ingredient, maps quantities, and builds your cart instantly.", tag: "Most Popular", time: "~10 sec" },
    { id: "planner", emoji: "📅", title: "Weekly Meal Planner", desc: "Describe your family — size, diet, budget. AI plans 7 days of meals and orders everything in one go.", tag: "Saves 2 hrs/week", time: "~15 sec" },
    { id: "pantry", emoji: "🏠", title: "Pantry Intelligence", desc: "Tell us what's already in your kitchen. AI finds what meals you can make and orders only the missing items.", tag: "Zero Waste", time: "~10 sec" },
  ];
  return (
    <div style={{ padding: "0 0 12px" }}>
      <div style={{ padding: "16px 16px 8px" }}>
        <p style={{ fontSize: 20, fontWeight: 800, color: "#1E1E1E", margin: 0 }}>🤖 AI Kitchen</p>
        <p style={{ fontSize: 13, color: "#666", marginTop: 4 }}>Powered by Claude AI · Gemini fallback</p>
      </div>
      {features.map(f => (
        <div key={f.id} onClick={() => setScreen(f.id)} style={{ ...styles.card, cursor: "pointer", borderLeft: `4px solid ${G}` }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
            <div style={{ fontSize: 40 }}>{f.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <span style={{ fontWeight: 800, fontSize: 16, color: "#1E1E1E" }}>{f.title}</span>
                <span style={styles.tag}>{f.tag}</span>
              </div>
              <p style={{ fontSize: 13, color: "#555", margin: "0 0 10px", lineHeight: 1.5 }}>{f.desc}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12, color: "#888" }}>⏱ {f.time}</span>
                <button style={{ ...styles.btn, width: "auto", padding: "8px 20px", fontSize: 13 }}>Try Now →</button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const RecipeScreen = ({ cart, setCart }) => {
  const [dish, setDish] = useState("");
  const [servings, setServings] = useState("4");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modelUsed, setModelUsed] = useState(null);
  const [error, setError] = useState("");

  const suggestions = ["Butter Chicken", "Dal Makhani", "Paneer Tikka Masala", "Biryani", "Chole Bhature", "Rajma Chawal"];

  const handleGenerate = async (dishName = dish) => {
    if (!dishName.trim()) return;
    setLoading(true); setResult(null); setError("");
    try {
      const raw = await callAI(recipePrompt(dishName, servings), setModelUsed);
      const parsed = parseAIJson(raw);
      setResult(parsed);
    } catch (e) {
      setError("AI couldn't process this. Try a different dish name.");
    }
    setLoading(false);
  };

  const addAll = () => {
    if (!result) return;
    result.ingredients.forEach(item => {
      if (!cart.find(c => c.id === item.product_id)) {
        setCart(c => [...c, { id: item.product_id, name: item.product_name, price: item.price, emoji: "🛒", qty: 1 }]);
      }
    });
  };

  const totalPrice = result ? result.ingredients.reduce((s, i) => s + (i.price || 0), 0) : 0;

  return (
    <div style={{ padding: "0 0 16px" }}>
      <div style={styles.card}>
        <p style={styles.sectionTitle}>🍳 Recipe to Cart</p>
        <input style={styles.input} placeholder="e.g. Butter Chicken, Dal Makhani, Biryani..." value={dish} onChange={e => setDish(e.target.value)} onKeyDown={e => e.key === "Enter" && handleGenerate()} />
        <div style={{ display: "flex", gap: 8, marginTop: 10, alignItems: "center" }}>
          <span style={{ fontSize: 13, color: "#666", whiteSpace: "nowrap" }}>Serves:</span>
          {["2","4","6"].map(n => (
            <button key={n} onClick={() => setServings(n)} style={{ background: servings === n ? G : "#f5f5f5", color: servings === n ? "#fff" : "#333", border: "none", borderRadius: 6, padding: "6px 14px", fontWeight: 700, cursor: "pointer" }}>{n}</button>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
          {suggestions.map(s => (
            <span key={s} onClick={() => { setDish(s); handleGenerate(s); }} style={{ ...styles.tag, cursor: "pointer" }}>{s}</span>
          ))}
        </div>
        <button style={{ ...styles.btn, marginTop: 14 }} onClick={() => handleGenerate()}>🤖 Generate Ingredients</button>
      </div>

      {loading && <Spinner />}
      {error && <div style={{ ...styles.card, color: "#c0392b", textAlign: "center" }}>{error}</div>}

      {result && (
        <div style={styles.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div>
              <p style={{ ...styles.sectionTitle, margin: 0 }}>{result.dish}</p>
              <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                <span style={styles.tag}>⏱ {result.cook_time}</span>
                <span style={styles.tag}>📊 {result.difficulty}</span>
                <span style={styles.tag}>👥 {result.servings} people</span>
              </div>
            </div>
            <ModelTag model={modelUsed} />
          </div>

          {result.tip && <div style={{ background: "#FFF9E6", borderRadius: 8, padding: "10px 14px", marginBottom: 14, fontSize: 13, color: "#665500" }}>💡 <strong>Chef's tip:</strong> {result.tip}</div>}

          <p style={{ fontWeight: 700, color: "#444", marginBottom: 8 }}>Ingredients ({result.ingredients?.length} items)</p>
          {result.ingredients?.map((item, i) => (
            <div key={i} style={styles.ingredientCard}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", flex: 1 }}>
                <span style={{ fontSize: 24 }}>{CATALOG.find(c => c.id === item.product_id)?.emoji || "🛒"}</span>
                <div>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>{item.product_name}</p>
                  <p style={{ margin: 0, fontSize: 12, color: "#888" }}>{item.quantity} needed · ₹{item.price}</p>
                  {item.note && <p style={{ margin: 0, fontSize: 11, color: "#f39c12" }}>⚠ {item.note}</p>}
                </div>
              </div>
              <AddBtn item={item} cart={cart} setCart={setCart} />
            </div>
          ))}

          <div style={{ borderTop: "2px dashed #eee", marginTop: 14, paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ margin: 0, fontWeight: 800, fontSize: 18 }}>₹{totalPrice}</p>
              <p style={{ margin: 0, fontSize: 12, color: "#888" }}>estimated total</p>
            </div>
            <button style={{ ...styles.btn, width: "auto", padding: "12px 24px" }} onClick={addAll}>Add All to Cart 🛒</button>
          </div>
        </div>
      )}
    </div>
  );
};

const PlannerScreen = ({ cart, setCart }) => {
  const [form, setForm] = useState({ familySize: "4", restrictions: [], cuisine: "North Indian", budget: "2500" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modelUsed, setModelUsed] = useState(null);
  const [activeDay, setActiveDay] = useState("monday");
  const [error, setError] = useState("");

  const restrictionOpts = ["Vegetarian", "Vegan", "Diabetic-friendly", "Jain", "Gluten-free", "No onion/garlic"];
  const cuisines = ["North Indian", "South Indian", "Bengali", "Gujarati", "Mixed"];
  const days = ["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];

  const toggleRestriction = (r) => setForm(f => ({ ...f, restrictions: f.restrictions.includes(r) ? f.restrictions.filter(x => x !== r) : [...f.restrictions, r] }));

  const handleGenerate = async () => {
    setLoading(true); setResult(null); setError("");
    try {
      const raw = await callAI(plannerPrompt(form), setModelUsed);
      const parsed = parseAIJson(raw);
      setResult(parsed);
    } catch (e) {
      setError("Couldn't generate plan. Please try again.");
    }
    setLoading(false);
  };

  const addAll = () => {
    if (!result) return;
    result.grocery_list?.forEach(item => {
      if (!cart.find(c => c.id === item.product_id)) {
        setCart(c => [...c, { id: item.product_id, name: item.product_name, price: item.price, emoji: item.emoji || "🛒", qty: 1 }]);
      }
    });
  };

  return (
    <div style={{ padding: "0 0 16px" }}>
      <div style={styles.card}>
        <p style={styles.sectionTitle}>📅 Weekly Meal Planner</p>

        <label style={{ fontSize: 13, fontWeight: 600, color: "#444" }}>Family Size</label>
        <div style={{ display: "flex", gap: 8, marginTop: 6, marginBottom: 14 }}>
          {["2","3","4","5","6+"].map(n => (
            <button key={n} onClick={() => setForm(f => ({...f, familySize: n}))} style={{ background: form.familySize === n ? G : "#f5f5f5", color: form.familySize === n ? "#fff" : "#333", border: "none", borderRadius: 6, padding: "7px 14px", fontWeight: 700, cursor: "pointer" }}>{n}</button>
          ))}
        </div>

        <label style={{ fontSize: 13, fontWeight: 600, color: "#444" }}>Dietary Restrictions</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6, marginBottom: 14 }}>
          {restrictionOpts.map(r => (
            <span key={r} onClick={() => toggleRestriction(r)} style={{ background: form.restrictions.includes(r) ? G : "#f5f5f5", color: form.restrictions.includes(r) ? "#fff" : "#444", borderRadius: 20, padding: "5px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>{r}</span>
          ))}
        </div>

        <label style={{ fontSize: 13, fontWeight: 600, color: "#444" }}>Cuisine Preference</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6, marginBottom: 14 }}>
          {cuisines.map(c => (
            <span key={c} onClick={() => setForm(f => ({...f, cuisine: c}))} style={{ background: form.cuisine === c ? G : "#f5f5f5", color: form.cuisine === c ? "#fff" : "#444", borderRadius: 20, padding: "5px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>{c}</span>
          ))}
        </div>

        <label style={{ fontSize: 13, fontWeight: 600, color: "#444" }}>Weekly Budget (₹)</label>
        <input type="number" style={{ ...styles.input, marginTop: 6, marginBottom: 14 }} value={form.budget} onChange={e => setForm(f => ({...f, budget: e.target.value}))} placeholder="2500" />

        <button style={styles.btn} onClick={handleGenerate}>🤖 Plan My Week</button>
      </div>

      {loading && <Spinner />}
      {error && <div style={{ ...styles.card, color: "#c0392b", textAlign: "center" }}>{error}</div>}

      {result && (
        <>
          <div style={styles.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <p style={{ ...styles.sectionTitle, margin: 0 }}>Your 7-Day Plan</p>
              <ModelTag model={modelUsed} />
            </div>

            {result.nutrition_note && <div style={{ background: "#E8F5E9", borderRadius: 8, padding: "10px 14px", marginBottom: 14, fontSize: 13, color: "#2e7d32" }}>🥗 {result.nutrition_note}</div>}

            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
              {days.map(d => (
                <span key={d} onClick={() => setActiveDay(d)} style={{ background: activeDay === d ? G : "#f0f0f0", color: activeDay === d ? "#fff" : "#555", borderRadius: 6, padding: "5px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer", textTransform: "capitalize" }}>{d.slice(0,3)}</span>
              ))}
            </div>

            {result.plan?.[activeDay] && (
              <div style={{ background: "#F9FFF9", borderRadius: 10, padding: 14 }}>
                <p style={{ fontWeight: 800, color: G, textTransform: "capitalize", marginBottom: 10 }}>{activeDay}</p>
                {["breakfast","lunch","dinner"].map(meal => (
                  <div key={meal} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 16 }}>{meal === "breakfast" ? "☀️" : meal === "lunch" ? "🌤" : "🌙"}</span>
                    <div>
                      <span style={{ fontSize: 11, fontWeight: 700, color: "#888", textTransform: "uppercase" }}>{meal}</span>
                      <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "#222" }}>{result.plan[activeDay][meal]}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={styles.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <p style={{ ...styles.sectionTitle, margin: 0 }}>Grocery List ({result.grocery_list?.length} items)</p>
              <span style={{ fontWeight: 800, color: G }}>₹{result.total_cost}</span>
            </div>
            {result.grocery_list?.map((item, i) => (
              <div key={i} style={styles.ingredientCard}>
                <div style={{ display: "flex", gap: 10, alignItems: "center", flex: 1 }}>
                  <span style={{ fontSize: 22 }}>{item.emoji || "🛒"}</span>
                  <div>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>{item.product_name}</p>
                    <p style={{ margin: 0, fontSize: 12, color: "#888" }}>{item.quantity_needed} · ₹{item.price}</p>
                  </div>
                </div>
                <AddBtn item={{ product_id: item.product_id, product_name: item.product_name, price: item.price, emoji: item.emoji }} cart={cart} setCart={setCart} />
              </div>
            ))}
            <button style={{ ...styles.btn, marginTop: 14 }} onClick={addAll}>Add All to Cart 🛒</button>
          </div>
        </>
      )}
    </div>
  );
};

const PantryScreen = ({ cart, setCart }) => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modelUsed, setModelUsed] = useState(null);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  const examples = ["onion, tomato, garlic, oil, rice", "paneer, cream, butter, garlic", "eggs, bread, butter, cheese", "dal, tomato, onion, spices"];

  const handleGenerate = async (val = input) => {
    if (!val.trim()) return;
    setLoading(true); setResult(null); setError(""); setSelected(null);
    try {
      const raw = await callAI(pantryPrompt(val), setModelUsed);
      const parsed = parseAIJson(raw);
      setResult(parsed);
      setSelected(0);
    } catch (e) {
      setError("Couldn't analyze pantry. Try again.");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: "0 0 16px" }}>
      <div style={styles.card}>
        <p style={styles.sectionTitle}>🏠 Pantry Intelligence</p>
        <p style={{ fontSize: 13, color: "#666", marginBottom: 12 }}>Tell us what you have. We'll find what to cook and order only the missing bits.</p>
        <textarea style={{ ...styles.input, height: 90, resize: "none" }} placeholder="e.g. onion, tomato, garlic, rice, dal, cumin seeds..." value={input} onChange={e => setInput(e.target.value)} />
        <p style={{ fontSize: 12, color: "#888", marginTop: 6 }}>Try an example:</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {examples.map(e => (
            <span key={e} onClick={() => { setInput(e); handleGenerate(e); }} style={{ ...styles.tag, cursor: "pointer", fontSize: 11 }}>{e}</span>
          ))}
        </div>
        <button style={{ ...styles.btn, marginTop: 14 }} onClick={() => handleGenerate()}>🤖 Find What I Can Cook</button>
      </div>

      {loading && <Spinner />}
      {error && <div style={{ ...styles.card, color: "#c0392b", textAlign: "center" }}>{error}</div>}

      {result && (
        <div style={styles.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <p style={{ ...styles.sectionTitle, margin: 0 }}>What You Can Cook</p>
            <ModelTag model={modelUsed} />
          </div>

          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            {result.dishes?.map((d, i) => (
              <div key={i} onClick={() => setSelected(i)} style={{ flex: 1, background: selected === i ? G : "#F5F5F5", borderRadius: 10, padding: "10px 8px", textAlign: "center", cursor: "pointer" }}>
                <p style={{ margin: 0, fontWeight: 800, fontSize: 13, color: selected === i ? "#fff" : "#222" }}>{d.name}</p>
                <p style={{ margin: 0, fontSize: 11, color: selected === i ? "#90EE90" : "#888", marginTop: 3 }}>{d.match_percent}% match</p>
              </div>
            ))}
          </div>

          {selected !== null && result.dishes?.[selected] && (() => {
            const dish = result.dishes[selected];
            return (
              <>
                <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                  <span style={styles.tag}>⏱ {dish.cook_time}</span>
                  <span style={styles.tag}>📊 {dish.difficulty}</span>
                </div>

                <div style={{ background: "#E8F5E9", borderRadius: 8, padding: "10px 14px", marginBottom: 12 }}>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: 13, color: G, marginBottom: 4 }}>✅ You already have:</p>
                  <p style={{ margin: 0, fontSize: 13, color: "#444" }}>{dish.already_have?.join(", ")}</p>
                </div>

                {dish.missing?.length > 0 ? (
                  <>
                    <p style={{ fontWeight: 700, fontSize: 14, color: "#c0392b", marginBottom: 8 }}>🛒 Order these ({dish.missing.length} items):</p>
                    {dish.missing.map((item, j) => (
                      <div key={j} style={styles.ingredientCard}>
                        <div style={{ display: "flex", gap: 10, alignItems: "center", flex: 1 }}>
                          <span style={{ fontSize: 22 }}>{item.emoji || "🛒"}</span>
                          <div>
                            <p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>{item.product_name}</p>
                            <p style={{ margin: 0, fontSize: 12, color: "#888" }}>{item.quantity} · ₹{item.price}</p>
                          </div>
                        </div>
                        <AddBtn item={{ product_id: item.product_id, product_name: item.product_name, price: item.price, emoji: item.emoji }} cart={cart} setCart={setCart} />
                      </div>
                    ))}
                    <button style={{ ...styles.btn, marginTop: 14 }} onClick={() => dish.missing.forEach(item => { if (!cart.find(c => c.id === item.product_id)) setCart(c => [...c, { id: item.product_id, name: item.product_name, price: item.price, emoji: item.emoji || "🛒", qty: 1 }]); })}>
                      Add Missing Items to Cart
                    </button>
                  </>
                ) : (
                  <div style={{ background: "#E8F5E9", borderRadius: 8, padding: 14, textAlign: "center" }}>
                    <p style={{ color: G, fontWeight: 700 }}>🎉 You have everything! Start cooking.</p>
                  </div>
                )}
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
};

const CartScreen = ({ cart, setCart }) => {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const savings = Math.round(total * 0.05);

  if (cart.length === 0) return (
    <div style={styles.emptyCart}>
      <div style={{ fontSize: 64 }}>🛒</div>
      <p style={{ fontWeight: 700, fontSize: 18, color: "#444", marginTop: 16 }}>Your cart is empty</p>
      <p style={{ fontSize: 14 }}>Use AI Kitchen to build your cart instantly</p>
    </div>
  );

  return (
    <div style={{ padding: "0 0 16px" }}>
      <div style={styles.card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <p style={{ ...styles.sectionTitle, margin: 0 }}>My Cart ({cart.length} items)</p>
          <span style={{ color: "#c0392b", fontSize: 13, fontWeight: 600, cursor: "pointer" }} onClick={() => setCart([])}>Clear all</span>
        </div>

        {cart.map(item => (
          <div key={item.id} style={styles.cartItem}>
            <span style={{ fontSize: 28 }}>{item.emoji}</span>
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>{item.name}</p>
              <p style={{ margin: 0, fontSize: 13, color: G, fontWeight: 700 }}>₹{item.price}</p>
            </div>
            <div style={styles.qtyControl}>
              <button style={styles.qtyBtn} onClick={() => setCart(c => c.map(x => x.id === item.id ? { ...x, qty: Math.max(0, x.qty - 1) } : x).filter(x => x.qty > 0))}>−</button>
              <span style={{ fontWeight: 700, width: 20, textAlign: "center" }}>{item.qty}</span>
              <button style={styles.qtyBtn} onClick={() => setCart(c => c.map(x => x.id === item.id ? { ...x, qty: x.qty + 1 } : x))}>+</button>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.card}>
        <p style={{ fontWeight: 700, fontSize: 16, marginBottom: 12 }}>Bill Summary</p>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontSize: 14, color: "#555" }}>Subtotal</span>
          <span style={{ fontWeight: 600 }}>₹{total}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontSize: 14, color: G }}>AI Savings Applied 🎉</span>
          <span style={{ fontWeight: 600, color: G }}>−₹{savings}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontSize: 14, color: "#555" }}>Delivery</span>
          <span style={{ fontWeight: 600, color: G }}>FREE</span>
        </div>
        <div style={{ borderTop: "2px solid #f0f0f0", paddingTop: 12, marginTop: 8, display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontWeight: 800, fontSize: 17 }}>Total</span>
          <span style={{ fontWeight: 800, fontSize: 17, color: G }}>₹{total - savings}</span>
        </div>
        <button style={{ ...styles.btn, marginTop: 16, padding: "15px 20px", fontSize: 16, borderRadius: 10 }}>
          ⚡ Place Order · Arrives in 10 mins
        </button>
        <p style={{ textAlign: "center", fontSize: 12, color: "#888", marginTop: 10 }}>AI-assisted shopping • Powered by Claude</p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("home");
  const [cart, setCart] = useState([]);

  const navItems = [
    { id: "home",       icon: "🏠", label: "Home" },
    { id: "ai-kitchen", icon: "🤖", label: "AI Kitchen" },
    { id: "cart",       icon: "🛒", label: `Cart${cart.length ? ` (${cart.reduce((s,i)=>s+i.qty,0)})` : ""}` },
  ];

  const subScreens = ["recipe","planner","pantry"];
  const activeNav = subScreens.includes(screen) ? "ai-kitchen" : screen;

  const renderScreen = () => {
    switch (screen) {
      case "home":    return <HomeScreen setScreen={setScreen} />;
      case "ai-kitchen": return <AIKitchenScreen setScreen={setScreen} />;
      case "recipe":  return <RecipeScreen cart={cart} setCart={setCart} />;
      case "planner": return <PlannerScreen cart={cart} setCart={setCart} />;
      case "pantry":  return <PantryScreen cart={cart} setCart={setCart} />;
      case "cart":    return <CartScreen cart={cart} setCart={setCart} />;
      default:        return <HomeScreen setScreen={setScreen} />;
    }
  };

  return (
    <div style={styles.app}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerTop}>
          <div>
            <span style={styles.logo}>blinkit</span>
            <p style={{ ...styles.logoSub, margin: 0 }}>Delivery in 10 minutes</p>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={styles.deliveryBadge}>📍 Koramangala, Bengaluru</span>
          </div>
        </div>
        {/* Breadcrumb for sub-screens */}
        {subScreens.includes(screen) && (
          <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 6 }}>
            <span onClick={() => setScreen("ai-kitchen")} style={{ color: "#90EE90", fontSize: 13, cursor: "pointer" }}>← AI Kitchen</span>
            <span style={{ color: "#90EE90" }}>·</span>
            <span style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>
              {screen === "recipe" ? "Recipe to Cart" : screen === "planner" ? "Meal Planner" : "Pantry Intelligence"}
            </span>
          </div>
        )}
        {/* Search bar on home */}
        {screen === "home" && (
          <div style={styles.searchBar} onClick={() => setScreen("ai-kitchen")}>
            <span>🔍</span>
            <span style={styles.searchText}>Search groceries or try AI Kitchen…</span>
          </div>
        )}
      </div>

      {/* Screen Content */}
      <div>{renderScreen()}</div>

      {/* Bottom Navigation */}
      <div style={styles.bottomNav}>
        {navItems.map(n => (
          <div key={n.id} onClick={() => setScreen(n.id)} style={{ ...styles.navItem, color: activeNav === n.id ? G : "#999" }}>
            <div style={styles.navIcon}>{n.icon}</div>
            <div style={{ ...styles.navLabel, color: activeNav === n.id ? G : "#999" }}>{n.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
