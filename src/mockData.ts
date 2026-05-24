/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ResearchReport, Slide, InfographicData } from "./types";

export function getFallbackReport(sampleId: string, slideCount: number, infographicType: 'timeline' | 'metrics' | 'process' | 'comparison'): ResearchReport {
  // 1. Net-Zero Renewable Grids Fallback
  if (sampleId === "renewable-grid" || !sampleId) {
    const slides: Slide[] = [
      {
        id: "slide_1",
        title: "Net-Zero Renewable Grid Systems",
        subtitle: "A Strategic Transformation Vector (2026-2035)",
        bullets: [
          "Transiting synchronous fossil assets to inverter-based distributed systems.",
          "Analyzing solar-wind diurnal symmetry to balance peak power loads.",
          "Targeting grid stability via next-gen Virtual Synchronous Machines (VSM)."
        ],
        layout: "hero",
        speakerNotes: "Welcome everyone to our strategic review of the 2026-2035 Grid Transformation. Today we talk about non-synchronous asset integration."
      },
      {
        id: "slide_2",
        title: "Virtual Synchronous Machines (VSM)",
        subtitle: "Inverter Stabilization over Fossil Rotational Inertia",
        bullets: [
          "Fossil steam turbines historically supplied frequency stabilization.",
          "Grid-Forming Inverters (GFM) solve this, behaving as independent voltage sources.",
          "Guarantees automatic stabilization within 12 milliseconds of load disturbance."
        ],
        layout: "split",
        speakerNotes: "As we retire coal and gas plants, we lose kinetic inertia. Grid-Forming inverters represent our technical answer to maintain stability."
      },
      {
        id: "slide_3",
        title: "North Sea Hybrid Hub Trial",
        subtitle: "Diurnal Symmetry and Power Profile Optimization",
        bullets: [
          "Co-locating 250MW offshore wind arrays with 120MW solar PV arrays.",
          "Wind surges at night, solar peaks at noon, establishing natural diurnal symmetry.",
          "Resulted in a 43% reduction in frequency deviation incidents during validation."
        ],
        layout: "grid",
        speakerNotes: "The North Sea trial proves that renewable hybridization mitigates individual resource volatility. They balance each other's cycles perfectly."
      },
      {
        id: "slide_4",
        title: "Lithium-Sulfur Utility Batteries",
        subtitle: "Solid-State Grid Storage Performance",
        bullets: [
          "NMC Lithium batteries face peak cobalt supply bottlenecks.",
          "Solid-state lithium-sulfur delivers a major leap to 550 Wh/kg energy density.",
          "Provides a zero-fire hazard index by omitting volatile wet solvents."
        ],
        layout: "metric",
        metric: {
          value: "550 Wh/kg",
          label: "Energy Storage Density",
          trend: "up"
        },
        speakerNotes: "Moving to Li-S chemistry doubles our spatial power density on utility sites while alleviating critical mining dependencies."
      },
      {
        id: "slide_5",
        title: "Lithium-Sulfur Pricing & Cycles",
        subtitle: "Cost Reduction Curve to 2028 benchmarks",
        bullets: [
          "Achieves 6,550 active charge-discharge cycles at 80% Depth-of-Discharge.",
          "Self-discharge metrics successfully constrained to under 1.2% monthly.",
          "Installed capital cost projected to break $105 per kWh of capacity."
        ],
        layout: "grid",
        speakerNotes: "With 6,550 cycles and low self-discharge, Li-S matches traditional lithium-ion longevity while offering sub-$110 per kilowatt-hour economics."
      },
      {
        id: "slide_6",
        title: "AI-Driven Reinforcement Shedding",
        subtitle: "Instantaneous Edge Load Adjustments",
        bullets: [
          "Uses deep reinforcement learning models running inside modular edge gateways.",
          "Exchanges demand warnings under 5G/6G Ultra-Reliable Low-Latency (URLLC) lines.",
          "Balances smelters and residential appliances within 5-sec envelopes."
        ],
        layout: "split",
        speakerNotes: "Our AI load shedding bypasses static regional blocks. It communicates in milliseconds to adjust flexible industrial and household demands."
      },
      {
        id: "slide_7",
        title: "California Trial Outcomes",
        subtitle: "District 12 Microgrid Efficiency Integration",
        bullets: [
          "Avoided 98% of rolling localized overloads in heavy stress weeks.",
          "Slashed grid peak pricing by 32% via automated usage optimization.",
          "Boosted overall grid asset utilization utility index by 18.5%."
        ],
        layout: "metric",
        metric: {
          value: "32% Save",
          label: "Peak Dynamic Pricing Cut",
          trend: "down"
        },
        speakerNotes: "These figures are remarkable. They prove we don't need excessive synchronous redundancy if we operate dynamic load balancing."
      },
      {
        id: "slide_8",
        title: "Strategic Grid Mandates",
        subtitle: "Key Immediate Institutional Recommendations",
        bullets: [
          "Mandate GFM inverter specifications on all solar/wind plants over 10MW.",
          "Incorporate 20% co-located buffer storage buffers to block power clipping.",
          "Incentivize local dynamic edge compute reinforcement load shedding grids."
        ],
        layout: "hero",
        speakerNotes: "In conclusion, transition relies on policy. We recommend immediate grid code revisions making GFM and buffer storage mandatory globally."
      }
    ].slice(0, slideCount) as Slide[];

    const infographic: InfographicData = {
      title: "Net-Zero Renewable Grid Architectures",
      type: infographicType,
      description: "Visual roadmap of grid stability benchmarks, solid-state battery specifications, and dynamic resource load balancing profiles analyzed by Gemini.",
      items: [
        {
          id: "node_1",
          title: "Grid-Forming Inverters (GFM)",
          value: "12 ms",
          metricLabel: "stabilization response",
          percentage: 95,
          description: "Establishes independent voltage source to replace kinetic spinning turbine inertia.",
          status: "success",
          iconName: "Cpu"
        },
        {
          id: "node_2",
          title: "Hybrid Diurnal Array Symmetry",
          value: "43% dev",
          metricLabel: "incident decline",
          percentage: 84,
          description: "Balances morning solar peaks with nocturnal ocean offshore wind energy currents.",
          status: "success",
          iconName: "TrendingUp"
        },
        {
          id: "node_3",
          title: "Solid-State Li-S Batteries",
          value: "550 Wh/g",
          metricLabel: "energy density",
          percentage: 98,
          description: "Zero physical leak risk, abundant sulfur feedstock, and cobalt supply decoupling.",
          status: "info",
          iconName: "Shield font-bold"
        },
        {
          id: "node_4",
          title: "AI Edge Demand response",
          value: "32% price",
          metricLabel: "saving benefit",
          percentage: 75,
          description: "Coordinates smart household and metal smelting assets using 5G dynamic slicing.",
          status: "warning",
          iconName: "Activity"
        }
      ],
      comparison: {
        headers: ["Stability Vector", "Legacy Grid Synchronous", "Next-Gen Inverter Framework"],
        rows: [
          { label: "Frequency Inertia Response", values: ["Synchronous physical turbines (Slow)", "Grid-Forming GFM Inverters (12ms Instant)"] },
          { label: "Buffering Chem Density", values: ["Lithium NMC peaking at 260 Wh/kg", "Lithium-Sulfur reaching 550 Wh/kg"] },
          { label: "Resource Intermittency Risk", values: ["Power clipping / manual load sheds", "Dynamic AI edge-compute client scheduling"] }
        ]
      }
    };

    return {
      rawText: "",
      summary: "Evaluated virtual synchronous machines, North Sea power hybrid hubs, solid-state lithium-sulfur battery storage parameters, and reinforcement algorithms.",
      slides,
      infographic
    };
  }

  // 2. Quantum Computing Fallback
  if (sampleId === "quantum-computing") {
    const slides: Slide[] = [
      {
        id: "q_1",
        title: "Fault-Tolerant Quantum Systems",
        subtitle: "Transitioning Beyond the NISQ Era (2026-2030)",
        bullets: [
          "NISQ qubits are highly unstable to environmental magnetic and thermal noise.",
          "Physical gates exhibit error limits averaging 1 in 1000 active operations.",
          "True quantum utility relies on Fault-Tolerant logical error correction (QEC)."
        ],
        layout: "hero",
        speakerNotes: "Today, we highlight why physical qubit counts don't tell the real story. We are transiting to logical fault-tolerance."
      },
      {
        id: "q_2",
        title: "Superconducting vs. Silicon Spin",
        subtitle: "Evaluating the Primary Qubit Engineering Modalities",
        bullets: [
          "Superconducting transmons feature large physical footprints and rapid gate operations.",
          "Dilution refrigerators must keep transmons at sub-freezing 10 Millikelvin.",
          "Low wiring density introduces major structural heat bridging failures."
        ],
        layout: "split",
        speakerNotes: "The engineering trade-offs are intense. Transmons are fast but huge; wiring thousands into a dilution fridge causes thermal leakage."
      },
      {
        id: "q_3",
        title: "Silicon Spin-Dot Architectures",
        subtitle: "Leveraging Nanometer Scale and Semiconductor Fabrication",
        bullets: [
          "Silicon dots are highly compact, utilizing legacy lithography processes.",
          "Operates at 1.0 to 1.5 Kelvin, granting a massive cooling budget upgrade.",
          "The primary bottleneck consists of atomic-level substrate fabrication tolerances."
        ],
        layout: "grid",
        speakerNotes: "Silicon spin dots are nanometer scale. They run at 1 Kelvin which provides vastly more cooling budget compared to 10 Millikelvin."
      },
      {
        id: "q_4",
        title: "Topological Surface Codes",
        subtitle: "The Logical-to-Physical Scaling Pipeline",
        bullets: [
          "Surface code correction demands a massive 1000-to-1 physical-to-logical ratio.",
          "100 fault-tolerant logical qubits consequently dictate 100k physical dots.",
          "Cat-state hardware codes seek to reduce this ratio down to 80-to-1."
        ],
        layout: "metric",
        metric: {
          value: "1000 : 1",
          label: "Physical to Logical Ratio",
          trend: "neutral"
        },
        speakerNotes: "To run algorithms that break encryption, we need logical qubits. However, 1000 physical qubits per logical is progress-gated."
      },
      {
        id: "q_5",
        title: "Quantum Milestones (2026-2030)",
        subtitle: "Strategic Industry Rollout Predictions",
        bullets: [
          "2026: Achieving first unified 10-logical qubit loop with 99.98% gate accuracy.",
          "2028: Commercial deployment of quantum chemical simulation clusters.",
          "2030: Symmetrical integration of Supercomputing and Quantum Cloud systems."
        ],
        layout: "grid",
        speakerNotes: "Our projections indicate that 2026 will start the era of true logical operations, followed by biochemical impact in 2028."
      }
    ].slice(0, slideCount) as Slide[];

    const infographic: InfographicData = {
      title: "Silicon Fault-Tolerant Quantum Map",
      type: infographicType,
      description: "Visual roadmap of physical scale bottlenecks, error correction multipliers, and silicon spin-dot temperatures analyzed by Gemini.",
      items: [
        {
          id: "node_q1",
          title: "Logical QEC Scaling",
          value: "1,000 : 1",
          metricLabel: "physical ratio",
          percentage: 99,
          description: "Massive overhead in physical qubits required to construct one crash-resistant logical qubit.",
          status: "warning",
          iconName: "Layers"
        },
        {
          id: "node_q2",
          title: "Thermal Budget Threshold",
          value: "1.5 K",
          metricLabel: "operational temp",
          percentage: 90,
          description: "Allows silicon dots to run in warmer setups than superconducting competitors.",
          status: "success",
          iconName: "TrendingUp"
        },
        {
          id: "node_q3",
          title: "Physical Dot Footprint",
          value: "Nano Scale",
          metricLabel: "transmon comparison",
          percentage: 95,
          description: "Matches standard CMOS fab lines, reducing geographical spacing limits.",
          status: "success",
          iconName: "Cpu"
        },
        {
          id: "node_q4",
          title: "Hardware Dual-Rail",
          value: "80 : 1",
          metricLabel: "optimization target",
          percentage: 75,
          description: "Alternative catamaran states that protect code directly inside physical arrays.",
          status: "info",
          iconName: "Shield"
        }
      ],
      comparison: {
        headers: ["Property", "Superconducting Transmon", "Silicon Spin Dot"],
        rows: [
          { label: "Operation Temperature", values: ["10 - 15 Millikelvin (ultra-cold)", "1.0 - 1.5 Kelvin (100x high cooling buffer)"] },
          { label: "Gate Speed Benchmark", values: ["10 - 50 nanoseconds (Rapid)", "100 - 500 nanoseconds (Medium)"] },
          { label: "Wiring Bottleneck", values: ["Extreme thermal bridging failures", "High density layout matching legacy microchips"] }
        ]
      }
    };

    return {
      rawText: "",
      summary: "Comparison of transmon systems and silicon spin-dot, logical error correction scaling matrices, and milestones.",
      slides,
      infographic
    };
  }

  // 3. Digital Therapeutics Fallback
  const slides: Slide[] = [
    {
      id: "d_1",
      title: "AI Digital Therapeutics (DTx)",
      subtitle: "Software-Driven Psychiatric Intervention (2026)",
      bullets: [
        "Rigorous RCT studies and FDA 510(k) clearances replace wellness applications.",
        "Delivering evidence-based psychiatric therapies directly via client smartphones.",
        "Combating compliance deficits with passive conversational companion loops."
      ],
      layout: "hero",
      speakerNotes: "Today, we inspect clinical therapeutics. Not another wellness counter, but regulatory cleared psychiatric assistance."
    },
    {
      id: "d_2",
      title: "The MindAlign Patient Trial",
      subtitle: "A 12-Week Double-Blind Clinical Efficacy Evaluation",
      bullets: [
        "Evaluation cohort of 1,420 MDD patients showed zero adverse events.",
        "Slashed PHQ-9 Clinical Depression scale levels from 16.4 to a mild 8.2 average.",
        "Satisfied 94% of patients in satisfaction surveys post study."
      ],
      layout: "split",
      speakerNotes: "The numbers are highly encouraging. Slicing PHQ-9 depression scores in half without severe events is an incredible feat."
    },
    {
      id: "d_3",
      title: "Clinical Efficacy Summary",
      subtitle: "Compliance and Patient Satisfaction benchmarks",
      bullets: [
        "Achieved an unprecedented 84.5% patient dynamic protocol adherence score.",
        "Clinical trials verified remission pathways for moderate-severe classifications.",
        "Passive biofeedback notification prompts kept loops engaging."
      ],
      layout: "metric",
      metric: {
        value: "84.5%",
        label: "90-Day Patient Adherence",
        trend: "up"
      },
      speakerNotes: "DTx usually crumbles on engagement. However, utilizing interactive loops, our pilot validated 84.5% task compliance."
    },
    {
      id: "d_4",
      title: "Passive Wearable Biofeedback",
      subtitle: "Biometric Integration for Real-Time Gating Alerts",
      bullets: [
        "Monitors Heart Rate Variability (HRV) for vagal nerve psychological stress indicators.",
        "Captures Galvanic Skin Response (GSR) to isolate physical panic spikes.",
        "Triggers 3-minute personalized breathing sessions dynamically during spikes."
      ],
      layout: "grid",
      speakerNotes: "We don't wait for patients to log an attack. HRV and GSR sensors trigger adaptive breathing sessions automatically, catching panic early."
    },
    {
      id: "d_5",
      title: "Passive Voice Biometrics",
      subtitle: "Continuous Speech Gifting of Mood Fluctuations",
      bullets: [
        "Speech pitch jitter and frequency volume dynamics serve as mental markers.",
        "Pause lengths during prompts reflect psychomotor slowing trends.",
        "Protects personal vocal records via locally encrypted offline speech engines."
      ],
      layout: "split",
      speakerNotes: "Voice is a biological mirror. Locally processed pitch jitter serves as an early-warning signal of cognitive relapse."
    },
    {
      id: "d_6",
      title: "Adoption Barriers & Future Roadmaps",
      subtitle: "CPT Reimbursement Codes and System Fragmentation",
      bullets: [
        "Insurance providers are sluggish to specify standardized CPT billing codes.",
        "62% of psychiatrists are nervous to prescribe software over pills.",
        "Integrating with Epic/Cerner health registries faces strict data firewall friction."
      ],
      layout: "grid",
      speakerNotes: "Our final hurdle is integration. Over 60% of psychiatrists feel anxious about prescribing apps, alongside billing bottlenecks."
    }
  ].slice(0, slideCount) as Slide[];

  const infographic: InfographicData = {
    title: "AI Psychiatry Biofeedback Matrix",
    type: infographicType,
    description: "Visual roadmap of PHQ-9 clinical reductions, patient compliance records, and wearable sensor layers analyzed by Gemini.",
    items: [
      {
        id: "node_d1",
        title: "PHQ-9 Scale Drop",
        value: "-50.3%",
        metricLabel: "depression remission",
        percentage: 94,
        description: "Dropped from an average moderate 16.4 scale reading down to a remission 8.2 score.",
        status: "success",
        iconName: "TrendingUp"
      },
      {
        id: "node_d2",
        title: "Adherence Compliance",
        value: "84.5%",
        metricLabel: "active retention",
        percentage: 85,
        description: "Sustained daily psychiatric compliance over a tight 90-day intervention timeframe.",
        status: "success",
        iconName: "Activity"
      },
      {
        id: "node_d3",
        title: "Sensor Diagnostics",
        value: "GSR + HRV",
        metricLabel: "wearable layer",
        percentage: 78,
        description: "Captures autonomic fluctuations to launch breathing sessions beforehand.",
        status: "info",
        iconName: "Cpu"
      },
      {
        id: "node_d4",
        title: "Prescription Inertia",
        value: "62%",
        metricLabel: "hesitant doctors",
        percentage: 62,
        description: "Physicians who display resistance prescribing software versus pharmacological doses.",
        status: "warning",
        iconName: "Shield"
      }
    ],
    comparison: {
      headers: ["Integration Category", "Generic Wellness Apps", "FDA Cleared Therapeutics (DTx)"],
      rows: [
        { label: "Validation Standard", values: ["Self-reported studies or zero backing", "Rigorous double-blind RCT trials (n=1,420)"] },
        { label: "Insurance Reimbursements", values: ["Unpaid out-of-pocket bills", "Formally coded CPT billing integrations"] },
        { label: "Real-time Interventions", values: ["Static calendar alerts", "HRV/GSR reactive breathing and somatic exercises"] }
      ]
    }
  };

  return {
    rawText: "",
    summary: "Evaluated 'MindAlign' clinical RCT profiles, PHQ-9 decreases, passive biofeedback layers, and electronic health registry bottlenecks.",
    slides,
    infographic
  };
}
