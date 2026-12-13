// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Load 2024 character data, preview granted proficiencies, and collect proficiency choices in a modal.
const API_ORIGIN = "https://www.dnd5eapi.co";
const API_ROOT = "/api/2024";

// [AI-Assisted: Copilot SDK | 2026-11-11]
// Intent: Fill the twelve 2024 Player's Handbook background entries that are not exposed by the API's SRD-only index.
const ADDITIONAL_2024_BACKGROUNDS = [
    {
        index: "artisan",
        name: "Artisan",
        overview: "You make useful goods and have experience working with customers.",
        abilities: ["str", "dex", "int"],
        feat: "Crafter",
        featSummary: "Adds artisan-tool training and benefits related to crafting and buying nonmagical gear.",
        skills: ["Investigation", "Persuasion"],
        toolChoice: "Artisan's Tools",
        equipment: "(A) Artisan's Tools (the chosen type), 2 Pouches, Traveler's Clothes, 32 GP; or (B) 50 GP."
    },
    {
        index: "charlatan",
        name: "Charlatan",
        overview: "You rely on deception, disguise, and quick hands to get by.",
        abilities: ["dex", "con", "cha"],
        feat: "Skilled",
        featSummary: "Grants proficiency in three skills or tools of your choice.",
        skills: ["Deception", "Sleight of Hand"],
        tools: ["Forgery Kit"],
        equipment: "(A) Forgery Kit, Costume, Fine Clothes, 15 GP; or (B) 50 GP."
    },
    {
        index: "entertainer",
        name: "Entertainer",
        overview: "You perform for audiences and know how to hold their attention.",
        abilities: ["str", "dex", "cha"],
        feat: "Musician",
        featSummary: "Grants musical-instrument training and can share Heroic Inspiration after a performance during a rest.",
        skills: ["Acrobatics", "Performance"],
        toolChoice: "Musical Instruments",
        equipment: "(A) Musical Instrument (the chosen type), 2 Costumes, Mirror, Perfume, Traveler's Clothes, 11 GP; or (B) 50 GP."
    },
    {
        index: "farmer",
        name: "Farmer",
        overview: "You have practical experience with animals, crops, and physical work.",
        abilities: ["str", "con", "wis"],
        feat: "Tough",
        featSummary: "Increases your maximum Hit Points at level 1 and again whenever you gain a level.",
        skills: ["Animal Handling", "Nature"],
        tools: ["Carpenter's Tools"],
        equipment: "(A) Sickle, Carpenter's Tools, Healer's Kit, Iron Pot, Shovel, Traveler's Clothes, 30 GP; or (B) 50 GP."
    },
    {
        index: "guard",
        name: "Guard",
        overview: "You have experience keeping watch and protecting a community.",
        abilities: ["str", "int", "wis"],
        feat: "Alert",
        featSummary: "Improves initiative and lets you exchange initiative with a willing ally after the roll.",
        skills: ["Athletics", "Perception"],
        toolChoice: "Gaming Sets",
        equipment: "(A) Spear, Light Crossbow, 20 Bolts, Gaming Set (the chosen type), Hooded Lantern, Manacles, Quiver, Traveler's Clothes, 12 GP; or (B) 50 GP."
    },
    {
        index: "guide",
        name: "Guide",
        overview: "You know how to travel quietly and find your way through the wilds.",
        abilities: ["dex", "con", "wis"],
        feat: "Magic Initiate",
        featNote: "Druid",
        featSummary: "Grants two Druid cantrips and one level-1 Druid spell, with one free spell casting per Long Rest.",
        skills: ["Stealth", "Survival"],
        tools: ["Cartographer's Tools"],
        equipment: "(A) Shortbow, 20 Arrows, Cartographer's Tools, Bedroll, Quiver, Tent, Traveler's Clothes, 3 GP; or (B) 50 GP."
    },
    {
        index: "hermit",
        name: "Hermit",
        overview: "You have lived apart from society and developed practical and spiritual knowledge.",
        abilities: ["con", "wis", "cha"],
        feat: "Healer",
        featSummary: "Improves the healing you can provide with a Healer's Kit.",
        skills: ["Medicine", "Religion"],
        tools: ["Herbalism Kit"],
        equipment: "(A) Quarterstaff, Herbalism Kit, Bedroll, Book (philosophy), Lamp, 3 flasks of Oil, Traveler's Clothes, 16 CP; or (B) 50 GP."
    },
    {
        index: "merchant",
        name: "Merchant",
        overview: "You trade goods and negotiate with customers along your route.",
        abilities: ["con", "int", "cha"],
        feat: "Lucky",
        featSummary: "Grants Luck points you can spend to influence D20 Tests; you regain them after a Long Rest.",
        skills: ["Animal Handling", "Persuasion"],
        tools: ["Navigator's Tools"],
        equipment: "(A) Navigator's Tools, 2 Pouches, Traveler's Clothes, 22 GP; or (B) 50 GP."
    },
    {
        index: "noble",
        name: "Noble",
        overview: "You were raised among privilege and learned the customs of formal society.",
        abilities: ["str", "int", "cha"],
        feat: "Skilled",
        featSummary: "Grants proficiency in three skills or tools of your choice.",
        skills: ["History", "Persuasion"],
        toolChoice: "Gaming Sets",
        equipment: "(A) Gaming Set (the chosen type), Fine Clothes, Perfume, 29 GP; or (B) 50 GP."
    },
    {
        index: "sailor",
        name: "Sailor",
        overview: "You have worked at sea and learned to navigate and keep your balance.",
        abilities: ["str", "dex", "wis"],
        feat: "Tavern Brawler",
        featSummary: "Improves your unarmed strikes and use of improvised weapons.",
        skills: ["Acrobatics", "Perception"],
        tools: ["Navigator's Tools"],
        equipment: "(A) Dagger, Navigator's Tools, Rope, Traveler's Clothes, 20 GP; or (B) 50 GP."
    },
    {
        index: "scribe",
        name: "Scribe",
        overview: "You create, organize, and preserve written records.",
        abilities: ["dex", "int", "wis"],
        feat: "Skilled",
        featSummary: "Grants proficiency in three skills or tools of your choice.",
        skills: ["Investigation", "Perception"],
        tools: ["Calligrapher's Supplies"],
        equipment: "(A) Calligrapher's Supplies, Fine Clothes, Lamp, 3 flasks of Oil, 12 sheets of Parchment, 23 GP; or (B) 50 GP."
    },
    {
        index: "wayfarer",
        name: "Wayfarer",
        overview: "You learned to find your way and make do while living on the road.",
        abilities: ["dex", "wis", "cha"],
        feat: "Lucky",
        featSummary: "Grants Luck points you can spend to influence D20 Tests; you regain them after a Long Rest.",
        skills: ["Insight", "Stealth"],
        tools: ["Thieves' Tools"],
        equipment: "(A) 2 Daggers, Thieves' Tools, Gaming Set (any type), Bedroll, 2 Pouches, Traveler's Clothes, 16 GP; or (B) 50 GP."
    }
];

const ADDITIONAL_2024_TOOL_OPTIONS = {
    "Artisan's Tools": [
        "Alchemist's Supplies", "Brewer's Supplies", "Calligrapher's Supplies", "Carpenter's Tools",
        "Cartographer's Tools", "Cobbler's Tools", "Cook's Utensils", "Glassblower's Tools",
        "Jeweler's Tools", "Leatherworker's Tools", "Mason's Tools", "Painter's Supplies",
        "Potter's Tools", "Smith's Tools", "Tinker's Tools", "Weaver's Tools", "Woodcarver's Tools"
    ],
    "Gaming Sets": ["Dice", "Dragonchess", "Playing Cards", "Three-Dragon Ante"],
    "Musical Instruments": [
        "Bagpipes", "Drum", "Dulcimer", "Flute", "Horn", "Lute", "Lyre", "Pan Flute", "Shawm", "Viol"
    ]
};

const selects = {
    species: document.querySelector("#species-select"),
    class: document.querySelector("#class-select"),
    background: document.querySelector("#background-select")
};
const randomButtons = {
    species: document.querySelector("#species-random"),
    class: document.querySelector("#class-random"),
    background: document.querySelector("#background-random")
};
const selectedNameLabels = {
    species: document.querySelector("#species-selected-name"),
    class: document.querySelector("#class-selected-name"),
    background: document.querySelector("#background-selected-name")
};
const infoButtons = {
    species: document.querySelector('[data-choice-info="species"]'),
    class: document.querySelector('[data-choice-info="class"]'),
    background: document.querySelector('[data-choice-info="background"]')
};
const welcomePage = document.querySelector("#welcome-page");
const aboutPage = document.querySelector("#about-page");
const workflowProgressTemplate = document.querySelector("#workflow-progress-template");
const tutorialPromptModal = document.querySelector("#tutorial-prompt-modal");
const tutorialModal = document.querySelector("#tutorial-modal");
const tutorialCarouselElement = document.querySelector("#tutorial-carousel");
const tutorialPreviousButton = document.querySelector("#tutorial-previous");
const tutorialNextButton = document.querySelector("#tutorial-next");
const tutorialFinishButton = document.querySelector("#tutorial-finish");
const acceptTutorialButton = document.querySelector("#accept-tutorial");
const skipTutorialButton = document.querySelector("#skip-tutorial");
const tutorialCarousel = bootstrap.Carousel.getOrCreateInstance(tutorialCarouselElement, {
    interval: false,
    wrap: false
});
const speciesLineageButton = document.querySelector("#species-lineage-button");
const speciesLineageModal = document.querySelector("#species-lineage-modal");
const speciesLineageOptions = document.querySelector("#species-lineage-options");
const speciesLineageSharedRules = document.querySelector("#species-lineage-shared-rules");
const choiceInfoTooltip = document.querySelector("#choice-info-tooltip");
const choiceInfoTitle = document.querySelector("#choice-info-title");
const choiceInfoContent = document.querySelector("#choice-info-content");
const choiceInfoCloseButton = document.querySelector("#choice-info-close");
const selectionModal = document.querySelector("#selection-modal");
const selectionModalTitle = document.querySelector("#selection-modal-title");
const selectionOptionsElement = document.querySelector("#selection-options");
const nextButton = document.querySelector("#next-button");
const choicePrompt = document.querySelector("#choice-prompt");
const speciesChoiceGroupsElement = document.querySelector("#species-choice-groups");
const classChoiceGroupsElement = document.querySelector("#class-choice-groups");
const backgroundChoiceGroupsElement = document.querySelector("#background-choice-groups");
const choiceStatus = document.querySelector("#choice-status");
const finishButton = document.querySelector("#finish-button");
const savingThrowsValues = document.querySelector("#saving-throws-values");
const welcomeButton = document.querySelector("#start-character-creation");
const characterPage = document.querySelector("#character-page");
const proficiencyPage = document.querySelector("#proficiency-page");
const proficiencyModal = document.querySelector("#proficiency-modal");
const pointBuyPage = document.querySelector("#point-buy-page");
const backstoryPage = document.querySelector("#backstory-page");
const characterSheetPage = document.querySelector("#character-sheet-page");
let activeWorkflowPage = welcomePage;
let startTutorialAfterPrompt = false;
let startCreationAfterPrompt = false;
let startCreationAfterTutorial = false;
const abilityScoresElement = document.querySelector("#ability-scores");
const standardArrayPool = document.querySelector("#standard-array-scores");
const abilityScorePageTitle = document.querySelector("#ability-score-page-title");
const backgroundBonusControls = document.querySelector("#background-ability-bonuses");
const pointsRemainingElement = document.querySelector("#points-remaining");
const scoreMethodDescription = document.querySelector("#score-method-description");
const pointBuyStatus = document.querySelector("#point-buy-status");
const finishPointBuyButton = document.querySelector("#finish-point-buy");
const backstoryForm = document.querySelector("#backstory-form");
const armorChoiceSelect = document.querySelector("#armor-choice");
const armorChoiceList = document.querySelector("#armor-choice-list");
const wearingShieldInput = document.querySelector("#wearing-shield");
const armorClassPreview = document.querySelector("#armor-class-preview");
const armorProficiencyWarning = document.querySelector("#armor-proficiency-warning");
const startingEquipmentChoices = document.querySelector("#starting-equipment-choices");
const classWeaponChoice = document.querySelector("#class-weapon-choice");
const classWeaponStatus = document.querySelector("#class-weapon-status");
const characterSheetOutput = document.querySelector("#character-sheet-output");
const pointBuyInfoModal = document.querySelector("#point-buy-info");
const sectionInfoModal = document.querySelector("#section-info-modal");
const sectionInfoTitle = document.querySelector("#section-info-title");
const sectionInfoCopy = document.querySelector("#section-info-copy");

const selectedChoices = new Map();
const apiRequestCache = new Map();
const choiceImagePlaceholders = {
    species: document.querySelector("#species-image-placeholder"),
    class: document.querySelector("#class-image-placeholder"),
    background: document.querySelector("#background-image-placeholder")
};
const choiceLabels = {
    species: "Species",
    class: "Class",
    background: "Background"
};
// [AI-Assisted: Copilot SDK | 2026-12-12]
// Intent: Match species choices to the artwork files named for each species.
const speciesArtworkByName = new Map([
    ["dragonborn", "assets/img/dragonborn.png"],
    ["dwarf", "assets/img/dwarf.png"],
    ["elf", "assets/img/elf.png"],
    ["gnome", "assets/img/gnome.png"],
    ["goliath", "assets/img/goliath.png"],
    ["halfling", "assets/img/halfling.png"],
    ["human", "assets/img/human.png"],
    ["orc", "assets/img/orc.png"],
    ["tiefling", "assets/img/tiefling.png"]
]);
// [AI-Assisted: Copilot SDK | 2026-12-12]
// Intent: Match each class choice with the class artwork files added to the project.
const classArtworkByName = new Map([
    ["barbarian", "assets/img/image 3.png"],
    ["bard", "assets/img/image 4.png"],
    ["cleric", "assets/img/image 5.png"],
    ["druid", "assets/img/image 6.png"],
    ["fighter", "assets/img/image 7.png"],
    ["monk", "assets/img/image 8.png"],
    ["paladin", "assets/img/image 9.png"],
    ["ranger", "assets/img/image 10.png"],
    ["rogue", "assets/img/image 11.png"],
    ["sorcerer", "assets/img/image 12.png"],
    ["warlock", "assets/img/image 13.png"],
    ["wizard", "assets/img/image 14.png"]
]);
// [AI-Assisted: Copilot SDK | 2026-12-12]
// Intent: Pair alphabetically ordered background choices with their numbered artwork files.
const backgroundArtworkByName = new Map([
    ["acolyte", "assets/img/image 24.png"],
    ["artisan", "assets/img/image 25.png"],
    ["charlatan", "assets/img/image 26.png"],
    ["criminal", "assets/img/image 27.png"],
    ["entertainer", "assets/img/image 28.png"],
    ["farmer", "assets/img/image 29.png"],
    ["guard", "assets/img/image 30.png"],
    ["guide", "assets/img/image 31.png"],
    ["hermit", "assets/img/image 32.png"],
    ["merchant", "assets/img/image 33.png"],
    ["noble", "assets/img/image 34.png"],
    ["sage", "assets/img/image 35.png"],
    ["sailor", "assets/img/image 36.png"],
    ["scribe", "assets/img/image 37.png"],
    ["soldier", "assets/img/image 38.png"],
    ["wayfarer", "assets/img/image 39.png"]
]);
const renderedSelectionUrls = {
    species: "",
    class: "",
    background: ""
};
const choiceDetailData = {
    species: null,
    class: null,
    background: null
};
const choiceDetailErrors = {
    species: "",
    class: "",
    background: ""
};
let activeInfoType = "";
let selectedSpeciesLineage = null;
const abilityScores = {
    str: 8,
    dex: 8,
    con: 8,
    int: 8,
    wis: 8,
    cha: 8
};
const standardArrayScores = {
    str: null,
    dex: null,
    con: null,
    int: null,
    wis: null,
    cha: null
};
const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8];
let selectedStandardArrayScore = null;
let backgroundBonusMode = "two-one";
let backgroundBonusAssignments = { two: "", one: "" };
let scoreMethod = "standard-array";
const POINT_BUY_BUDGET = 27;
const POINT_COSTS = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
const ARMOR_OPTIONS = {
    unarmored: { label: "Clothing / unarmored", base: 10, dexCap: Infinity },
    padded: { label: "Padded armor", base: 11, dexCap: Infinity, proficiency: "light armor", stealthDisadvantage: true },
    leather: { label: "Leather armor", base: 11, dexCap: Infinity, proficiency: "light armor" },
    "studded-leather": { label: "Studded leather armor", base: 12, dexCap: Infinity, proficiency: "light armor" },
    hide: { label: "Hide armor", base: 12, dexCap: 2, proficiency: "medium armor" },
    "chain-shirt": { label: "Chain shirt", base: 13, dexCap: 2, proficiency: "medium armor" },
    "scale-mail": { label: "Scale mail", base: 14, dexCap: 2, proficiency: "medium armor", stealthDisadvantage: true },
    breastplate: { label: "Breastplate", base: 14, dexCap: 2, proficiency: "medium armor" },
    "half-plate": { label: "Half plate", base: 15, dexCap: 2, proficiency: "medium armor", stealthDisadvantage: true },
    "ring-mail": { label: "Ring mail", base: 14, dexCap: 0, proficiency: "heavy armor" },
    "chain-mail": { label: "Chain mail", base: 16, dexCap: 0, proficiency: "heavy armor", strengthRequirement: 13 },
    splint: { label: "Splint armor", base: 17, dexCap: 0, proficiency: "heavy armor", strengthRequirement: 15 },
    plate: { label: "Plate armor", base: 18, dexCap: 0, proficiency: "heavy armor", strengthRequirement: 15 }
};
const ABILITIES = [
    { key: "str", name: "Strength", summary: "Measures physical power, athletic effort, and force.", skills: ["Athletics"] },
    { key: "dex", name: "Dexterity", summary: "Measures agility, reflexes, balance, and precision.", skills: ["Acrobatics", "Sleight of Hand", "Stealth"] },
    { key: "con", name: "Constitution", summary: "Measures endurance, health, and resistance to hardship.", skills: [] },
    { key: "int", name: "Intelligence", summary: "Measures reasoning, memory, and learned knowledge.", skills: ["Arcana", "History", "Investigation", "Nature", "Religion"] },
    { key: "wis", name: "Wisdom", summary: "Measures awareness, intuition, and practical insight.", skills: ["Animal Handling", "Insight", "Medicine", "Perception", "Survival"] },
    { key: "cha", name: "Charisma", summary: "Measures confidence, presence, and social influence.", skills: ["Deception", "Intimidation", "Performance", "Persuasion"] }
];
let proficiencyRecords = new Map();
let currentCharacterData = null;
const selectedStartingEquipment = new Map();
let additionalWeaponName = "";
let weaponChoiceRequestId = 0;
let latestCharacterRequest = 0;

// [AI-Generated: Copilot SDK | 2026-12-04]
// Intent: Give each creation screen concise instructions accessible from its progress bar.
const WORKFLOW_STEPS = [
    {
        title: "Choose your character",
        description: "Choose a species, class, and background. If your species has lineages, select one before continuing."
    },
    {
        title: "Choose proficiencies",
        description: "Review granted proficiencies, make each required selection, and assign the background ability bonuses."
    },
    {
        title: "Set ability scores",
        description: "Assign every Standard Array score, or switch to Point Buy and spend all 27 points. Complete any background bonuses."
    },
    {
        title: "Add character details",
        description: "Enter a character name, review armor and equipment, then generate your character sheet."
    }
];

// [AI-Assisted: Copilot SDK | 2026-12-12]
// Intent: Open the tutorial slide that matches the current workflow step.
function addWorkflowProgress(page) {
    const step = Number(page.dataset.workflowStep);
    const { title, description } = WORKFLOW_STEPS[step - 1];
    const progress = workflowProgressTemplate.content.firstElementChild.cloneNode(true);
    const toggle = progress.querySelector(".workflow-progress-toggle");
    const label = progress.querySelector(".workflow-progress-label");
    const fill = progress.querySelector(".workflow-progress-fill");

    label.textContent = `Step ${step} of ${WORKFLOW_STEPS.length} · ${title}`;
    toggle.setAttribute("aria-label", `Step ${step} of ${WORKFLOW_STEPS.length}: ${title}. Open the tutorial slide.`);
    toggle.setAttribute("aria-description", description);
    fill.style.width = `${step / WORKFLOW_STEPS.length * 100}%`;
    toggle.addEventListener("click", () => showTutorialAtStep(step));

    page.prepend(progress);
}

[characterPage, proficiencyPage, pointBuyPage, backstoryPage]
    .forEach(addWorkflowProgress);

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Request a 2024 API resource and report unsuccessful HTTP responses.
async function fetchApi(path) {
    const requestUrl = path.startsWith("http")
        ? path
        : new URL(path, API_ORIGIN).toString();

    if (!apiRequestCache.has(requestUrl)) {
        const request = (async () => {
            const response = await fetch(requestUrl);
            if (!response.ok) {
                throw new Error(`Request failed (${response.status}) for ${requestUrl}`);
            }
            return response.json();
        })();
        apiRequestCache.set(requestUrl, request);
    }

    try {
        return await apiRequestCache.get(requestUrl);
    } catch (error) {
        apiRequestCache.delete(requestUrl);
        throw error;
    }
}

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Validate API collection response structure before using its results.
function readResults(payload, resourceName) {
    if (!Array.isArray(payload.results)) {
        throw new Error(`The API response for ${resourceName} did not contain a results list.`);
    }
    return payload.results;
}

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Fill one character dropdown with API options.
function populateSelect(selectElement, resources, placeholder) {
    selectElement.replaceChildren();

    const placeholderOption = document.createElement("option");
    placeholderOption.value = "";
    placeholderOption.textContent = placeholder;
    selectElement.append(placeholderOption);

    resources.forEach((resource) => {
        const option = document.createElement("option");
        option.value = resource.url;
        option.textContent = resource.name;
        selectElement.append(option);
    });

    selectElement.disabled = false;
}

// [AI-Assisted: Copilot SDK | 2026-11-11]
// Intent: Shape manually supplied 2024 backgrounds like the API records consumed throughout the character builder.
function createAdditionalBackgroundData(backgroundEntry) {
    const makeProficiency = (name, category) => ({
        index: `${category === "Skills" ? "skill" : "tool"}-${name.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
        name: `${category === "Skills" ? "Skill" : "Tool"}: ${name}`,
        type: category
    });
    const proficiencies = backgroundEntry.skills.map((skill) => makeProficiency(skill, "Skills"));
    backgroundEntry.tools?.forEach((tool) => proficiencies.push(makeProficiency(tool, "Tools")));

    const proficiencyChoices = [];
    if (backgroundEntry.toolChoice) {
        const options = ADDITIONAL_2024_TOOL_OPTIONS[backgroundEntry.toolChoice];
        if (!options) {
            throw new Error(`No tool proficiency options are defined for ${backgroundEntry.toolChoice}.`);
        }
        proficiencyChoices.push({
            desc: `Choose one ${backgroundEntry.toolChoice === "Musical Instruments" ? "Musical Instrument" : backgroundEntry.toolChoice === "Gaming Sets" ? "Gaming Set" : "kind of Artisan's Tools"}.`,
            choose: 1,
            type: "proficiencies",
            from: {
                option_set_type: "options_array",
                options: options.map((name) => ({
                    option_type: "reference",
                    item: makeProficiency(name, "Tools")
                }))
            }
        });
    }

    const [featName, featNote] = backgroundEntry.feat === "Magic Initiate"
        ? [backgroundEntry.feat, backgroundEntry.featNote]
        : [backgroundEntry.feat, ""];
    const [equipmentA, equipmentB] = backgroundEntry.equipment.split("; or (B) ");
    const background = {
        index: backgroundEntry.index,
        name: backgroundEntry.name,
        url: `manual-background:${backgroundEntry.index}`,
        description: backgroundEntry.overview,
        ability_scores: backgroundEntry.abilities.map((index) => ({ index, name: index.toLocaleUpperCase() })),
        feat: {
            index: featName.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
            name: featName,
            note: featNote,
            url: `manual-feat:${featName.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`
        },
        proficiencies,
        proficiency_choices: proficiencyChoices,
        equipment_options: [{
            desc: "Choose starting equipment option A or option B.",
            choose: 1,
            type: "equipment",
            from: {
                option_set_type: "options_array",
                options: [
                    { option_type: "manual_equipment", desc: equipmentA },
                    ...(equipmentB ? [{ option_type: "manual_equipment", desc: `(B) ${equipmentB}` }] : [])
                ]
            }
        }]
    };
    const backgroundFeat = {
        name: featName,
        description: backgroundEntry.featSummary
    };
    return { background, backgroundFeat };
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Load 2024 option collections and initialize the selection and randomizer controls.
async function loadResourceLists() {
    const [speciesPayload, classPayload, backgroundPayload, proficiencyPayload] = await Promise.all([
        fetchApi(`${API_ROOT}/species`),
        fetchApi(`${API_ROOT}/classes`),
        fetchApi(`${API_ROOT}/backgrounds`),
        fetchApi(`${API_ROOT}/proficiencies`)
    ]);

    populateSelect(selects.species, readResults(speciesPayload, "species"), "Choose a species");
    populateSelect(selects.class, readResults(classPayload, "classes"), "Choose a class");
    const backgroundResources = [
        ...readResults(backgroundPayload, "backgrounds"),
        ...ADDITIONAL_2024_BACKGROUNDS.map(({ index, name }) => ({
            index,
            name,
            url: `manual-background:${index}`
        }))
    ].sort((first, second) => first.name.localeCompare(second.name));
    populateSelect(selects.background, backgroundResources, "Choose a background");

    const proficiencyList = readResults(proficiencyPayload, "proficiencies");
    proficiencyRecords = new Map(proficiencyList.map((item) => [item.index, item]));
    Object.values(randomButtons).forEach((button) => {
        button.disabled = false;
    });
    document.querySelectorAll("[data-open-choice]").forEach((button) => {
        button.disabled = false;
    });
    Object.keys(selects).forEach(refreshChoiceControls);
}

// [AI-Assisted: Copilot SDK | 2026-12-13]
// Intent: Load only species, class, background, feat, and trait details used by the creator.
async function fetchSelectionData(type, url) {
    if (type === "species") {
        const species = await fetchApi(url);
        if (!Array.isArray(species.traits)) {
            throw new Error(`The ${species.name} response did not contain a trait list.`);
        }
        const [speciesTraits, speciesSubspecies] = await Promise.all([
            Promise.all(
                species.traits.map((trait) => fetchApi(trait.url))
            ),
            Promise.all((species.subspecies || []).map(async (subspeciesReference) => {
                const subspecies = await fetchApi(subspeciesReference.url);
                const traits = await Promise.all(
                    (subspecies.traits || []).map((trait) => fetchApi(trait.url))
                );
                return { subspecies, traits };
            }))
        ]);
        return { species, speciesTraits, speciesSubspecies };
    }

    if (type === "class") {
        const classDetails = await fetchApi(url);
        return { classDetails };
    }

    if (url.startsWith("manual-background:")) {
        const index = url.slice("manual-background:".length);
        const backgroundEntry = ADDITIONAL_2024_BACKGROUNDS.find((entry) => entry.index === index);
        if (!backgroundEntry) {
            throw new Error(`No additional 2024 background data is available for ${index}.`);
        }
        return createAdditionalBackgroundData(backgroundEntry);
    }

    const background = await fetchApi(url);
    const backgroundFeat = background.feat?.url ? await fetchApi(background.feat.url) : null;
    return { background, backgroundFeat };
}

// [AI-Assisted: Copilot SDK | 2026-12-12]
// Intent: Keep selected names, empty states, choice artwork, and Continue synchronized.
function refreshChoiceControls(type) {
    const select = selects[type];
    const selectedOption = select.selectedOptions[0];
    const selected = Boolean(select.value);
    const selectedName = selectedOption?.textContent.trim();
    const artworkKey = selectedName?.toLocaleLowerCase();
    const artworkPath = type === "class"
        ? classArtworkByName.get(artworkKey)
        : type === "species"
            ? speciesArtworkByName.get(artworkKey)
            : type === "background"
                ? backgroundArtworkByName.get(artworkKey)
                : undefined;
    selectedNameLabels[type].textContent = selectedOption?.textContent || `No ${type} selected`;
    infoButtons[type].disabled = !selected || renderedSelectionUrls[type] !== select.value;
    if (artworkPath) {
        const artwork = document.createElement("img");
        artwork.className = "choice-artwork";
        artwork.src = artworkPath;
        artwork.alt = "";
        choiceImagePlaceholders[type].replaceChildren(artwork);
    } else if (selected) {
        choiceImagePlaceholders[type].replaceChildren();
    } else {
        const emptyStateLabel = document.createElement("span");
        emptyStateLabel.className = "choice-image-placeholder-label";
        emptyStateLabel.textContent = `No ${choiceLabels[type]} selected`;
        choiceImagePlaceholders[type].replaceChildren(emptyStateLabel);
    }
    choiceImagePlaceholders[type].setAttribute(
        "aria-label",
        artworkPath
            ? `${selectedName} ${type} artwork`
            : selected
                ? `${choiceLabels[type]} image placeholder for ${selectedOption.textContent}`
                : `No ${choiceLabels[type]} selected`
    );
    if (type === "species") {
        const speciesData = choiceDetailData.species;
        const lineages = speciesData?.speciesSubspecies || [];
        const hasLoadedSelection = renderedSelectionUrls.species === select.value;
        const lineageAvailable = selected && hasLoadedSelection && lineages.length > 0;
        speciesLineageButton.hidden = !lineageAvailable;
        speciesLineageButton.setAttribute("aria-hidden", String(!lineageAvailable));
        speciesLineageButton.disabled = !lineageAvailable;
        if (lineageAvailable) {
            const selectedLineageName = selectedSpeciesLineage?.speciesIndex === speciesData?.species?.index
                ? lineages.find(({ subspecies }) => subspecies.index === selectedSpeciesLineage.subspeciesIndex)?.subspecies.name
                : "Choose lineage";
            const label = selectedLineageName
                ? `Lineage: ${selectedLineageName}`
                : "Choose lineage";
            speciesLineageButton.textContent = label;
            speciesLineageButton.title = label;
            speciesLineageButton.setAttribute("aria-label", label);
        }
    }

    refreshNextButton();
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Display detailed selection information in a scrollable overlay without expanding the character card.
function showChoiceInfo(type, button) {
    if (infoButtons[type].disabled) {
        return;
    }

    if (activeInfoType === type && !choiceInfoTooltip.classList.contains("d-none")) {
        closeChoiceInfo(false);
        return;
    }

    activeInfoType = type;
    choiceInfoTitle.textContent = `${choiceLabels[type]} information`;
    choiceInfoContent.replaceChildren();
    choiceInfoContent.scrollTop = 0;
    if (choiceDetailErrors[type]) {
        const errorMessage = document.createElement("p");
        errorMessage.className = "text-danger mb-0";
        errorMessage.textContent = choiceDetailErrors[type];
        choiceInfoContent.append(errorMessage);
    } else {
        renderSelectionDetails(type, choiceDetailData[type], choiceInfoContent);
    }

    choiceInfoTooltip.classList.remove("d-none");
    choiceInfoTooltip.setAttribute("aria-hidden", "false");
    button.setAttribute("aria-expanded", "true");
    positionChoiceInfo(button);
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Keep the information overlay within the viewport and choose space above or below its trigger.
function positionChoiceInfo(button = infoButtons[activeInfoType]) {
    if (!button || choiceInfoTooltip.classList.contains("d-none")) {
        return;
    }

    const trigger = button.getBoundingClientRect();
    const tooltip = choiceInfoTooltip.getBoundingClientRect();
    const margin = 8;
    const left = Math.min(
        Math.max(margin, trigger.left + (trigger.width - tooltip.width) / 2),
        window.innerWidth - tooltip.width - margin
    );
    const below = window.innerHeight - trigger.bottom - margin;
    const above = trigger.top - margin;
    const top = below >= tooltip.height || below >= above
        ? Math.min(trigger.bottom + margin, window.innerHeight - tooltip.height - margin)
        : Math.max(margin, trigger.top - tooltip.height - margin);

    choiceInfoTooltip.style.left = `${left}px`;
    choiceInfoTooltip.style.top = `${top}px`;
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Dismiss the information overlay and restore focus when dismissal is explicit.
function closeChoiceInfo(restoreFocus = true) {
    if (!activeInfoType) {
        return;
    }

    const trigger = infoButtons[activeInfoType];
    trigger.setAttribute("aria-expanded", "false");
    choiceInfoTooltip.classList.add("d-none");
    choiceInfoTooltip.setAttribute("aria-hidden", "true");
    activeInfoType = "";
    if (restoreFocus) {
        trigger.focus();
    }
}

// [AI-Assisted: Copilot SDK | 2026-11-11]
// Intent: Enable Continue after API loading and any required species lineage selection are complete.
function refreshNextButton() {
    const speciesData = currentCharacterData?.speciesSubspecies || [];
    const requiresLineage = speciesData.length > 0;
    const hasSelectedLineage = speciesData.some(({ subspecies }) => (
        subspecies.index === selectedSpeciesLineage?.subspeciesIndex
        && currentCharacterData.species.index === selectedSpeciesLineage.speciesIndex
    ));
    const ready = Boolean(currentCharacterData)
        && (!requiresLineage || hasSelectedLineage)
        && Object.keys(selects).every((type) => (
            selects[type].value
            && renderedSelectionUrls[type] === selects[type].value
        ));
    nextButton.disabled = !ready;
    nextButton.classList.toggle("btn-primary", ready);
    nextButton.classList.toggle("btn-secondary", !ready);
}

// [AI-Assisted: Copilot SDK | 2026-12-13]
// Intent: Keep subspecies-specific descriptions with their matching lineage options, including bare-name headings.
function openSpeciesLineageModal() {
    const data = choiceDetailData.species;
    const lineages = data?.speciesSubspecies || [];
    speciesLineageOptions.replaceChildren();
    speciesLineageSharedRules.replaceChildren();

    const parseLineageHeading = (line) => {
        const trimmedLine = line.trim();
        for (const lineage of lineages) {
            const lineageName = lineage.subspecies.name.split(":").at(-1).trim();
            const escapedName = lineageName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const match = trimmedLine.match(new RegExp(
                `^${escapedName}(?:\\s*\\([^)]*\\))?(?:\\s*([./:-])\\s*(.*))?$`,
                "i"
            ));
            if (match) {
                return {
                    lineage,
                    separator: match[1] || "",
                    benefitText: (match[2] || "").trim()
                };
            }
        }
        return null;
    };

    const lineageTraits = (data.speciesTraits || []).filter((trait) => (
        lineages.length > 0
        && lineages.some(({ subspecies }) => {
            if (subspecies.index.startsWith(`${trait.index}-`)) {
                return true;
            }
            return String(trait.description || "").split(/\r?\n/).some((line) => (
                Boolean(parseLineageHeading(line))
            ));
        })
    ));
    const sharedTraitContent = lineageTraits.map((trait) => {
        const lines = String(trait.description || "").split(/\r?\n/);
        const benefits = new Map();
        const sharedFooterLines = [];
        let currentBenefit = null;
        let firstBenefitLine = lines.length;

        lines.forEach((line, lineIndex) => {
            const trimmedLine = line.trim();
            const lineageHeading = parseLineageHeading(trimmedLine);

            if (lineageHeading) {
                firstBenefitLine = Math.min(firstBenefitLine, lineIndex);
                currentBenefit = lineageHeading.lineage.subspecies.index;
                let benefitText = lineageHeading.benefitText;
                if (trait.name === "Draconic Ancestry" && lineageHeading.separator === "/") {
                    benefitText = `Damage type: ${benefitText}`;
                }
                benefits.set(currentBenefit, benefitText ? [benefitText] : []);
            } else if (currentBenefit && trimmedLine) {
                if (/when you select the lineage/i.test(trimmedLine)) {
                    sharedFooterLines.push(trimmedLine);
                } else {
                    benefits.get(currentBenefit).push(trimmedLine);
                }
            }
        });

        const sharedLines = lines.slice(0, firstBenefitLine);
        while (sharedLines.length && !sharedLines.at(-1).trim()) {
            sharedLines.pop();
        }
        if (firstBenefitLine < lines.length) {
            if (/^.+\s*\/\s*damage type$/i.test(sharedLines.at(-1) || "")) {
                sharedLines.pop();
            }
            if (/\b(?:lineages?|ancestors?)\s*:?\s*$/i.test(sharedLines.at(-1) || "")) {
                sharedLines.pop();
            }
        }
        sharedLines.push(...sharedFooterLines);

        return {
            trait,
            sharedDescription: sharedLines.join("\n").trim(),
            benefits: new Map([...benefits].map(([index, benefitLines]) => [
                index,
                benefitLines.join("\n").trim()
            ]))
        };
    });
    const visibleSharedRules = sharedTraitContent.filter(({ sharedDescription }) => sharedDescription);
    speciesLineageSharedRules.classList.toggle("d-none", !visibleSharedRules.length);
    if (visibleSharedRules.length) {
        const sharedHeading = document.createElement("h3");
        sharedHeading.className = "h5";
        sharedHeading.textContent = "Shared rules";
        speciesLineageSharedRules.append(sharedHeading);
        visibleSharedRules.forEach(({ trait, sharedDescription }) => {
            const traitHeading = document.createElement("h4");
            traitHeading.className = "h6";
            traitHeading.textContent = trait.name;
            const traitDescription = document.createElement("p");
            traitDescription.className = "mb-2";
            traitDescription.style.whiteSpace = "pre-line";
            traitDescription.textContent = sharedDescription || "No description provided by the API.";
            speciesLineageSharedRules.append(traitHeading, traitDescription);
        });
    }

    lineages.forEach(({ subspecies, traits }) => {
        const entry = document.createElement("article");
        entry.className = "choice-option";
        const heading = document.createElement("div");
        heading.className = "d-flex justify-content-between align-items-center gap-2";
        const name = document.createElement("h3");
        name.className = "h6 mb-0";
        name.textContent = subspecies.name;

        const isSelected = selectedSpeciesLineage?.speciesIndex === data.species.index
            && selectedSpeciesLineage.subspeciesIndex === subspecies.index;
        const selectLabel = document.createElement("label");
        selectLabel.className = "lineage-select-control";
        const selectInput = document.createElement("input");
        selectInput.type = "radio";
        selectInput.name = "species-lineage-choice";
        selectInput.value = subspecies.index;
        selectInput.checked = isSelected;
        selectInput.setAttribute("aria-label", `Select ${subspecies.name}`);
        selectInput.addEventListener("change", () => {
            selectedSpeciesLineage = {
                speciesIndex: data.species.index,
                subspeciesIndex: subspecies.index
            };
            refreshChoiceControls("species");
            speciesLineageOptions.querySelectorAll(".lineage-select-control").forEach((label) => {
                const radio = label.querySelector("input");
                const selected = radio.value === subspecies.index;
                radio.checked = selected;
                label.querySelector("span").textContent = selected ? "Selected" : "Select";
            });
            if (currentCharacterData) {
                renderChoiceGroups();
            }
        });
        const selectText = document.createElement("span");
        selectText.textContent = isSelected ? "Selected" : "Select";
        selectLabel.append(selectInput, selectText);
        heading.append(name, selectLabel);
        entry.append(heading);

        const benefitDescriptions = sharedTraitContent
            .map(({ benefits }) => benefits.get(subspecies.index))
            .filter(Boolean);
        const benefitDescription = document.createElement("p");
        benefitDescription.className = "mt-2 mb-0";
        const apiBenefit = benefitDescriptions.join("\n");
        const hasBriefBenefit = benefitDescriptions.some((description) => description.length <= 50);
        const uniqueTraitDescriptions = benefitDescriptions.length ? [] : traits
            .map((trait) => trait.description)
            .filter(Boolean)
            .filter((description) => !apiBenefit.includes(description));
        benefitDescription.textContent = [apiBenefit, ...uniqueTraitDescriptions].filter(Boolean).join("\n");
        if (benefitDescription.textContent) {
            benefitDescription.style.whiteSpace = "pre-line";
            entry.append(benefitDescription);
        }

        const additionalTraits = !benefitDescriptions.length || hasBriefBenefit
            ? traits.filter((trait) => (
                trait.description && !benefitDescription.textContent.includes(trait.description)
            ))
            : [];
        if (additionalTraits.length || subspecies.description) {
            const details = document.createElement("details");
            details.className = "mt-2";
            const summary = document.createElement("summary");
            summary.className = "small";
            summary.textContent = "Find more about this lineage";
            details.append(summary);
            additionalTraits.forEach((trait) => appendApiDisclosure(
                details,
                `${trait.level ? `Level ${trait.level}: ` : ""}${trait.name}`,
                trait.description || "No description provided by the API."
            ));
            if (subspecies.description) {
                const description = document.createElement("p");
                description.className = "small text-body-secondary mt-2 mb-0";
                description.textContent = subspecies.description;
                details.append(description);
            }
            entry.append(details);
        }
        speciesLineageOptions.append(entry);
    });

    bootstrap.Modal.getOrCreateInstance(speciesLineageModal).show();
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Show every API option in a modal and load its expandable API details when requested.
function openSelectionModal(type) {
    selectionModalTitle.textContent = `Choose a ${choiceLabels[type].toLowerCase()}`;
    selectionOptionsElement.replaceChildren();

    const options = [...selects[type].options].filter((option) => option.value);
    options.forEach((option) => {
        const entry = document.createElement("article");
        entry.className = "choice-option";

        const heading = document.createElement("div");
        heading.className = "d-flex justify-content-between align-items-center gap-2";

        const name = document.createElement("h3");
        name.className = "h6 mb-0";
        name.textContent = option.textContent;

        const chooseButton = document.createElement("button");
        chooseButton.className = "btn btn-primary btn-sm";
        chooseButton.type = "button";
        chooseButton.textContent = option.value === selects[type].value ? "Selected" : "Choose";
        chooseButton.disabled = option.value === selects[type].value;
        chooseButton.addEventListener("click", () => {
            selects[type].value = option.value;
            selects[type].dispatchEvent(new Event("change"));
            bootstrap.Modal.getOrCreateInstance(selectionModal).hide();
        });

        heading.append(name, chooseButton);
        entry.append(heading);

        const preview = document.createElement("details");
        preview.dataset.choicePreview = "true";
        const summary = document.createElement("summary");
        summary.className = "small";
        summary.textContent = "Find more about this option";
        const previewContent = document.createElement("div");
        previewContent.className = "mt-2";
        previewContent.textContent = "Open to load API details.";
        preview.append(summary, previewContent);
        preview.addEventListener("toggle", async () => {
            if (!preview.open || preview.dataset.loaded === "true" || preview.dataset.loading === "true") {
                return;
            }

            preview.dataset.loading = "true";
            previewContent.textContent = "Loading API details…";
            try {
                const data = await fetchSelectionData(type, option.value);
                previewContent.replaceChildren();
                renderSelectionDetails(type, data, previewContent);
                preview.dataset.loaded = "true";
            } catch (error) {
                const message = document.createElement("p");
                message.className = "text-danger mb-0";
                message.textContent = `Could not load this option: ${error.message}`;
                previewContent.replaceChildren(message);
                console.error(`Could not load ${type} option details:`, error);
            } finally {
                delete preview.dataset.loading;
            }
        });
        entry.append(preview);
        selectionOptionsElement.append(entry);
    });

    bootstrap.Modal.getOrCreateInstance(selectionModal).show();
}

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Convert API proficiency names into concise display labels.
function displayProficiencyName(item) {
    return (item.name || "").replace(/^(skill|tool|saving throw):\s*/i, "");
}

// [AI-Assisted: Copilot SDK | 2026-12-12]
// Intent: Keep proficiency-choice instructions concise because the selectable options are listed below.
function getChoiceDescription(choice) {
    const count = Number(choice.choose) || 0;
    if (count === 0) {
        return "No proficiencies to choose.";
    }

    const proficiencyLabel = count === 1 ? "proficiency" : "proficiencies";
    return `Choose ${count} ${proficiencyLabel}.`;
}

// [AI-Assisted: Copilot SDK | 2026-11-11]
// Intent: Title-case nested category labels such as the Monk's Artisan's Tools and Musical Instrument choices.
function capitalizeChoiceLabel(label) {
    return label.replace(/(^|\s)\S/g, (letter) => letter.toLocaleUpperCase());
}

// [AI-Assisted: Copilot SDK | 2026-12-13]
// Intent: Extract direct options and give nested proficiency choices distinct, descriptive labels.
function getChoiceOptions(choice) {
    if (!Array.isArray(choice.from?.options)) {
        return [];
    }
    return choice.from.options.map((option) => {
        const item = option.item || option.of;
        if (item?.name) {
            return item;
        }
        if (option.option_type === "choice" && option.choice) {
            const name = capitalizeChoiceLabel(option.choice.desc || getChoiceDescription(option.choice));
            const index = `nested-choice-${name.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
            return { index, name, nestedChoice: option.choice };
        }
        return null;
    }).filter(Boolean);
}

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Give proficiency choice options a stable identity.
function getOptionKey(option) {
    return option.index || option.url || option.name;
}

// [AI-Assisted: Copilot SDK | 2026-12-01]
// Intent: Compare fixed and selectable proficiencies consistently across class and background choices.
function getProficiencyIdentity(option) {
    const proficiency = proficiencyRecords.get(option.index) || option;
    return `${getProficiencyCategory(proficiency)}:${displayProficiencyName(proficiency).trim().toLocaleLowerCase()}`;
}

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Normalize class/background choice arrays and species trait choice objects.
function normalizeChoices(choices) {
    if (Array.isArray(choices)) {
        return choices;
    }
    return choices ? [choices] : [];
}

// [AI-Assisted: Copilot SDK | 2026-11-11]
// Intent: Combine direct and nested proficiency choices across the selected character options and lineage.
function getChoiceGroups() {
    if (!currentCharacterData) {
        return [];
    }

    const { species, classDetails, background, speciesTraits } = currentCharacterData;
    const sources = [
        {
            key: `class-${classDetails.index}`,
            category: "class",
            label: `${classDetails.name} class`,
            choices: normalizeChoices(classDetails.proficiency_choices)
        },
        {
            key: `background-${background.index}`,
            category: "background",
            label: `${background.name} background`,
            choices: normalizeChoices(background.proficiency_choices)
        },
        ...speciesTraits.map((trait) => ({
            key: `species-${species.index}-${trait.index}`,
            category: "species",
            label: `${species.name}: ${trait.name}`,
            choices: normalizeChoices(trait.proficiency_choices)
        })),
        ...(selectedSpeciesLineage?.speciesIndex === species.index
            ? (currentCharacterData.speciesSubspecies || [])
                .filter(({ subspecies }) => subspecies.index === selectedSpeciesLineage.subspeciesIndex)
                .flatMap(({ subspecies, traits }) => traits.map((trait) => ({
                    key: `species-${species.index}-${subspecies.index}-${trait.index}`,
                    category: "species",
                    label: `${species.name} (${subspecies.name}): ${trait.name}`,
                    choices: normalizeChoices(trait.proficiency_choices)
                })))
            : [])
    ];

    return sources.flatMap((source) => source.choices
        .filter((choice) => !choice.type || choice.type === "proficiencies")
        .flatMap((choice, index) => {
            const options = getChoiceOptions(choice);
            const id = `${source.key}-choice-${index}`;
            const availableOptions = new Set(options.map(getOptionKey));
            const savedChoices = selectedChoices.get(id) || [];
            selectedChoices.set(id, savedChoices.filter((key) => availableOptions.has(key)));

            const outerGroup = {
                id,
                category: source.category,
                source: source.label,
                description: getChoiceDescription(choice),
                choose: choice.choose || 0,
                options,
                selectionOnly: options.some((option) => Boolean(option.nestedChoice))
            };

            const selectedOption = options.find((option) => (
                option.nestedChoice && savedChoices.includes(getOptionKey(option))
            ));
            if (!selectedOption) {
                return [outerGroup];
            }

            const nestedChoice = selectedOption.nestedChoice;
            const nestedId = `${id}-${getOptionKey(selectedOption)}`;
            const nestedOptions = getChoiceOptions(nestedChoice);
            const nestedSavedChoices = selectedChoices.get(nestedId) || [];
            selectedChoices.set(
                nestedId,
                nestedSavedChoices.filter((key) => nestedOptions.some((option) => getOptionKey(option) === key))
            );
            return [
                outerGroup,
                {
                    id: nestedId,
                    category: source.category,
                    source: `${source.label}: ${selectedOption.name}`,
                    description: capitalizeChoiceLabel(getChoiceDescription(nestedChoice)),
                    choose: nestedChoice.choose || 0,
                    options: nestedOptions
                }
            ];
        }));
}

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Group proficiency references into skills, tools, and other proficiencies for each selection card.
function summarizeProficiencies(items) {
    const categories = new Map();

    items.forEach((item) => {
        const proficiency = proficiencyRecords.get(item.index) || item;
        const category = getProficiencyCategory(proficiency);

        if (!categories.has(category)) {
            categories.set(category, []);
        }
        categories.get(category).push(displayProficiencyName(proficiency));
    });

    return categories;
}

// [AI-Assisted: Copilot SDK | 2026-11-11]
// Intent: Recognize API skill, tool, instrument, saving-throw, armor, and weapon proficiency references.
function getProficiencyCategory(item) {
    const index = item.index || "";
    const url = item.url || "";
    const type = (item.type || "").toLocaleLowerCase();

    if (index.startsWith("saving-throw-")) {
        return "Saving throws";
    }
    if (index.startsWith("skill-") || url.includes("/skills/") || url.includes("/proficiencies/skill-")) {
        return "Skills";
    }
    if (index.startsWith("tool-")
        || url.includes("/tools/")
        || url.includes("/proficiencies/tool-")
        || type.includes("tool")
        || type.includes("instrument")) {
        return "Tools";
    }
    return "Armor & weapons";
}

// [AI-Assisted: Copilot SDK | 2026-11-11]
// Intent: Render safe, expandable API text while preserving the API's paragraph breaks.
function appendApiDisclosure(container, title, description = "") {
    const disclosure = document.createElement("details");
    disclosure.className = "selection-detail-disclosure";
    const summary = document.createElement("summary");
    summary.textContent = title;
    disclosure.append(summary);
    const content = document.createElement("div");
    content.className = "small mt-2";

    if (description) {
        const text = document.createElement("p");
        text.className = "mb-2";
        text.style.whiteSpace = "pre-line";
        text.textContent = String(description).replaceAll("**", "");
        content.append(text);
    }

    disclosure.append(content);
    container.append(disclosure);
    return content;
}

function appendApiList(container, items, emptyMessage = "") {
    const list = document.createElement("ul");
    list.className = "mb-2";
    const values = items.length ? items : emptyMessage ? [emptyMessage] : [];
    values.forEach((value) => {
        const item = document.createElement("li");
        item.textContent = value;
        list.append(item);
    });
    if (values.length) {
        container.append(list);
    }
}

function appendApiProficiencies(container, detail) {
    const proficiencies = summarizeProficiencies(detail.proficiencies || []);
    proficiencies.forEach((items, category) => {
        appendApiDisclosure(container, `${category} gained`, items.join(", "));
    });

    normalizeChoices(detail.proficiency_choices)
        .filter((choice) => !choice.type || choice.type === "proficiencies")
        .forEach((choice) => {
            appendApiChoiceDisclosure(container, choice, "Additional proficiency choice");
        });
}

function appendApiChoiceDisclosure(container, choice, title) {
    const options = getChoiceOptions(choice);
    const disclosure = appendApiDisclosure(
        container,
        title,
        getChoiceDescription(choice)
    );
    const directOptions = options.filter((option) => !option.nestedChoice).map(displayProficiencyName);
    appendApiList(disclosure, directOptions);
    options.filter((option) => option.nestedChoice).forEach((option) => (
        appendApiChoiceDisclosure(disclosure, option.nestedChoice, capitalizeChoiceLabel(option.name))
    ));
}

function appendApiEquipmentOptions(container, options, title) {
    if (!Array.isArray(options) || !options.length) {
        return;
    }
    options.forEach((option, index) => {
        appendApiDisclosure(container, `${title} ${index + 1}`, option.desc || "No description provided by the API.");
    });
}

// [AI-Assisted: Copilot SDK | 2026-12-13]
// Intent: Display the selected class's relevant expandable option details.
function renderSelectionDetails(type, data = currentCharacterData, panel = choiceInfoContent) {
    panel.replaceChildren();
    const selectedDetail = data?.[type === "class" ? "classDetails" : type];
    if (!selectedDetail) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "text-body-secondary mb-0";
        emptyMessage.textContent = `Choose a ${type} to find out more.`;
        panel.append(emptyMessage);
        return;
    }

    const renderId = String(Number(panel.dataset.selectionRenderId || 0) + 1);
    panel.dataset.selectionRenderId = renderId;

    if (type === "species") {
        const species = data.species;
        const profile = [
            species.type ? `Creature type: ${species.type}` : "",
            species.size ? `Size: ${species.size}` : "",
            species.speed !== undefined ? `Speed: ${getSpeciesSpeed(species.speed)}` : "",
            species.size_options?.desc || "",
            species.size_options?.from?.options?.length
                ? `Available sizes: ${species.size_options.from.options.map((option) => option.size).filter(Boolean).join(", ")}`
                : ""
        ].filter(Boolean);
        appendApiDisclosure(panel, "Species details", profile.join("\n"));

        const lineageTraits = (data.speciesTraits || []).filter((trait) => (
            (data.speciesSubspecies || []).some(({ subspecies }) => (
                subspecies.index.startsWith(`${trait.index}-`)
            ))
        ));
        (data.speciesTraits || []).filter((trait) => !lineageTraits.includes(trait)).forEach((trait) => {
            const traitContent = appendApiDisclosure(
                panel,
                trait.name,
                trait.description || "No description provided by the API."
            );
            normalizeChoices(trait.proficiency_choices).forEach((choice) => {
                appendApiChoiceDisclosure(traitContent, choice, getChoiceDescription(choice));
            });
        });
        if (!(data.speciesTraits || []).some((trait) => !lineageTraits.includes(trait))) {
            appendApiDisclosure(panel, "Species traits", "No trait details are listed by the API.");
        }
        return;
    }

    if (type === "background") {
        if (selectedDetail.description) {
            appendApiDisclosure(panel, "Background overview", selectedDetail.description);
        }
        const eligibleAbilityNames = Array.isArray(selectedDetail.ability_scores)
            ? [...new Set(selectedDetail.ability_scores
                .map((score) => ABILITIES.find((ability) => ability.key === String(score.index || "").toLowerCase())?.name)
                .filter(Boolean))]
            : [];
        const abilityContent = appendApiDisclosure(panel, "Ability scores you can boost");
        appendApiList(abilityContent, eligibleAbilityNames, "No ability-score options listed by the API.");

        if (data.backgroundFeat) {
            const featName = `${data.backgroundFeat.name}${selectedDetail.feat?.note ? ` (${selectedDetail.feat.note})` : ""}`;
            appendApiDisclosure(
                panel,
                `Origin feat: ${featName}`,
                data.backgroundFeat.description || "No description provided by the API."
            );
        }
        appendApiProficiencies(panel, selectedDetail);
        appendApiEquipmentOptions(panel, selectedDetail.equipment_options, "Starting equipment option");
        return;
    }

    const classFacts = [
        selectedDetail.primary_ability?.desc ? `Primary ability: ${selectedDetail.primary_ability.desc}` : "",
        selectedDetail.hit_die ? `Hit Die: d${selectedDetail.hit_die}` : "",
        Array.isArray(selectedDetail.saving_throws) && selectedDetail.saving_throws.length
            ? `Saving throws: ${selectedDetail.saving_throws.map((save) => save.name).join(", ")}`
            : ""
    ].filter(Boolean);
    appendApiDisclosure(panel, "Class details", classFacts.join("\n"));
    appendApiProficiencies(panel, selectedDetail);
    appendApiEquipmentOptions(panel, selectedDetail.starting_equipment_options, "Starting equipment option");

    if (selectedDetail.class_levels) {
        appendClassLevelOneFeatures(selectedDetail, panel, renderId);
    }
}

// [AI-Assisted: Copilot SDK | 2026-11-11]
// Intent: Show each API-backed level-one class feature as an expandable description.
async function appendClassLevelOneFeatures(classDetails, panel, renderId) {
    try {
        const classLevel = await fetchApi(`${classDetails.class_levels}/1`);
        const features = await Promise.all(classLevel.features.map((feature) => fetchApi(feature.url)));
        if (panel.dataset.selectionRenderId !== renderId) {
            return;
        }

        const heading = document.createElement("h3");
        heading.className = "h6 mt-3";
        heading.textContent = "Level 1 class features";
        panel.append(heading);
        features.forEach((feature) => {
            appendApiDisclosure(
                panel,
                feature.name,
                feature.description || "No description provided by the API."
            );
        });
    } catch (error) {
        if (panel.dataset.selectionRenderId !== renderId) {
            return;
        }
        const errorMessage = document.createElement("p");
        errorMessage.className = "text-danger mb-0";
        errorMessage.textContent = `Could not load class features: ${error.message}`;
        panel.append(errorMessage);
        console.error(`Could not load level-one features for ${classDetails.name}:`, error);
    }
}

// [AI-Assisted: Copilot SDK | 2026-12-01]
// Intent: Clear the proficiency contents while preserving the three source panels.
function clearRenderedChoiceGroups() {
    speciesChoiceGroupsElement.replaceChildren();
    classChoiceGroupsElement.replaceChildren();
    backgroundChoiceGroupsElement.replaceChildren();
    savingThrowsValues.textContent = "Select a class to see its saving throw proficiencies.";
}

// [AI-Assisted: Copilot SDK | 2026-12-01]
// Intent: Read fixed proficiencies directly granted by each selected 2024 character option.
function getGrantedProficienciesByCategory() {
    if (!currentCharacterData) {
        return { species: [], class: [], background: [] };
    }

    const { species, classDetails, background, speciesTraits } = currentCharacterData;
    const selectedLineageTraits = selectedSpeciesLineage?.speciesIndex === species.index
        ? (currentCharacterData.speciesSubspecies || [])
            .filter(({ subspecies }) => subspecies.index === selectedSpeciesLineage.subspeciesIndex)
            .flatMap(({ traits }) => traits)
        : [];
    return {
        species: [
            ...(species.proficiencies || []),
            ...[...speciesTraits, ...selectedLineageTraits].flatMap((trait) => trait.proficiencies || [])
        ],
        class: classDetails.proficiencies || [],
        background: background.proficiencies || []
    };
}

// [AI-Assisted: Copilot SDK | 2026-12-12]
// Intent: Keep source panels, nested choice scroll positions, and checkbox focus stable after selections.
function renderChoiceGroups(preserveScroll = false) {
    const scrollPositions = preserveScroll
        ? {
            columns: [speciesChoiceGroupsElement, classChoiceGroupsElement, backgroundChoiceGroupsElement]
                .map((element) => element.scrollTop),
            groups: new Map([...document.querySelectorAll("#choice-groups .proficiency-choice-group")]
                .map((fieldset) => [fieldset.dataset.choiceGroupId, fieldset.scrollTop])),
            focusedElementId: document.activeElement?.id || ""
        }
        : null;
    clearRenderedChoiceGroups();
    renderBackgroundBonusControls();
    const groups = getChoiceGroups();
    choicePrompt.textContent = "Review proficiencies granted by each choice and make any listed selections.";

    const groupColumns = {
        species: speciesChoiceGroupsElement,
        class: classChoiceGroupsElement,
        background: backgroundChoiceGroupsElement
    };
    const grantedProficiencies = getGrantedProficienciesByCategory();
    const groupsByCategory = new Map(Object.keys(groupColumns).map((category) => [category, []]));
    groups.forEach((group) => groupsByCategory.get(group.category)?.push(group));
    const selectedProficiencies = {
        class: new Set(grantedProficiencies.class.map(getProficiencyIdentity)),
        background: new Set(grantedProficiencies.background.map(getProficiencyIdentity))
    };

    groups.filter((group) => group.category === "class").forEach((group) => {
        const validChoices = (selectedChoices.get(group.id) || []).filter((key) => {
            const option = group.options.find((item) => getOptionKey(item) === key);
            return option && !selectedProficiencies.background.has(getProficiencyIdentity(option));
        });
        selectedChoices.set(group.id, validChoices);
        validChoices.forEach((key) => {
            const option = group.options.find((item) => getOptionKey(item) === key);
            selectedProficiencies.class.add(getProficiencyIdentity(option));
        });
    });

    groups.filter((group) => group.category === "background").forEach((group) => {
        const validChoices = (selectedChoices.get(group.id) || []).filter((key) => {
            const option = group.options.find((item) => getOptionKey(item) === key);
            return option && !selectedProficiencies.class.has(getProficiencyIdentity(option));
        });
        selectedChoices.set(group.id, validChoices);
        validChoices.forEach((key) => {
            const option = group.options.find((item) => getOptionKey(item) === key);
            selectedProficiencies.background.add(getProficiencyIdentity(option));
        });
    });

    const savingThrows = (currentCharacterData.classDetails.saving_throws || []).map((save) => {
        const index = String(save.index || save.name || "")
            .toLocaleLowerCase()
            .replace(/^saving-throw-/, "")
            .replace(/^saving throw:\s*/, "");
        return ABILITIES.find((ability) => ability.key === index || ability.name.toLocaleLowerCase() === index);
    }).filter(Boolean);
    savingThrowsValues.textContent = savingThrows.length
        ? savingThrows.map((ability) => ability.key.toUpperCase()).join(", ")
        : "No saving throw proficiencies listed.";

    Object.entries(groupColumns).forEach(([category, column]) => {
        const categoryGroups = groupsByCategory.get(category);
        const fixedProficiencies = summarizeProficiencies(grantedProficiencies[category]);
        if (category === "class") {
            fixedProficiencies.delete("Saving throws");
        }
        if (fixedProficiencies.size > 0) {
            const grantedHeading = document.createElement("h4");
            grantedHeading.className = "granted-proficiencies-heading";
            grantedHeading.textContent = "Granted";
            column.append(grantedHeading);

            fixedProficiencies.forEach((names, proficiencyCategory) => {
                const grantedList = document.createElement("p");
                grantedList.className = "granted-proficiencies-list";
                const categoryLabel = document.createElement("strong");
                categoryLabel.textContent = `${proficiencyCategory}: `;
                grantedList.append(categoryLabel, document.createTextNode(names.join(", ")));
                column.append(grantedList);
            });
        }

        if (categoryGroups.length === 0 && fixedProficiencies.size === 0
            && (category !== "class" || savingThrows.length === 0)) {
            const emptyMessage = document.createElement("p");
            emptyMessage.className = "proficiency-empty-message";
            emptyMessage.textContent = "No proficiencies granted.";
            column.append(emptyMessage);
            return;
        }

        // [AI-Assisted: Copilot SDK | 2026-12-13]
        // Intent: Keep proficiency choices free of generic info buttons that repeat their visible descriptions.
        categoryGroups.forEach((group) => {
            const fieldset = document.createElement("fieldset");
            fieldset.className = "proficiency-choice-group";
            fieldset.dataset.choiceGroupId = group.id;

            const legend = document.createElement("legend");
            legend.className = "float-none w-auto px-2 fs-6 fw-semibold";
            const groupName = document.createElement("span");
            groupName.textContent = group.source;
            legend.append(groupName);
            fieldset.append(legend);

            const description = document.createElement("p");
            description.className = "text-body-secondary";
            description.textContent = group.description;
            fieldset.append(description);

            const chosen = selectedChoices.get(group.id) || [];
            const opposingSelections = group.category === "class"
                ? selectedProficiencies.background
                : group.category === "background"
                    ? selectedProficiencies.class
                    : null;
            group.options.forEach((option) => {
                const wrapper = document.createElement("div");
                wrapper.className = "form-check";

                const checkbox = document.createElement("input");
                checkbox.className = "form-check-input";
                checkbox.type = "checkbox";
                checkbox.id = `${group.id}-${getOptionKey(option)}`;
                checkbox.value = getOptionKey(option);
                checkbox.checked = chosen.includes(checkbox.value);
                const isOverlapping = opposingSelections?.has(getProficiencyIdentity(option)) || false;
                checkbox.disabled = isOverlapping
                    || (group.choose > 0 && chosen.length >= group.choose && !checkbox.checked);
                if (isOverlapping) {
                    checkbox.title = `Already granted or selected by the ${group.category === "class" ? "background" : "class"}.`;
                }

                const label = document.createElement("label");
                label.className = "form-check-label";
                label.htmlFor = checkbox.id;
                label.textContent = displayProficiencyName(option);

                checkbox.addEventListener("change", () => {
                    if (checkbox.checked && opposingSelections?.has(getProficiencyIdentity(option))) {
                        checkbox.checked = false;
                        choiceStatus.textContent = `That proficiency is already granted or selected by the ${group.category === "class" ? "background" : "class"}.`;
                        return;
                    }
                    const saved = selectedChoices.get(group.id) || [];
                    const next = checkbox.checked
                        ? [...saved, checkbox.value]
                        : saved.filter((key) => key !== checkbox.value);

                    if (next.length > group.choose) {
                        checkbox.checked = false;
                        return;
                    }

                    selectedChoices.set(group.id, next);
                    renderChoiceGroups(true);
                });

                wrapper.append(checkbox, label);
                fieldset.append(wrapper);
            });

            if (group.options.length === 0) {
                const unavailable = document.createElement("p");
                unavailable.className = "text-danger mb-0";
                unavailable.textContent = "The API did not provide options for this proficiency choice.";
                fieldset.append(unavailable);
            }

            column.append(fieldset);
        });
    });

    updateFinishButton();
    if (preserveScroll) {
        const restoreScrollAndFocus = () => {
            [speciesChoiceGroupsElement, classChoiceGroupsElement, backgroundChoiceGroupsElement]
                .forEach((element, index) => {
                    element.scrollTop = scrollPositions.columns[index];
                });
            document.querySelectorAll("#choice-groups .proficiency-choice-group")
                .forEach((fieldset) => {
                    fieldset.scrollTop = scrollPositions.groups.get(fieldset.dataset.choiceGroupId) || 0;
                });

            const focusedElement = scrollPositions.focusedElementId
                ? document.getElementById(scrollPositions.focusedElementId)
                : null;
            if (focusedElement && !focusedElement.disabled) {
                focusedElement.focus({ preventScroll: true });
            }
        };
        restoreScrollAndFocus();
        requestAnimationFrame(restoreScrollAndFocus);
    }
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Enable Done only when proficiency choices and background score bonuses are complete.
function updateFinishButton() {
    const groups = getChoiceGroups();
    const proficienciesComplete = groups.every((group) => group.options.length > 0
        ? (selectedChoices.get(group.id) || []).length === group.choose
        : group.choose === 0);
    const bonusesComplete = areBackgroundBonusesAssigned();
    const complete = proficienciesComplete && bonusesComplete;
    finishButton.disabled = !complete;
    choiceStatus.textContent = !proficienciesComplete
        ? "Complete each proficiency choice group to continue."
        : bonusesComplete
            ? "Proficiency and background bonus choices are complete."
            : "Choose the background ability-score bonuses to continue.";
}

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Merge the character's fixed and selected proficiencies, retaining duplicate sources.
function collectProficiencies() {
    if (!currentCharacterData) {
        return [];
    }

    const entries = new Map();
    const addItems = (items, source) => {
        items.forEach((item) => {
            const proficiency = proficiencyRecords.get(item.index) || item;
            const name = displayProficiencyName(proficiency);
            const category = getProficiencyCategory(proficiency);
            const key = `${category}:${name.toLocaleLowerCase()}`;
            const existing = entries.get(key);

            if (existing) {
                existing.sources.add(source);
            } else {
                entries.set(key, { category, name, sources: new Set([source]) });
            }
        });
    };

    const { classDetails, background } = currentCharacterData;
    addItems(classDetails.proficiencies || [], `${classDetails.name} class`);
    addItems(background.proficiencies || [], `${background.name} background`);

    getChoiceGroups().forEach((group) => {
        if (group.selectionOnly) {
            return;
        }
        const chosen = new Set(selectedChoices.get(group.id) || []);
        addItems(
            group.options.filter((option) => chosen.has(getOptionKey(option))),
            group.source
        );
    });

    return [...entries.values()].sort((first, second) => (
        first.category.localeCompare(second.category) || first.name.localeCompare(second.name)
    ));
}

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Calculate the spent point-buy budget using the standard 8–15 score costs.
function getPointsSpent() {
    return Object.values(abilityScores).reduce((total, score) => total + POINT_COSTS[score], 0);
}

// [AI-Assisted: Copilot SDK | 2026-12-12]
// Intent: Render ability scores with Bootstrap-responsive tiles and proficiency-aware controls.
function renderPointBuy() {
    abilityScoresElement.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((button) => {
        bootstrap.Tooltip.getInstance(button)?.dispose();
    });
    abilityScoresElement.replaceChildren();
    standardArrayPool.replaceChildren();
    pointBuyPage.classList.toggle("standard-array-mode", scoreMethod === "standard-array");
    standardArrayPool.classList.toggle("d-none", scoreMethod !== "standard-array");

    const proficientSkills = new Set(
        collectProficiencies()
            .filter((item) => item.category === "Skills")
            .map((item) => item.name.toLocaleLowerCase())
    );

    // [AI-Assisted: Copilot SDK | 2026-11-10]
    // Intent: Put the fixed Standard Array scores in a draggable row above the ability targets.
    if (scoreMethod === "standard-array") {
        STANDARD_ARRAY.forEach((value) => {
            const scoreBlock = document.createElement("button");
            scoreBlock.className = "standard-array-score";
            scoreBlock.type = "button";
            scoreBlock.draggable = true;
            scoreBlock.textContent = value;
            const assignedAbility = ABILITIES.find((ability) => standardArrayScores[ability.key] === value);
            scoreBlock.setAttribute(
                "aria-label",
                assignedAbility
                    ? `Standard Array score ${value}, assigned to ${assignedAbility.name}`
                    : `Standard Array score ${value}, unassigned`
            );
            scoreBlock.setAttribute("aria-pressed", selectedStandardArrayScore === value ? "true" : "false");
            scoreBlock.classList.toggle("is-selected", selectedStandardArrayScore === value);
            scoreBlock.classList.toggle(
                "is-assigned",
                Object.values(standardArrayScores).includes(value)
            );
            scoreBlock.addEventListener("click", () => {
                selectedStandardArrayScore = selectedStandardArrayScore === value ? null : value;
                standardArrayPool.querySelectorAll(".standard-array-score").forEach((block) => {
                    const isSelected = Number(block.textContent) === selectedStandardArrayScore;
                    block.classList.toggle("is-selected", isSelected);
                    block.setAttribute("aria-pressed", String(isSelected));
                });
            });
            scoreBlock.addEventListener("dragstart", (event) => {
                event.dataTransfer.setData("text/plain", String(value));
                event.dataTransfer.effectAllowed = "move";
            });
            standardArrayPool.append(scoreBlock);
        });
    }

    ABILITIES.forEach((ability) => {
        const column = document.createElement("div");
        column.className = "ability-score-column col-12 col-sm-6 col-lg-4";

        const card = document.createElement("article");
        card.className = "ability-score-card d-flex flex-column";

        const scoreDisplay = document.createElement("div");
        scoreDisplay.className = "ability-score-display";

        const abbreviation = document.createElement("span");
        abbreviation.className = "ability-score-abbreviation";
        abbreviation.textContent = ability.key.toUpperCase();
        abbreviation.setAttribute("aria-label", ability.name);

        const score = document.createElement("output");
        score.className = "ability-score-value";
        score.id = `${ability.key}-score`;
        score.setAttribute("aria-live", "polite");
        score.setAttribute("aria-label", `${ability.name} score`);

        const scoreNumber = document.createElement("span");
        scoreNumber.className = "ability-score-number";
        const modifier = document.createElement("span");
        modifier.className = "ability-score-modifier";
        modifier.setAttribute("aria-hidden", "true");
        score.append(scoreNumber, modifier);
        const backgroundBonus = getBackgroundAbilityBonus(ability.key);
        scoreNumber.classList.toggle("background-bonus-one", backgroundBonus === 1);
        scoreNumber.classList.toggle("background-bonus-two", backgroundBonus === 2);

        let decrease = null;
        let increase = null;
        if (scoreMethod === "point-buy") {
            const baseScore = abilityScores[ability.key];
            const currentScore = baseScore + backgroundBonus;
            const currentModifier = getAbilityModifier(currentScore);
            scoreNumber.textContent = currentScore;
            modifier.textContent = formatModifier(currentModifier);
            score.setAttribute(
                "aria-label",
                `${ability.name} score ${currentScore}, modifier ${formatModifier(currentModifier)}`
            );
            decrease = document.createElement("button");
            decrease.className = "btn btn-outline-secondary";
            decrease.type = "button";
            decrease.textContent = "-";
            decrease.setAttribute("aria-label", `Decrease ${ability.name}`);
            decrease.disabled = baseScore <= 8;
            decrease.addEventListener("click", () => changeAbilityScore(ability.key, -1));

            increase = document.createElement("button");
            increase.className = "btn btn-outline-secondary";
            increase.type = "button";
            increase.textContent = "+";
            increase.setAttribute("aria-label", `Increase ${ability.name}`);
            const increaseCost = baseScore < 15
                ? POINT_COSTS[baseScore + 1] - POINT_COSTS[baseScore]
                : Infinity;
            increase.disabled = baseScore >= 15 || increaseCost > POINT_BUY_BUDGET - getPointsSpent();
            increase.addEventListener("click", () => changeAbilityScore(ability.key, 1));
        } else {
            const baseScore = standardArrayScores[ability.key];
            const currentScore = baseScore === null ? null : baseScore + backgroundBonus;
            const currentModifier = currentScore === null ? null : getAbilityModifier(currentScore);
            scoreNumber.textContent = currentScore ?? "—";
            modifier.textContent = currentModifier === null ? "—" : formatModifier(currentModifier);
            score.classList.toggle("is-empty", currentScore === null);
            score.setAttribute("role", "button");
            score.setAttribute("tabindex", "0");
            score.setAttribute(
                "aria-label",
                currentScore === null
                    ? `${ability.name} score drop target, unassigned`
                    : `${ability.name} score ${currentScore}, modifier ${formatModifier(currentModifier)}`
            );
            score.addEventListener("click", () => {
                if (selectedStandardArrayScore !== null) {
                    assignStandardArrayScore(ability.key, selectedStandardArrayScore);
                }
            });
            score.addEventListener("keydown", (event) => {
                if ((event.key === "Enter" || event.key === " ") && selectedStandardArrayScore !== null) {
                    event.preventDefault();
                    assignStandardArrayScore(ability.key, selectedStandardArrayScore);
                }
            });
            score.addEventListener("dragover", (event) => {
                event.preventDefault();
                score.classList.add("is-drop-target");
            });
            score.addEventListener("dragleave", () => score.classList.remove("is-drop-target"));
            score.addEventListener("drop", (event) => {
                event.preventDefault();
                score.classList.remove("is-drop-target");
                assignStandardArrayScore(ability.key, Number(event.dataTransfer.getData("text/plain")));
            });
        }

        scoreDisplay.append(abbreviation, score);

        const controls = document.createElement("div");
        controls.className = "ability-score-controls";

        const info = document.createElement("button");
        info.className = "btn btn-outline-light rounded-circle";
        info.type = "button";
        info.textContent = "i";
        info.setAttribute("aria-label", `${ability.name} description and skills`);
        info.setAttribute("data-bs-toggle", "tooltip");
        info.setAttribute("data-bs-html", "true");
        info.setAttribute("data-bs-placement", "top");

        const skillDetails = ability.skills.length
            ? ability.skills.map((skill) => {
                const isProficient = proficientSkills.has(skill.toLocaleLowerCase());
                return `${skill} — ${isProficient ? "Proficient" : "Not proficient"}`;
            }).join("<br>")
            : "No skills are associated with Constitution.";
        info.setAttribute(
            "title",
            `<strong>${ability.name}</strong><br>${ability.summary}<br><br><strong>Skills</strong><br>${skillDetails}`
        );

        // [AI-Assisted: Copilot SDK | 2026-12-01]
        // Intent: Keep Point Buy adjustment controls while showing only ability information for Standard Array.
        if (scoreMethod === "point-buy") {
            controls.append(decrease, info, increase);
        } else {
            controls.append(info);
        }

        card.append(scoreDisplay, controls);
        column.append(card);
        abilityScoresElement.append(column);
        bootstrap.Tooltip.getOrCreateInstance(info, { html: true });
    });

    updatePointBuyTotals();
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Render the two legal 2024 background ability-score bonus distributions.
function renderBackgroundBonusControls() {
    backgroundBonusControls.replaceChildren();
    const eligibleAbilities = getBackgroundAbilityKeys();
    backgroundBonusControls.classList.toggle("d-none", eligibleAbilities.length !== 3);
    if (eligibleAbilities.length !== 3) {
        return;
    }

    const heading = document.createElement("h2");
    heading.className = "h6 mb-2";
    heading.textContent = "Background ability-score bonuses";

    const description = document.createElement("p");
    description.className = "small text-body-secondary mb-1";
    description.textContent = `Eligible: ${eligibleAbilities.map((key) => (
        ABILITIES.find((ability) => ability.key === key).name
    )).join(", ")}. Choose +2/+1 or +1 to each.`;

    const modeLabel = document.createElement("label");
    modeLabel.className = "small fw-semibold";
    modeLabel.htmlFor = "background-bonus-mode";
    modeLabel.textContent = "Distribution";

    const modeSelect = document.createElement("select");
    modeSelect.id = "background-bonus-mode";
    modeSelect.className = "form-select form-select-sm background-bonus-select";
    [
        ["two-one", "One +2, one +1"],
        ["one-each", "+1 to all three"]
    ].forEach(([value, label]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        option.selected = backgroundBonusMode === value;
        modeSelect.append(option);
    });
    modeSelect.addEventListener("change", () => {
        backgroundBonusMode = modeSelect.value;
        renderBackgroundBonusControls();
        updateFinishButton();
    });

    backgroundBonusControls.append(heading, description, modeLabel, modeSelect);
    if (backgroundBonusMode === "one-each") {
        return;
    }

    const assignments = document.createElement("div");
    assignments.className = "row g-2 mt-1";
    [
        ["two", "Add +2 to"],
        ["one", "Add +1 to"]
    ].forEach(([assignment, label]) => {
        const column = document.createElement("div");
        column.className = "col-6 col-md-4";
        const selectLabel = document.createElement("label");
        selectLabel.className = "small fw-semibold";
        selectLabel.htmlFor = `background-bonus-${assignment}`;
        selectLabel.textContent = label;

        const select = document.createElement("select");
        select.id = `background-bonus-${assignment}`;
        select.className = "form-select form-select-sm background-bonus-select";
        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = "Choose an ability";
        select.append(placeholder);
        eligibleAbilities.forEach((key) => {
            const ability = ABILITIES.find((item) => item.key === key);
            const option = document.createElement("option");
            option.value = key;
            option.textContent = ability.name;
            option.selected = backgroundBonusAssignments[assignment] === key;
            option.disabled = backgroundBonusAssignments[assignment === "two" ? "one" : "two"] === key;
            select.append(option);
        });
        select.addEventListener("change", () => {
            backgroundBonusAssignments[assignment] = select.value;
            renderBackgroundBonusControls();
            updateFinishButton();
        });

        column.append(selectLabel, select);
        assignments.append(column);
    });
    backgroundBonusControls.append(assignments);
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Read the ability scores eligible for bonuses from the selected background's API data.
function getBackgroundAbilityKeys() {
    const scores = currentCharacterData?.background?.ability_scores;
    if (!Array.isArray(scores)) {
        return [];
    }
    return [...new Set(scores
        .map((score) => String(score.index || "").toLowerCase())
        .filter((key) => ABILITIES.some((ability) => ability.key === key)))];
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Return the selected 2024 background's bonus for one ability score.
function getBackgroundAbilityBonus(abilityKey) {
    if (!getBackgroundAbilityKeys().includes(abilityKey)) {
        return 0;
    }
    if (backgroundBonusMode === "one-each") {
        return 1;
    }
    if (backgroundBonusAssignments.two === abilityKey) {
        return 2;
    }
    if (backgroundBonusAssignments.one === abilityKey) {
        return 1;
    }
    return 0;
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Require a complete, non-conflicting background bonus assignment before proceeding.
function areBackgroundBonusesAssigned() {
    if (getBackgroundAbilityKeys().length !== 3) {
        return true;
    }
    return backgroundBonusMode === "one-each"
        || Boolean(
            backgroundBonusAssignments.two
            && backgroundBonusAssignments.one
            && backgroundBonusAssignments.two !== backgroundBonusAssignments.one
        );
}

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Change one score only when it stays within the point-buy limits.
function changeAbilityScore(abilityKey, direction) {
    const currentScore = abilityScores[abilityKey];
    const nextScore = currentScore + direction;

    if (nextScore < 8 || nextScore > 15) {
        return;
    }

    const nextCost = POINT_COSTS[nextScore] - POINT_COSTS[currentScore];
    const pointsRemaining = POINT_BUY_BUDGET - getPointsSpent();
    if (direction > 0 && nextCost > pointsRemaining) {
        pointBuyStatus.textContent = "Not enough points remaining for that increase.";
        return;
    }

    abilityScores[abilityKey] = nextScore;
    pointBuyStatus.textContent = "";
    renderPointBuy();
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Assign a Standard Array block to an ability while freeing any replaced score.
function assignStandardArrayScore(abilityKey, nextScore) {
    if (!STANDARD_ARRAY.includes(nextScore)) {
        return;
    }

    ABILITIES.forEach((ability) => {
        if (standardArrayScores[ability.key] === nextScore) {
            standardArrayScores[ability.key] = null;
        }
    });
    standardArrayScores[abilityKey] = nextScore;
    selectedStandardArrayScore = null;
    pointBuyStatus.textContent = "";
    renderPointBuy();
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Keep score-method and background-bonus completion gates synchronized.
function updatePointBuyTotals() {
    finishPointBuyButton.textContent = "Next";
    if (scoreMethod === "standard-array") {
        pointsRemainingElement.textContent = "Standard Array";
        const allScoresAssigned = ABILITIES.every((ability) => standardArrayScores[ability.key] !== null);
        const bonusesAssigned = areBackgroundBonusesAssigned();
        finishPointBuyButton.disabled = !allScoresAssigned || !bonusesAssigned;
        finishPointBuyButton.title = allScoresAssigned && bonusesAssigned
            ? "Continue to character details"
            : !allScoresAssigned
                ? "Assign each Standard Array score to an ability."
                : "Choose the background ability-score bonuses.";
        return;
    }

    const remaining = POINT_BUY_BUDGET - getPointsSpent();
    pointsRemainingElement.textContent = `Points Left: ${remaining}`;
    const bonusesAssigned = areBackgroundBonusesAssigned();
    finishPointBuyButton.disabled = remaining !== 0 || !bonusesAssigned;
    finishPointBuyButton.title = remaining !== 0
        ? "Spend all 27 points before finishing."
        : bonusesAssigned
            ? "Continue to character details"
            : "Choose the background ability-score bonuses.";
}

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Switch score assignment rules and update the guidance shown for the active method.
function setScoreMethod(method) {
    scoreMethod = method;
    abilityScorePageTitle.textContent = method === "standard-array" ? "Standard Array" : "Point Buy";
    scoreMethodDescription.textContent = method === "standard-array"
        ? "Drag a score to an ability, or tap a score then an ability. Use each score once."
        : "Spend 27 points on scores 8 to 15. Use the i buttons for ability and skill details.";
    pointBuyStatus.textContent = "";
    renderPointBuy();
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Return the final score after applying the selected background bonus.
function getActiveAbilityScore(abilityKey) {
    const baseScore = scoreMethod === "point-buy"
        ? abilityScores[abilityKey]
        : standardArrayScores[abilityKey];
    return baseScore + getBackgroundAbilityBonus(abilityKey);
}

// [AI-Generated: Copilot SDK | 2026-11-06] Intent: Convert a D&D ability score to its modifier.
function getAbilityModifier(score) {
    return Math.floor((score - 10) / 2);
}

// [AI-Generated: Copilot SDK | 2026-11-06] Intent: Format positive modifiers with an explicit plus sign.
function formatModifier(modifier) {
    return modifier >= 0 ? `+${modifier}` : `${modifier}`;
}

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Calculate armor class from worn armor, Dexterity, and the optional shield.
function getArmorClass() {
    return getArmorClassFor(armorChoiceSelect.value);
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Calculate AC for the selected or recommended armor using armor, ability, and shield rules.
function getArmorClassFor(armorKey, includeShield = wearingShieldInput.checked) {
    const armor = ARMOR_OPTIONS[armorKey] || ARMOR_OPTIONS.unarmored;
    const dexterityModifier = getAbilityModifier(getActiveAbilityScore("dex"));
    const className = currentCharacterData?.classDetails.name.toLocaleLowerCase();
    const shieldBonus = includeShield ? 2 : 0;
    if (armorKey === "unarmored" && className === "barbarian") {
        return 10 + dexterityModifier
            + getAbilityModifier(getActiveAbilityScore("con"))
            + shieldBonus;
    }
    if (armorKey === "unarmored"
        && className === "monk"
        && !includeShield) {
        return 10 + dexterityModifier + getAbilityModifier(getActiveAbilityScore("wis"));
    }

    const armorDexterity = armor.dexCap === Infinity
        ? dexterityModifier
        : armor.proficiency === "heavy armor"
            ? 0
            : Math.min(dexterityModifier, armor.dexCap);
    return armor.base + armorDexterity + shieldBonus;
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Explain the selected armor's AC formula and proficiency requirements on the character sheet.
function getArmorEffectDescription(armorKey, includeShield = wearingShieldInput.checked) {
    const armor = ARMOR_OPTIONS[armorKey] || ARMOR_OPTIONS.unarmored;
    const dexterityModifier = getAbilityModifier(getActiveAbilityScore("dex"));
    const className = currentCharacterData?.classDetails.name.toLocaleLowerCase();
    const shieldBonus = includeShield ? 2 : 0;

    if (armorKey === "unarmored" && className === "barbarian") {
        return `Unarmored Defense: AC = 10 + ${formatModifier(dexterityModifier)} Dexterity + ${formatModifier(
            getAbilityModifier(getActiveAbilityScore("con"))
        )} Constitution${includeShield ? " + 2 from your shield" : ""}.`;
    }
    if (armorKey === "unarmored" && className === "monk" && !includeShield) {
        return `Unarmored Defense: AC = 10 + ${formatModifier(dexterityModifier)} Dexterity + ${formatModifier(
            getAbilityModifier(getActiveAbilityScore("wis"))
        )} Wisdom. Wearing armor or using a shield turns off this benefit.`;
    }

    const dexterityRule = armor.dexCap === Infinity
        ? `add your full Dexterity modifier (${formatModifier(dexterityModifier)})`
        : armor.dexCap === 0
            ? "do not add a Dexterity modifier"
            : `add your Dexterity modifier, up to +${armor.dexCap} (current ${formatModifier(
                Math.min(dexterityModifier, armor.dexCap)
            )})`;
    const shieldRule = includeShield ? " A shield adds +2 AC." : "";
    const proficiencyRule = armor.proficiency
        ? ` Requires ${armor.proficiency} proficiency.`
        : "";
    const unarmoredDefenseRule = ["barbarian", "monk"].includes(className)
        ? ` ${className === "barbarian" ? "Barbarian" : "Monk"} Unarmored Defense does not apply while wearing armor.`
        : "";
    const strengthRule = armor.strengthRequirement
        ? ` Requires Strength ${armor.strengthRequirement} to avoid the heavy-armor speed penalty.`
        : "";
    const stealthRule = armor.stealthDisadvantage
        ? " This armor gives you disadvantage on Dexterity (Stealth) checks."
        : "";
    const monkShieldRule = armorKey === "unarmored" && className === "monk" && includeShield
        ? " A shield turns off Monk Unarmored Defense."
        : "";
    return `AC = ${armor.base} + ${dexterityRule}.${shieldRule}${proficiencyRule}${strengthRule}${stealthRule}${unarmoredDefenseRule}${monkShieldRule}`;
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Recommend the highest-AC armor the character is proficient and strong enough to use.
function getRecommendedArmor() {
    const armorProficiencies = collectProficiencies()
        .filter((item) => item.category === "Armor & weapons")
        .map((item) => item.name.toLocaleLowerCase());
    const strength = getActiveAbilityScore("str");
    const candidates = Object.entries(ARMOR_OPTIONS)
        .filter(([, armor]) => (
            !armor.proficiency
            || armorProficiencies.includes("all armor")
            || armorProficiencies.includes(armor.proficiency)
        ))
        .filter(([, armor]) => !armor.strengthRequirement || strength >= armor.strengthRequirement)
        .map(([key, armor]) => ({
            key,
            armor,
            armorClass: getArmorClassFor(key, false)
        }))
        .sort((first, second) => second.armorClass - first.armorClass);
    return candidates[0];
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Report armor and shield proficiency issues consistently in the backstory form and final sheet.
function getArmorWarnings(armorKey, includeShield = wearingShieldInput.checked) {
    const armor = ARMOR_OPTIONS[armorKey] || ARMOR_OPTIONS.unarmored;
    const armorProficiencies = collectProficiencies()
        .filter((item) => item.category === "Armor & weapons")
        .map((item) => item.name.toLocaleLowerCase());
    const warnings = [];

    if (armor.proficiency
        && !armorProficiencies.includes("all armor")
        && !armorProficiencies.includes(armor.proficiency)) {
        warnings.push(`Your selections do not list proficiency with ${armor.proficiency}.`);
    }
    if (armor.strengthRequirement && getActiveAbilityScore("str") < armor.strengthRequirement) {
        warnings.push(
            `Your Strength is below ${armor.strengthRequirement}; this heavy armor reduces your Speed by 10 feet.`
        );
    }
    if (includeShield
        && !armorProficiencies.some((name) => name === "shield" || name === "shields")) {
        warnings.push("Your selections do not list proficiency with shields.");
    }

    return warnings;
}

// [AI-Assisted: Copilot SDK | 2026-11-12]
// Intent: Group armor by proficiency and Strength requirements and let a player select any listed armor.
function renderArmorChoiceList() {
    armorChoiceList.replaceChildren();
    const armorProficiencies = collectProficiencies()
        .filter((item) => item.category === "Armor & weapons")
        .map((item) => item.name.toLocaleLowerCase());
    const available = [];
    const unavailable = [];

    Object.entries(ARMOR_OPTIONS).forEach(([key, armor]) => {
        const proficient = !armor.proficiency
            || armorProficiencies.includes("all armor")
            || armorProficiencies.includes(armor.proficiency);
        const strengthMet = !armor.strengthRequirement || getActiveAbilityScore("str") >= armor.strengthRequirement;
        const status = !proficient
            ? `Not proficient with ${armor.proficiency}.`
            : !strengthMet
                ? `Strength ${armor.strengthRequirement} required to avoid the heavy-armor Speed penalty.`
                : armor.proficiency
                    ? `Proficient with ${armor.proficiency}.`
                    : "No armor proficiency required.";
        (proficient && strengthMet ? available : unavailable).push({ key, armor, status });
    });

    const appendArmorGroup = (title, items, emptyMessage) => {
        const fieldset = document.createElement("fieldset");
        fieldset.className = "border rounded p-3";
        const legend = document.createElement("legend");
        legend.className = "float-none w-auto px-2 fs-6 fw-semibold";
        legend.textContent = title;
        fieldset.append(legend);

        if (!items.length) {
            const empty = document.createElement("p");
            empty.className = "small text-body-secondary mb-0";
            empty.textContent = emptyMessage;
            fieldset.append(empty);
        } else {
            const options = document.createElement("div");
            options.className = "row g-2";
            items.forEach(({ key, armor, status }) => {
                const column = document.createElement("div");
                column.className = "col-12 col-sm-6";
                const label = document.createElement("label");
                label.className = "d-flex gap-2 border rounded p-2 h-100";
                label.htmlFor = `armor-option-${key}`;
                const input = document.createElement("input");
                input.className = "form-check-input flex-shrink-0 mt-1";
                input.type = "radio";
                input.name = "armor-option";
                input.id = `armor-option-${key}`;
                input.value = key;
                input.checked = armorChoiceSelect.value === key;
                input.addEventListener("change", () => {
                    armorChoiceSelect.value = key;
                    updateArmorPreview();
                });
                const detail = document.createElement("span");
                detail.className = "small";
                const name = document.createElement("span");
                name.className = "d-block fw-semibold";
                name.textContent = `${armor.label} · AC ${getArmorClassFor(key, false)}`;
                const statusText = document.createElement("span");
                statusText.className = "d-block text-body-secondary";
                statusText.textContent = status;
                detail.append(name, statusText);
                label.append(input, detail);
                column.append(label);
                options.append(column);
            });
            fieldset.append(options);
        }
        armorChoiceList.append(fieldset);
    };

    appendArmorGroup("Proficient and meets requirements", available, "");
    appendArmorGroup("Not proficient or requirement not met", unavailable, "");
}

function getEquipmentItemLabel(item) {
    if (item.option_type === "money") {
        return `${item.count} ${String(item.unit || "gp").toLocaleUpperCase()}`;
    }
    if (item.option_type === "choice") {
        const choice = item.choice || {};
        const category = choice.from?.equipment_category?.name;
        return `${choice.desc || `Choose ${choice.choose || 1} item(s)`}${category ? ` (${category})` : ""}`;
    }
    const reference = item.of || item.item || item;
    const name = reference.note ? `${reference.name} (${reference.note})` : reference.name;
    if (!name) {
        return item.desc || "Equipment choice";
    }
    return Number(item.count) > 1 ? `${item.count} ${name}` : name;
}

// [AI-Assisted: Copilot SDK | 2026-11-12]
// Intent: Render class and background equipment packages as selectable item lists instead of description-only dropdowns.
function renderStartingEquipmentChoices() {
    startingEquipmentChoices.replaceChildren();
    const groups = [
        {
            source: "class",
            label: `${currentCharacterData.classDetails.name} class`,
            choices: currentCharacterData.classDetails.starting_equipment_options || []
        },
        {
            source: "background",
            label: `${currentCharacterData.background.name} background`,
            choices: currentCharacterData.background.equipment_options || []
        }
    ];

    groups.forEach(({ source, label, choices }) => {
        choices.forEach((group, groupIndex) => {
            const optionList = group.from?.options || [];
            if (!optionList.length) {
                return;
            }
            const key = `${source}-${groupIndex}`;
            if (!selectedStartingEquipment.has(key)) {
                selectedStartingEquipment.set(key, 0);
            }
            const column = document.createElement("div");
            column.className = "col-12 col-lg-6";
            const fieldset = document.createElement("fieldset");
            fieldset.className = "border rounded p-3 h-100";
            const legend = document.createElement("legend");
            legend.className = "float-none w-auto px-2 fs-6 fw-semibold";
            legend.textContent = `${label} starting gear`;
            fieldset.append(legend);

            optionList.forEach((option, optionIndex) => {
                const wrapper = document.createElement("div");
                wrapper.className = "form-check border rounded p-3 mb-2";
                const input = document.createElement("input");
                input.className = "form-check-input";
                input.type = "radio";
                input.name = `starting-equipment-${key}`;
                input.id = `starting-equipment-${key}-${optionIndex}`;
                input.checked = selectedStartingEquipment.get(key) === optionIndex;
                input.addEventListener("change", () => {
                    selectedStartingEquipment.set(key, optionIndex);
                });
                const labelElement = document.createElement("label");
                labelElement.className = "form-check-label fw-semibold";
                labelElement.htmlFor = input.id;
                labelElement.textContent = `Option ${String.fromCharCode(65 + optionIndex)}`;

                const items = option.option_type === "manual_equipment"
                    ? [option.desc]
                    : option.option_type === "multiple"
                        ? (option.items || []).map(getEquipmentItemLabel)
                        : [getEquipmentItemLabel(option)];
                const list = document.createElement("ul");
                list.className = "small mt-2 mb-0";
                items.forEach((itemText) => {
                    const item = document.createElement("li");
                    item.textContent = itemText;
                    list.append(item);
                });
                wrapper.append(input, labelElement, list);
                fieldset.append(wrapper);
            });

            if (group.desc) {
                const note = document.createElement("p");
                note.className = "small text-body-secondary mb-0";
                note.textContent = group.desc;
                fieldset.append(note);
            }
            column.append(fieldset);
            startingEquipmentChoices.append(column);
        });
    });
}

// [AI-Assisted: Copilot SDK | 2026-11-12]
// Intent: Offer one optional extra weapon from the selected class's API-defined weapon proficiencies.
async function renderClassWeaponChoices() {
    const requestId = ++weaponChoiceRequestId;
    classWeaponChoice.replaceChildren();
    const noWeapon = document.createElement("option");
    noWeapon.value = "";
    noWeapon.textContent = "No additional weapon";
    classWeaponChoice.append(noWeapon);
    classWeaponChoice.disabled = true;
    classWeaponStatus.textContent = "Loading weapons allowed by your class proficiencies…";

    const proficiencies = currentCharacterData.classDetails.proficiencies || [];
    const proficiencyNames = proficiencies.map((item) => item.name.toLocaleLowerCase());
    const categories = [];
    if (proficiencyNames.some((name) => name.includes("simple weapon"))) {
        categories.push("simple-weapons");
    }
    if (proficiencyNames.some((name) => name.includes("martial weapon"))) {
        categories.push("martial-weapons");
    }
    const specificProficiencies = proficiencyNames.filter((name) => (
        !name.includes("simple weapon") && !name.includes("martial weapon")
    ));
    if (!categories.length && !specificProficiencies.length) {
        classWeaponStatus.textContent = "No simple or martial weapon proficiency is listed for this class.";
        return;
    }

    try {
        const lists = await Promise.all(["simple-weapons", "martial-weapons"].map((category) => (
            fetchApi(`${API_ROOT}/equipment-categories/${category}`)
        )));
        if (requestId !== weaponChoiceRequestId) {
            return;
        }
        const simpleWeapons = lists[0].equipment || [];
        const martialWeapons = lists[1].equipment || [];
        const allowed = [
            ...(categories.includes("simple-weapons") ? simpleWeapons : []),
            ...(categories.includes("martial-weapons") ? martialWeapons : []),
            ...[...simpleWeapons, ...martialWeapons].filter((weapon) => specificProficiencies.some((name) => (
                name.replace(/s$/, "").includes(weapon.name.toLocaleLowerCase().replace(/s$/, ""))
            )))
        ];
        const weaponOptions = [...new Map(allowed.map((weapon) => [weapon.index, weapon])).values()]
            .sort((first, second) => first.name.localeCompare(second.name));
        weaponOptions.forEach((weapon) => {
            const option = document.createElement("option");
            option.value = weapon.index;
            option.textContent = weapon.name;
            classWeaponChoice.append(option);
        });
        classWeaponChoice.value = additionalWeaponName;
        classWeaponChoice.disabled = false;
        classWeaponStatus.textContent = "Choose one optional additional weapon. Starting-equipment weapons are listed separately.";
    } catch (error) {
        if (requestId !== weaponChoiceRequestId) {
            return;
        }
        classWeaponStatus.textContent = `Could not load class weapon options: ${error.message}`;
        console.error("Could not load class weapon options:", error);
    }
}

function getSelectedStartingEquipment() {
    return ["class", "background"].flatMap((source) => {
        const detail = source === "class"
            ? currentCharacterData.classDetails
            : currentCharacterData.background;
        const groups = source === "class"
            ? detail.starting_equipment_options || []
            : detail.equipment_options || [];
        return groups.flatMap((group, groupIndex) => {
            const options = group.from?.options || [];
            const selectedIndex = selectedStartingEquipment.get(`${source}-${groupIndex}`);
            const selected = options[selectedIndex];
            if (!selected) {
                return [];
            }
            const items = selected.option_type === "manual_equipment"
                ? [selected.desc]
                : selected.option_type === "multiple"
                    ? (selected.items || []).map(getEquipmentItemLabel)
                    : [getEquipmentItemLabel(selected)];
            return [`${source === "class" ? "Class" : "Background"}: ${items.join(", ")}`];
        });
    });
}

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Refresh the selected armor list, AC preview, and proficiency warnings.
function updateArmorPreview() {
    if (!currentCharacterData) {
        return;
    }

    renderArmorChoiceList();
    armorClassPreview.textContent = `Armor Class: ${getArmorClass()}`;
    armorProficiencyWarning.textContent = getArmorWarnings(armorChoiceSelect.value).join(" ");
}

// [AI-Assisted: Copilot SDK | 2026-12-02]
// Intent: Build a plain, unstyled HTML character sheet using only semantic elements.
function createSheetSection(sheetDocument, title) {
    const section = sheetDocument.createElement("section");
    const heading = sheetDocument.createElement("h2");
    heading.textContent = title;
    section.append(heading);
    return section;
}

function appendSheetText(sheetDocument, container, label, value) {
    const paragraph = sheetDocument.createElement("p");
    const labelElement = sheetDocument.createElement("strong");
    labelElement.textContent = `${label}: `;
    const text = value === null || value === undefined || value === "" ? "—" : String(value);
    paragraph.append(labelElement, sheetDocument.createTextNode(text));
    container.append(paragraph);
}

function appendSheetList(sheetDocument, container, items, emptyMessage = "None recorded.") {
    const list = sheetDocument.createElement("ul");
    (items.length ? items : [emptyMessage]).forEach((value) => {
        const item = sheetDocument.createElement("li");
        item.textContent = value;
        list.append(item);
    });
    container.append(list);
}

// [AI-Generated: Copilot SDK | 2026-11-06] Intent: Format numeric or movement-mode species speed for the sheet.
function getSpeciesSpeed(speed) {
    if (typeof speed === "number") {
        return `${speed} ft.`;
    }
    if (speed && typeof speed === "object") {
        return Object.entries(speed)
            .map(([movement, value]) => `${movement}: ${value} ft.`)
            .join(", ");
    }
    return "—";
}

// [AI-Generated: Copilot SDK | 2026-11-06] Intent: Look up a selected proficiency by category and display name.
function getIsProficient(category, name) {
    return collectProficiencies().some((item) => (
        item.category === category && item.name.toLocaleLowerCase() === name.toLocaleLowerCase()
    ));
}

function getCharacterHitPoints() {
    const hitDie = Number(currentCharacterData.classDetails.hit_die);
    const constitutionModifier = getAbilityModifier(getActiveAbilityScore("con"));
    if (!Number.isFinite(hitDie) || hitDie <= 0) {
        return "—";
    }

    return Math.max(1, hitDie + constitutionModifier);
}

// [AI-Assisted: Copilot SDK | 2026-12-02]
// Intent: Generate a plain HTML character sheet with the selected lineage and entered character details.
function renderCharacterSheet() {
    if (!currentCharacterData) {
        throw new Error("Character choices are not available to generate the sheet.");
    }

    const formData = new FormData(backstoryForm);
    const name = String(formData.get("name") || "").trim();
    if (!name) {
        document.querySelector("#character-name").focus();
        return false;
    }

    const { species, classDetails, background, speciesTraits } = currentCharacterData;
    const selectedLineage = selectedSpeciesLineage?.speciesIndex === species.index
        ? (currentCharacterData.speciesSubspecies || []).find(({ subspecies }) => (
            subspecies.index === selectedSpeciesLineage.subspeciesIndex
        ))
        : null;
    const equipment = String(formData.get("equipment") || "").trim();
    const proficiencyBonus = 2;
    const dexterityModifier = getAbilityModifier(getActiveAbilityScore("dex"));
    const hitDie = Number(classDetails.hit_die);
    const hitPoints = getCharacterHitPoints();
    const armor = ARMOR_OPTIONS[armorChoiceSelect.value] || ARMOR_OPTIONS.unarmored;
    const sheetDocument = document.implementation.createHTMLDocument(name);
    const summary = `${species.name}${selectedLineage ? ` (${selectedLineage.subspecies.name})` : ""} · ${classDetails.name} 1 · ${background.name}`;
    const sheetHeading = sheetDocument.createElement("h1");
    sheetHeading.textContent = name;
    sheetDocument.body.append(sheetHeading);
    appendSheetText(sheetDocument, sheetDocument.body, "Character", `Level 1 · ${summary}`);

    const combat = createSheetSection(sheetDocument, "Combat statistics");
    const combatStats = [
        ["Armor Class", getArmorClass()],
        ["Hit Points", hitPoints],
        ["Hit Dice", Number.isFinite(hitDie) && hitDie > 0 ? `1d${hitDie}` : "—"],
        ["Initiative", formatModifier(dexterityModifier)],
        ["Speed", getSpeciesSpeed(species.speed)],
        ["Proficiency Bonus", formatModifier(proficiencyBonus)],
        ["Passive Perception", 10 + getAbilityModifier(getActiveAbilityScore("wis"))
            + (getIsProficient("Skills", "Perception") ? proficiencyBonus : 0)]
    ];
    combatStats.forEach(([label, value]) => appendSheetText(sheetDocument, combat, label, value));
    appendSheetText(sheetDocument, combat, "Wearing", `${armor.label}${wearingShieldInput.checked ? " + shield" : ""}`);
    sheetDocument.body.append(combat);

    const abilities = createSheetSection(sheetDocument, "Ability scores");
    ABILITIES.forEach((ability) => {
        const score = getActiveAbilityScore(ability.key);
        appendSheetText(
            sheetDocument,
            abilities,
            ability.name,
            `${score} (${formatModifier(getAbilityModifier(score))})`
        );
    });
    sheetDocument.body.append(abilities);

    const savingThrows = createSheetSection(sheetDocument, "Saving throws");
    const saveRows = ABILITIES.map((ability) => {
        const proficient = getIsProficient("Saving throws", ability.key.toUpperCase())
            || getIsProficient("Saving throws", ability.name);
        const modifier = getAbilityModifier(getActiveAbilityScore(ability.key))
            + (proficient ? proficiencyBonus : 0);
        return `${ability.name}: ${formatModifier(modifier)}${proficient ? " (Proficient)" : ""}`;
    });
    appendSheetList(sheetDocument, savingThrows, saveRows);
    sheetDocument.body.append(savingThrows);

    const skillAbilities = {
        Acrobatics: "dex", "Animal Handling": "wis", Arcana: "int", Athletics: "str", Deception: "cha",
        History: "int", Insight: "wis", Intimidation: "cha", Investigation: "int", Medicine: "wis",
        Nature: "int", Perception: "wis", Performance: "cha", Persuasion: "cha", Religion: "int",
        "Sleight of Hand": "dex", Stealth: "dex", Survival: "wis"
    };
    const skills = createSheetSection(sheetDocument, "Skills");
    const skillRows = Object.entries(skillAbilities).map(([skill, abilityKey]) => {
        const proficient = getIsProficient("Skills", skill);
        const modifier = getAbilityModifier(getActiveAbilityScore(abilityKey))
            + (proficient ? proficiencyBonus : 0);
        return `${skill}: ${formatModifier(modifier)}${proficient ? " (Proficient)" : ""}`;
    });
    appendSheetList(sheetDocument, skills, skillRows);
    sheetDocument.body.append(skills);

    const proficiencies = collectProficiencies();
    const proficiencySection = createSheetSection(sheetDocument, "Proficiencies & traits");
    const categories = new Map();
    proficiencies.forEach((item) => {
        if (!categories.has(item.category)) {
            categories.set(item.category, []);
        }
        categories.get(item.category).push(item.name);
    });
    categories.forEach((items, category) => {
        const heading = sheetDocument.createElement("h3");
        heading.textContent = category;
        proficiencySection.append(heading);
        appendSheetList(sheetDocument, proficiencySection, items);
    });
    const traitNames = [
        ...speciesTraits.map((trait) => trait.name),
        ...(selectedLineage?.traits || []).map((trait) => trait.name)
    ];
    const traitHeading = sheetDocument.createElement("h3");
    traitHeading.textContent = `${species.name} traits`;
    proficiencySection.append(traitHeading);
    appendSheetList(sheetDocument, proficiencySection, traitNames);
    sheetDocument.body.append(proficiencySection);

    const backstory = createSheetSection(sheetDocument, "Personality & backstory");
    [
        ["Personality traits", formData.get("personality")],
        ["Ideal", formData.get("ideal")],
        ["Bond", formData.get("bond")],
        ["Flaw", formData.get("flaw")],
        ["Backstory / notes", formData.get("backstory")]
    ].forEach(([label, value]) => appendSheetText(sheetDocument, backstory, label, value));
    sheetDocument.body.append(backstory);

    const equipmentSection = createSheetSection(sheetDocument, "Equipment & other items");
    const recommendation = getRecommendedArmor();
    const armorProficiencies = proficiencies
        .filter((item) => item.category === "Armor & weapons")
        .map((item) => item.name)
        .filter((value) => /^(all armor|light armor|medium armor|heavy armor|shields?)$/i.test(value));
    appendSheetText(
        sheetDocument,
        equipmentSection,
        "Recommended armor",
        recommendation
            ? `${recommendation.armor.label} (AC ${recommendation.armorClass})`
            : "No armor recommendation is available."
    );
    appendSheetText(
        sheetDocument,
        equipmentSection,
        "Armor and shield proficiencies",
        armorProficiencies.join(", ") || "No armor or shield proficiencies recorded."
    );
    appendSheetText(
        sheetDocument,
        equipmentSection,
        "Armor effect",
        recommendation
            ? getArmorEffectDescription(recommendation.key, false)
            : "Check your class's armor proficiencies before choosing armor."
    );
    appendSheetText(
        sheetDocument,
        equipmentSection,
        "Equipped armor",
        `${armor.label}${wearingShieldInput.checked ? " with shield" : ""} (AC ${getArmorClass()})`
    );
    appendSheetText(sheetDocument, equipmentSection, "Equipped armor effect", getArmorEffectDescription(armorChoiceSelect.value));
    const armorWarnings = getArmorWarnings(armorChoiceSelect.value);
    if (armorWarnings.length) {
        appendSheetText(sheetDocument, equipmentSection, "Armor warnings", armorWarnings.join(" "));
    }
    appendSheetList(sheetDocument, equipmentSection, getSelectedStartingEquipment(), "No starting equipment option selected.");
    if (additionalWeaponName) {
        const selectedWeapon = [...classWeaponChoice.options]
            .find((option) => option.value === additionalWeaponName)?.textContent;
        if (selectedWeapon) {
            appendSheetText(sheetDocument, equipmentSection, "Additional class weapon", selectedWeapon);
        }
    }
    appendSheetText(sheetDocument, equipmentSection, "Additional items / notes", equipment);
    sheetDocument.body.append(equipmentSection);
    characterSheetOutput.srcdoc = `<!doctype html>${sheetDocument.documentElement.outerHTML}`;
    return true;
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Fetch selected records, render their details, and update the explicit-confirmation gate.
async function updateCharacter() {
    const requestId = ++latestCharacterRequest;
    const selectedUrls = Object.fromEntries(
        Object.entries(selects).map(([type, select]) => [type, select.value])
    );
    const completeSelection = Object.values(selectedUrls).every(Boolean);
    const changedTypes = Object.keys(selects).filter((type) => (
        selectedUrls[type] !== renderedSelectionUrls[type]
    ));

    currentCharacterData = null;
    refreshNextButton();
    changedTypes.forEach((type) => {
        renderedSelectionUrls[type] = "";
        choiceDetailData[type] = null;
        choiceDetailErrors[type] = "";
    });

    if (Object.values(selectedUrls).every((url) => !url)) {
        clearRenderedChoiceGroups();
        return;
    }

    if (!completeSelection) {
        clearRenderedChoiceGroups();
    }

    try {
        const selectionData = await Promise.all(
            Object.entries(selectedUrls).map(([type, url]) => (
                url ? fetchSelectionData(type, url) : Promise.resolve({})
            ))
        );

        if (requestId !== latestCharacterRequest) {
            return;
        }

        const loadedData = Object.assign({}, ...selectionData);
        changedTypes.forEach((type) => {
            const typeData = type === "species"
                ? {
                    species: loadedData.species,
                    speciesTraits: loadedData.speciesTraits,
                    speciesSubspecies: loadedData.speciesSubspecies
                }
                : type === "class"
                    ? { classDetails: loadedData.classDetails }
                    : { background: loadedData.background, backgroundFeat: loadedData.backgroundFeat };
            choiceDetailData[type] = typeData;
            choiceDetailErrors[type] = "";
            renderedSelectionUrls[type] = selectedUrls[type];
            refreshChoiceControls(type);
            if (activeInfoType === type) {
                renderSelectionDetails(type, typeData);
                positionChoiceInfo();
            }
        });

        if (changedTypes.includes("species") && choiceDetailData.species?.speciesSubspecies?.length) {
            openSpeciesLineageModal();
        }

        if (completeSelection) {
            currentCharacterData = loadedData;
            renderChoiceGroups();
            refreshNextButton();
        }
    } catch (error) {
        if (requestId !== latestCharacterRequest) {
            return;
        }
        changedTypes.forEach((type) => {
            if (!selectedUrls[type]) {
                return;
            }
            choiceDetailErrors[type] = `Could not load this selection: ${error.message}`;
            refreshChoiceControls(type);
            if (activeInfoType === type) {
                const message = document.createElement("p");
                message.className = "text-danger mb-0";
                message.textContent = choiceDetailErrors[type];
                choiceInfoContent.replaceChildren(message);
            }
        });
        console.error("Could not load character data:", error);
    }
}

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Select a random API resource for one of the three character cards.
function chooseRandom(type) {
    const select = selects[type];
    const options = [...select.options].filter((option) => option.value);
    const alternatives = options.filter((option) => option.value !== select.value);
    const choices = alternatives.length ? alternatives : options;
    if (choices.length === 0) {
        return;
    }
    select.value = choices[Math.floor(Math.random() * choices.length)].value;
    select.dispatchEvent(new Event("change"));
}

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Connect the popup selectors, randomizers, and confirmation toggles to the selection state.
Object.values(selects).forEach((select) => {
    const type = Object.keys(selects).find((key) => selects[key] === select);
    select.addEventListener("change", () => {
        // [AI-Assisted: Copilot SDK | 2026-11-10]
        // Intent: Clear bonuses when changing background so a previous choice cannot carry over.
        if (type === "background") {
            backgroundBonusMode = "two-one";
            backgroundBonusAssignments = { two: "", one: "" };
        }
        if (type === "species") {
            selectedSpeciesLineage = null;
        }
        if (type === "class" || type === "background") {
            [...selectedStartingEquipment.keys()]
                .filter((key) => key.startsWith(`${type}-`))
                .forEach((key) => selectedStartingEquipment.delete(key));
        }
        if (type === "class") {
            additionalWeaponName = "";
            classWeaponChoice.value = "";
        }
        if (activeInfoType) {
            closeChoiceInfo(false);
        }
        renderedSelectionUrls[type] = "";
        choiceDetailData[type] = null;
        choiceDetailErrors[type] = "";
        refreshChoiceControls(type);
        updateCharacter();
    });
});
Object.keys(randomButtons).forEach((type) => {
    randomButtons[type].addEventListener("click", () => chooseRandom(type));
});
document.querySelectorAll("[data-open-choice]").forEach((button) => {
    button.addEventListener("click", () => openSelectionModal(button.dataset.openChoice));
});
Object.keys(infoButtons).forEach((type) => {
    infoButtons[type].addEventListener("click", () => showChoiceInfo(type, infoButtons[type]));
});
speciesLineageButton.addEventListener("click", openSpeciesLineageModal);
choiceInfoCloseButton.addEventListener("click", () => closeChoiceInfo());
// [AI-Assisted: Copilot SDK | 2026-12-13]
// Intent: Keep the unique saving-throws explanation while ignoring sections without distinct guidance.
document.addEventListener("click", (event) => {
    const infoButton = event.target.closest('[data-guide-info="Saving throws"]');
    if (!infoButton) {
        return;
    }

    sectionInfoTitle.textContent = "Saving throws information";
    sectionInfoCopy.textContent = "Your class determines which two saving throws you are proficient in. Add your proficiency bonus when making those saving throws.";
    bootstrap.Modal.getOrCreateInstance(sectionInfoModal).show();
});
document.addEventListener("pointerdown", (event) => {
    if (
        activeInfoType
        && !choiceInfoTooltip.contains(event.target)
        && !infoButtons[activeInfoType].contains(event.target)
    ) {
        closeChoiceInfo(false);
    }
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && activeInfoType) {
        closeChoiceInfo();
    }
});
window.addEventListener("resize", () => positionChoiceInfo());
window.addEventListener("scroll", () => positionChoiceInfo(), true);

// [AI-Assisted: Copilot SDK | 2026-12-01]
// Intent: Show an ordinary workflow page or open the proficiency review modal.
function showWorkflowPage(activePage) {
    activeWorkflowPage = activePage;
    const pages = [welcomePage, aboutPage, characterPage, pointBuyPage, backstoryPage, characterSheetPage];
    pages.forEach((page) => {
        const active = page === activePage;
        page.classList.toggle("d-none", !active);
    });

    if (activePage === proficiencyPage) {
        proficiencyModal.querySelector(".modal-body").scrollTop = 0;
        bootstrap.Modal.getOrCreateInstance(proficiencyModal).show();
        return;
    }

    proficiencyModal.querySelector(".modal-body").scrollTop = 0;
    bootstrap.Modal.getInstance(proficiencyModal)?.hide();
    activePage.scrollTop = 0;
}

// [AI-Assisted: Copilot SDK | 2026-12-13]
// Intent: Display a tutorial slide above the current page or modal without losing its place.
function showTutorialAtStep(step, startCreationAfterward = false) {
    startCreationAfterTutorial = startCreationAfterward;
    tutorialFinishButton.textContent = startCreationAfterward ? "Start creating" : "Close tutorial";
    tutorialModal.querySelector(".modal-body").scrollTop = 0;
    tutorialCarousel.to(step - 1);
    updateTutorialNavigation(step - 1);
    const anotherModalIsOpen = [...document.querySelectorAll(".modal.show")]
        .some((modal) => modal !== tutorialModal);
    tutorialModal.classList.toggle("modal-over-existing", anotherModalIsOpen);
    bootstrap.Modal.getOrCreateInstance(tutorialModal).show();
    if (anotherModalIsOpen) {
        const backdrops = document.querySelectorAll(".modal-backdrop");
        backdrops[backdrops.length - 1]?.classList.add("tutorial-modal-backdrop");
    }
}

// [AI-Generated: Copilot SDK | 2026-12-12]
// Intent: Disable slideshow controls when the first or last tutorial image is active.
function updateTutorialNavigation(index) {
    tutorialPreviousButton.disabled = index === 0;
    tutorialNextButton.disabled = index === tutorialCarouselElement.querySelectorAll(".carousel-item").length - 1;
}

tutorialPreviousButton.addEventListener("click", () => tutorialCarousel.prev());
tutorialNextButton.addEventListener("click", () => tutorialCarousel.next());
tutorialCarouselElement.addEventListener("slid.bs.carousel", (event) => {
    tutorialModal.querySelector(".modal-body").scrollTop = 0;
    updateTutorialNavigation(event.to);
});

welcomeButton.addEventListener("click", () => {
    bootstrap.Modal.getOrCreateInstance(tutorialPromptModal).show();
});
document.querySelector("#open-about-page").addEventListener("click", () => showWorkflowPage(aboutPage));
document.querySelector("#back-to-welcome").addEventListener("click", () => showWorkflowPage(welcomePage));

acceptTutorialButton.addEventListener("click", () => {
    startTutorialAfterPrompt = true;
    bootstrap.Modal.getOrCreateInstance(tutorialPromptModal).hide();
});

skipTutorialButton.addEventListener("click", () => {
    startCreationAfterPrompt = true;
    bootstrap.Modal.getOrCreateInstance(tutorialPromptModal).hide();
});

tutorialPromptModal.addEventListener("hidden.bs.modal", () => {
    if (startTutorialAfterPrompt) {
        startTutorialAfterPrompt = false;
        showTutorialAtStep(1, true);
    } else if (startCreationAfterPrompt) {
        startCreationAfterPrompt = false;
        showWorkflowPage(characterPage);
    }
});

tutorialFinishButton.addEventListener("click", () => {
    bootstrap.Modal.getOrCreateInstance(tutorialModal).hide();
});

tutorialModal.addEventListener("hidden.bs.modal", () => {
    const anotherModalIsOpen = [...document.querySelectorAll(".modal.show")]
        .some((modal) => modal !== tutorialModal);
    tutorialModal.classList.remove("modal-over-existing");
    document.querySelectorAll(".modal-backdrop.tutorial-modal-backdrop")
        .forEach((backdrop) => backdrop.classList.remove("tutorial-modal-backdrop"));
    if (anotherModalIsOpen) {
        document.body.classList.add("modal-open");
    }

    if (startCreationAfterTutorial) {
        startCreationAfterTutorial = false;
        showWorkflowPage(characterPage);
    }
});

// [AI-Assisted: Copilot SDK | 2026-12-01]
// Intent: Return to character choices when the review popup is dismissed without advancing.
proficiencyModal.addEventListener("hidden.bs.modal", () => {
    if (activeWorkflowPage === proficiencyPage) {
        showWorkflowPage(characterPage);
    }
});

// [AI-Assisted: Copilot SDK | 2026-12-01]
// Intent: Continue from character choices to proficiencies after selections, including required lineages, are ready.
nextButton.addEventListener("click", () => {
    if (!nextButton.disabled && currentCharacterData) {
        renderChoiceGroups();
        showWorkflowPage(proficiencyPage);
    }
});

// [AI-Assisted: Copilot SDK | 2026-12-01]
// Intent: Continue from completed proficiency choices to ability-score selection.
finishButton.addEventListener("click", () => {
    if (finishButton.disabled) {
        return;
    }

    showWorkflowPage(pointBuyPage);
    renderPointBuy();
});

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Let players return to character choices without losing their current selections.
document.querySelector("#back-to-choices").addEventListener("click", () => {
    showWorkflowPage(characterPage);
});

document.querySelector("#back-to-proficiencies").addEventListener("click", () => {
    renderChoiceGroups();
    showWorkflowPage(proficiencyPage);
});

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Open the explanatory point-buy and race rules popup.
document.querySelector("#point-buy-info-button").addEventListener("click", () => {
    bootstrap.Modal.getOrCreateInstance(pointBuyInfoModal).show();
});

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Allow toggling between Point Buy and Standard Array while preserving each method's assignments.
document.querySelectorAll('input[name="score-method"]').forEach((input) => {
    input.addEventListener("change", () => {
        if (input.checked) {
            setScoreMethod(input.value);
        }
    });
});

// [AI-Assisted: Copilot SDK | 2026-11-10]
// Intent: Continue only when ability scores and all required background bonuses are assigned.
finishPointBuyButton.addEventListener("click", () => {
    if (scoreMethod === "point-buy" && getPointsSpent() !== POINT_BUY_BUDGET) {
        return;
    }
    if (!areBackgroundBonusesAssigned()) {
        return;
    }
    if (scoreMethod === "standard-array" && ABILITIES.some((ability) => standardArrayScores[ability.key] === null)) {
        return;
    }

    const scores = ABILITIES
        .map((ability) => `${ability.name} ${getActiveAbilityScore(ability.key)}`)
        .join(", ");
    pointBuyStatus.textContent = `${scoreMethod === "point-buy" ? "Point Buy" : "Standard Array"} scores saved: ${scores}.`;
    showWorkflowPage(backstoryPage);
    renderStartingEquipmentChoices();
    renderClassWeaponChoices();
    updateArmorPreview();
});

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Preserve entered backstory details while navigating between creation stages.
document.querySelector("#back-to-ability-scores").addEventListener("click", () => {
    showWorkflowPage(pointBuyPage);
    renderPointBuy();
});

backstoryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!backstoryForm.reportValidity() || !renderCharacterSheet()) {
        return;
    }
    showWorkflowPage(characterSheetPage);
});

document.querySelector("#edit-character-details").addEventListener("click", () => {
    showWorkflowPage(backstoryPage);
    renderStartingEquipmentChoices();
    renderClassWeaponChoices();
    updateArmorPreview();
});

// [AI-Assisted: Copilot SDK | 2026-11-12]
// Intent: Preserve armor, equipment, and optional class-weapon selections in character details.
classWeaponChoice.addEventListener("change", () => {
    additionalWeaponName = classWeaponChoice.value;
});

document.querySelector("#edit-ability-scores").addEventListener("click", () => {
    showWorkflowPage(pointBuyPage);
    renderPointBuy();
});

document.querySelector("#print-character-sheet").addEventListener("click", () => {
    characterSheetOutput.contentWindow?.print();
});

armorChoiceSelect.addEventListener("change", updateArmorPreview);
wearingShieldInput.addEventListener("change", updateArmorPreview);

// [AI-Assisted: Copilot SDK | 2026-11-06]
// Intent: Make API collection failures visible instead of leaving the selection controls unusable silently.
loadResourceLists().catch((error) => {
    console.error("Could not load the 2024 options:", error);
});
