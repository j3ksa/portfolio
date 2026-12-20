import { GameProject } from "types/game";

export const games: GameProject[] = [
  {
    id: "pharmacy",
    slug: "pharmacy",
    title: "Pharmacy",
    subtitle: "Post-apocalyptic RPG survival experience",
    genre: "Role Playing / Survival",
    role: "Gameplay Programmer & UI/UX Designer",
    platform: "Windows (PC) · itch.io",
    year: "2024",
    primaryFocus: "Complete UI/UX System & Dynamic Potion Statistics Engine",
    teamSize: 3,
    description:
      "Pharmacy is an atmospheric survival RPG set in a decaying post-apocalyptic world. The player steps into the shoes of a lone survivor desperately searching for ingredients to formulate a cure for a fatal pandemic that has decimated humanity. The experience hinges on resource scrounging, high-stakes medical crafting, and managing escalating infection levels under persistent psychological tension.",
    myContribution: [
      "Engineered the entire user interface and HUD from the ground up in Unity, delivering an intuitive, atmospheric diegetic experience.",
      "Designed and coded the comprehensive potion statistics engine: dynamic compound calculations, toxicity tradeoffs, and physiological response curves.",
      "Programmed the core gameplay loop, inventory mechanics, crafting workbench interactions, and survivor vital stats.",
      "Integrated adaptive audio triggers and spatial ambient soundscapes using FMOD.",
      "Balanced survival parameters, conducted playtesting, and published the final playable build on itch.io.",
    ],
    tools: ["Unity", "C#", "FMOD Audio", "Photoshop", "Git"],
    itchUrl: "https://fragtrap.itch.io/pharmacy",
    coverImage: "/projects/games/pharmacy-cover.png",
    screenshots: [
      "/projects/games/pharmacy-cover.png",
      "/projects/games/pharmacy-1.png",
      "/projects/games/pharmacy-2.png",
    ],
    headerGameplayVideo: {
      embedUrl: "/projects/games/pharmacy/gameplay3.mp4",
      placeholderTitle: "Pharmacy — Gameplay",
    },
    highlights: [
      "Custom Potion Statistics Engine balancing potency against organic toxicity",
      "Comprehensive, immersive UI/UX system built specifically for survival tension",
      "Atmospheric FMOD sound design adapting dynamically to player infection level",
      "Publicly available playable Windows build hosted on itch.io",
    ],
    devlog: [
      {
        title: "The Vision & World Atmosphere",
        subtitle: "Creating desperate survival tension in a pandemic wasteland",
        content: [
          "In Pharmacy, our core goal was to make the player feel the overwhelming weight of survival. Unlike standard action RPGs where health potions are simple instant healing items, in Pharmacy every chemical compound introduced into the survivor's fragile body carries severe physiological consequences.",
          "The game loop revolves around scavenged organic matter, chemical reagents, and makeshift pharmaceutical apparatuses. The player must balance their daily activities between dangerous expeditions for rare active compounds and careful laboratory synthesis back at the shelter.",
        ],
        image: "/projects/games/pharmacy-cover.png",
        imageCaption:
          "Pharmacy title artwork – Setting the grim tone for an isolated survivor searching for an impossible cure.",
        keyTakeaways: [
          "Emphasis on deliberate decision-making over reflex combat.",
          "High stakes: infection progress creates an unrelenting ticking clock.",
        ],
      },
      {
        title: "My Core Focus #1: Complete UI/UX Architecture",
        subtitle:
          "Designing an immersive, non-intrusive interface that informs without breaking atmosphere",
        content: [
          "My most significant design undertaking on Pharmacy was building the complete UI/UX framework from scratch in Unity. In a survival game, the interface cannot feel like an arcade video game overlay—it must feel like an organic diagnostic readout and field toolkit.",
          "I designed and coded the comprehensive HUD including the survivor's vital indicators (heart rate, stamina, infection progression, and immune strain). For the inventory and workbench, I established clean visual hierarchies with responsive visual cues, color-coded item categories, and instant tooltip breakdowns of chemical properties.",
          "Navigation was tuned for both gamepad and keyboard setups, featuring smooth transitions and context-sensitive interactions so players never feel hindered by complex menus when their character's health is plummeting.",
        ],
        image: "/projects/games/pharmacy-1.gif",
        imageCaption:
          "In-game UI & inventory overlay – Custom-designed inventory slots, item inspect cards, and medical crafting telemetry.",
        keyTakeaways: [
          "Diegetic and semi-diegetic HUD elements to maintain deep survival immersion.",
          "Clean visual contrast ensuring rapid reading of critical vitals during high-stress moments.",
          "Custom UI component architecture designed for rapid iteration and responsive scaling.",
        ],
      },
      {
        title: "My Core Focus #2: Dynamic Potion Statistics Engine",
        subtitle:
          "Mathematical modeling of multi-attribute pharmacology and organic side effects",
        content: [
          "The crowning technical feature I engineered was the dynamic Potion Statistics System. Rather than having a dozen hard-coded potion types, every brewed mixture is evaluated dynamically through a composite calculation algorithm based on the combined active properties of its ingredients.",
          "Each potion calculates five interconnected metrics: Base Potency (healing rate), Toxicity (organ strain), Metabolic Speed (duration vs burst effect), Stability (shelf life / risk of spoiling), and Cure Affinity (direct suppression of the pathogen).",
          "If a player rushes synthesis using unpurified biomass, the resulting potion might grant rapid symptom relief but trigger violent tremors or stamina depletion due to severe toxicity. This system transformed medical crafting from a routine chore into a compelling risk-versus-reward dilemma.",
        ],
        codeSnippet: `// Concept breakdown of the dynamic potion stat calculation
public struct PotionStats
{
    public float CureAffinity;   // Pathogen suppression [0..1]
    public float Toxicity;       // Physiological organ penalty [0..1]
    public float Potency;        // Immediate healing magnitude
    public float MetabolicRate;  // Absorption speed over time
}

public PotionStats CalculateBrew(List<IngredientData> ingredients)
{
    PotionStats composite = new PotionStats();
    foreach (var item in ingredients)
    {
        composite.CureAffinity += item.ActiveCompoundValue * item.Purity;
        composite.Toxicity += item.ImpurityValue * (1f - item.ProcessingQuality);
        composite.Potency += item.BaseHealingEffect;
    }
    // Cross-reaction penalties
    composite.Toxicity *= Mathf.Clamp(1.0f + (ingredients.Count * 0.15f), 1f, 2.5f);
    return composite;
}`,
        keyTakeaways: [
          "Dynamic algorithmic calculation rather than static predefined item IDs.",
          "Meaningful player agency: players can tailor medicines to cure quickly with high risk or stabilize slowly with safe dosage.",
          "Clean separation of data models and gameplay execution logic in C#.",
        ],
      },
      {
        title: "Gameplay Walkthrough & Recorded Demonstration",
        subtitle: "Dedicated video showcase of the survival mechanics and live UI",
        content: [
          "To see the UI responsiveness, crafting workbench in action, and real-time vital tracking, a recorded gameplay video will be featured in the hero slot at the top of this page. The clip below shows in-game UI and inventory flow in the meantime.",
        ],
        image: "/projects/games/pharmacy-2.gif",
        imageCaption:
          "Inventory and crafting telemetry — preview until the full walkthrough video is uploaded.",
      },
      {
        title: "Audio Atmosphere & Engine Polish with FMOD",
        subtitle: "Spatial audio design that intensifies as infection escalates",
        content: [
          "Beyond graphics and systems, audio plays an immense role in Pharmacy. I integrated FMOD middleware to implement responsive audio parameters. When the survivor's infection surges past dangerous thresholds, ambient environmental sounds dampen and a muffled, claustrophobic heartbeat parameter takes over the audio mix.",
          "Footstep audio dynamically changes pitch and volume depending on terrain surface, and UI clicks incorporate tactile medical equipment samples (glass vials, metallic calipers, chemical bubbling).",
        ],
        image: "/projects/games/pharmacy-2.png",
        imageCaption:
          "Exploration sector – Environmental audio zones engineered in FMOD to deliver an oppressive atmospheric experience.",
        keyTakeaways: [
          "FMOD event emitters integrated with player state parameters.",
          "Subtle auditory cues signaling deteriorating health without needing to look at HUD numbers.",
        ],
      },
    ],
  },
  {
    id: "beergeon",
    slug: "beergeon",
    title: "Beergeon",
    subtitle: "Retro 3D first-person dungeon crawler with 2D billboard sprites",
    genre: "Dungeon Crawler / Rogue-lite",
    role: "Lead Developer & System Architect",
    platform: "PC (Windows / WebGL) · itch.io",
    year: "2024",
    primaryFocus: "Weighted Loot Drop System & ScriptableObject Inventory Architecture",
    teamSize: 4,
    description:
      "Beergeon is an homage to classic 90s dungeon crawlers with a modern twist, combining a 3D procedurally generated maze with pixel-art 2D billboard sprites. Players navigate treacherous multi-level labyrinths, engage in real-time tactical combat, level up character classes, and hunt for randomly generated loot with diverse affixes and rarity tiers.",
    myContribution: [
      "Engineered the comprehensive Loot Drop System with weighted probability tables, rarity tiers, and procedural stat affix generation.",
      "Architected the grid and slot inventory management system utilizing Unity ScriptableObjects for flexible, decoupled data handling.",
      "Developed the procedural maze and corridor generation algorithm with enemy and treasure chest placement rules.",
      "Programmed the first-person grid-style controller, combat hit detection, and character attribute calculations.",
      "Authored the Game Design Document (GDD), established Git branching standards, and maintained milestone tracking.",
    ],
    tools: ["Unity", "C#", "Aseprite", "ScriptableObjects", "Git / GitHub"],
    itchUrl: "https://j3ksa.itch.io/beergeon",
    githubUrl: "https://github.com/j3ksa/beergeon_v2",
    coverImage: "/projects/games/beergeon-cover.png",
    screenshots: [
      "/projects/games/beergeon-cover.png",
      "/projects/games/beergeon_0-13s.gif",
      "/projects/games/beergeon_13-28s.gif",
      "/projects/games/beergeon_28s-end.gif",
    ],
    headerGameplayVideo: {
      embedUrl: "/projects/games/beergeon/Gameplay2.mp4",
      placeholderTitle: "Beergeon — Gameplay",
    },
    highlights: [
      "Weighted probability loot tables with procedural rarity tiers and prefix/suffix stat affixes",
      "Modular inventory and equipment system driven by decoupled ScriptableObjects",
      "Procedural dungeon layout generator with dynamic room populating",
      "Billboard sprite rendering in a 3D environment for nostalgic retro aesthetics",
    ],
    devlog: [
      {
        title: "The Vision: Classic Dungeon Crawling Reimagined",
        subtitle: "Combining 2D billboard pixel art with dynamic 3D spatial dungeons",
        content: [
          "Beergeon was born out of a deep reverence for old-school dungeon crawlers like Eye of the Beholder and Daggerfall, blended with the addictive pacing of modern roguelites. The visual presentation pairs billboard 2D sprites (always facing the camera) with 3D dungeon architecture, evoking timeless retro charm.",
          "Procedural corridors, dim torchlight, and hidden alcoves ensure that no two dungeon excursions feel identical, demanding that players manage their supplies, ammunition, and gear carefully.",
        ],
        image: "/projects/games/beergeon_0-13s.gif",
        imageCaption:
          "Beergeon visual concept – 2D billboard sprites navigating dark 3D dungeon corridors.",
        keyTakeaways: [
          "Nostalgic 90s art direction with modern lighting and fluid 60fps controls.",
          "Procedural dungeons offering high replayability on every dungeon run.",
        ],
      },
      {
        title: "My Core Focus #1: Dynamic Loot Drops & Weighted Probability",
        subtitle:
          "Delivering the classic 'loot dopamine loop' through mathematical drop table design",
        content: [
          "The beating heart of any great dungeon crawler is the loot. My primary focus in Beergeon was engineering a deeply rewarding, mathematically robust Loot Drop System that provides exciting progression without breaking difficulty curves.",
          "I implemented weighted drop tables that evaluate enemy type, dungeon depth, and player luck attributes. Each dropped item rolls its rarity tier (Common, Uncommon, Rare, Epic, Legendary) alongside procedural affixes (prefixes like 'Vampiric' or suffixes like 'of the Colossus') that dynamically augment base item stats.",
          "Chests and boss enemies utilize tiered loot pools with guaranteed minimum rarities, ensuring that defeating a challenging dungeon guardian consistently delivers a memorable reward.",
        ],
        codeSnippet: `// Example of weighted rarity tier evaluation
public ItemRarity EvaluateRarity(float dungeonFloorModifier, float playerLuck)
{
    float roll = Random.Range(0f, 100f) - (playerLuck * 0.5f) - (dungeonFloorModifier * 2f);
    if (roll < 2f)  return ItemRarity.Legendary;
    if (roll < 10f) return ItemRarity.Epic;
    if (roll < 25f) return ItemRarity.Rare;
    if (roll < 55f) return ItemRarity.Uncommon;
    return ItemRarity.Common;
}`,
        keyTakeaways: [
          "Configurable weighted probability tables allowing rapid designer tuning without code changes.",
          "Procedural affix system generating hundreds of unique item variations from core templates.",
          "Balanced drop frequency ensuring continuous character progression.",
        ],
      },
      {
        title: "My Core Focus #2: ScriptableObject Inventory & Equipment",
        subtitle:
          "Decoupled, modular item data architecture with live character stat application",
        content: [
          "To accompany the deep loot system, I built a modular inventory architecture driven by Unity ScriptableObjects. Each item template—whether a broadsword, heavy chainmail, or health flask—inherits from an abstract ItemDefinition class.",
          "Equipment slots (Main Hand, Off Hand, Armor, Relic) immediately subscribe to character stat events. Equipping a legendary blade instantly recalculates the player's attack power, critical strike chance, and swing speed, with UI stat cards updating reactively in real time.",
          "The inventory supports intuitive grid organization, item stacking for consumables, quick-slot binding, and full tooltip previews displaying comparative stat differentials (green for upgrade, red for downgrade).",
        ],
        image: "/projects/games/beergeon_13-28s.gif",
        imageCaption:
          "Inventory & equipment interface – Slot-based gear system with dynamic stat bonuses.",
        keyTakeaways: [
          "Zero hard-coded item parameters: 100% data-driven architecture using ScriptableObjects.",
          "Reactive event-based stat recalculation preventing synchronization bugs between inventory and combat.",
          "Intuitive UI with visual comparison helpers for rapid equipment decisions.",
        ],
      },
      {
        title: "Procedural Dungeon Generation & Combat Feedback",
        subtitle: "Labyrinthine corridor generation and responsive first-person combat",
        content: [
          "In addition to loot and gear, I developed the procedural generation algorithm that carves out rooms, connecting corridors, and secret doorways. The algorithm places spawn markers for enemies, treasure chests, and the exit ladder based on distance from the player's initial entry point.",
          "Combat mechanics feature raycast-based melee weapon swings with dynamic camera recoil, damage numbers, and impact sound feedback, creating punchy, tactile dungeon encounters.",
        ],
        image: "/projects/games/beergeon_28s-end.gif",
        imageCaption:
          "Dungeon procedural exploration in action.",
        keyTakeaways: [
          "Guaranteed pathfinding reachability from spawn to exit on every generated floor.",
          "Clean modular prefabs enabling endless visual variation across dungeon biomes.",
        ],
      },
    ],
  },
  {
    id: "age-of-chess",
    slug: "age-of-chess",
    title: "Age of Chess",
    subtitle: "2-player PvP tower defense with FPS archery — Unity 6 & NGO",
    genre: "PvP / Multiplayer Strategy & Shooter",
    role: "Lead Networking & UI Systems Developer",
    platform: "PC (Windows Standalone) · itch.io",
    year: "2025",
    primaryFocus:
      "Pre-Match Lobby & Session Flow (NGO) + Age of Chess UI Toolkit Front-End",
    teamSize: 4,
    description:
      "A competitive two-player mash-up built in Unity 6: each player defends their castle rooftop with a bow while chess-themed waves march from the opposing fortress. Earn coins from kills to upgrade your bow mid-match. Victory goes to the castle that survives the wave assault with the most health—if onboarding or sync fails, the match never gets that far, so reliable networking and lobby UX were first-class requirements.",
    myContribution: [
      "Architected the synchronized Pre-Match Lobby System and Session Manager handling player readiness and host-authoritative match launch.",
      "Engineered the full networking stack using Unity Netcode for GameObjects (NGO) and Unity Transport (UTP).",
      "Integrated Unity Relay & Authentication for WAN sessions with short join codes plus Direct IP / LAN fallbacks.",
      "Implemented UDP LAN discovery (`LANDiscoveryManager`) for zero-config server browsing on local networks.",
      "Built the Age of Chess UI Toolkit shell (`AgeOfChess.uxml` / `AgeOfChessUIBridge`) wired into `ConnectionHUD` and `LobbyUI`, replacing legacy IMGUI when the prefab is present.",
      "Coordinated host-authoritative wave spawning, castle HP replication, and synchronized scene transitions across clients.",
    ],
    tools: [
      "Unity 6",
      "C#",
      "Netcode for GameObjects",
      "UI Toolkit",
      "Unity Relay",
      "UDP LAN Discovery",
      "FMOD",
      "Git",
    ],
    itchUrl: "https://j3ksa.itch.io/age-of-chess",
    githubUrl: "https://github.com/j3ksa/age-of-chess",
    coverImage: "/projects/games/aoc/bg_tile.png",
    screenshots: [
      "/projects/games/age-of-chess-panel-4.gif",
      "/projects/games/age-of-chess-castle-sprites.png",
      "/projects/games/age-of-chess-backdrop.png",
    ],
    headerGameplayVideo: {
      embedUrl: "/projects/games/aoc/Gameplay1.mp4",
      placeholderTitle: "Age of Chess — Gameplay",
    },
    highlights: [
      "Synchronized Pre-Match Lobby with real-time ready checks and host-authoritative launch",
      "Age of Chess UI Toolkit menus bridged to production networking code (Relay, LAN, Direct IP)",
      "Zero-configuration WAN crossplay using Unity Relay and join codes",
      "Automatic local LAN beacon discovery on UDP port 47777",
      "Server-authoritative waves, castle HP, and match milestones on Unity 6 NGO 2.x",
    ],
    devlog: [
      {
        title: "The Vision: Chess Waves, Castle Rooftops, and Bow Combat",
        subtitle:
          "Two-player PvP tower defense where aim and economy decide who holds the fortress",
        content: [
          "Each match pairs a blue castle against a red castle. Players man the rooftop of their own keep, drawing a bow to intercept chess-piece waves spawned from the enemy side. Coins from eliminations fund mid-run bow upgrades, so offense and defense stay intertwined across the whole round.",
          "Because the experience lives or dies on how fast two people can find each other and trust the ready-up flow, polish went into connection paths and UI—not only netcode internals.",
        ],
        keyTakeaways: [
          "Short 2-player sessions with clear win condition: castle HP after waves.",
          "FPS moment-to-moment combat layered on wave-based TD structure.",
          "Unity 6 + URP for a stable desktop standalone target.",
        ],
      },
      {
        title: "My Core Focus #1: Pre-Match Lobby & Session Architecture",
        subtitle:
          "Host-authoritative roster replication, ready gates, and synchronized scene loads",
        content: [
          "I owned the Pre-Match Lobby System (`LobbyUI.cs`) and Session Manager (`SessionManager.cs`). The lobby replicates player names, connection IDs, and ready flags; only when every connected client is ready can the host start the countdown that loads the gameplay scene for everyone at once.",
          "Disconnects during lobby refresh the roster without tearing down the host session—a small detail that saves hours of QA frustration when iterating with classmates on flaky Wi‑Fi.",
        ],
        codeSnippet: `// Synchronized ready gate before match start (simplified)
[Rpc(SendTo.Server)]
public void SetPlayerReadyRpc(ulong clientId, bool isReady)
{
    if (!NetworkManager.Singleton.IsServer) return;

    SessionManager.Instance.UpdatePlayerReadyStatus(clientId, isReady);

    if (SessionManager.Instance.AllPlayersReady()
        && SessionManager.Instance.PlayerCount >= 2)
    {
        StartMatchCountdownClientRpc();
    }
}`,
        keyTakeaways: [
          "Server validates ready state—clients cannot force an early start.",
          "UI reacts instantly when any player toggles ready or drops.",
          "Scene transition is coordinated centrally to avoid stragglers.",
        ],
      },
      {
        title: "My Core Focus #2: Age of Chess UI Toolkit Front-End",
        subtitle:
          "Figma-driven menus wired into existing ConnectionHUD / LobbyUI logic without rewriting netcode",
        content: [
          "The latest visual pass ships as the Age of Chess UI Toolkit package (`Assets/UI/AgeOfChess`): title screen, browser, host/join forms, lobby, gameplay HUD, and match flow chrome. `AgeOfChessUIBridge` loads the `AgeOfChessUI` prefab in any scene with `ConnectionHUD` and forwards button events to the same classes that previously drove IMGUI windows.",
          "Screens cover Relay vs Direct IP hosting, LAN refresh, join-by-code, player naming, and lobby ready/start—so testers get a cohesive presentation while NGO, Relay, and discovery code stay unchanged underneath.",
          "Replace the portfolio stills below with fresh Game view captures of the title, server list, and lobby when you have a minute in-editor—the Figma-aligned layout is only fully visible at runtime.",
        ],
        aocTitlePreview: true,
        imageCaption:
          "Main menu",
        keyTakeaways: [
          "UI Toolkit UXML/USS with a runtime bridge pattern—logic stays in battle-tested C# controllers.",
          "Automatic fallback to IMGUI if the prefab is missing (useful during incremental rollout).",
          "Editor menu rebuilds the prefab after UXML changes (Tools → Multiplayer → Age of Chess UI).",
        ],
      },
      {
        title: "Cross-Network Unity Relay & Local UDP Discovery",
        subtitle: "WAN join codes and LAN server browser on the same connection stack",
        content: [
          "WAN: hosts create a Relay allocation and share a short join code; clients paste the code—no router port forwarding. LAN: `LANDiscoveryManager` listens on UDP port 47777 so the in-game browser lists beacons from machines on the same subnet (editor + standalone build on one PC works great for demos).",
          "Direct IP remains available for VPN lab setups. NGO traffic always rides Unity Transport; discovery is a separate lightweight channel so browse failures never break the actual game protocol.",
        ],
        image: "/projects/games/age-of-chess-panel-4.gif",
        imageCaption:
          "Tower defense skirmish — archery from the castle roof against incoming waves (GIF preview).",
        keyTakeaways: [
          "Dual connection paths tuned for classroom demos and remote playtests.",
          "Discovery packets stay minimal to avoid polluting NGO bandwidth.",
          "Join codes surfaced in UI for Relay-hosted sessions discovered on LAN.",
        ],
      },
      {
        title: "Server Authority, Waves, and Match Milestones",
        subtitle: "Keeping castles, enemies, and outcomes consistent under latency",
        content: [
          "Gameplay systems live on a dedicated `NetworkObject` (`GameplaySystems`) isolated from the `NetworkManager` object—this avoids NGO spawn conflicts. The host validates shots, wave progression, enemy HP, and castle health; clients focus on input and presentation.",
          "Match end checks surviving castle HP (and wave completion rules), then routes players back through lobby-ready flow for rematches.",
        ],
        image: "/projects/games/age-of-chess-castle-sprites.png",
        imageCaption:
          "Castle & chess-piece sprite palette — art direction for opposing blue/red fortresses.",
        keyTakeaways: [
          "Strict host authority on damage and wave triggers.",
          "Clear separation between bootstrap/connection objects and match logic.",
          "Architecture documented in-repo for onboarding new programmers.",
        ],
      },
      {
        title: "Environment & Presentation Layer",
        subtitle: "Backdrop and sprite art supporting the castle rooftop arenas",
        content: [
          "Parallax hills and castle palettes ground the chess-piece waves in a readable fantasy battlefield. These assets ship in the Unity project under `Assets/Environment` and `Assets/Castle`, layered behind URP-lit gameplay on the tower roofs.",
        ],
        image: "/projects/games/age-of-chess-backdrop.png",
        imageCaption:
          "Environment backdrop layer from the current Unity project.",
      },
    ],
  },
];
