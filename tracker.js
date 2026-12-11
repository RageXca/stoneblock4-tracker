"use strict";

const STORAGE_KEY_NEW = "sb4-tracker";
const STORAGE_KEY_OLD = "sb4-chicken-tracker";

// ── Chicken data ─────────────────────────────────────────────────────────────
const CHICKEN_DATA = [
  // Tier 1 — crafted
  { name: "Chicken",     tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Egg" },
  { name: "Black",       tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Ink Chicken Egg" },
  { name: "Blue",        tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Blue Chicken Egg" },
  { name: "Brown",       tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Brown Chicken Egg" },
  { name: "Cyan",        tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Cyan Chicken Egg" },
  { name: "Gray",        tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Gray Chicken Egg" },
  { name: "Green",       tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Green Chicken Egg" },
  { name: "Light Blue",  tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Light Blue Chicken Egg" },
  { name: "Light Gray",  tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Light Gray Chicken Egg" },
  { name: "Lime",        tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Lime Chicken Egg" },
  { name: "Magenta",     tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Magenta Chicken Egg" },
  { name: "Orange",      tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Orange Chicken Egg" },
  { name: "Pink",        tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Pink Chicken Egg" },
  { name: "Purple",      tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Purple Chicken Egg" },
  { name: "Red",         tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Red Chicken Egg" },
  { name: "White",       tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: White Chicken Egg" },
  { name: "Yellow",      tier: 1, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Yellow Chicken Egg" },
  // Tier 2
  { name: "Apple",        tier: 2, type: "breed", left: "Oak",         seed: 1, right: "Red",        notes: "" },
  { name: "Bone",         tier: 2, type: "breed", left: "Feather",     seed: 1, right: "White",      notes: "" },
  { name: "Clay",         tier: 2, type: "breed", left: "Water",       seed: 1, right: "Light Blue", notes: "" },
  { name: "Dust",         tier: 2, type: "breed", left: "Stone",       seed: 1, right: "White",      notes: "" },
  { name: "Feather",      tier: 2, type: "breed", left: "White",       seed: 1, right: "Chicken",    notes: "" },
  { name: "Flint",        tier: 2, type: "breed", left: "Gravel",      seed: 1, right: "Gray",       notes: "" },
  { name: "Glow Berries", tier: 2, type: "breed", left: "Apple",       seed: 1, right: "Bone",       notes: "" },
  { name: "Gravel",       tier: 2, type: "breed", left: "Stone",       seed: 1, right: "Gray",       notes: "" },
  { name: "Honeycomb",    tier: 2, type: "breed", left: "Glow Berries",seed: 1, right: "Yellow",     notes: "" },
  { name: "Ink",          tier: 2, type: "breed", left: "Water",       seed: 1, right: "Black",      notes: "" },
  { name: "Lava",         tier: 2, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Lava Chicken" },
  { name: "Netherrack",   tier: 2, type: "breed", left: "Stone",       seed: 1, right: "Red",        notes: "" },
  { name: "Oak",          tier: 2, type: "breed", left: "Brown",       seed: 1, right: "Green",      notes: "" },
  { name: "Sand",         tier: 2, type: "breed", left: "Stone",       seed: 1, right: "Yellow",     notes: "" },
  { name: "Snow",         tier: 2, type: "breed", left: "White",       seed: 1, right: "Water",      notes: "" },
  { name: "Stone",        tier: 2, type: "breed", left: "Water",       seed: 1, right: "Gray",       notes: "" },
  { name: "String",       tier: 2, type: "breed", left: "Ink",         seed: 1, right: "Oak",        notes: "" },
  { name: "Tuff",         tier: 2, type: "breed", left: "Flint",       seed: 1, right: "Stone",      notes: "" },
  { name: "Water",        tier: 2, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Water Chicken" },
  // Tier 3
  { name: "Basalt",        tier: 3, type: "breed", left: "Coal",         seed: 2, right: "Nether Quartz", notes: "" },
  { name: "Coal",          tier: 3, type: "breed", left: "Flint",        seed: 2, right: "Oak",           notes: "" },
  { name: "Copper",        tier: 3, type: "breed", left: "Brown",        seed: 2, right: "Yellow",        notes: "" },
  { name: "Glowstone",     tier: 3, type: "breed", left: "Nether Quartz",seed: 2, right: "Yellow",        notes: "" },
  { name: "Iron",          tier: 3, type: "breed", left: "Flint",        seed: 2, right: "Bone",          notes: "" },
  { name: "Lapis",         tier: 3, type: "breed", left: "Blue",         seed: 2, right: "Stone",         notes: "" },
  { name: "Leather",       tier: 3, type: "breed", left: "String",       seed: 2, right: "Brown",         notes: "" },
  { name: "Nether Quartz", tier: 3, type: "breed", left: "Stone",        seed: 2, right: "Iron",          notes: "" },
  { name: "Nickel",        tier: 3, type: "breed", left: "Bone",         seed: 2, right: "Green",         notes: "" },
  { name: "Redstone",      tier: 3, type: "breed", left: "Red",          seed: 2, right: "Sand",          notes: "" },
  { name: "Rotten",        tier: 3, type: "breed", left: "Pink",         seed: 2, right: "Bone",          notes: "" },
  // Tier 4
  { name: "Aluminium",   tier: 4, type: "breed", left: "Flint",        seed: 3, right: "Iron",          notes: "" },
  { name: "Black Quartz",tier: 4, type: "breed", left: "Nether Quartz",seed: 3, right: "Black",         notes: "" },
  { name: "Fluorite",    tier: 4, type: "breed", left: "Blue",         seed: 3, right: "Nether Quartz", notes: "" },
  { name: "Glass",       tier: 4, type: "breed", left: "Coal",         seed: 3, right: "Sand",          notes: "" },
  { name: "Gold",        tier: 4, type: "breed", left: "Yellow",       seed: 3, right: "Iron",          notes: "" },
  { name: "Lead",        tier: 4, type: "breed", left: "Iron",         seed: 3, right: "Cyan",          notes: "" },
  { name: "Netherwart",  tier: 4, type: "breed", left: "Brown",        seed: 3, right: "Glowstone",     notes: "" },
  { name: "Osmium",      tier: 4, type: "breed", left: "Iron",         seed: 3, right: "Nether Quartz", notes: "" },
  { name: "Rubber",      tier: 4, type: "breed", left: "Oak",          seed: 3, right: "Orange",        notes: "" },
  { name: "Silicon",     tier: 4, type: "breed", left: "Clay",         seed: 3, right: "Sand",          notes: "" },
  { name: "Silver",      tier: 4, type: "breed", left: "Iron",         seed: 3, right: "Bone",          notes: "" },
  { name: "Soul Sand",   tier: 4, type: "breed", left: "Nether Quartz",seed: 3, right: "Sand",          notes: "" },
  { name: "Soul Soil",   tier: 4, type: "breed", left: "Soul Sand",    seed: 3, right: "Rotten",        notes: "" },
  { name: "Spider Eye",  tier: 4, type: "breed", left: "Rotten",       seed: 3, right: "String",        notes: "" },
  { name: "Sulfur",      tier: 4, type: "breed", left: "Coal",         seed: 3, right: "Yellow",        notes: "" },
  { name: "Tin",         tier: 4, type: "breed", left: "Iron",         seed: 3, right: "Gray",          notes: "" },
  { name: "Zinc",        tier: 4, type: "breed", left: "Bone",         seed: 3, right: "Clay",          notes: "" },
  // Tier 5
  { name: "Blaze Rod",        tier: 5, type: "breed", left: "Gold",  seed: 4, right: "Lava",       notes: "" },
  { name: "Certus Quartz",    tier: 5, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Certus Quartz Chicken" },
  { name: "Diamond",          tier: 5, type: "breed", left: "Glass", seed: 4, right: "Gold",       notes: "" },
  { name: "Endstone",         tier: 5, type: "breed", left: "Stone", seed: 4, right: "Light Gray", notes: "" },
  { name: "Niter",            tier: 5, type: "breed", left: "Sand",  seed: 4, right: "Sulfur",     notes: "" },
  { name: "Obsidian",         tier: 5, type: "breed", left: "Water", seed: 4, right: "Lava",       notes: "" },
  { name: "Prismarine Shard", tier: 5, type: "breed", left: "Water", seed: 4, right: "Lapis",      notes: "" },
  { name: "Slime",            tier: 5, type: "breed", left: "Clay",  seed: 4, right: "Lime",       notes: "" },
  // Tier 6
  { name: "Breeze",                 tier: 6, type: "breed", left: "Snow",          seed: 5, right: "Feather",    notes: "" },
  { name: "Chorus Fruit",           tier: 6, type: "breed", left: "Purple",        seed: 5, right: "Endstone",   notes: "" },
  { name: "Emerald",                tier: 6, type: "breed", left: "Diamond",       seed: 5, right: "Green",      notes: "" },
  { name: "Ender Pearl",            tier: 6, type: "breed", left: "Diamond",       seed: 5, right: "Netherwart", notes: "" },
  { name: "Ghast Tear",             tier: 6, type: "breed", left: "Bone",          seed: 5, right: "Blaze Rod",  notes: "" },
  { name: "Quartz Enriched Copper", tier: 6, type: "breed", left: "Certus Quartz", seed: 5, right: "Copper",     notes: "" },
  { name: "Quartz Enriched Iron",   tier: 6, type: "breed", left: "Certus Quartz", seed: 5, right: "Iron",       notes: "" },
  { name: "Skystone",               tier: 6, type: "craft", left: "", seed: 0, right: "", notes: "World Engine: Skystone Chicken" },
  // Tier 7
  { name: "Amethyst Shard",    tier: 7, type: "breed", left: "Ghast Tear", seed: 6, right: "Magenta",       notes: "" },
  { name: "Netherite",         tier: 7, type: "breed", left: "Diamond",    seed: 6, right: "Gold",           notes: "" },
  { name: "Otherrock",         tier: 7, type: "breed", left: "Skystone",   seed: 6, right: "Stone",          notes: "" },
  { name: "Platinum",          tier: 7, type: "breed", left: "Nickel",     seed: 6, right: "Silver",         notes: "" },
  { name: "Prismarine Crystal",tier: 7, type: "breed", left: "Diamond",    seed: 6, right: "Nether Quartz",  notes: "" },
  { name: "Uranium",           tier: 7, type: "breed", left: "Redstone",   seed: 6, right: "Ender Pearl",    notes: "" },
  { name: "XP",                tier: 7, type: "breed", left: "Green",      seed: 6, right: "Emerald",        notes: "" },
  // Tier 8
  { name: "Draconium",   tier: 8, type: "craft", left: "", seed: 0, right: "", notes: "World Engine: Draconium Chicken" },
  { name: "Nether Star", tier: 8, type: "craft", left: "", seed: 0, right: "", notes: "Craft: Nether Star Chicken" },
  // Tier 9
  { name: "Antimatter",         tier: 9, type: "craft", left: "", seed: 0, right: "", notes: "Antiprotonic Nucleosynthesizer: Antimatter Chicken" },
  { name: "Awakened Draconium", tier: 9, type: "craft", left: "", seed: 0, right: "", notes: "Fusion Crafting Core: Awakened Draconium Chicken" },
  { name: "Chaos",              tier: 9, type: "craft", left: "", seed: 0, right: "", notes: "Fusion Crafting Core: Chaos Chicken" },
  { name: "Neutronium",         tier: 9, type: "craft", left: "", seed: 0, right: "", notes: "World Engine: Neutronium Chicken" },
  { name: "Timey Wimey",        tier: 9, type: "craft", left: "", seed: 0, right: "", notes: "World Engine: Timey Wimey Chicken" },
];

// Pre-built lookup for O(1) name → chicken
const CHICKEN_LOOKUP = new Map(CHICKEN_DATA.map(c => [c.name, c]));

// ── Cow data (68 fluids) ─────────────────────────────────────────────────────
const COW_DATA = [
  // Minecraft
  { name: "Lava",                     fluidId: "minecraft:lava",                                  mod: "minecraft",            obtain: "wand" },
  { name: "Water",                    fluidId: "minecraft:water",                                 mod: "minecraft",            obtain: "wand" },
  // Mekanism
  { name: "Heavy Water",              fluidId: "mekanism:heavy_water",                            mod: "mekanism",             obtain: "loot"  },
  // Immersive Engineering
  { name: "Acetaldehyde",             fluidId: "immersiveengineering:acetaldehyde",               mod: "immersiveengineering", obtain: "wand" },
  { name: "Biodiesel",                fluidId: "immersiveengineering:biodiesel",                  mod: "immersiveengineering", obtain: "wand" },
  { name: "Concrete",                 fluidId: "immersiveengineering:concrete",                   mod: "immersiveengineering", obtain: "wand" },
  { name: "Creosote",                 fluidId: "immersiveengineering:creosote",                   mod: "immersiveengineering", obtain: "wand" },
  { name: "Ethanol",                  fluidId: "immersiveengineering:ethanol",                    mod: "immersiveengineering", obtain: "wand" },
  { name: "Herbicide",                fluidId: "immersiveengineering:herbicide",                  mod: "immersiveengineering", obtain: "wand" },
  { name: "High Power Biodiesel",     fluidId: "immersiveengineering:high_power_biodiesel",       mod: "immersiveengineering", obtain: "wand" },
  { name: "Phenolic Resin",           fluidId: "immersiveengineering:phenolic_resin",             mod: "immersiveengineering", obtain: "wand" },
  { name: "Plant Oil",                fluidId: "immersiveengineering:plantoil",                   mod: "immersiveengineering", obtain: "wand" },
  { name: "Redstone Acid",            fluidId: "immersiveengineering:redstone_acid",              mod: "immersiveengineering", obtain: "wand" },
  // Industrial Foregoing
  { name: "Biofuel",                  fluidId: "industrialforegoing:biofuel",                     mod: "industrialforegoing",  obtain: "wand" },
  { name: "Essence",                  fluidId: "industrialforegoing:essence",                     mod: "industrialforegoing",  obtain: "wand" },
  { name: "Ether Gas",                fluidId: "industrialforegoing:ether_gas",                   mod: "industrialforegoing",  obtain: "wand" },
  { name: "Latex",                    fluidId: "industrialforegoing:latex",                       mod: "industrialforegoing",  obtain: "wand" },
  { name: "Meat",                     fluidId: "industrialforegoing:meat",                        mod: "industrialforegoing",  obtain: "wand" },
  { name: "Pink Slime",               fluidId: "industrialforegoing:pink_slime",                  mod: "industrialforegoing",  obtain: "wand" },
  { name: "Sewage",                   fluidId: "industrialforegoing:sewage",                      mod: "industrialforegoing",  obtain: "wand" },
  { name: "Sludge",                   fluidId: "industrialforegoing:sludge",                      mod: "industrialforegoing",  obtain: "wand" },
  // Oritech
  { name: "Diesel",                   fluidId: "oritech:still_diesel",                            mod: "oritech",              obtain: "wand" },
  { name: "Fuel",                     fluidId: "oritech:still_fuel",                              mod: "oritech",              obtain: "wand" },
  { name: "Heavy Oil",                fluidId: "oritech:still_heavy_oil",                         mod: "oritech",              obtain: "wand" },
  { name: "Mineral Slurry",           fluidId: "oritech:still_mineral_slurry",                    mod: "oritech",              obtain: "wand" },
  { name: "Molten Fluxite",           fluidId: "oritech:still_molten_fluxite",                    mod: "oritech",              obtain: "wand" },
  { name: "Naphtha",                  fluidId: "oritech:still_naphtha",                           mod: "oritech",              obtain: "wand" },
  { name: "Oil",                      fluidId: "oritech:still_oil",                               mod: "oritech",              obtain: "wand" },
  { name: "Sheol Fire",               fluidId: "oritech:still_sheol_fire",                        mod: "oritech",              obtain: "wand" },
  { name: "Silicon Wash",             fluidId: "oritech:still_silicon_wash",                      mod: "oritech",              obtain: "wand" },
  { name: "Steam",                    fluidId: "oritech:still_steam",                             mod: "oritech",              obtain: "wand" },
  { name: "Strange Matter",           fluidId: "oritech:still_strange_matter",                    mod: "oritech",              obtain: "wand" },
  // Productive Metalworks
  { name: "Molten Aluminum",          fluidId: "productivemetalworks:molten_aluminum",            mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Amethyst",          fluidId: "productivemetalworks:molten_amethyst",            mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Blaze",             fluidId: "productivemetalworks:molten_blaze",               mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Brass",             fluidId: "productivemetalworks:molten_brass", mod: "productivemetalworks", obtain: "breed", left: "Molten Copper", right: "Molten Zinc", chance: 50 },
  { name: "Molten Bronze",            fluidId: "productivemetalworks:molten_bronze", mod: "productivemetalworks", obtain: "breed", left: "Molten Copper", right: "Molten Tin", chance: 50 },
  { name: "Molten Carbon",            fluidId: "productivemetalworks:molten_carbon",              mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Constantan",        fluidId: "productivemetalworks:molten_constantan", mod: "productivemetalworks", obtain: "breed", left: "Molten Copper", right: "Molten Nickel", chance: 40 },
  { name: "Molten Copper",            fluidId: "productivemetalworks:molten_copper",              mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Electrum",          fluidId: "productivemetalworks:molten_electrum", mod: "productivemetalworks", obtain: "breed", left: "Molten Silver", right: "Molten Gold", chance: 30 },
  { name: "Molten Ender",             fluidId: "productivemetalworks:molten_ender",               mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Glowstone",         fluidId: "productivemetalworks:molten_glowstone", mod: "productivemetalworks", obtain: "breed", left: "Molten Electrum", right: "Molten Redstone", chance: 25 },
  { name: "Molten Gold",              fluidId: "productivemetalworks:molten_gold",                mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Invar",             fluidId: "productivemetalworks:molten_invar", mod: "productivemetalworks", obtain: "breed", left: "Molten Iron", right: "Molten Nickel", chance: 30 },
  { name: "Molten Iridium",           fluidId: "productivemetalworks:molten_iridium", mod: "productivemetalworks", obtain: "breed", left: "Molten Lead", right: "Molten Platinum", chance: 15 },
  { name: "Molten Iron",              fluidId: "productivemetalworks:molten_iron",                mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Lead",              fluidId: "productivemetalworks:molten_lead",                mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Lumium",            fluidId: "productivemetalworks:molten_lumium", mod: "productivemetalworks", obtain: "breed", left: "Molten Tin-Silver Alloy", right: "Molten Glowstone", chance: 25 },
  { name: "Molten Nickel",            fluidId: "productivemetalworks:molten_nickel",              mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Obsidian",          fluidId: "productivemetalworks:molten_obsidian", mod: "productivemetalworks", obtain: "breed", left: "Water", right: "Lava", chance: 25 },
  { name: "Molten Osmium",            fluidId: "productivemetalworks:molten_osmium",              mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Platinum",          fluidId: "productivemetalworks:molten_platinum", mod: "productivemetalworks", obtain: "breed", left: "Molten Silver", right: "Molten Lumium", chance: 15 },
  { name: "Molten Redstone",          fluidId: "productivemetalworks:molten_redstone",            mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Refined Glowstone", fluidId: "productivemetalworks:molten_refined_glowstone", mod: "productivemetalworks", obtain: "breed", left: "Molten Lumium", right: "Molten Osmium", chance: 25 },
  { name: "Molten Refined Obsidian",  fluidId: "productivemetalworks:molten_refined_obsidian", mod: "productivemetalworks", obtain: "breed", left: "Molten Obsidian", right: "Molten Osmium", chance: 25 },
  { name: "Molten Signalum",          fluidId: "productivemetalworks:molten_signalum",            mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Silver",            fluidId: "productivemetalworks:molten_silver",              mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Slime",             fluidId: "productivemetalworks:molten_slime",               mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Steel",             fluidId: "productivemetalworks:molten_steel", mod: "productivemetalworks", obtain: "breed", left: "Molten Iron", right: "Molten Carbon", chance: 25 },
  { name: "Molten Tin",               fluidId: "productivemetalworks:molten_tin",                 mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Uranium",           fluidId: "productivemetalworks:molten_uranium",             mod: "productivemetalworks", obtain: "wand" },
  { name: "Molten Zinc",              fluidId: "productivemetalworks:molten_zinc",                mod: "productivemetalworks", obtain: "wand" },
  // FTB
  { name: "Molten Shibuichi",         fluidId: "ftb:molten_shibuichi", mod: "ftb", obtain: "breed", left: "Molten Silver", right: "Molten Copper", chance: 50 },
  { name: "Molten Tin-Silver Alloy",  fluidId: "ftb:molten_tin_silver_alloy", mod: "ftb", obtain: "breed", left: "Molten Tin", right: "Molten Silver", chance: 50 },
  // Cognition
  { name: "Cognitium Source",         fluidId: "cognition:cognitium_source",                      mod: "cognition",            obtain: "wand" },
  // Occult Engineering
  { name: "Spirit Solution",          fluidId: "occultengineering:spirit_solution",               mod: "occultengineering",    obtain: "wand" },
  // Ars Nouveau
  { name: "Source Fluid",             fluidId: "sauce:source_fluid",                              mod: "sauce",                obtain: "wand" },
];

// ── Mod config ───────────────────────────────────────────────────────────────
const MODS = {
  minecraft:             { display: "Minecraft",       color: "#aaaaaa", bg: "rgba(60,60,60,0.3)",     border: "rgba(150,150,150,0.4)" },
  mekanism:              { display: "Mekanism",        color: "#4de8e8", bg: "rgba(0,110,130,0.2)",    border: "rgba(0,160,180,0.45)"  },
  immersiveengineering:  { display: "Immersive Eng.",  color: "#e89540", bg: "rgba(130,65,0,0.2)",     border: "rgba(180,100,0,0.45)"  },
  industrialforegoing:   { display: "Industrial FG",   color: "#c070e8", bg: "rgba(100,30,140,0.2)",   border: "rgba(140,50,180,0.45)" },
  oritech:               { display: "Oritech",         color: "#70a0e8", bg: "rgba(30,60,130,0.2)",    border: "rgba(60,100,180,0.45)" },
  productivemetalworks:  { display: "Prod. Metalworks",color: "#e8cc50", bg: "rgba(120,95,0,0.2)",     border: "rgba(170,130,0,0.45)"  },
  ftb:                   { display: "FTB",             color: "#e85555", bg: "rgba(120,20,20,0.2)",    border: "rgba(180,40,40,0.45)"  },
  cognition:             { display: "Cognition",       color: "#88ccff", bg: "rgba(20,80,130,0.2)",    border: "rgba(40,120,180,0.45)" },
  occultengineering:     { display: "Occult Eng.",     color: "#cc88ff", bg: "rgba(70,20,110,0.2)",    border: "rgba(110,40,160,0.45)" },
  sauce:                 { display: "Ars Nouveau",     color: "#ff88cc", bg: "rgba(120,20,80,0.2)",    border: "rgba(180,40,120,0.45)" },
};

const MOD_ORDER = [
  "minecraft","mekanism","immersiveengineering","industrialforegoing",
  "oritech","productivemetalworks","ftb","cognition","occultengineering","sauce",
];

// ── HNN model data ────────────────────────────────────────────────────────────
// future fields: altMobs (array), inStore (bool), howToGet (string)
const HNN_DATA = [
  { name: "Afrit" },
  { name: "Alpha Yeti" },
  { name: "Amethyst Crab" },
  { name: "Ancient Knight" },
  { name: "Ancient Remnant" },
  { name: "Apothecarist" },
  { name: "Aptrgangr" },
  { name: "Archevoker" },
  { name: "Bee" },
  { name: "Blaze" },
  { name: "Breeze" },
  { name: "Carminite Golem" },
  { name: "Chaos Guardian" },
  { name: "Chicken" },
  { name: "Cindaria" },
  { name: "Clawdian" },
  { name: "Cod" },
  { name: "Coral Golem" },
  { name: "Coralssus" },
  { name: "Cow" },
  { name: "Creeper" },
  { name: "Cryomancer" },
  { name: "Death Tome" },
  { name: "Deer" },
  { name: "Deepling" },
  { name: "Draugr" },
  { name: "Drowned" },
  { name: "Drowned Host" },
  { name: "Drygmy" },
  { name: "Elder Guardian" },
  { name: "Elite Draugr" },
  { name: "Ender Dragon" },
  { name: "Enderman" },
  { name: "Endermaptera" },
  { name: "Evoker" },
  { name: "Fire Beetle" },
  { name: "Ghast" },
  { name: "Glow Squid" },
  { name: "Guardian" },
  { name: "Helmet Crab" },
  { name: "Hippocamtus" },
  { name: "Hoglin" },
  { name: "Horse" },
  { name: "Hydra" },
  { name: "Ice Spider" },
  { name: "Ignis" },
  { name: "Ignited Berserker" },
  { name: "Ignited Revenant" },
  { name: "Iron Golem" },
  { name: "Kobold" },
  { name: "Kobolediator" },
  { name: "Koboleton" },
  { name: "Lionfish" },
  { name: "Llama" },
  { name: "Magma Cube" },
  { name: "Maledictus" },
  { name: "Minoshroom" },
  { name: "Minotaur" },
  { name: "Mooshroom" },
  { name: "Naga" },
  { name: "Necromancer" },
  { name: "Netherite Monstrosity" },
  { name: "Phantom" },
  { name: "Pig" },
  { name: "Pillager" },
  { name: "Polar Bear" },
  { name: "Possessed Endermite" },
  { name: "Priest" },
  { name: "Pufferfish" },
  { name: "Pyromancer" },
  { name: "Rabbit" },
  { name: "Ravager" },
  { name: "Raven" },
  { name: "Redcap" },
  { name: "Royal Draugr" },
  { name: "Salmon" },
  { name: "Scylla" },
  { name: "Sheep" },
  { name: "Shulker" },
  { name: "Skeleton" },
  { name: "Skeleton Druid" },
  { name: "Slime" },
  { name: "Sniffer" },
  { name: "Snow Golem" },
  { name: "Snow Queen" },
  { name: "Spider" },
  { name: "Squid" },
  { name: "Starbuncle" },
  { name: "Symbiocto" },
  { name: "The Dead King" },
  { name: "The Harbinger" },
  { name: "The Prowler" },
  { name: "The Watcher" },
  { name: "Towerwood Borer" },
  { name: "Tropical Fish" },
  { name: "Troll" },
  { name: "Turtle" },
  { name: "Twilight Giant" },
  { name: "Twilight Goblin" },
  { name: "Twilight Ice Elemental" },
  { name: "Twilight Lich" },
  { name: "Ur-Ghast" },
  { name: "Urchinkin" },
  { name: "Vindicator" },
  { name: "Wadjet" },
  { name: "Warden" },
  { name: "Whirlisprig" },
  { name: "Wilden" },
  { name: "Wilden Chimera" },
  { name: "Winter Wolf" },
  { name: "Witch" },
  { name: "Wither" },
  { name: "Wither Skeleton" },
  { name: "Wraith" },
  { name: "Yeti" },
  { name: "Zombie" },
  { name: "Zombie Horse" },
  { name: "Zombified Piglin" },
];

// ── State ────────────────────────────────────────────────────────────────────
let userState = loadState();
let activeTab = "chickens";

let chickenFilters = { search: "", tier: "all", type: "all", show: "all" };
let cowFilters     = { search: "", mod: "all", obtain: "all", show: "all" };
let hnnFilters     = { search: "", show: "all" };

const expandedNames  = new Set();
const collapsedTiers = new Set();
const cowExpanded    = new Set();
const cowCollapsed   = new Set();
const hnnExpanded    = new Set();
const hnnCollapsed   = new Set();

const autosave = debounce(() => persistState("Autosaved"), 400);

// ── DOM refs ─────────────────────────────────────────────────────────────────
const trackerBody  = document.getElementById("tracker-body");
const cowBody      = document.getElementById("cow-body");
const hnnBody      = document.getElementById("hnn-body");
const saveStatuses = document.querySelectorAll("[data-save-status]");

// ── Init ─────────────────────────────────────────────────────────────────────
render();
setStatus("Autosave ready");

// ── Search inputs ─────────────────────────────────────────────────────────────
document.getElementById("chicken-search").addEventListener("input", (e) => {
  chickenFilters.search = e.target.value;
  renderChickens();
});
document.getElementById("cow-search").addEventListener("input", (e) => {
  cowFilters.search = e.target.value;
  renderCows();
});
document.getElementById("hnn-search").addEventListener("input", (e) => {
  hnnFilters.search = e.target.value;
  renderHnn();
});

// ── Global click delegation ───────────────────────────────────────────────────
document.addEventListener("click", (e) => {
  // Tab switching
  const tabBtn = e.target.closest(".tab-btn");
  if (tabBtn && tabBtn.dataset.tab) {
    setActiveTab(tabBtn.dataset.tab);
    return;
  }

  // Filter buttons (scoped by data-tab-filter)
  const filterBtn = e.target.closest("[data-filter][data-tab-filter]");
  if (filterBtn) {
    const tabFilter = filterBtn.dataset.tabFilter;
    const colonIdx  = filterBtn.dataset.filter.indexOf(":");
    const key       = filterBtn.dataset.filter.slice(0, colonIdx);
    const val       = filterBtn.dataset.filter.slice(colonIdx + 1);
    if (tabFilter === "chickens") chickenFilters[key] = val;
    else if (tabFilter === "cows") cowFilters[key] = val;
    else if (tabFilter === "hnn") hnnFilters[key] = val;
    document.querySelectorAll(`[data-tab-filter="${tabFilter}"][data-filter^="${key}:"]`).forEach(b => {
      b.classList.toggle("active", b === filterBtn);
    });
    if (tabFilter === "chickens") renderChickens();
    else if (tabFilter === "cows") renderCows();
    else if (tabFilter === "hnn") renderHnn();
    return;
  }

  // Toolbar actions
  const action = e.target.closest("[data-action]")?.dataset.action;
  if (action === "export")        exportData();
  if (action === "import")        document.getElementById("import-input").click();
  if (action === "clear-save")    clearSave();
  if (action === "save")          persistState("Saved");
  if (action === "toggle-groups") toggleAllGroups(e.target.closest("[data-for-tab]").dataset.forTab);
});

// ── Chicken table delegation ──────────────────────────────────────────────────
trackerBody.addEventListener("click", (e) => {
  const nameBtn = e.target.closest(".name-btn");
  if (nameBtn && nameBtn.dataset.name) {
    const name = nameBtn.dataset.name;
    if (expandedNames.has(name)) expandedNames.delete(name);
    else expandedNames.add(name);
    renderChickens();
    return;
  }
  const tierHeader = e.target.closest(".tier-group-header");
  if (tierHeader) {
    const tier = Number(tierHeader.dataset.tier);
    if (collapsedTiers.has(tier)) collapsedTiers.delete(tier);
    else collapsedTiers.add(tier);
    renderChickens();
  }
});

trackerBody.addEventListener("change", (e) => {
  const cb = e.target;
  if (!(cb instanceof HTMLInputElement) || cb.type !== "checkbox") return;
  const { name, field } = cb.dataset;
  if (!name || !field) return;
  if (!userState.chickens[name]) userState.chickens[name] = { maxLevel: false, owned: false, deployed: false };
  userState.chickens[name][field] = cb.checked;
  updateChickenSummary();
  updateTierHeaderCounts();
  autosave();
});

// ── Cow table delegation ──────────────────────────────────────────────────────
cowBody.addEventListener("click", (e) => {
  const nameBtn = e.target.closest(".name-btn");
  if (nameBtn && nameBtn.dataset.fluidid) {
    const fid = nameBtn.dataset.fluidid;
    if (cowExpanded.has(fid)) cowExpanded.delete(fid);
    else cowExpanded.add(fid);
    renderCows();
    return;
  }
  const modHeader = e.target.closest(".mod-group-header");
  if (modHeader) {
    const mod = modHeader.dataset.mod;
    if (cowCollapsed.has(mod)) cowCollapsed.delete(mod);
    else cowCollapsed.add(mod);
    renderCows();
  }
});

cowBody.addEventListener("change", (e) => {
  const cb = e.target;
  if (!(cb instanceof HTMLInputElement) || cb.type !== "checkbox") return;
  const { fluidid, field } = cb.dataset;
  if (!fluidid || !field) return;
  if (!userState.cows[fluidid]) userState.cows[fluidid] = { owned: false, deployed: false };
  userState.cows[fluidid][field] = cb.checked;
  updateCowSummary();
  updateModHeaderCounts();
  autosave();
});

// ── HNN table delegation ──────────────────────────────────────────────────────
hnnBody.addEventListener("click", (e) => {
  const nameBtn = e.target.closest(".name-btn");
  if (nameBtn && nameBtn.dataset.hnn) {
    const name = nameBtn.dataset.hnn;
    if (hnnExpanded.has(name)) hnnExpanded.delete(name);
    else hnnExpanded.add(name);
    renderHnn();
    return;
  }
  const letterHeader = e.target.closest(".letter-group-header");
  if (letterHeader) {
    const letter = letterHeader.dataset.letter;
    if (hnnCollapsed.has(letter)) hnnCollapsed.delete(letter);
    else hnnCollapsed.add(letter);
    renderHnn();
  }
});

hnnBody.addEventListener("change", (e) => {
  const cb = e.target;
  if (!(cb instanceof HTMLInputElement) || cb.type !== "checkbox") return;
  const { hnn, field } = cb.dataset;
  if (!hnn || !field) return;
  if (!userState.hnn[hnn]) userState.hnn[hnn] = { basicTrain: false, owned: false, deployed: false };
  userState.hnn[hnn][field] = cb.checked;
  updateHnnSummary();
  updateLetterHeaderCounts();
  autosave();
});

// ── Import ────────────────────────────────────────────────────────────────────
document.getElementById("import-input").addEventListener("change", async (e) => {
  const [file] = e.target.files;
  if (!file) return;
  try {
    const text   = await file.text();
    const parsed = JSON.parse(text);
    userState = normalizeState(parsed);
    render();
    persistState("Imported and saved");
  } catch (err) {
    setStatus(`Import failed: ${err.message}`, true);
  } finally {
    e.target.value = "";
  }
});

// ── Tab switching ─────────────────────────────────────────────────────────────
function setActiveTab(tab) {
  activeTab = tab;
  document.querySelectorAll(".tab-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.tab === tab);
  });
  document.querySelectorAll(".tab-panel").forEach(p => {
    p.classList.toggle("hidden", p.id !== `tab-${tab}`);
  });
}

// ── Toggle all groups ─────────────────────────────────────────────────────────
function toggleAllGroups(tab) {
  if (tab === "chickens") {
    const tiers = [1,2,3,4,5,6,7,8,9];
    if (collapsedTiers.size > 0) collapsedTiers.clear();
    else tiers.forEach(t => collapsedTiers.add(t));
    renderChickens();
  } else if (tab === "cows") {
    if (cowCollapsed.size > 0) cowCollapsed.clear();
    else MOD_ORDER.forEach(m => cowCollapsed.add(m));
    renderCows();
  } else if (tab === "hnn") {
    const letters = [...new Set(HNN_DATA.map(m => m.name[0].toUpperCase()))];
    if (hnnCollapsed.size > 0) hnnCollapsed.clear();
    else letters.forEach(l => hnnCollapsed.add(l));
    renderHnn();
  }
}

// ── Render ────────────────────────────────────────────────────────────────────
function render() {
  renderChickens();
  renderCows();
  renderHnn();
}

function renderChickens() {
  const filtered = getFilteredChickens();
  const grouped  = groupByTier(filtered);
  const tiers    = Object.keys(grouped).map(Number).sort((a, b) => a - b);

  trackerBody.replaceChildren();

  if (tiers.length === 0) {
    const tr = document.createElement("tr");
    tr.className = "empty-row";
    const td = document.createElement("td");
    td.colSpan = 6;
    td.textContent = "No chickens match the current filters.";
    tr.appendChild(td);
    trackerBody.appendChild(tr);
    updateChickenSummary();
    return;
  }

  for (const tier of tiers) {
    const chickens    = grouped[tier];
    const isCollapsed = collapsedTiers.has(tier);
    trackerBody.appendChild(createTierHeaderRow(tier, chickens, isCollapsed));
    if (isCollapsed) continue;
    for (const chicken of chickens) {
      const ud         = userState.chickens[chicken.name] ?? { maxLevel: false, owned: false, deployed: false };
      const isExpanded = expandedNames.has(chicken.name);
      trackerBody.appendChild(createChickenRow(chicken, ud, isExpanded));
      if (isExpanded) trackerBody.appendChild(createDetailRow(chicken));
    }
  }
  updateChickenSummary();
  const cta = document.getElementById("chicken-toggle-all");
  if (cta) cta.textContent = collapsedTiers.size > 0 ? "▶ Expand All" : "⊟ Collapse All";
}

function renderCows() {
  const filtered = getFilteredCows();
  const grouped  = groupByMod(filtered);

  cowBody.replaceChildren();

  const activeMods = MOD_ORDER.filter(m => grouped[m]?.length);

  if (activeMods.length === 0) {
    const tr = document.createElement("tr");
    tr.className = "empty-row";
    const td = document.createElement("td");
    td.colSpan = 5;
    td.textContent = "No cows match the current filters.";
    tr.appendChild(td);
    cowBody.appendChild(tr);
    updateCowSummary();
    return;
  }

  for (const mod of activeMods) {
    const cows        = grouped[mod];
    const isCollapsed = cowCollapsed.has(mod);
    cowBody.appendChild(createModGroupHeader(mod, cows, isCollapsed));
    if (isCollapsed) continue;
    for (const cow of cows) {
      const ud         = userState.cows[cow.fluidId] ?? { maxLevel: false, owned: false, deployed: false };
      const isExpanded = cowExpanded.has(cow.fluidId);
      cowBody.appendChild(createCowRow(cow, ud, isExpanded));
      if (isExpanded) cowBody.appendChild(createCowDetailRow(cow));
    }
  }
  updateCowSummary();
  const cta = document.getElementById("cow-toggle-all");
  if (cta) cta.textContent = cowCollapsed.size > 0 ? "▶ Expand All" : "⊟ Collapse All";
}

// ── Row builders — Chickens ───────────────────────────────────────────────────
function createTierHeaderRow(tier, chickens, isCollapsed) {
  const total = chickens.length;
  const owned = chickens.filter(c => userState.chickens[c.name]?.owned).length;
  const pct   = total > 0 ? Math.round((owned / total) * 100) : 0;

  const tr = document.createElement("tr");
  tr.className = "tier-group-header" + (isCollapsed ? " collapsed" : "");
  tr.dataset.tier = String(tier);

  const td = document.createElement("td");
  td.colSpan = 6;
  td.innerHTML = `
    <div class="tier-header-inner">
      <span class="tier-chevron">${isCollapsed ? "▶" : "▼"}</span>
      <span class="tier-badge" data-tier="${tier}">T${tier}</span>
      <span class="tier-label">Tier ${tier}</span>
      <div class="tier-progress-bar">
        <div class="tier-progress-track"><div class="tier-progress-fill" style="width:${pct}%"></div></div>
      </div>
      <span class="tier-stats">${owned} / ${total} owned</span>
    </div>`;
  tr.appendChild(td);
  return tr;
}

function createChickenRow(chicken, ud, isExpanded) {
  const tr = document.createElement("tr");
  tr.className = "chicken-row" + (isExpanded ? " expanded" : "");
  tr.dataset.name = chicken.name;

  tr.innerHTML = `
    <td class="name-cell">
      <button class="name-btn" data-name="${esc(chicken.name)}" title="Click to view recipe">
        <span class="expand-arrow">▶</span>${esc(chicken.name)}
      </button>
    </td>
    <td><span class="tier-badge" data-tier="${chicken.tier}">T${chicken.tier}</span></td>
    <td><span class="type-pill ${chicken.type}">${chicken.type === "craft" ? "Craft" : "Breed"}</span></td>
    <td class="check-cell"><input type="checkbox" data-name="${esc(chicken.name)}" data-field="maxLevel" ${ud.maxLevel ? "checked" : ""} aria-label="Max Level"></td>
    <td class="check-cell"><input type="checkbox" data-name="${esc(chicken.name)}" data-field="owned"    ${ud.owned    ? "checked" : ""} aria-label="Owned"></td>
    <td class="check-cell"><input type="checkbox" data-name="${esc(chicken.name)}" data-field="deployed" ${ud.deployed ? "checked" : ""} aria-label="Deployed"></td>`;
  return tr;
}

function createDetailRow(chicken) {
  const tr = document.createElement("tr");
  tr.className = "detail-row";

  let recipeHtml;
  if (chicken.type === "breed") {
    recipeHtml = `
      <div class="recipe-breed">
        <span class="recipe-chicken">${esc(chicken.left)}</span>
        <span class="recipe-plus">+</span>
        <span class="recipe-seed">🌱 Seed ${chicken.seed}</span>
        <span class="recipe-plus">+</span>
        <span class="recipe-chicken">${esc(chicken.right)}</span>
        <span class="recipe-arrow"> → ${esc(chicken.name)}</span>
      </div>`;
  } else {
    recipeHtml = `<div class="recipe-craft"><span class="recipe-note">${esc(chicken.notes)}</span></div>`;
  }

  const td = document.createElement("td");
  td.colSpan = 6;
  td.innerHTML = `
    <div class="detail-inner">
      <span class="detail-label">${chicken.type === "breed" ? "🐔 Breed" : "🔨 Craft"}:</span>
      ${recipeHtml}
    </div>`;
  tr.appendChild(td);
  return tr;
}

// ── Row builders — Cows ───────────────────────────────────────────────────────
function modStyle(mod) {
  const m = MODS[mod] ?? { color: "#888", bg: "rgba(40,40,40,0.3)", border: "rgba(100,100,100,0.35)" };
  return `style="color:${m.color};background:${m.bg};border-color:${m.border}"`;
}

function createModGroupHeader(mod, cows, isCollapsed) {
  const total = cows.length;
  const owned = cows.filter(c => userState.cows[c.fluidId]?.owned).length;
  const pct   = total > 0 ? Math.round((owned / total) * 100) : 0;
  const m     = MODS[mod] ?? { display: mod };

  const tr = document.createElement("tr");
  tr.className = "tier-group-header mod-group-header" + (isCollapsed ? " collapsed" : "");
  tr.dataset.mod = mod;

  const td = document.createElement("td");
  td.colSpan = 5;
  td.innerHTML = `
    <div class="tier-header-inner">
      <span class="tier-chevron">${isCollapsed ? "▶" : "▼"}</span>
      <span class="mod-badge" ${modStyle(mod)}>${esc(m.display)}</span>
      <div class="tier-progress-bar">
        <div class="tier-progress-track"><div class="tier-progress-fill" style="width:${pct}%"></div></div>
      </div>
      <span class="tier-stats">${owned} / ${total} owned</span>
    </div>`;
  tr.appendChild(td);
  return tr;
}

function createCowRow(cow, ud, isExpanded) {
  const tr = document.createElement("tr");
  tr.className = "chicken-row" + (isExpanded ? " expanded" : "");

  tr.innerHTML = `
    <td class="name-cell">
      <button class="name-btn" data-fluidid="${esc(cow.fluidId)}" title="Click to view details">
        <span class="expand-arrow">▶</span>${esc(cow.name)}
      </button>
    </td>
    <td><span class="mod-badge" ${modStyle(cow.mod)}>${esc(MODS[cow.mod]?.display ?? cow.mod)}</span></td>
    <td><span class="type-pill ${cow.obtain}">${cow.obtain === "loot" ? "🎣 Loot" : cow.obtain === "breed" ? "🐄 Breed" : "🔮 Wand"}</span></td>
    <td class="check-cell"><input type="checkbox" data-fluidid="${esc(cow.fluidId)}" data-field="owned"    ${ud.owned    ? "checked" : ""} aria-label="Owned"></td>
    <td class="check-cell"><input type="checkbox" data-fluidid="${esc(cow.fluidId)}" data-field="deployed" ${ud.deployed ? "checked" : ""} aria-label="Deployed"></td>`;
  return tr;
}

function createCowDetailRow(cow) {
  const tr = document.createElement("tr");
  tr.className = "detail-row";

  let bodyHtml;
  if (cow.obtain === "loot") {
    bodyHtml = `
      <div class="recipe-craft">
        <span class="recipe-note">Found in Ocean loot tables</span>
        <span class="recipe-fluid-id">${esc(cow.fluidId)}</span>
      </div>`;
  } else if (cow.left) {
    // Known breed recipe: Parent A + Parent B → Result (X%)
    bodyHtml = `
      <div class="recipe-breed">
        <span class="recipe-chicken">${esc(cow.left)}</span>
        <span class="recipe-plus">+</span>
        <span class="recipe-chicken">${esc(cow.right)}</span>
        <span class="recipe-arrow"> → ${esc(cow.name)}</span>
        <span class="recipe-seed">${cow.chance}%</span>
        <span class="recipe-fluid-id">${esc(cow.fluidId)}</span>
      </div>`;
  } else {
    bodyHtml = `
      <div class="recipe-craft">
        <span class="recipe-note">Obtainable via feeding or Advanced Polymorphic Wand</span>
        <span class="recipe-fluid-id">${esc(cow.fluidId)}</span>
      </div>`;
  }

  const td = document.createElement("td");
  td.colSpan = 5;
  td.innerHTML = `
    <div class="detail-inner">
      <span class="detail-label">${cow.obtain === "loot" ? "🎣 Loot" : cow.obtain === "breed" ? "🐄 Breed" : "🔮 Wand"}:</span>
      ${bodyHtml}
    </div>`;
  tr.appendChild(td);
  return tr;
}

// ── Row builders — HNN ────────────────────────────────────────────────────────
function renderHnn() {
  const filtered = getFilteredHnn();
  const grouped  = groupByLetter(filtered);
  const letters  = Object.keys(grouped).sort();

  hnnBody.replaceChildren();

  if (letters.length === 0) {
    const tr = document.createElement("tr");
    tr.className = "empty-row";
    const td = document.createElement("td");
    td.colSpan = 4;
    td.textContent = "No models match the current filters.";
    tr.appendChild(td);
    hnnBody.appendChild(tr);
    updateHnnSummary();
    return;
  }

  for (const letter of letters) {
    const models      = grouped[letter];
    const isCollapsed = hnnCollapsed.has(letter);
    hnnBody.appendChild(createLetterHeaderRow(letter, models, isCollapsed));
    if (isCollapsed) continue;
    for (const model of models) {
      const ud         = userState.hnn[model.name] ?? { basicTrain: false, owned: false, deployed: false };
      const isExpanded = hnnExpanded.has(model.name);
      hnnBody.appendChild(createHnnRow(model, ud, isExpanded));
      if (isExpanded) hnnBody.appendChild(createHnnDetailRow(model));
    }
  }
  updateHnnSummary();
  const hta = document.getElementById("hnn-toggle-all");
  if (hta) hta.textContent = hnnCollapsed.size > 0 ? "▶ Expand All" : "⊟ Collapse All";
}

function createLetterHeaderRow(letter, models, isCollapsed) {
  const total  = models.length;
  const owned  = models.filter(m => userState.hnn[m.name]?.owned).length;
  const pct    = total > 0 ? Math.round((owned / total) * 100) : 0;

  const tr = document.createElement("tr");
  tr.className = "tier-group-header letter-group-header" + (isCollapsed ? " collapsed" : "");
  tr.dataset.letter = letter;

  const td = document.createElement("td");
  td.colSpan = 4;
  td.innerHTML = `
    <div class="tier-header-inner">
      <span class="tier-chevron">${isCollapsed ? "▶" : "▼"}</span>
      <span class="tier-badge hnn-letter-badge">${esc(letter)}</span>
      <div class="tier-progress-bar">
        <div class="tier-progress-track"><div class="tier-progress-fill" style="width:${pct}%"></div></div>
      </div>
      <span class="tier-stats">${owned} / ${total} owned</span>
    </div>`;
  tr.appendChild(td);
  return tr;
}

function createHnnRow(model, ud, isExpanded) {
  const tr = document.createElement("tr");
  tr.className = "chicken-row" + (isExpanded ? " expanded" : "");

  tr.innerHTML = `
    <td class="name-cell">
      <button class="name-btn" data-hnn="${esc(model.name)}" title="Click to view details">
        <span class="expand-arrow">▶</span>${esc(model.name)}
      </button>
    </td>
    <td class="check-cell"><input type="checkbox" data-hnn="${esc(model.name)}" data-field="basicTrain" ${ud.basicTrain ? "checked" : ""} aria-label="Basic Train"></td>
    <td class="check-cell"><input type="checkbox" data-hnn="${esc(model.name)}" data-field="owned"      ${ud.owned      ? "checked" : ""} aria-label="Owned"></td>
    <td class="check-cell"><input type="checkbox" data-hnn="${esc(model.name)}" data-field="deployed"   ${ud.deployed   ? "checked" : ""} aria-label="Deployed"></td>`;
  return tr;
}

function createHnnDetailRow(model) {
  const tr = document.createElement("tr");
  tr.className = "detail-row";

  const td = document.createElement("td");
  td.colSpan = 4;
  td.innerHTML = `
    <div class="detail-inner hnn-detail">
      <span class="detail-label">🧠 ${esc(model.name)}</span>
      <span class="recipe-note hnn-coming-soon">ℹ️ Alt mobs · Store availability · How to get — coming soon</span>
    </div>`;
  tr.appendChild(td);
  return tr;
}

// ── Filter / group helpers — HNN ──────────────────────────────────────────────
function getFilteredHnn() {
  const q = hnnFilters.search.trim().toLowerCase();
  return HNN_DATA.filter(m => {
    if (q && !m.name.toLowerCase().includes(q)) return false;
    if (hnnFilters.show !== "all") {
      const owned = Boolean(userState.hnn[m.name]?.owned);
      if (hnnFilters.show === "owned"     && !owned) return false;
      if (hnnFilters.show === "not-owned" && owned)  return false;
    }
    return true;
  });
}

function groupByLetter(models) {
  return models.reduce((acc, m) => { (acc[m.name[0].toUpperCase()] ??= []).push(m); return acc; }, {});
}

// ── Summary / header counts — HNN ────────────────────────────────────────────
function updateHnnSummary() {
  const total      = HNN_DATA.length;
  const basicTrain = HNN_DATA.filter(m => userState.hnn[m.name]?.basicTrain).length;
  const owned      = HNN_DATA.filter(m => userState.hnn[m.name]?.owned).length;
  const deployed   = HNN_DATA.filter(m => userState.hnn[m.name]?.deployed).length;
  const filtered   = getFilteredHnn();
  const el = document.getElementById("hnn-summary");
  if (el) el.textContent = `${owned}/${total} owned · ${deployed} deployed · ${basicTrain} basic trained${filtered.length < total ? ` · showing ${filtered.length}` : ""}`;
}

function updateLetterHeaderCounts() {
  document.querySelectorAll(".letter-group-header").forEach(headerTr => {
    const letter = headerTr.dataset.letter;
    const models = HNN_DATA.filter(m => m.name[0].toUpperCase() === letter);
    const owned  = models.filter(m => userState.hnn[m.name]?.owned).length;
    const total  = models.length;
    const pct    = total > 0 ? Math.round((owned / total) * 100) : 0;
    const stats  = headerTr.querySelector(".tier-stats");
    const fill   = headerTr.querySelector(".tier-progress-fill");
    if (stats) stats.textContent = `${owned} / ${total} owned`;
    if (fill)  fill.style.width  = `${pct}%`;
  });
}
function getFilteredChickens() {
  const q = chickenFilters.search.trim().toLowerCase();
  return CHICKEN_DATA.filter(c => {
    if (chickenFilters.tier !== "all" && c.tier !== Number(chickenFilters.tier)) return false;
    if (chickenFilters.type !== "all" && c.type !== chickenFilters.type)         return false;
    if (q && !c.name.toLowerCase().includes(q))                                 return false;
    if (chickenFilters.show !== "all") {
      const owned = Boolean(userState.chickens[c.name]?.owned);
      if (chickenFilters.show === "owned"     && !owned) return false;
      if (chickenFilters.show === "not-owned" && owned)  return false;
    }
    return true;
  });
}

function getFilteredCows() {
  const q = cowFilters.search.trim().toLowerCase();
  return COW_DATA.filter(c => {
    if (cowFilters.mod    !== "all" && c.mod    !== cowFilters.mod)    return false;
    if (cowFilters.obtain !== "all" && c.obtain !== cowFilters.obtain) return false;
    if (q && !c.name.toLowerCase().includes(q) && !c.fluidId.toLowerCase().includes(q)) return false;
    if (cowFilters.show !== "all") {
      const owned = Boolean(userState.cows[c.fluidId]?.owned);
      if (cowFilters.show === "owned"     && !owned) return false;
      if (cowFilters.show === "not-owned" && owned)  return false;
    }
    return true;
  });
}

function groupByTier(chickens) {
  return chickens.reduce((acc, c) => { (acc[c.tier] ??= []).push(c); return acc; }, {});
}

function groupByMod(cows) {
  return cows.reduce((acc, c) => { (acc[c.mod] ??= []).push(c); return acc; }, {});
}

// ── Summary ───────────────────────────────────────────────────────────────────
function updateChickenSummary() {
  const total    = CHICKEN_DATA.length;
  const owned    = CHICKEN_DATA.filter(c => userState.chickens[c.name]?.owned).length;
  const deployed = CHICKEN_DATA.filter(c => userState.chickens[c.name]?.deployed).length;
  const maxLvl   = CHICKEN_DATA.filter(c => userState.chickens[c.name]?.maxLevel).length;
  const filtered = getFilteredChickens();
  const el = document.getElementById("chicken-summary");
  if (el) el.textContent = `${owned}/${total} owned · ${deployed} deployed · ${maxLvl} max level${filtered.length < total ? ` · showing ${filtered.length}` : ""}`;
}

function updateCowSummary() {
  const total    = COW_DATA.length;
  const owned    = COW_DATA.filter(c => userState.cows[c.fluidId]?.owned).length;
  const deployed = COW_DATA.filter(c => userState.cows[c.fluidId]?.deployed).length;
  const filtered = getFilteredCows();
  const el = document.getElementById("cow-summary");
  if (el) el.textContent = `${owned}/${total} owned · ${deployed} deployed${filtered.length < total ? ` · showing ${filtered.length}` : ""}`;
}

function updateTierHeaderCounts() {
  document.querySelectorAll(".tier-group-header:not(.mod-group-header)").forEach(headerTr => {
    const tier     = Number(headerTr.dataset.tier);
    const chickens = CHICKEN_DATA.filter(c => c.tier === tier);
    const owned    = chickens.filter(c => userState.chickens[c.name]?.owned).length;
    const total    = chickens.length;
    const pct      = total > 0 ? Math.round((owned / total) * 100) : 0;
    const stats    = headerTr.querySelector(".tier-stats");
    const fill     = headerTr.querySelector(".tier-progress-fill");
    if (stats) stats.textContent = `${owned} / ${total} owned`;
    if (fill)  fill.style.width  = `${pct}%`;
  });
}

function updateModHeaderCounts() {
  document.querySelectorAll(".mod-group-header").forEach(headerTr => {
    const mod   = headerTr.dataset.mod;
    const cows  = COW_DATA.filter(c => c.mod === mod);
    const owned = cows.filter(c => userState.cows[c.fluidId]?.owned).length;
    const total = cows.length;
    const pct   = total > 0 ? Math.round((owned / total) * 100) : 0;
    const stats = headerTr.querySelector(".tier-stats");
    const fill  = headerTr.querySelector(".tier-progress-fill");
    if (stats) stats.textContent = `${owned} / ${total} owned`;
    if (fill)  fill.style.width  = `${pct}%`;
  });
}

// ── Persistence ───────────────────────────────────────────────────────────────
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_NEW) ?? localStorage.getItem(STORAGE_KEY_OLD);
    if (!raw) return { chickens: {}, cows: {}, hnn: {} };
    return normalizeState(JSON.parse(raw));
  } catch {
    return { chickens: {}, cows: {}, hnn: {} };
  }
}

function normalizeState(parsed) {
  const normChickens = (raw) => {
    const out = {};
    for (const [k, v] of Object.entries(raw ?? {})) {
      out[k] = { maxLevel: Boolean(v?.maxLevel), owned: Boolean(v?.owned), deployed: Boolean(v?.deployed) };
    }
    return out;
  };
  const normCows = (raw) => {
    const out = {};
    for (const [k, v] of Object.entries(raw ?? {})) {
      out[k] = { owned: Boolean(v?.owned), deployed: Boolean(v?.deployed) };
    }
    return out;
  };
  const normHnn = (raw) => {
    const out = {};
    for (const [k, v] of Object.entries(raw ?? {})) {
      out[k] = { basicTrain: Boolean(v?.basicTrain), owned: Boolean(v?.owned), deployed: Boolean(v?.deployed) };
    }
    return out;
  };
  return { chickens: normChickens(parsed?.chickens), cows: normCows(parsed?.cows), hnn: normHnn(parsed?.hnn) };
}

function persistState(msg) {
  try {
    localStorage.setItem(STORAGE_KEY_NEW, JSON.stringify({
      schemaVersion: 3,
      savedAt: new Date().toISOString(),
      chickens: userState.chickens,
      cows: userState.cows,
      hnn: userState.hnn,
    }));
    setStatus(msg);
  } catch (e) {
    setStatus(`Save failed: ${e.message}`, true);
  }
}

function exportData() {
  const blob = new Blob([JSON.stringify({
    schemaVersion: 3,
    savedAt: new Date().toISOString(),
    chickens: userState.chickens,
    cows: userState.cows,
    hnn: userState.hnn,
  }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a   = document.createElement("a");
  a.href     = url;
  a.download = "sb4-tracker.json";
  a.click();
  URL.revokeObjectURL(url);
  setStatus("Exported JSON");
}

function clearSave() {
  if (!confirm("Reset all tracker data (chickens + cows + HNN)? This cannot be undone.")) return;
  userState = { chickens: {}, cows: {}, hnn: {} };
  render();
  try {
    localStorage.removeItem(STORAGE_KEY_NEW);
    localStorage.removeItem(STORAGE_KEY_OLD);
    setStatus("Cleared saved data");
  } catch (e) {
    setStatus(`Clear failed: ${e.message}`, true);
  }
}

// ── Utils ─────────────────────────────────────────────────────────────────────
function setStatus(msg, isError = false) {
  saveStatuses.forEach(el => {
    el.textContent = msg;
    el.classList.toggle("error", isError);
  });
}

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}
