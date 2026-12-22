import type { Lang } from './i18n';

export interface CodingCopy {
  heroLine1: string;
  heroLine2: string;
  heroBlurb: string;
  islandTitle: string;
  islandMeta: string;
  islandDesc: string;
  islandHref: string;
  cmdkiteTitle: string;
  cmdkiteMeta: string;
  cmdkiteDesc: string;
  cmdkiteHref: string;
  mcpTitle: string;
  mcpMeta: string;
  mcpDesc: string;
  mcpHref: string;
  companionsLabel: string;
  companions: Array<{ name: string; note: string; href: string }>;
  systemsHeading: string;
  systemsNoteLeft: string;
  systemsNoteRight: string;
  ikarosTitle: string;
  ikarosMeta: string;
  ikarosDesc: string;
  ikarosCaption: string;
  ikarosLinkLabel: string;
  ikarosHref: string;
  gypriTitle: string;
  gypriMeta: string;
  gypriDesc: string;
  gypriCaption: string;
  gypriHref: string;
  airdropTitle: string;
  airdropMeta: string;
  airdropDesc: string;
  airdropStatus: string;
  airdropCta: string;
  pdfTitle: string;
  pdfMeta: string;
  pdfDesc: string;
  pdfCaption: string;
  pdfHref: string;
  appsHeading: string;
  appsBlurb: string;
  scarecrowTitle: string;
  scarecrowMeta: string;
  scarecrowDesc: string;
  scarecrowHref: string;
  tactTitle: string;
  tactMeta: string;
  tactDesc: string;
  tactHref: string;
  logojamTitle: string;
  logojamMeta: string;
  logojamDesc: string;
  logojamHref: string;
  blockitTitle: string;
  blockitMeta: string;
  blockitDesc: string;
  blockitHref: string;
  ctaLine1: string;
  ctaBlurb: string;
  ctaButton: string;
  ctaLine2: string;
  githubLabel: string;
}

export const CODING_COPY: Record<Lang, CodingCopy> = {
  en: {
    heroLine1: 'AI-FIRST',
    heroLine2: 'DEV TOOLING',
    heroBlurb:
      "I DON'T WAIT FOR OFF-THE-SHELF TOOLS. I BUILD CUSTOM DESKTOP INTERFACES, NATIVE HUD MONITORS, AND MCP SERVERS AROUND CODING AGENTS.",
    islandTitle: 'cmdc-island',
    islandMeta: 'SWIFT · MACOS 14 · NOTCH PANEL',
    islandDesc:
      'Native macOS Dynamic Island pill tracking live Command Code sessions (idle, Working…, Needs you) with an expanded hover card and click-to-focus terminal tab.',
    islandHref: 'https://github.com/JakubRasken/cmdc-island',
    cmdkiteTitle: 'cmdkite',
    cmdkiteMeta: 'ELECTRON · SOLIDJS · NODE SSE',
    cmdkiteDesc:
      'OpenCode-style desktop GUI layered over Command Code CLI with a live Node daemon, streaming tool output, and session history.',
    cmdkiteHref: 'https://github.com/JakubRasken/cmdkite',
    mcpTitle: 'MCP Servers',
    mcpMeta: 'TYPESCRIPT · PYTHON · JSON-RPC',
    mcpDesc:
      'Custom Model Context Protocol servers bridging real engineering tools into AI workflows — automated QBlade wind-turbine builds & headless simulations, IS MUNI XML schedule/iCal parsing, and design token inspection.',
    mcpHref: 'https://github.com/JakubRasken/qblade-mcp-server',
    companionsLabel: 'ALSO ON GITHUB',
    companions: [
      {
        name: 'opencmdc',
        note: 'OpenCode provider plugin with CI',
        href: 'https://github.com/JakubRasken/opencmdc',
      },
      {
        name: 'cmdcs',
        note: 'Run Command Code inside GitHub Codespaces',
        href: 'https://github.com/JakubRasken/cmdcs',
      },
    ],
    systemsHeading: 'SYSTEMS & HARDWARE',
    systemsNoteLeft:
      'LOW-LEVEL FIRMWARE, FLIGHT CONTROLLERS, NATIVE PROTOCOLS, AND INTERNAL WORKSHOP SOFTWARE SHIPPED ON REAL DEVICES.',
    systemsNoteRight:
      'FROM AUTONOMOUS VTOL DRONES AND RFID ACCESS HARDWARE TO BYTE-LEVEL PDF PIPELINES AND BLE AIRDROP BRIDGES.',
    ikarosTitle: 'IKAROS — ArduPilot C++',
    ikarosMeta: 'C++ · I²C ADS1115 · VTOL DRONE',
    ikarosDesc:
      'Custom ArduPilot fork adding 16-bit ADC support on Flywoo GOKU H743 Pro — flown live in ESA CanSat (2nd in Czechia 2026) alongside a 131-commit web flight simulator.',
    ikarosCaption:
      'Live CanSat flight simulator at ikaroscansat.cz/simulator.html: pre-launch HUD showing 3D Titan terrain, atmospheric density/gravity telemetry, and the 10-ring leaderboard.',
    ikarosLinkLabel: 'ikaroscansat.cz/simulator',
    ikarosHref: 'https://ikaroscansat.cz/simulator.html',
    gypriTitle: 'Gypri-Dilna',
    gypriMeta: 'KOTLIN · JETPACK COMPOSE · RFID',
    gypriDesc:
      'Production Android app & RFID workshop access dashboard with CameraX + ML Kit barcode scanning, MVVM architecture, and Google Sheets sync.',
    gypriCaption:
      'Screenshot of the gypridilna.cz workshop site. Android barcode scanner and RFID dashboard screens are pending capture from a physical device.',
    gypriHref: 'https://github.com/JakubRasken/Gypri-Dilna',
    airdropTitle: 'openairdrop',
    airdropMeta: 'SWIFT · ANDROID · BLE + AWDL',
    airdropDesc:
      'AirDrop transport & BLE wake-probe research — working Mac ↔ unrooted Android bridge right inside macOS’s native AirDrop picker with SHA-256 verification.',
    airdropStatus: 'PRIVATE REPO',
    airdropCta: 'Request Demo',
    pdfTitle: 'pdf-translator',
    pdfMeta: 'PYTHON · PYMUPDF · GEMINI API',
    pdfDesc:
      'Layout-preserving technical manual translator with table/graphic detection, byte-level redaction, binary-search font sizing, and batched API calls.',
    pdfCaption:
      'Real test manual page before and after pdf-translator --mock: source text redacted and replaced with long stress-test strings scaled to fit original boxes; vector piping diagrams untouched.',
    pdfHref: 'https://github.com/JakubRasken/pdf-translator',
    appsHeading: 'CREATIVE APPS',
    appsBlurb:
      'LOCAL-FIRST WORKSPACES, REAL-TIME DESIGN ARENAS, AND DISTRACTION-FREE MOBILE TOOLS CRAFTED FROM FIRST SKETCH TO CODE.',
    scarecrowTitle: 'Scarecrow',
    scarecrowMeta: 'TAURI 2 · REACT · TS · SQLITE',
    scarecrowDesc:
      'Local-first spatial creative workspace where PDFs, notes, files, and fragments live together on a calm infinite canvas.',
    scarecrowHref: 'https://github.com/JakubRasken/Scarecrow',
    tactTitle: 'Tact',
    tactMeta: 'REACT · HONO · CLOUDFLARE D1 + R2',
    tactDesc:
      'Lightweight personal Kanban board served from a single Cloudflare Worker — fractional drag-and-drop ordering, labels, checklists, R2 attachments, and Access auth.',
    tactHref: 'https://github.com/JakubRasken/tact',
    logojamTitle: 'LOGOJAM.',
    logojamMeta: 'TYPESCRIPT · SUPABASE · REALTIME',
    logojamDesc:
      'Dedicated real-time platform for timed Logo Jams where designers compete, practice, and critique work live.',
    logojamHref: 'https://github.com/JakubRasken/LOGOJAM.',
    blockitTitle: 'openblockit',
    blockitMeta: 'KOTLIN · ANDROID · WIDGETS',
    blockitDesc:
      'Minimalist Android app blocker and focus streak widget built for staying off distractions without bloated subscriptions.',
    blockitHref: 'https://github.com/JakubRasken/openblockit',
    ctaLine1: 'HAVE AN IDEA?',
    ctaBlurb:
      'LOOKING FOR CUSTOM AI TOOLING, AN AGENT WORKFLOW, OR A SHARP PRODUCT BUILT END-TO-END?',
    ctaButton: 'Get in Touch',
    ctaLine2: "LET'S BUILD IT.",
    githubLabel: 'GitHub',
  },
  cz: {
    heroLine1: 'AI-FIRST',
    heroLine2: 'DEV TOOLING',
    heroBlurb:
      'NEČEKÁM NA HOTOVÁ ŘEŠENÍ. STAVÍM VLASTNÍ DESKTOPOVÁ ROZHRANÍ, NATIVNÍ HUD MONITORY A MCP SERVERY KOLEM CODING AGENTŮ.',
    islandTitle: 'cmdc-island',
    islandMeta: 'SWIFT · MACOS 14 · NOTCH PANEL',
    islandDesc:
      'Nativní macOS Dynamic Island pilulka sledující živé Command Code session (nečinná, Working…, Needs you) s rozbalovací kartou a přepnutím přímo do tabu terminálu.',
    islandHref: 'https://github.com/JakubRasken/cmdc-island',
    cmdkiteTitle: 'cmdkite',
    cmdkiteMeta: 'ELECTRON · SOLIDJS · NODE SSE',
    cmdkiteDesc:
      'Desktopové GUI ve stylu OpenCode nad Command Code CLI s vlastním Node daemonem, SSE streamováním a historií session.',
    cmdkiteHref: 'https://github.com/JakubRasken/cmdkite',
    mcpTitle: 'MCP Servery',
    mcpMeta: 'TYPESCRIPT · PYTHON · JSON-RPC',
    mcpDesc:
      'Vlastní Model Context Protocol servery propojující inženýrský software do AI workflow — automatická kompilace a headless simulace v QBlade, XML/iCal rozvrh z IS MUNI i design tokeny.',
    mcpHref: 'https://github.com/JakubRasken/qblade-mcp-server',
    companionsLabel: 'DALŠÍ NA GITHUBU',
    companions: [
      {
        name: 'opencmdc',
        note: 'OpenCode provider plugin s CI',
        href: 'https://github.com/JakubRasken/opencmdc',
      },
      {
        name: 'cmdcs',
        note: 'Command Code přímo v GitHub Codespaces',
        href: 'https://github.com/JakubRasken/cmdcs',
      },
    ],
    systemsHeading: 'SYSTÉMY & HARDWARE',
    systemsNoteLeft:
      'NÍZKOÚROVŇOVÝ FIRMWARE, LETOVÉ ŘÍDICÍ JEDNOTKY, NATIVNÍ PROTOKOLY A INTERNÍ SOFTWARE NASAZENÝ NA REÁLNÉM HARDWARU.',
    systemsNoteRight:
      'OD AUTONOMNÍHO VTOL DRONU A RFID PŘÍSTUPOVÉHO SYSTÉMU AŽ PO BYTE-LEVEL PDF PIPELINE A BLE AIRDROP BRIDGE.',
    ikarosTitle: 'IKAROS — ArduPilot C++',
    ikarosMeta: 'C++ · I²C ADS1115 · VTOL DRON',
    ikarosDesc:
      'Vlastní fork ArduPilotu s podporou 16-bit ADC na Flywoo GOKU H743 Pro — nasazeno v ostrém letu ESA CanSat (2. místo v ČR 2026) + webový letový simulátor se 131 commity.',
    ikarosCaption:
      'Živý letový simulátor na ikaroscansat.cz/simulator.html: předletový HUD s 3D terénem Titanu, telemetrií hustoty atmosféry a gravitace a žebříčkem 10 bran.',
    ikarosLinkLabel: 'ikaroscansat.cz/simulator',
    ikarosHref: 'https://ikaroscansat.cz/simulator.html',
    gypriTitle: 'Gypri-Dilna',
    gypriMeta: 'KOTLIN · JETPACK COMPOSE · RFID',
    gypriDesc:
      'Produkční Android aplikace a RFID přístupový dashboard s CameraX + ML Kit čtečkou čárových kódů, MVVM architekturou a napojením na Google Sheets.',
    gypriCaption:
      'Snímek webu školní dílny gypridilna.cz. Obrazovky Android čtečky kódů a RFID dashboardu čekají na pořízení ze zařízení.',
    gypriHref: 'https://github.com/JakubRasken/Gypri-Dilna',
    airdropTitle: 'openairdrop',
    airdropMeta: 'SWIFT · ANDROID · BLE + AWDL',
    airdropDesc:
      'Výzkum AirDrop transportu a BLE wake probe — funkční Mac ↔ unrooted Android bridge přímo v nativním macOS AirDrop pickeru s SHA-256 verifikací.',
    airdropStatus: 'SOUKROMÉ REPO',
    airdropCta: 'Požádat o demo',
    pdfTitle: 'pdf-translator',
    pdfMeta: 'PYTHON · PYMUPDF · GEMINI API',
    pdfDesc:
      'Překlad technických manuálů se zachováním layoutu — detekce tabulek/grafiky, byte-level redakce, binární hledání velikosti písma a batching API volání.',
    pdfCaption:
      'Skutečná stránka testovacího manuálu před a po běhu pdf-translator --mock: původní text redigován a nahrazen dlouhými zátěžovými řetězci se škálováním písma; vektorová schémata zůstala nedotčená.',
    pdfHref: 'https://github.com/JakubRasken/pdf-translator',
    appsHeading: 'KREATIVNÍ APPKY',
    appsBlurb:
      'LOCAL-FIRST WORKSPACY, REAL-TIME DESIGN ARÉNY A NÁSTROJE PRO SOUSTŘEDĚNÍ DOTAŽENÉ OD PRVNÍ SKICI DO PRODUKCE.',
    scarecrowTitle: 'Scarecrow',
    scarecrowMeta: 'TAURI 2 · REACT · TS · SQLITE',
    scarecrowDesc:
      'Local-first kreativní canvas, kde PDF, poznámky, soubory i útržky žijí pohromadě na nekonečné klidné ploše.',
    scarecrowHref: 'https://github.com/JakubRasken/Scarecrow',
    tactTitle: 'Tact',
    tactMeta: 'REACT · HONO · CLOUDFLARE D1 + R2',
    tactDesc:
      'Lehká osobní Kanban nástěnka běžící z jednoho Cloudflare Workeru — drag-and-drop řazení, štítky, checklisty, přílohy v R2 a přístup přes Cloudflare Access.',
    tactHref: 'https://github.com/JakubRasken/tact',
    logojamTitle: 'LOGOJAM.',
    logojamMeta: 'TYPESCRIPT · SUPABASE · REALTIME',
    logojamDesc:
      'Real-time platforma pro časově omezené logo sprinty, kde designéři tvoří, soutěží a dávají si živou zpětnou vazbu.',
    logojamHref: 'https://github.com/JakubRasken/LOGOJAM.',
    blockitTitle: 'openblockit',
    blockitMeta: 'KOTLIN · ANDROID · WIDGETY',
    blockitDesc:
      'Minimalistický Android blocker aplikací a focus widget bez zbytečného balastu a předplatných.',
    blockitHref: 'https://github.com/JakubRasken/openblockit',
    ctaLine1: 'MÁTE NÁPAD?',
    ctaBlurb:
      'POTŘEBUJETE VLASTNÍ AI NÁSTROJ, AGENTNÍ WORKFLOW NEBO SILNÝ WEBOVÝ PRODUKT OD NÁPADU DO PROVOZU?',
    ctaButton: 'Napište mi',
    ctaLine2: 'POJĎME TO POSTAVIT.',
    githubLabel: 'GitHub',
  },
};
