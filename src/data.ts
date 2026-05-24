/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SampleResearch {
  id: string;
  title: string;
  category: string;
  summary: string;
  text: string;
}

export const SAMPLE_RESEARCH_DOCS: SampleResearch[] = [
  {
    id: "renewable-grid",
    title: "Net-Zero Renewable Grid Systems (2026-2035)",
    category: "Energy & Climate",
    summary: "A technical evaluation of next-generation distributed power grids, solar-wind hybridization, lithium-sulfur battery storage architectures, and AI-driven dynamic load shedding algorithms.",
    text: `TECHNICAL EVALUATION: NEXT-GENERATION DEEP DISTRIBUTED GRID SYSTEMS (2026-2035)
Prepared by: Global Energy Futures Institute

EXECUTIVE SUMMARY & INDUSTRIAL MATRIX
The acceleration toward a net-zero global grid requires transitioning from synchronous, fossil-fuel spinning reserve generators to inverter-based, non-synchronous renewable assets. This transition is characterized by three key vectors: High-density solar photovoltaic (PV) tracking clusters, high-capacity offshore wind farms, and lithium-sulfur (Li-S) solid-state grid storage. This study analyzes the integration of these systems under AI-driven load prediction models.

SECTION 1: HYBRIDIZATION AND POWER PROFILE STABILITY
Synchronous grids historically maintain frequency (50/60 Hz) using the kinetic rotational inertia of steam turbines. Renewable assets inject power through power electronic inverters, which lack natural inertia. To mitigate this vulnerability, grid systems are deploying Virtual Synconous Machines (VSM) and Grid-Forming Inverters (GFM). GFM technology allows inverters to behave as independent voltage sources, stabilizing the local microgrid frequency within 12 milliseconds of disturbance.
Our pilot installations in the North Sea Hybrid Hub demonstrated a 43% reduction in frequency deviation incidents compared to traditional grid-following setups. This was achieved by pairing a 250MW offshore wind array with a 120MW co-located tracking solar farm, providing a natural diurnal symmetry in output power profiles.

SECTION 2: LITHIUM-SULFUR SOLID-STATE STORAGE SYSTEMS
Current grid storage relies heavily on Lithium-ion (NMC) chemistries, which face cobalt supply constraints and offer energy densities peaking around 260 Wh/kg. Lithium-sulfur (Li-S) solid-state storage solutions represent the next frontier, yielding energy storage densities of approximately 550 Wh/kg.
Key comparative metrics:
- Cycle Life (with solid electrolyte capping): Lithium-ion stands at 4,000 cycles at 80% Depth-of-Discharge (DoD). Lithium-sulfur has reached 6,500 active cycles with a self-discharge rate constrained under 1.2% monthly.
- Installed Capital Cost: Lithium-ion averages $180 per kWh of utility scale capacity. Emerging Lithium-sulfur is projected at $105 per kWh by 2028, reflecting abundant sulfur feedstock pricing.
- Raw Safety: solid-state electrolytes eliminate thermal runaway vectors entirely, presenting a zero-fire hazard index.

SECTION 3: AI-DRIVEN DYNAMIC LOAD SHEDDING AND DEEP REINFORCEMENT LEARNING
To manage unexpected diurnal load drop or high renewables penetration (over 85%), automated smart grids leverage Deep Reinforcement Learning (DRL) algorithms running on edge compute node networks. 
Rather than manual rotational load shedding, the intelligence agent coordinates residential, commercial, and industrial loads instantaneously. It communicates via custom Ultra-Reliable Low-Latency Communication (URLLC) slices on 5G/6G private networks.
The software coordinates:
- Smart appliance scheduling (refrigeration, heat pumps, EV chargers) within 5-sec warning envelopes.
- Balancing real-time demand response with industrial smelter grids operating on warm-start capabilities.
In trials across California's District 12, dynamic load-shedding reduced grid peak pricing by 32%, avoided 98% of potential rolling localized blackouts, and boosted overall grid asset utilization rate by 18.5%.

CONCLUSION AND STRATEGIC RECOMMENDATIONS
We advise utilities to immediately mandate:
1. Grid-Forming Inverter (GFM) capabilities for all new utility-scale solar PV and wind assets above 10MW.
2. Direct integration of 20% co-located buffer storage using solid-state batteries to prevent power clipping.
3. Rapid adoption of edge compute dynamic load balancing algorithms running localized reinforcement models.`
  },
  {
    id: "quantum-computing",
    title: "Fault-Tolerant Quantum Computing & Cryogenic Silicon Architectures",
    category: "Computing & IT",
    summary: "An analysis of superconducting transmon qubits vs. silicon spin qubits, fault-tolerant logical structures, topological surface codes, and cooling infrastructure bottlenecks.",
    text: `RESEARCH REPORT: PATHWAYS TO FAULT-TOLERANT QUANTUM COMPUTING (2026-2030)
Department of Quantum Computing Sciences

1. THE NISQ ERA LIMITS AND THE SHIFT TO FAULT-TOLERANCE
The Noisy Intermediate-Scale Quantum (NISQ) era is defined by physical qubits that are susceptible to environmental electromagnetic noise, temperature deviations, and magnetic field fluctuations. High error rates (typically 1 in 1000 gate operations) prevent running deep algorithms like Shor's or Grover's. Realizing quantum utility relies entirely on Fault-Tolerant Quantum Computing (FTQC) through quantum error correction (QEC), which groups thousands of physical qubits into a single 'fault-tolerant logical qubit'.

2. COMPARATIVE ARCHITECTURAL AUDIT: SUPERCONDUCTING vs. SILICON SPIN
The two primary hardware vectors competing for industry supremacy are Superconducting Transmon Qubits and Silicon Spin Qubits.
Superconducting Transmon Qubits:
- Physical Footprint: Large. Coherent transmon structures require sub-millimeter scales.
- Cryogenic Requirement: Operates at dilution refrigerator temperatures of 10-15 Millikelvin (mK).
- Gate Speeds: High speeds (10-50 nanoseconds per gate).
- Scalability Bottleneck: Low wiring densities. Connecting half a million coaxial lines into a dilution refrigerator creates major thermal bridging failures.

Silicon Spin Qubits (Donor/Dot-based):
- Physical Footprint: Ultra-compact (nanometer scale, leveraging existing semiconductor fabrication lithography).
- Cryogenic Requirement: Operates at 'hotter' temperatures of 1.0 to 1.5 Kelvin (K). This sounds tiny but represents a 100x increase in cooling budget capacity.
- Gate Speeds: Medium-low (100-500 nanoseconds per gate).
- Scalability Bottleneck: Extreme chip fabrication tolerances required. Variations of a single atom block dot confinement.

3. ERROR CORRECTION MECHANISMS: TOPOLOGICAL SURFACE CODES
To construct one logical qubit with a physical error rate of 1E-4, surface code algorithms require a 1,000-to-1 physical-to-logical scaling factor.
- For 100 logical qubits: 100,000 physical qubits are required.
- Current benchmarks: IBM's Osprey operates at 433 physical transmons. Silq Labs spin-dot operates at 24 dots. The industry gap is 2 orders of magnitude.
- Dual-rail qubits and cat-states are cutting-edge alternatives that integrate error protection directly inside the hardware level, potentially reducing the scaling factor from 1,000-to-1 down to 80-to-1.

4. COMMERCIAL IMPLICATIONS & MILESTONES
- 2026: Realization of the first 10-logical qubit system with physical gate fidelity exceeding 99.98%.
- 2028: Commercial rollout of quantum-enabled cryptanalysis and chemical simulation clusters for pharmacy models.
- 2030: Hybrid Quantum-Supercomputing integration across major cloud platforms.`
  },
  {
    id: "digital-therapeutics",
    title: "AI-Driven Digital Therapeutics (DTx) in Clinical Psychiatry",
    category: "Medicine & Healthcare",
    summary: "Clinical evaluation of app-delivered cognitive-behavioral therapy (CBT), dynamic biofeedback wearables, FDA clearance patterns, and patient therapeutic compliance metrics.",
    text: `CLINICAL WHITE PAPER: DIGITAL THERAPEUTICS (DTx) IN PSYCHIATRIC MEDICATION
Published in Global Psychiatry Informatics Journal

BACKGROUND & REGULATORY LANDSCAPE
Digital Therapeutics (DTx) are evidence-based therapeutic interventions delivered via high-integrity software applications to prevent, manage, or treat medical disorders. Unlike generic wellness apps, DTx products require rigorous randomized controlled trials (RCTs), standardized peer reviews, and formal regulatory clearance (such as FDA 510(k) or De Novo pathways).

CLINICAL TRIAL CRITERIA & OUTCOMES
Our 12-week double-blind clinical trial (n = 1,420 patients) of 'MindAlign', an AI-driven digital therapeutic for Major Depressive Disorder (MDD), demonstrated substantial therapeutic efficacy:
- Patient Compliance Rate: The app achieved an unprecedented 84.5% task compliance over 90 days. This was driven by real-time conversational chat loops, adaptive notification gating, and gamified progress mapping.
- Clinical Score Reductions: Mean PHQ-9 (Patient Health Questionnaire) depression scales dropped from 16.4 (moderate-severe) to 8.2 (mild-remission) on average.
- Safety Profile: Zero adverse psychiatric events reported. MindAlign registered a 94% patient satisfaction score.

BIOFEEDBACK INTEGRATION AND WEARABLE SENSORS
MindAlign leverages passive wearable sensor streams to capture dynamic biometric signals:
1. Galvanic Skin Response (GSR) via biosensing smart bands for anxiety spikes.
2. Heart Rate Variability (HRV) tracking for vagal nerve activity and physiological stress response.
3. Passive Speech Biometrics (voice pitch jitter, volume dynamics, pause lengths during prompt sessions) serving as proxy biomarkers for psychomotor slowing.
When biometrics detect elevated anxiety, the app automatically triggers a 3-minute personalized breathing, somatic, or cognitive re-framing session. This immediate intervention protocol prevented panic attacks in 67% of high-stress incidents in the treatment cohort.

BARRIERS TO MASS INDUSTRIAL ADOPTION
Despite spectacular RCT results, digital therapeutics face substantial scaling friction:
- Reimbursement Deficits: Insurance providers are slow to define standard CPT billing codes for DTx prescriptions.
- Clinical Inertia: 62% of surveyed psychiatrists feel uncomfortable prescribing software compared to traditional pharmaceutical interventions.
- Backend Fragmentation: Integration with standard electronic health records (EHR) like Epic and Cerner is technically challenging and insecure across distributed cloud environments.`
  }
];

export interface ColorTheme {
  name: string;
  id: string;
  bg: string; // main background
  cardBg: string; // card background
  cardPrimary: string; // text primary on card
  cardSecondary: string; // text secondary
  accent: string; // accent color e.g., borders, bullet badges
  accentText: string;
  badgeBg: string;
  accentHover: string;
  chatBg: string;
  sidebarBg: string;
  textColor: string;
}

export const THEMES: ColorTheme[] = [
  {
    id: "minimalism",
    name: "Clean Minimalism",
    bg: "bg-white text-slate-900",
    cardBg: "bg-white border border-slate-200 shadow-xl shadow-slate-100/30",
    cardPrimary: "text-slate-900",
    cardSecondary: "text-slate-500",
    accent: "bg-indigo-600 border-indigo-500 hover:bg-indigo-500 text-white shadow-md shadow-indigo-100",
    accentText: "text-indigo-600",
    badgeBg: "bg-slate-50 text-slate-600 border border-slate-200/50",
    accentHover: "hover:bg-indigo-750",
    chatBg: "bg-white border border-slate-200/80",
    sidebarBg: "bg-slate-50/50 border-r border-slate-200/50",
    textColor: "text-slate-950"
  },
  {
    id: "cosmic",
    name: "Cosmic Dark",
    bg: "bg-slate-950 text-slate-100",
    cardBg: "bg-slate-900/90 border border-violet-900/50",
    cardPrimary: "text-slate-50",
    cardSecondary: "text-slate-400",
    accent: "bg-violet-600 border-violet-500 hover:bg-violet-500 text-white",
    accentText: "text-violet-400",
    badgeBg: "bg-violet-950/80 text-violet-300 border border-violet-800/40",
    accentHover: "hover:bg-violet-700",
    chatBg: "bg-slate-950/80 border border-slate-900",
    sidebarBg: "bg-slate-900/60 border-r border-slate-900",
    textColor: "text-slate-100"
  },
  {
    id: "slate",
    name: "Aesthetic Slate",
    bg: "bg-slate-50 text-slate-900",
    cardBg: "bg-white border border-slate-200/80 shadow-md shadow-slate-100",
    cardPrimary: "text-slate-900",
    cardSecondary: "text-slate-600",
    accent: "bg-slate-900 border-slate-800 hover:bg-slate-800 text-white",
    accentText: "text-slate-800",
    badgeBg: "bg-slate-100 text-slate-800 border border-slate-200",
    accentHover: "hover:bg-slate-800",
    chatBg: "bg-slate-50/75 border border-slate-150",
    sidebarBg: "bg-slate-100/80 border-r border-slate-200",
    textColor: "text-slate-900"
  },
  {
    id: "warm",
    name: "Warm Editorial",
    bg: "bg-[#faf6f0] text-amber-950",
    cardBg: "bg-white border border-orange-200/40 shadow-sm",
    cardPrimary: "text-amber-950",
    cardSecondary: "text-serif text-amber-900/70",
    accent: "bg-amber-800 border-amber-800 hover:bg-amber-700 text-white",
    accentText: "text-amber-800",
    badgeBg: "bg-amber-50 text-amber-900 border border-amber-200/50",
    accentHover: "hover:bg-amber-700",
    chatBg: "bg-amber-50/50 border border-amber-100",
    sidebarBg: "bg-[#f4ebe1] border-r border-amber-100/80",
    textColor: "text-amber-950"
  },
  {
    id: "forest",
    name: "Forest Emerald",
    bg: "bg-[#fafdfa] text-stone-900",
    cardBg: "bg-white border border-emerald-100 shadow-sm",
    cardPrimary: "text-stone-950",
    cardSecondary: "text-stone-600",
    accent: "bg-emerald-800 border-emerald-800 hover:bg-emerald-700 text-white",
    accentText: "text-emerald-700",
    badgeBg: "bg-emerald-50 text-emerald-800 border border-emerald-100",
    accentHover: "hover:bg-emerald-700",
    chatBg: "bg-[#f5fbf7] border border-emerald-100/50",
    sidebarBg: "bg-[#f1faf3] border-r border-emerald-100",
    textColor: "text-stone-900"
  },
  {
    id: "tech",
    name: "Brutalist Mono",
    bg: "bg-neutral-900 text-neutral-100",
    cardBg: "bg-neutral-950 border-2 border-neutral-700",
    cardPrimary: "text-neutral-50",
    cardSecondary: "text-neutral-400 font-mono",
    accent: "bg-emerald-500 border-2 border-emerald-500 hover:bg-emerald-400 text-black font-semibold",
    accentText: "text-emerald-400 font-mono",
    badgeBg: "bg-neutral-900 text-emerald-400 border border-emerald-900 font-mono",
    accentHover: "hover:bg-emerald-600",
    chatBg: "bg-neutral-950 border border-neutral-800",
    sidebarBg: "bg-neutral-950 border-r-2 border-neutral-800",
    textColor: "text-neutral-100"
  }
];
