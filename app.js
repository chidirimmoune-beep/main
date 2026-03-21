// ============================================================
// CombiFood - App based on Dr. Kahina Oussedik's method
// Food combination rules for optimal digestion & microbiome
// ============================================================

// === FOOD DATABASE ===
// Families: proteins, starches, acids, neutral
// Sub-types for starches: complex, light
const FOODS = [
    // --- Proteines Animales ---
    { name: "Poulet", family: "proteins", emoji: "\uD83C\uDF57" },
    { name: "Boeuf", family: "proteins", emoji: "\uD83E\uDD69" },
    { name: "Agneau", family: "proteins", emoji: "\uD83C\uDF56" },
    { name: "Dinde", family: "proteins", emoji: "\uD83C\uDF57" },
    { name: "Canard", family: "proteins", emoji: "\uD83E\uDD86" },
    { name: "Saumon", family: "proteins", emoji: "\uD83E\uDD69" },
    { name: "Thon", family: "proteins", emoji: "\uD83D\uDC1F" },
    { name: "Cabillaud", family: "proteins", emoji: "\uD83D\uDC1F" },
    { name: "Crevettes", family: "proteins", emoji: "\uD83E\uDD90" },
    { name: "Sardines", family: "proteins", emoji: "\uD83D\uDC1F" },
    { name: "Maquereau", family: "proteins", emoji: "\uD83D\uDC1F" },
    { name: "Jambon cru", family: "proteins", emoji: "\uD83E\uDD69" },

    // --- Amidons Complexes ---
    { name: "Riz", family: "starches", subtype: "complex", emoji: "\uD83C\uDF5A" },
    { name: "Pates", family: "starches", subtype: "complex", emoji: "\uD83C\uDF5D" },
    { name: "Pain complet", family: "starches", subtype: "complex", emoji: "\uD83C\uDF5E" },
    { name: "Quinoa", family: "starches", subtype: "complex", emoji: "\uD83C\uDF3E" },
    { name: "Boulgour", family: "starches", subtype: "complex", emoji: "\uD83C\uDF3E" },
    { name: "Avoine", family: "starches", subtype: "complex", emoji: "\uD83C\uDF3E" },
    { name: "Semoule", family: "starches", subtype: "complex", emoji: "\uD83C\uDF3E" },
    { name: "Lentilles", family: "starches", subtype: "complex", emoji: "\uD83E\uDED8" },
    { name: "Pois chiches", family: "starches", subtype: "complex", emoji: "\uD83E\uDED8" },
    { name: "Haricots rouges", family: "starches", subtype: "complex", emoji: "\uD83E\uDED8" },
    { name: "Pommes de terre", family: "starches", subtype: "complex", emoji: "\uD83E\uDD54" },
    { name: "Mais", family: "starches", subtype: "complex", emoji: "\uD83C\uDF3D" },
    { name: "Sarrasin", family: "starches", subtype: "complex", emoji: "\uD83C\uDF3E" },
    { name: "Millet", family: "starches", subtype: "complex", emoji: "\uD83C\uDF3E" },

    // --- Amidons Legers ---
    { name: "Patate douce", family: "starches", subtype: "light", emoji: "\uD83C\uDF60" },
    { name: "Carottes", family: "starches", subtype: "light", emoji: "\uD83E\uDD55" },
    { name: "Betterave", family: "starches", subtype: "light", emoji: "\uD83E\uDDC1" },
    { name: "Petits pois", family: "starches", subtype: "light", emoji: "\uD83E\uDED1" },
    { name: "Potiron", family: "starches", subtype: "light", emoji: "\uD83C\uDF83" },
    { name: "Courge butternut", family: "starches", subtype: "light", emoji: "\uD83C\uDF83" },
    { name: "Panais", family: "starches", subtype: "light", emoji: "\uD83E\uDD55" },
    { name: "Navet", family: "starches", subtype: "light", emoji: "\uD83E\uDED1" },

    // --- Acides ---
    { name: "Citron", family: "acids", emoji: "\uD83C\uDF4B" },
    { name: "Orange", family: "acids", emoji: "\uD83C\uDF4A" },
    { name: "Pamplemousse", family: "acids", emoji: "\uD83C\uDF4A" },
    { name: "Fraises", family: "acids", emoji: "\uD83C\uDF53" },
    { name: "Framboises", family: "acids", emoji: "\uD83E\uDED0" },
    { name: "Myrtilles", family: "acids", emoji: "\uD83E\uDED0" },
    { name: "Pomme crue", family: "acids", emoji: "\uD83C\uDF4E" },
    { name: "Raisin", family: "acids", emoji: "\uD83C\uDF47" },
    { name: "Kiwi", family: "acids", emoji: "\uD83E\uDD5D" },
    { name: "Ananas", family: "acids", emoji: "\uD83C\uDF4D" },
    { name: "Mangue", family: "acids", emoji: "\uD83E\uDD6D" },
    { name: "Cerises", family: "acids", emoji: "\uD83C\uDF52" },
    { name: "Peche", family: "acids", emoji: "\uD83C\uDF51" },
    { name: "Abricot", family: "acids", emoji: "\uD83C\uDF51" },
    { name: "Vinaigre", family: "acids", emoji: "\uD83E\uDED9" },
    { name: "Vin blanc", family: "acids", emoji: "\uD83C\uDF77" },
    { name: "Tomate crue", family: "acids", emoji: "\uD83C\uDF45" },
    { name: "Fruits seches", family: "acids", emoji: "\uD83C\uDF30" },

    // --- Neutres ---
    { name: "Oeufs", family: "neutral", emoji: "\uD83E\uDD5A" },
    { name: "Fromage de chevre", family: "neutral", emoji: "\uD83E\uDDC0" },
    { name: "Fromage de brebis", family: "neutral", emoji: "\uD83E\uDDC0" },
    { name: "Mozzarella", family: "neutral", emoji: "\uD83E\uDDC0" },
    { name: "Parmesan", family: "neutral", emoji: "\uD83E\uDDC0" },
    { name: "Yaourt brebis", family: "neutral", emoji: "\uD83E\uDD5B" },
    { name: "Yaourt chevre", family: "neutral", emoji: "\uD83E\uDD5B" },
    { name: "Creme fraiche", family: "neutral", emoji: "\uD83E\uDD5B" },
    { name: "Beurre", family: "neutral", emoji: "\uD83E\uDDC8" },
    { name: "Huile d'olive", family: "neutral", emoji: "\uD83E\uDED2" },
    { name: "Huile de coco", family: "neutral", emoji: "\uD83E\uDD65" },
    { name: "Amandes", family: "neutral", emoji: "\uD83C\uDF30" },
    { name: "Noix", family: "neutral", emoji: "\uD83C\uDF30" },
    { name: "Noisettes", family: "neutral", emoji: "\uD83C\uDF30" },
    { name: "Graines de chia", family: "neutral", emoji: "\uD83C\uDF31" },
    { name: "Graines de lin", family: "neutral", emoji: "\uD83C\uDF31" },
    { name: "Graines de courge", family: "neutral", emoji: "\uD83C\uDF31" },
    { name: "Avocat", family: "neutral", emoji: "\uD83E\uDD51" },
    { name: "Tomate cuite", family: "neutral", emoji: "\uD83C\uDF45" },
    { name: "Epinards", family: "neutral", emoji: "\uD83E\uDD6C" },
    { name: "Courgettes", family: "neutral", emoji: "\uD83E\uDD52" },
    { name: "Brocoli", family: "neutral", emoji: "\uD83E\uDD66" },
    { name: "Chou-fleur", family: "neutral", emoji: "\uD83E\uDD66" },
    { name: "Haricots verts", family: "neutral", emoji: "\uD83E\uDED1" },
    { name: "Poivrons", family: "neutral", emoji: "\uD83E\uDED1" },
    { name: "Champignons", family: "neutral", emoji: "\uD83C\uDF44" },
    { name: "Aubergine", family: "neutral", emoji: "\uD83C\uDF46" },
    { name: "Concombre", family: "neutral", emoji: "\uD83E\uDD52" },
    { name: "Salade verte", family: "neutral", emoji: "\uD83E\uDD6C" },
    { name: "Celeri", family: "neutral", emoji: "\uD83E\uDD6C" },
    { name: "Fenouil", family: "neutral", emoji: "\uD83C\uDF3F" },
    { name: "Oignon", family: "neutral", emoji: "\uD83E\uDDC5" },
    { name: "Ail", family: "neutral", emoji: "\uD83E\uDDC4" },
    { name: "Gingembre", family: "neutral", emoji: "\uD83E\uDED0" },
    { name: "Curcuma", family: "neutral", emoji: "\uD83E\uDED0" },
    { name: "Pomme cuite", family: "neutral", emoji: "\uD83C\uDF4E" },
    { name: "Poire cuite", family: "neutral", emoji: "\uD83C\uDF50" },
    { name: "Soja / Tofu", family: "neutral", emoji: "\uD83E\uDED8" },
    { name: "Herbes fraiches", family: "neutral", emoji: "\uD83C\uDF3F" },
    { name: "Olives", family: "neutral", emoji: "\uD83E\uDED2" },
];

// === COMBINATION RULES ===
// Based on Dr. Oussedik's biochemistry approach
const COMBINATION_RULES = {
    // [familyA, familyB] => { compatible, severity, message }
    rules: [
        {
            families: ["acids", "starches"],
            compatible: false,
            severity: "error",
            message: "Acides + Amidons : la pire association ! L'acidite bloque la ptyaline necessaire a la digestion des amidons. Cela provoque fermentation, ballonnements et mauvaise absorption."
        },
        {
            families: ["proteins", "starches"],
            compatible: false,
            severity: "caution",
            subtype: "complex",
            message: "Proteines + Amidons complexes : association delicate. Les proteines necessitent un pH tres acide (2-3) tandis que les amidons complexes demandent un milieu peu acide (pH 5-5.8). Preferez les amidons legers avec les proteines."
        },
        {
            families: ["proteins", "acids"],
            compatible: true,
            severity: "tip",
            message: "Proteines + Acides : bonne association ! L'acidite facilite la digestion des proteines animales."
        },
        {
            families: ["proteins", "neutral"],
            compatible: true,
            severity: "tip",
            message: "Proteines + Neutres : excellente association ! Les legumes et produits neutres accompagnent parfaitement les proteines."
        },
        {
            families: ["starches", "neutral"],
            compatible: true,
            severity: "tip",
            message: "Amidons + Neutres : excellente association ! Les legumes neutres accompagnent tres bien les feculents."
        },
        {
            families: ["acids", "neutral"],
            compatible: true,
            severity: "tip",
            message: "Acides + Neutres : bonne association. L'acidite facilite la digestion des aliments neutres."
        }
    ],

    check(familyA, familyB, subtypeA, subtypeB) {
        if (familyA === familyB) return { compatible: true, severity: "tip", message: "Meme famille : aucun souci." };
        if (familyA === "neutral" || familyB === "neutral") {
            return { compatible: true, severity: "tip", message: "Les aliments neutres s'associent avec tout !" };
        }

        for (const rule of this.rules) {
            const [f1, f2] = rule.families;
            if ((familyA === f1 && familyB === f2) || (familyA === f2 && familyB === f1)) {
                // Check subtype specificity for proteins + starches
                if (rule.subtype === "complex" && rule.families.includes("proteins") && rule.families.includes("starches")) {
                    const starchSubtype = familyA === "starches" ? subtypeA : subtypeB;
                    if (starchSubtype === "light") {
                        return {
                            compatible: true,
                            severity: "tip",
                            message: "Proteines + Amidons legers : association acceptable. Les amidons legers sont plus faciles a digerer avec les proteines."
                        };
                    }
                }
                return rule;
            }
        }
        return { compatible: true, severity: "tip", message: "Association acceptable." };
    }
};

// === RECIPE SUGGESTIONS ===
const SUGGESTIONS = [
    {
        name: "Poulet grille aux legumes",
        meal: "dejeuner",
        ingredients: ["Poulet", "Courgettes", "Poivrons", "Huile d'olive", "Herbes fraiches", "Ail"],
        description: "Un classique proteine + neutres. Digestion optimale et apport en fibres."
    },
    {
        name: "Bowl quinoa-legumes",
        meal: "dejeuner",
        ingredients: ["Quinoa", "Brocoli", "Avocat", "Epinards", "Graines de courge", "Huile d'olive"],
        description: "Amidons + neutres. Riche en fibres pour nourrir le microbiote."
    },
    {
        name: "Saumon et legumes verts",
        meal: "diner",
        ingredients: ["Saumon", "Epinards", "Haricots verts", "Citron", "Huile d'olive"],
        description: "Proteines + acides + neutres. Le citron aide a digerer le poisson."
    },
    {
        name: "Omelette aux champignons",
        meal: "petit-dejeuner",
        ingredients: ["Oeufs", "Champignons", "Epinards", "Fromage de chevre", "Herbes fraiches"],
        description: "100% neutre. Digestion douce et parfaite pour le matin."
    },
    {
        name: "Salade mediterraneenne",
        meal: "dejeuner",
        ingredients: ["Salade verte", "Concombre", "Olives", "Fromage de brebis", "Huile d'olive", "Herbes fraiches"],
        description: "Tout neutre. Legere et riche en bonnes graisses."
    },
    {
        name: "Riz aux legumes",
        meal: "diner",
        ingredients: ["Riz", "Courgettes", "Aubergine", "Oignon", "Ail", "Huile d'olive", "Curcuma"],
        description: "Amidons + neutres. Repas reconfortant et digeste."
    },
    {
        name: "Soupe de lentilles",
        meal: "diner",
        ingredients: ["Lentilles", "Carottes", "Celeri", "Oignon", "Ail", "Curcuma", "Gingembre"],
        description: "Amidons + neutres. Riche en fibres prebiotiques pour le microbiote."
    },
    {
        name: "Tartine avocat-oeuf",
        meal: "petit-dejeuner",
        ingredients: ["Pain complet", "Avocat", "Oeufs", "Herbes fraiches"],
        description: "Amidons + neutres. Petit-dejeuner equilibre et rassasiant."
    },
    {
        name: "Poisson blanc et ratatouille",
        meal: "dejeuner",
        ingredients: ["Cabillaud", "Courgettes", "Aubergine", "Poivrons", "Tomate cuite", "Huile d'olive", "Herbes fraiches"],
        description: "Proteines + neutres. La tomate cuite est neutre, contrairement a la tomate crue !"
    },
    {
        name: "Bowl petit-dejeuner probiotique",
        meal: "petit-dejeuner",
        ingredients: ["Yaourt brebis", "Amandes", "Noix", "Graines de chia", "Pomme cuite"],
        description: "100% neutre + probiotiques. Ideal pour renforcer le microbiote."
    },
    {
        name: "Patate douce farcie",
        meal: "diner",
        ingredients: ["Patate douce", "Fromage de chevre", "Epinards", "Noix", "Huile d'olive"],
        description: "Amidon leger + neutres. Digestion facile et saveurs automnales."
    },
    {
        name: "Sardines en salade",
        meal: "dejeuner",
        ingredients: ["Sardines", "Salade verte", "Concombre", "Avocat", "Citron", "Huile d'olive"],
        description: "Proteines + acides + neutres. Riche en omega-3 et vitamine D."
    }
];

// === APP STATE ===
let selectedIngredients = [];
let savedRecipes = JSON.parse(localStorage.getItem("combifood_recipes") || "[]");

// === INITIALIZATION ===
document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    renderIngredientsList();
    renderSuggestions();
    renderSavedRecipes();
    setupEventListeners();
});

// === NAVIGATION ===
function initNavigation() {
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
            link.classList.add("active");
            document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
            document.getElementById(section).classList.add("active");
        });
    });
}

// === INGREDIENTS LIST ===
function renderIngredientsList(filter = "all", search = "") {
    const container = document.getElementById("ingredients-list");
    const searchLower = search.toLowerCase();

    const filtered = FOODS.filter(food => {
        const matchFamily = filter === "all" || food.family === filter;
        const matchSearch = !search || food.name.toLowerCase().includes(searchLower);
        return matchFamily && matchSearch;
    });

    container.innerHTML = filtered.map(food => {
        const isSelected = selectedIngredients.some(i => i.name === food.name);
        return `<div class="ingredient-chip ${isSelected ? "selected" : ""}"
                     data-name="${food.name}"
                     data-family="${food.family}"
                     data-subtype="${food.subtype || ""}"
                     title="${getFamilyLabel(food.family)}${food.subtype ? " (" + food.subtype + ")" : ""}">
                    ${food.emoji} ${food.name}
                </div>`;
    }).join("");

    // Add click handlers
    container.querySelectorAll(".ingredient-chip").forEach(chip => {
        chip.addEventListener("click", () => toggleIngredient(chip.dataset.name));
    });
}

function getFamilyLabel(family) {
    const labels = {
        proteins: "Proteine animale",
        starches: "Amidon",
        acids: "Acide",
        neutral: "Neutre"
    };
    return labels[family] || family;
}

// === INGREDIENT SELECTION ===
function toggleIngredient(name) {
    const idx = selectedIngredients.findIndex(i => i.name === name);
    if (idx >= 0) {
        selectedIngredients.splice(idx, 1);
    } else {
        const food = FOODS.find(f => f.name === name);
        if (food) selectedIngredients.push(food);
    }
    updateRecipePanel();
    // Re-render to update selected state
    const activeFilter = document.querySelector(".filter-btn.active")?.dataset.filter || "all";
    const search = document.getElementById("ingredient-search")?.value || "";
    renderIngredientsList(activeFilter, search);
}

function removeIngredient(name) {
    selectedIngredients = selectedIngredients.filter(i => i.name !== name);
    updateRecipePanel();
    const activeFilter = document.querySelector(".filter-btn.active")?.dataset.filter || "all";
    const search = document.getElementById("ingredient-search")?.value || "";
    renderIngredientsList(activeFilter, search);
}

// === RECIPE PANEL UPDATE ===
function updateRecipePanel() {
    const container = document.getElementById("selected-ingredients");
    const warningsContainer = document.getElementById("combination-warnings");
    const indicator = document.getElementById("compatibility-indicator");
    const scoreSection = document.getElementById("digestion-score");
    const saveBtn = document.getElementById("save-recipe");

    if (selectedIngredients.length === 0) {
        container.innerHTML = '<p class="empty-message">Cliquez sur des ingredients pour les ajouter</p>';
        warningsContainer.innerHTML = "";
        indicator.className = "compatibility-indicator";
        indicator.innerHTML = '<span class="compat-icon">&#9898;</span><span class="compat-text">Ajoutez des ingredients pour commencer</span>';
        scoreSection.style.display = "none";
        saveBtn.disabled = true;
        return;
    }

    // Render selected ingredients
    container.innerHTML = selectedIngredients.map(food =>
        `<div class="selected-ingredient" data-family="${food.family}">
            ${food.emoji} ${food.name}
            <button class="remove-btn" onclick="removeIngredient('${food.name.replace(/'/g, "\\'")}')">&times;</button>
        </div>`
    ).join("");

    // Check combinations
    const analysis = analyzeCombinations();

    // Render warnings
    warningsContainer.innerHTML = analysis.warnings.map(w =>
        `<div class="warning-item ${w.severity}">
            <span class="warning-icon">${w.severity === "error" ? "\u274C" : w.severity === "caution" ? "\u26A0\uFE0F" : "\u2705"}</span>
            <span>${w.message}</span>
        </div>`
    ).join("");

    // Update compatibility indicator
    if (analysis.hasErrors) {
        indicator.className = "compatibility-indicator bad";
        indicator.innerHTML = '<span class="compat-icon">\u274C</span><span class="compat-text">Mauvaise combinaison detectee !</span>';
    } else if (analysis.hasCautions) {
        indicator.className = "compatibility-indicator warning";
        indicator.innerHTML = '<span class="compat-icon">\u26A0\uFE0F</span><span class="compat-text">Combinaison delicate - a surveiller</span>';
    } else {
        indicator.className = "compatibility-indicator good";
        indicator.innerHTML = '<span class="compat-icon">\u2705</span><span class="compat-text">Excellente combinaison !</span>';
    }

    // Update score
    scoreSection.style.display = "block";
    const scoreFill = document.getElementById("score-fill");
    const scoreText = document.getElementById("score-text");
    scoreFill.style.width = analysis.score + "%";

    if (analysis.score >= 80) {
        scoreFill.style.background = "var(--color-good)";
        scoreText.textContent = `${analysis.score}% - Excellent pour la digestion et le microbiote !`;
    } else if (analysis.score >= 50) {
        scoreFill.style.background = "var(--color-warning)";
        scoreText.textContent = `${analysis.score}% - Acceptable, mais peut etre ameliore.`;
    } else {
        scoreFill.style.background = "var(--color-bad)";
        scoreText.textContent = `${analysis.score}% - Combinaison problematique pour la digestion.`;
    }

    saveBtn.disabled = false;
}

// === COMBINATION ANALYSIS ===
function analyzeCombinations() {
    const warnings = [];
    let hasErrors = false;
    let hasCautions = false;
    const checkedPairs = new Set();

    // Get unique families present
    const familiesPresent = [...new Set(selectedIngredients.map(i => i.family))];

    // Check all pairs of different families
    for (let i = 0; i < selectedIngredients.length; i++) {
        for (let j = i + 1; j < selectedIngredients.length; j++) {
            const a = selectedIngredients[i];
            const b = selectedIngredients[j];
            if (a.family === b.family) continue;

            const pairKey = [a.family, b.family].sort().join("-") +
                            (a.subtype || "") + (b.subtype || "");
            if (checkedPairs.has(pairKey)) continue;
            checkedPairs.add(pairKey);

            const result = COMBINATION_RULES.check(a.family, b.family, a.subtype, b.subtype);
            if (result.severity === "error") hasErrors = true;
            if (result.severity === "caution") hasCautions = true;
            warnings.push(result);
        }
    }

    // Calculate score
    let score = 100;
    if (hasErrors) score -= 50;
    if (hasCautions) score -= 20;

    // Bonus for diversity
    const neutralCount = selectedIngredients.filter(i => i.family === "neutral").length;
    if (neutralCount >= 3) score = Math.min(100, score + 5);

    // Bonus for probiotic/prebiotic ingredients
    const probiotics = selectedIngredients.filter(i =>
        ["Yaourt brebis", "Yaourt chevre"].includes(i.name)
    );
    const prebiotics = selectedIngredients.filter(i =>
        ["Ail", "Oignon", "Graines de chia", "Graines de lin"].includes(i.name)
    );
    if (probiotics.length > 0) {
        score = Math.min(100, score + 5);
        warnings.push({
            severity: "tip",
            message: `${probiotics.map(p => p.name).join(", ")} : excellent pour le microbiote ! Riche en probiotiques naturels.`
        });
    }
    if (prebiotics.length > 0) {
        score = Math.min(100, score + 5);
        warnings.push({
            severity: "tip",
            message: `${prebiotics.map(p => p.name).join(", ")} : prebiotiques qui nourrissent les bonnes bacteries du microbiote.`
        });
    }

    score = Math.max(0, Math.min(100, score));

    return { warnings, hasErrors, hasCautions, score };
}

// === SAVE / LOAD RECIPES ===
function saveRecipe() {
    const name = document.getElementById("recipe-name").value.trim();
    const meal = document.getElementById("recipe-meal").value;

    if (!name) {
        alert("Veuillez donner un nom a votre recette.");
        return;
    }
    if (selectedIngredients.length < 2) {
        alert("Ajoutez au moins 2 ingredients.");
        return;
    }

    const analysis = analyzeCombinations();
    const recipe = {
        id: Date.now(),
        name,
        meal,
        ingredients: selectedIngredients.map(i => ({ name: i.name, family: i.family, emoji: i.emoji })),
        score: analysis.score,
        createdAt: new Date().toISOString()
    };

    savedRecipes.push(recipe);
    localStorage.setItem("combifood_recipes", JSON.stringify(savedRecipes));
    renderSavedRecipes();

    // Clear form
    clearRecipe();
    document.getElementById("recipe-name").value = "";

    // Navigate to saved recipes
    document.querySelector('[data-section="my-recipes"]').click();
}

function deleteRecipe(id) {
    savedRecipes = savedRecipes.filter(r => r.id !== id);
    localStorage.setItem("combifood_recipes", JSON.stringify(savedRecipes));
    renderSavedRecipes();
}

function clearRecipe() {
    selectedIngredients = [];
    updateRecipePanel();
    const activeFilter = document.querySelector(".filter-btn.active")?.dataset.filter || "all";
    renderIngredientsList(activeFilter, "");
    document.getElementById("ingredient-search").value = "";
}

function renderSavedRecipes() {
    const container = document.getElementById("saved-recipes");
    if (savedRecipes.length === 0) {
        container.innerHTML = '<p class="empty-message">Aucune recette sauvegardee. Creez votre premiere recette !</p>';
        return;
    }

    const mealLabels = {
        "petit-dejeuner": "Petit-dejeuner",
        "dejeuner": "Dejeuner",
        "diner": "Diner",
        "collation": "Collation"
    };

    container.innerHTML = savedRecipes.map(recipe => `
        <div class="recipe-card">
            <button class="delete-recipe" onclick="deleteRecipe(${recipe.id})" title="Supprimer">&times;</button>
            <h4>${escapeHtml(recipe.name)}</h4>
            <div class="meal-type">${mealLabels[recipe.meal] || recipe.meal}</div>
            <div class="recipe-ingredients">
                ${recipe.ingredients.map(i =>
                    `<span class="selected-ingredient" data-family="${i.family}">${i.emoji} ${i.name}</span>`
                ).join("")}
            </div>
            <div class="recipe-score" style="color: ${recipe.score >= 80 ? 'var(--color-good)' : recipe.score >= 50 ? 'var(--color-warning)' : 'var(--color-bad)'}">
                Score digestion : ${recipe.score}%
            </div>
        </div>
    `).join("");
}

// === SUGGESTIONS ===
function renderSuggestions() {
    const container = document.getElementById("suggestions-list");
    const mealLabels = {
        "petit-dejeuner": "Petit-dejeuner",
        "dejeuner": "Dejeuner",
        "diner": "Diner",
        "collation": "Collation"
    };

    container.innerHTML = SUGGESTIONS.map((s, idx) => {
        const foods = s.ingredients.map(name => FOODS.find(f => f.name === name)).filter(Boolean);
        return `
            <div class="suggestion-card" onclick="loadSuggestion(${idx})">
                <h4>${s.name}</h4>
                <div class="meal-type">${mealLabels[s.meal] || s.meal}</div>
                <div class="suggestion-ingredients">
                    ${foods.map(f =>
                        `<span class="suggestion-chip" style="background: ${getFamilyColor(f.family)}">${f.emoji} ${f.name}</span>`
                    ).join("")}
                </div>
                <p class="suggestion-desc">${s.description}</p>
            </div>
        `;
    }).join("");
}

function loadSuggestion(index) {
    const suggestion = SUGGESTIONS[index];
    selectedIngredients = suggestion.ingredients
        .map(name => FOODS.find(f => f.name === name))
        .filter(Boolean);

    document.getElementById("recipe-name").value = suggestion.name;
    document.getElementById("recipe-meal").value = suggestion.meal;

    // Navigate to recipe builder
    document.querySelector('[data-section="recipe-builder"]').click();
    updateRecipePanel();
    const activeFilter = document.querySelector(".filter-btn.active")?.dataset.filter || "all";
    renderIngredientsList(activeFilter, "");
}

function getFamilyColor(family) {
    const colors = {
        proteins: "rgba(224,122,95,0.2)",
        starches: "rgba(212,168,75,0.2)",
        acids: "rgba(90,138,114,0.2)",
        neutral: "rgba(111,179,184,0.2)"
    };
    return colors[family] || "#eee";
}

// === EVENT LISTENERS ===
function setupEventListeners() {
    // Search
    document.getElementById("ingredient-search").addEventListener("input", (e) => {
        const activeFilter = document.querySelector(".filter-btn.active")?.dataset.filter || "all";
        renderIngredientsList(activeFilter, e.target.value);
    });

    // Family filter
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const search = document.getElementById("ingredient-search")?.value || "";
            renderIngredientsList(btn.dataset.filter, search);
        });
    });

    // Save
    document.getElementById("save-recipe").addEventListener("click", saveRecipe);

    // Clear
    document.getElementById("clear-recipe").addEventListener("click", clearRecipe);
}

// === UTILS ===
function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}
