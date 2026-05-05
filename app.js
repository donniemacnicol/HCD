const dashboardData = {
  reportingDate: "07 April 2026",
  programmeName: "South Valley Water Resilience Programme",
  programmePhase: "Period 08 integrated director review",
  nextMilestone: "Process integration and first-water readiness review | 24 April 2026",
  directorPrompt:
    "Where are controls giving false comfort, where are perceptions diverging across levels, and which intervention most improves confidence to first-water readiness and regulatory acceptance?",
  principles: [
    "Anonymous",
    "Transparent",
    "Little and often",
    "Inclusive",
    "Non-intrusive",
    "Action-oriented"
  ],
  packages: [
    {
      area: "Treatment works",
      status: "critical",
      governance: ["project", "board", "sponsor"],
      signalTypes: ["controls", "hcd", "stakeholder"],
      controlsStatus: "green",
      hcdStatus: "red",
      congruence: "hidden-risk",
      meaning:
        "Schedule and cost are still within tolerance, but construction predictability, local trust and operational confidence have softened materially.",
      directorAction:
        "Treat as hidden risk. Tie upcoming high-impact shutdown and tie-in approvals to local mitigation proof and sharper operational readiness.",
      metrics: {
        hcdIndex: { current: 59, previous: 64 },
        psp: { current: 65, previous: 69 },
        visionClarity: { current: 68, previous: 71 },
        decisionLatency: { current: 12, previous: 10 },
        incongruenceIndex: { current: 28, previous: 21 },
        milestoneConfidence: { current: 67, previous: 71 }
      }
    },
    {
      area: "Transfer tunnels",
      status: "watch",
      governance: ["project", "board"],
      signalTypes: ["controls", "hcd"],
      controlsStatus: "red",
      hcdStatus: "amber",
      congruence: "recovery-potential",
      meaning:
        "Controls remain under pressure, but workforce stability and local leadership trust are recovering after supervisory reinforcement in shaft and tunnel operations.",
      directorAction:
        "Sustain the current intervention long enough for the improvement to hold, then convert the lesson into standard shaft and shift-cover practice.",
      metrics: {
        hcdIndex: { current: 72, previous: 66 },
        psp: { current: 70, previous: 64 },
        visionClarity: { current: 72, previous: 70 },
        decisionLatency: { current: 9, previous: 12 },
        incongruenceIndex: { current: 16, previous: 22 },
        milestoneConfidence: { current: 75, previous: 69 }
      }
    },
    {
      area: "Process systems",
      status: "critical",
      governance: ["project", "board", "sponsor"],
      signalTypes: ["controls", "hcd"],
      controlsStatus: "amber",
      hcdStatus: "red",
      congruence: "urgent-intervention",
      meaning:
        "Decision latency across civils, MEICA and process interfaces is now the principal drag on performance, confidence and rework avoidance.",
      directorAction:
        "Collapse governance layers for recurring civils-MEICA-process decisions and enforce 48-hour closeout for unresolved design-accountability calls.",
      metrics: {
        hcdIndex: { current: 61, previous: 65 },
        psp: { current: 58, previous: 62 },
        visionClarity: { current: 66, previous: 68 },
        decisionLatency: { current: 18, previous: 15 },
        incongruenceIndex: { current: 30, previous: 26 },
        milestoneConfidence: { current: 61, previous: 64 }
      }
    },
    {
      area: "Network integration",
      status: "critical",
      governance: ["project", "board", "sponsor"],
      signalTypes: ["controls", "hcd"],
      controlsStatus: "green",
      hcdStatus: "amber",
      congruence: "hidden-risk",
      meaning:
        "The plan still appears credible on paper, but handoff uncertainty between treatment assets, trunk mains and live network operations is weakening delivery belief at working level.",
      directorAction:
        "Move from meeting-heavy coordination to named integration accountabilities with visible issue aging and sponsor-backed escalation routes.",
      metrics: {
        hcdIndex: { current: 64, previous: 68 },
        psp: { current: 61, previous: 65 },
        visionClarity: { current: 65, previous: 68 },
        decisionLatency: { current: 17, previous: 14 },
        incongruenceIndex: { current: 26, previous: 21 },
        milestoneConfidence: { current: 63, previous: 67 }
      }
    },
    {
      area: "Consents & environment",
      status: "watch",
      governance: ["project", "board", "sponsor"],
      signalTypes: ["controls", "hcd", "stakeholder"],
      controlsStatus: "amber",
      hcdStatus: "amber",
      congruence: "mixed-picture",
      meaning:
        "The pressure is visible in both hard controls and local confidence, but there is still room to recover through earlier regulator and authority engagement.",
      directorAction:
        "Front-load regulator and authority conversations and keep local stakeholders sighted on the consequences of late clarification.",
      metrics: {
        hcdIndex: { current: 68, previous: 69 },
        psp: { current: 71, previous: 72 },
        visionClarity: { current: 75, previous: 77 },
        decisionLatency: { current: 10, previous: 9 },
        incongruenceIndex: { current: 15, previous: 13 },
        milestoneConfidence: { current: 72, previous: 74 }
      }
    },
    {
      area: "Community interface",
      status: "critical",
      governance: ["project", "board"],
      signalTypes: ["hcd", "stakeholder", "controls"],
      controlsStatus: "green",
      hcdStatus: "red",
      congruence: "hidden-risk",
      meaning:
        "Formal complaints remain comparatively low, but traffic disruption, noise, odour concern and land-access unpredictability are already eroding local licence to operate.",
      directorAction:
        "Probe before formal escalation catches up. Increase local briefing cadence, visible mitigation ownership and plain-language route guidance for traffic, access and reinstatement.",
      metrics: {
        hcdIndex: { current: 55, previous: 58 },
        psp: { current: 63, previous: 65 },
        visionClarity: { current: 63, previous: 65 },
        decisionLatency: { current: 11, previous: 9 },
        incongruenceIndex: { current: 31, previous: 26 },
        milestoneConfidence: { current: 65, previous: 67 }
      }
    },
    {
      area: "Supply chain / delivery partners",
      status: "watch",
      governance: ["project", "board", "sponsor"],
      signalTypes: ["controls", "hcd", "stakeholder"],
      controlsStatus: "amber",
      hcdStatus: "amber",
      congruence: "mixed-picture",
      meaning:
        "Commercial pressure is beginning to show up in supplier confidence, but targeted payment certainty and clearer access sequencing could prevent wider drag.",
      directorAction:
        "Stabilise payment predictability for critical suppliers and give the supply chain a clearer rolling view of commissioning, shutdown and access windows.",
      metrics: {
        hcdIndex: { current: 65, previous: 63 },
        psp: { current: 67, previous: 65 },
        visionClarity: { current: 70, previous: 68 },
        decisionLatency: { current: 13, previous: 13 },
        incongruenceIndex: { current: 18, previous: 19 },
        milestoneConfidence: { current: 68, previous: 67 }
      }
    }
  ],
  variation: [
    {
      measure: "Vision clarity",
      average: 68,
      spread: 20,
      interpretation: "Mixed",
      note:
        "Board narrative is clearer than package-level understanding of how the route to first water and operational handover really works in practice.",
      status: "watch",
      signalTypes: ["hcd"],
      governance: ["project", "board", "sponsor"]
    },
    {
      measure: "Project Success Probability",
      average: 64,
      spread: 26,
      interpretation: "Fragmented",
      note:
        "Confidence is materially lower in Process Systems and Community Interface than at board level, which makes the programme average misleading.",
      status: "critical",
      signalTypes: ["hcd", "controls"],
      governance: ["project", "board", "sponsor"]
    },
    {
      measure: "Psychological safety",
      average: 71,
      spread: 18,
      interpretation: "Mixed",
      note:
        "Some teams still speak up well, but repeat unresolved issues are beginning to cool openness where decisions feel remote.",
      status: "watch",
      signalTypes: ["hcd"],
      governance: ["project"]
    },
    {
      measure: "Collaboration effectiveness",
      average: 66,
      spread: 24,
      interpretation: "Fragmented",
      note:
        "Interface-heavy packages experience collaboration very differently from the programme centre's view of delivery and commissioning maturity.",
      status: "critical",
      signalTypes: ["hcd"],
      governance: ["project", "board"]
    },
    {
      measure: "Working practice sustainability",
      average: 63,
      spread: 17,
      interpretation: "Mixed",
      note:
        "Shift and approval patterns are manageable overall, but fatigue spikes continue to follow late shutdown, access and change decisions.",
      status: "watch",
      signalTypes: ["hcd"],
      governance: ["project", "board"]
    },
    {
      measure: "Stakeholder trust",
      average: 65,
      spread: 29,
      interpretation: "Polarised",
      note:
        "Client confidence remains stronger than community confidence, creating a very uneven licence-to-operate picture around construction traffic, odour and reinstatement.",
      status: "critical",
      signalTypes: ["hcd", "stakeholder"],
      governance: ["board", "sponsor"]
    }
  ],
  governance: {
    summary: {
      all:
        "The strongest divergence remains between delivery-level realism and board-level optimism, especially around PSP, strategy confidence and openness in escalation.",
      project:
        "Delivery teams see more risk, more decision friction and less confidence in strategy than higher governance levels currently recognise.",
      board:
        "Board perception remains materially more optimistic than project reality in the areas most exposed to process integration churn and community unpredictability.",
      sponsor:
        "Sponsor confidence is still firmer than delivery sentiment, but it is now closer to project reality than the board view in several measures."
    },
    measures: [
      {
        measure: "Project Success Probability",
        project: 61,
        board: 79,
        sponsor: 74,
        status: "critical",
        interpretation:
          "Board optimism is materially ahead of delivery reality, which risks underpowered intervention.",
        signalTypes: ["hcd", "controls"],
        governance: ["project", "board", "sponsor"]
      },
      {
        measure: "Vision clarity",
        project: 67,
        board: 83,
        sponsor: 78,
        status: "critical",
        interpretation:
          "Senior levels believe the strategy is clearer than the delivery teams experience it in day-to-day sequencing, shutdown planning and commissioning logic.",
        signalTypes: ["hcd"],
        governance: ["project", "board", "sponsor"]
      },
      {
        measure: "Confidence in strategy",
        project: 64,
        board: 81,
        sponsor: 75,
        status: "critical",
        interpretation:
          "The strategy remains credible at senior level, but belief in its practical executability is softer at project level.",
        signalTypes: ["hcd"],
        governance: ["project", "board", "sponsor"]
      },
      {
        measure: "Openness in escalation",
        project: 58,
        board: 73,
        sponsor: 69,
        status: "watch",
        interpretation:
          "People still escalate, but some are beginning to self-censor when previous issues stayed unresolved too long.",
        signalTypes: ["hcd"],
        governance: ["project", "board", "sponsor"]
      },
      {
        measure: "Perceived risk level",
        project: 78,
        board: 55,
        sponsor: 63,
        status: "critical",
        interpretation:
          "Delivery teams are seeing more live risk than governance conversations currently reflect.",
        signalTypes: ["controls", "hcd"],
        governance: ["project", "board", "sponsor"]
      }
    ]
  },
  interventions: [
    {
      title: "Reframe treatment-works shutdown readiness around local predictability",
      area: "Treatment works",
      status: "critical",
      progress: "Director reset in motion",
      trigger:
        "Controls remain green while local predictability, haul-route confidence and local authority trust have all drifted down.",
      interpretation:
        "This is classic false comfort. The plan still looks acceptable, but confidence is weakening before formal escalation catches up.",
      action:
        "Require a local assurance pack, named mitigation owner and operational readiness check before approving the next high-impact shutdown or tie-in window.",
      expectedEffect:
        "Reduce incongruence, lift community trust and improve confidence to the next treatment-works milestone.",
      owner: "Treatment Works Director",
      due: "11 Apr",
      linkedMeasures: [
        "HCD Health Index",
        "Incongruence Index",
        "Confidence to Next Major Milestone"
      ],
      governance: ["project", "board"],
      signalTypes: ["controls", "hcd", "stakeholder"]
    },
    {
      title: "Collapse interface decision aging in Process Systems and Network Integration",
      area: "Process systems",
      status: "critical",
      progress: "Decision protocol awaiting approval",
      trigger:
        "Interface decisions older than 14 days are rising and design-accountability calls are cycling through too many layers.",
      interpretation:
        "Decision latency is now the main drag on performance and is feeding rework, fatigue and falling PSP.",
      action:
        "Create one named decision owner per interface, move recurring issues onto a 48-hour escalation track and visibly age unresolved items.",
      expectedEffect:
        "Shorten decision latency, improve PSP and reduce avoidable rework across Process Systems and Network Integration.",
      owner: "Integration Director",
      due: "09 Apr",
      linkedMeasures: [
        "Decision Latency",
        "Project Success Probability",
        "Collaboration effectiveness"
      ],
      governance: ["project", "board", "sponsor"],
      signalTypes: ["controls", "hcd"]
    },
    {
      title: "Hold the transfer-tunnel stabilisation intervention long enough to stick",
      area: "Transfer tunnels",
      status: "watch",
      progress: "Early improvement visible",
      trigger:
        "Supervisor continuity, shift trust and psychological safety are improving after targeted roster and deputy cover changes.",
      interpretation:
        "This package is showing recovery potential, but stopping early would likely reverse the gain before it embeds.",
      action:
        "Maintain the reinforced leadership pattern for a further two cycles and capture the practice for other shaft and confined-access work fronts.",
      expectedEffect:
        "Sustain workforce stability, reduce near-miss risk and improve milestone confidence without masking remaining controls pressure.",
      owner: "Transfer Tunnels Director",
      due: "15 Apr",
      linkedMeasures: [
        "Workforce stability",
        "Psychological safety",
        "Confidence to Next Major Milestone"
      ],
      governance: ["project", "board"],
      signalTypes: ["hcd"]
    },
    {
      title: "Act on community friction before complaint volume rises",
      area: "Community interface",
      status: "critical",
      progress: "Comms redesign not yet mobilised",
      trigger:
        "Perceived disruption, odour concern, road occupation and land-access frustration are all rising while formal escalation remains comparatively low.",
      interpretation:
        "The programme is still early enough to act before this becomes a public confidence event, but the warning signs are already visible.",
      action:
        "Move to weekly area briefings, plain-language maps, QR reporting and a one-owner response route for access, traffic and reinstatement issues.",
      expectedEffect:
        "Stabilise local trust, reduce friction and prevent a sharp late rise in councillor, landowner or resident escalation.",
      owner: "External Affairs Director",
      due: "12 Apr",
      linkedMeasures: [
        "Stakeholder trust",
        "Community friction",
        "HCD Health Index"
      ],
      governance: ["project", "board"],
      signalTypes: ["stakeholder", "hcd"]
    },
    {
      title: "Stabilise payment certainty for critical suppliers",
      area: "Supply chain / delivery partners",
      status: "watch",
      progress: "Supplier list agreed",
      trigger:
        "Smaller suppliers are signalling lower payment confidence and less belief that late changes will be handled fairly.",
      interpretation:
        "This is a slow-burn risk. If left alone it will show up later as reduced responsiveness, defensive behaviour and productivity loss.",
      action:
        "Introduce a protected fast-pay route for critical suppliers and provide a clearer 8-week look-ahead for shutdown, commissioning and access windows.",
      expectedEffect:
        "Lift supply chain confidence, protect delivery responsiveness and reduce avoidable commercial friction.",
      owner: "Commercial Director",
      due: "18 Apr",
      linkedMeasures: [
        "Supply chain confidence",
        "Project Success Probability",
        "Schedule variance"
      ],
      governance: ["board", "sponsor"],
      signalTypes: ["controls", "hcd", "stakeholder"]
    }
  ],
  weakSignals: [
    {
      title: "Trust softening around treatment-works access and lorry routing before formal objection levels rise",
      area: "Treatment works",
      status: "critical",
      signal:
        "Community predictability scores are down, but complaint volumes have not yet fully caught up.",
      why:
        "This is the point at which the programme can still act before it becomes a visible public confidence problem.",
      nextProbe:
        "Check whether haul-route and shutdown communications are landing early enough and whether mitigation ownership is clear locally.",
      governance: ["project", "board"],
      signalTypes: ["stakeholder", "hcd"]
    },
    {
      title: "Decision churn at the civils-MEICA-process interface",
      area: "Process systems",
      status: "critical",
      signal:
        "Issues are being discussed repeatedly, but accountability is not closing at the same pace.",
      why:
        "Repeated churn erodes belief in the strategy and transfers uncertainty into the field.",
      nextProbe:
        "Turn over the oldest unresolved interface decisions and check whether governance is solving the right problem or just replaying it.",
      governance: ["project", "board", "sponsor"],
      signalTypes: ["controls", "hcd"]
    },
    {
      title: "Community friction is outrunning formal escalation along one pipeline corridor",
      area: "Community interface",
      status: "watch",
      signal:
        "Road access frustration, temporary traffic confusion and reinstatement concern are rising faster than formal complaint metrics suggest.",
      why:
        "A lagging complaint view can hide how close the programme is to losing local licence to operate.",
      nextProbe:
        "Walk the corridor, test the signage and review response times to low-level access and reinstatement concerns.",
      governance: ["project", "board"],
      signalTypes: ["stakeholder", "hcd"]
    },
    {
      title: "Supply chain payment confidence drifting in specialist packages",
      area: "Supply chain / delivery partners",
      status: "watch",
      signal:
        "More suppliers are asking for certainty on payment timing and change decisions before committing resource.",
      why:
        "This can harden into defensive commercial behaviour well before productivity visibly drops.",
      nextProbe:
        "Review the smallest critical suppliers first and compare promised versus actual approval and payment timing.",
      governance: ["board", "sponsor"],
      signalTypes: ["controls", "stakeholder", "hcd"]
    },
    {
      title: "Site-level psychological safety remains lower than central optimism",
      area: "Network integration",
      status: "watch",
      signal:
        "Leadership confidence in escalation culture is firmer than the delivery teams' lived experience.",
      why:
        "If people stop raising weak signals early, the programme loses one of its best detection systems.",
      nextProbe:
        "Check whether recently escalated issues were resolved fast enough for teams to believe it is worth speaking up.",
      governance: ["project", "board"],
      signalTypes: ["hcd"]
    }
  ],
  stakeholders: [
    {
      group: "Client / company executive / funders",
      score: 78,
      previous: 80,
      status: "stable",
      issueType: "Confidence",
      narrative:
        "Confidence remains broadly positive, but the client is beginning to look for stronger evidence that integration and commissioning risks are being actively managed rather than narrated.",
      areas: ["Process systems", "Network integration", "Supply chain / delivery partners"],
      governance: ["board", "sponsor"],
      signalTypes: ["stakeholder"]
    },
    {
      group: "Regulators / local authorities",
      score: 63,
      previous: 67,
      status: "watch",
      issueType: "Predictability",
      narrative:
        "Authorities and environmental bodies remain constructive but are less tolerant of late clarifications and short-notice impacts than the programme assumes.",
      areas: ["Treatment works", "Consents & environment", "Community interface"],
      governance: ["board", "sponsor"],
      signalTypes: ["stakeholder"]
    },
    {
      group: "Community / residents / landowners / businesses",
      score: 56,
      previous: 61,
      status: "critical",
      issueType: "Disruption",
      narrative:
        "The strongest concern is no longer disruption alone; it is disruption that feels unpredictable, poorly explained and inconsistently owned.",
      areas: ["Treatment works", "Community interface"],
      governance: ["project", "board"],
      signalTypes: ["stakeholder"]
    },
    {
      group: "Delivery partners / alliance partners",
      score: 69,
      previous: 70,
      status: "watch",
      issueType: "Trust",
      narrative:
        "Intent remains positive, but repeated civils-MEICA-process ambiguity is eroding confidence that issues will be closed at the level where they arise.",
      areas: ["Process systems", "Network integration", "Transfer tunnels"],
      governance: ["project", "board"],
      signalTypes: ["stakeholder", "hcd"]
    },
    {
      group: "Supply chain",
      score: 61,
      previous: 58,
      status: "watch",
      issueType: "Confidence",
      narrative:
        "Confidence is stabilising in the largest suppliers, but smaller specialists still need more certainty on payment timing and short-notice change handling.",
      areas: ["Supply chain / delivery partners", "Process systems", "Transfer tunnels"],
      governance: ["board", "sponsor"],
      signalTypes: ["stakeholder", "hcd"]
    }
  ],
  workforce: [
    {
      title: "Psychological safety",
      score: 71,
      previous: 74,
      status: "watch",
      detail:
        "People still raise issues, but confidence in escalation is softening where process and commissioning problems stay unresolved for too long.",
      areas: ["Process systems", "Network integration", "Transfer tunnels"],
      governance: ["project"],
      signalTypes: ["hcd"]
    },
    {
      title: "Working practice sustainability",
      score: 63,
      previous: 66,
      status: "watch",
      detail:
        "Late approvals continue to create overtime spikes and local fatigue, especially around shutdowns, tie-ins and access changes.",
      areas: ["Treatment works", "Process systems", "Network integration"],
      governance: ["project", "board"],
      signalTypes: ["hcd"]
    },
    {
      title: "Quality of relationships",
      score: 67,
      previous: 68,
      status: "watch",
      detail:
        "Relationship quality remains workable, but it drops sharply where accountabilities are blurred across civils, MEICA and live-operations interfaces.",
      areas: ["Process systems", "Network integration", "Supply chain / delivery partners"],
      governance: ["project", "board"],
      signalTypes: ["hcd"]
    },
    {
      title: "Collaboration effectiveness",
      score: 65,
      previous: 69,
      status: "critical",
      detail:
        "Collaboration is being tested most where meetings absorb energy without producing clear, owned decisions across civils, MEICA and operations.",
      areas: ["Process systems", "Network integration"],
      governance: ["project", "board"],
      signalTypes: ["hcd"]
    },
    {
      title: "Bias exposure / decision bias risk",
      score: 62,
      previous: 58,
      status: "watch",
      inverse: true,
      detail:
        "Optimism bias remains visible in milestone language, and confirmation bias is showing up in some governance discussions about commissioning readiness.",
      areas: ["Process systems", "Treatment works", "Network integration"],
      governance: ["board", "sponsor"],
      signalTypes: ["hcd"]
    },
    {
      title: "Capability confidence",
      score: 74,
      previous: 73,
      status: "stable",
      detail:
        "Technical capability remains broadly sound; confidence drops where sequencing changes faster than teams can re-plan.",
      areas: ["Transfer tunnels", "Process systems", "Consents & environment"],
      governance: ["project", "board"],
      signalTypes: ["hcd"]
    },
    {
      title: "Capacity strain",
      score: 69,
      previous: 64,
      status: "critical",
      inverse: true,
      detail:
        "The strain is not uniform. It is concentrated in a few interface-heavy teams carrying repeated late-decision load.",
      areas: ["Process systems", "Network integration", "Treatment works"],
      governance: ["project", "board"],
      signalTypes: ["hcd"]
    },
    {
      title: "Supply chain confidence",
      score: 64,
      previous: 60,
      status: "watch",
      detail:
        "Confidence is improving in the transfer-tunnel package after intervention, but the smaller specialist market remains more cautious.",
      areas: ["Supply chain / delivery partners", "Transfer tunnels"],
      governance: ["board", "sponsor"],
      signalTypes: ["hcd", "stakeholder"]
    }
  ],
  insights: {
    summary:
      "Repeated language this period is shifting from pure pressure to predictability of shutdowns, clarity of commissioning sequence and whether escalation leads to action.",
    concerns: [
      {
        label: "unclear sequencing",
        status: "critical",
        areas: ["Process systems", "Network integration"],
        governance: ["project", "board"],
        signalTypes: ["hcd", "controls"]
      },
      {
        label: "fatigue after late approvals",
        status: "watch",
        areas: ["Treatment works", "Process systems"],
        governance: ["project"],
        signalTypes: ["hcd"]
      },
      {
        label: "reluctance to escalate bad news",
        status: "watch",
        areas: ["Network integration", "Process systems"],
        governance: ["project", "board"],
        signalTypes: ["hcd"]
      },
      {
        label: "community frustration at unpredictability",
        status: "critical",
        areas: ["Treatment works", "Community interface"],
        governance: ["project", "board"],
        signalTypes: ["stakeholder", "hcd"]
      },
      {
        label: "payment certainty for specialists",
        status: "watch",
        areas: ["Supply chain / delivery partners"],
        governance: ["board", "sponsor"],
        signalTypes: ["stakeholder", "controls"]
      }
    ],
    suggestions: [
      {
        label: "clearer milestone definitions",
        status: "stable",
        areas: ["Process systems", "Network integration"],
        governance: ["project", "board"],
        signalTypes: ["hcd", "controls"]
      },
      {
        label: "named owner for interface calls",
        status: "critical",
        areas: ["Process systems", "Network integration"],
        governance: ["project", "board", "sponsor"],
        signalTypes: ["hcd", "controls"]
      },
      {
        label: "weekly local area briefings",
        status: "watch",
        areas: ["Treatment works", "Community interface"],
        governance: ["project", "board"],
        signalTypes: ["stakeholder", "hcd"]
      },
      {
        label: "more visible closeout of escalations",
        status: "watch",
        areas: ["Process systems", "Transfer tunnels", "Network integration"],
        governance: ["project", "board"],
        signalTypes: ["hcd"]
      }
    ],
    quotes: [
      {
        title: "Repeated interface decisions are consuming belief, not just time",
        quote:
          "We are not short of meetings. We are short of decisions that hold long enough for the teams to plan around them.",
        source: "Process systems lead",
        area: "Process systems",
        status: "critical",
        governance: ["project", "board"],
        signalTypes: ["controls", "hcd"]
      },
      {
        title: "The community issue is predictability, not simply disruption",
        quote:
          "People can tolerate difficult works better than they can tolerate not knowing what next week will look like.",
        source: "Community interface manager",
        area: "Community interface",
        status: "critical",
        governance: ["project", "board"],
        signalTypes: ["stakeholder", "hcd"]
      },
      {
        title: "Transfer-tunnel intervention is helping because people can see who is in charge",
        quote:
          "The mood changed once the shift pattern stopped moving around and supervisors were consistently present on the hard shifts.",
        source: "Shaft construction supervisor",
        area: "Transfer tunnels",
        status: "watch",
        governance: ["project"],
        signalTypes: ["hcd"]
      }
    ]
  },
  controls: [
    {
      title: "Schedule variance",
      value: "-2.4%",
      previous: "-1.8%",
      status: "watch",
      areas: ["Treatment works", "Process systems", "Network integration"],
      governance: ["board", "sponsor"],
      signalTypes: ["controls"],
      consequence:
        "The programme-wide figure looks manageable, but the lived consequence is unstable shutdown, tie-in and access planning in a few high-friction zones."
    },
    {
      title: "Cost pressure",
      value: "+2.1%",
      previous: "+1.6%",
      status: "watch",
      areas: ["Process systems", "Supply chain / delivery partners"],
      governance: ["board", "sponsor"],
      signalTypes: ["controls"],
      consequence:
        "A growing share of cost pressure is tied to late decisions, rework and mitigation that could have been avoided earlier."
    },
    {
      title: "Technical query ageing > 14 days",
      value: "27",
      previous: "21",
      status: "critical",
      areas: ["Process systems", "Network integration"],
      governance: ["project", "board"],
      signalTypes: ["controls"],
      consequence:
        "Ageing technical queries are now acting as a proxy for uncertainty sitting in the field rather than being resolved where it belongs."
    },
    {
      title: "Unresolved change decisions",
      value: "9",
      previous: "7",
      status: "critical",
      areas: ["Process systems", "Treatment works", "Supply chain / delivery partners"],
      governance: ["board", "sponsor"],
      signalTypes: ["controls"],
      consequence:
        "Unresolved changes are increasing second-guessing in packages that need clarity to plan labour, shutdowns, access and procurement decisions."
    },
    {
      title: "Civils-MEICA interface decision ageing",
      value: "16 days",
      previous: "13 days",
      status: "critical",
      areas: ["Process systems", "Network integration"],
      governance: ["project", "board", "sponsor"],
      signalTypes: ["controls"],
      consequence:
        "This is the hard metric behind a softer problem: people do not trust that unresolved interface issues will close at the right level."
    },
    {
      title: "Major milestone readiness",
      value: "67%",
      previous: "64%",
      status: "watch",
      areas: ["Transfer tunnels", "Consents & environment", "Process systems"],
      governance: ["board", "sponsor"],
      signalTypes: ["controls"],
      consequence:
        "Readiness is improving overall, but the remaining gap is less about paperwork than confidence that process interfaces, shutdown plans and local stakeholders are genuinely ready."
    }
  ],
  trend: {
    periods: ["P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8"],
    series: [
      {
        key: "communityFriction",
        label: "Community / environmental friction",
        color: "#b06a1f",
        values: [48, 50, 53, 56, 60, 64, 69, 72]
      },
      {
        key: "decisionDrag",
        label: "Decision drag",
        color: "#2b607a",
        values: [44, 46, 47, 51, 55, 60, 64, 68]
      },
      {
        key: "workforceStability",
        label: "Workforce stability",
        color: "#2f6c4f",
        values: [59, 61, 63, 65, 68, 71, 74, 76]
      },
      {
        key: "confidenceToMilestone",
        label: "Confidence to milestone",
        color: "#3a4954",
        values: [62, 61, 62, 63, 64, 65, 66, 69]
      },
      {
        key: "psp",
        label: "Project Success Probability",
        color: "#8d3d32",
        values: [61, 60, 61, 62, 63, 64, 65, 66]
      }
    ]
  }
};

const metricDefinitions = [
  {
    key: "hcdIndex",
    label: "HCD Health Index",
    accent: "amber",
    higherIsBetter: true,
    unit: "score",
    steadyThreshold: 0.8,
    detail: "Composite of trust, readiness, openness, collaboration and lived delivery confidence."
  },
  {
    key: "psp",
    label: "Project Success Probability",
    accent: "blue",
    higherIsBetter: true,
    unit: "percent",
    steadyThreshold: 0.8,
    detail: "The best current read on whether the programme can land its outcome, not just hit a reporting narrative."
  },
  {
    key: "visionClarity",
    label: "Vision Clarity / Strategy Buy-in",
    accent: "green",
    higherIsBetter: true,
    unit: "percent",
    steadyThreshold: 0.8,
    detail: "Whether people understand the route to delivery clearly enough to act coherently under pressure."
  },
  {
    key: "decisionLatency",
    label: "Decision Latency",
    accent: "ink",
    higherIsBetter: false,
    unit: "days",
    steadyThreshold: 0.6,
    detail: "Average elapsed time for issues that materially affect delivery flow, confidence or cost avoidance."
  },
  {
    key: "incongruenceIndex",
    label: "Incongruence Index",
    accent: "red",
    higherIsBetter: false,
    unit: "score",
    steadyThreshold: 0.8,
    detail: "A measure of how far controls and lived delivery reality are diverging."
  },
  {
    key: "milestoneConfidence",
    label: "Confidence to Next Major Milestone",
    accent: "green",
    higherIsBetter: true,
    unit: "percent",
    steadyThreshold: 0.8,
    detail: "The blended confidence that the next major gate is technically, organisationally and socially ready."
  }
];

const state = {
  area: "all",
  view: "all",
  governance: "all",
  signalType: "all"
};

const byId = (id) => document.getElementById(id);

function init() {
  byId("reportingDate").textContent = dashboardData.reportingDate;
  byId("programmeName").textContent = dashboardData.programmeName;
  byId("programmePhase").textContent = dashboardData.programmePhase;
  byId("nextMilestone").textContent = dashboardData.nextMilestone;
  byId("directorPrompt").textContent = dashboardData.directorPrompt;

  populateAreaFilter();
  renderPrinciples();
  attachEventListeners();
  renderAll();
}

function attachEventListeners() {
  byId("areaFilter").addEventListener("change", ({ target }) => {
    state.area = target.value;
    renderAll();
  });

  byId("viewFilter").addEventListener("change", ({ target }) => {
    state.view = target.value;
    renderAll();
  });

  byId("governanceFilter").addEventListener("change", ({ target }) => {
    state.governance = target.value;
    renderAll();
  });

  byId("signalTypeFilter").addEventListener("change", ({ target }) => {
    state.signalType = target.value;
    renderAll();
  });
}

function populateAreaFilter() {
  const areaFilter = byId("areaFilter");
  dashboardData.packages.forEach((pkg) => {
    const option = document.createElement("option");
    option.value = pkg.area;
    option.textContent = pkg.area;
    areaFilter.appendChild(option);
  });
}

function renderAll() {
  renderHeroSummary();
  renderKpis();
  renderCongruence();
  renderVariation();
  renderInterventions();
  renderTrend();
  renderGovernance();
  renderWeakSignals();
  renderStakeholders();
  renderWorkforce();
  renderInsights();
  renderControls();
}

function renderPrinciples() {
  const principles = dashboardData.principles
    .map((item) => `<span class="principle-pill">${item}</span>`)
    .join("");

  byId("principlesInline").innerHTML = principles;
  byId("principlesStrip").innerHTML = principles;
}

function renderHeroSummary() {
  const packages = getSelectedPackages();
  const hiddenRisks = packages.filter((item) => item.congruence === "hidden-risk");
  const hiddenRisk = hiddenRisks[0] || packages[0];
  const decisionDrag = [...packages].sort(
    (left, right) => right.metrics.decisionLatency.current - left.metrics.decisionLatency.current
  )[0];
  const governanceGap = getLargestGovernanceGap();
  const milestone = getAggregateMetric("milestoneConfidence");
  const plural = hiddenRisks.length === 1 ? "area is" : "areas are";

  byId("heroTitle").textContent =
    state.area === "all" ? "Lights-on view of delivery reality" : `${state.area} | integrated HCD view`;
  byId("heroCopy").textContent =
    state.area === "all"
      ? `${hiddenRisks.length} ${plural} showing controls/HCD incongruence. ${decisionDrag.area} remains the main decision-latency drag at ${formatMetricValue(metricDefinitions[3], decisionDrag.metrics.decisionLatency.current)}. Confidence to the next major milestone is ${formatMetricValue(metricDefinitions[5], milestone.current)}.`
      : `${state.area} is being read through controls, HCD and stakeholder reality together. The biggest current pressure is ${decisionDrag.metrics.decisionLatency.current} days of decision latency, with confidence to the next milestone at ${formatMetricValue(metricDefinitions[5], milestone.current)}.`;

  byId("heroReadout").innerHTML = `
    <article class="hero-readout-card">
      <p class="micro-label">Hidden risk</p>
      <strong>${hiddenRisk.area}</strong>
      <p class="panel-foot">${hiddenRisk.meaning}</p>
    </article>
    <article class="hero-readout-card">
      <p class="micro-label">Greatest drag</p>
      <strong>${decisionDrag.area}</strong>
      <p class="panel-foot">Decision latency is ${formatMetricValue(metricDefinitions[3], decisionDrag.metrics.decisionLatency.current)} and is now suppressing PSP and delivery belief.</p>
    </article>
    <article class="hero-readout-card">
      <p class="micro-label">Governance gap</p>
      <strong>${governanceGap.measure}</strong>
      <p class="panel-foot">${governanceGap.interpretation}</p>
    </article>
  `;
}

function renderKpis() {
  const container = byId("kpiGrid");
  container.innerHTML = metricDefinitions
    .map((definition) => {
      const metric = getAggregateMetric(definition.key);
      const tone = getMetricTone(definition, metric.delta);

      return `
        <article class="kpi-card" data-accent="${definition.accent}">
          <div class="kpi-top">
            <p class="panel-label">${definition.label}</p>
            <span class="status-tag ${tone.className}">${tone.label}</span>
          </div>
          <div class="kpi-value-row">
            <p class="kpi-value">${formatMetricValue(definition, metric.current)}</p>
            <span class="delta ${tone.className}">${formatMetricDelta(definition, metric.delta)}</span>
          </div>
          <p class="kpi-detail">${definition.detail}</p>
        </article>
      `;
    })
    .join("");
}

function renderCongruence() {
  const rows = filterItems(dashboardData.packages).sort(sortByStatus);
  const container = byId("congruenceRows");

  if (!rows.length) {
    container.innerHTML = emptyState("No package congruence rows match the current filters.");
    return;
  }

  container.innerHTML = rows
    .map((item) => {
      const congruenceTone = getCongruenceTone(item.congruence);

      return `
        <article class="congruence-row">
          <div>
            <h4 class="congruence-title">${item.area}</h4>
            <p class="meta-caption">${item.status === "critical" ? "Needs active intervention" : "Continue close monitoring"}</p>
          </div>
          <div>
            <span class="status-chip ${controlStatusClass(item.controlsStatus)}">${controlStatusLabel(item.controlsStatus)}</span>
          </div>
          <div>
            <span class="status-chip ${controlStatusClass(item.hcdStatus)}">${hcdStatusLabel(item.hcdStatus)}</span>
          </div>
          <div>
            <span class="congruence-chip ${congruenceTone.className}">${congruenceTone.label}</span>
          </div>
          <div>
            <p class="signal-copy">${item.meaning}</p>
          </div>
          <div>
            <p class="signal-copy">${item.directorAction}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderVariation() {
  const items = filterItems(dashboardData.variation).sort(sortByStatus);
  const container = byId("variationList");

  if (!items.length) {
    container.innerHTML = emptyState("No variation measures match the current filters.");
    return;
  }

  container.innerHTML = items
    .map((item) => {
      const spreadStart = clamp(item.average - item.spread / 2, 4, 96);
      const spreadWidth = clamp(item.spread, 6, 60);
      return `
        <article class="variance-card">
          <div class="variance-top">
            <div>
              <h4 class="variance-title">${item.measure}</h4>
              <p class="variance-note">${item.note}</p>
            </div>
            <span class="variance-score">${item.average}%</span>
            <span class="status-chip ${statusClass(item.status)}">${item.interpretation}</span>
          </div>
          <div class="variance-track">
            <span class="variance-average" style="width:${item.average}%"></span>
            <span class="variance-spread" style="left:${spreadStart}%; width:${spreadWidth}%"></span>
          </div>
          <div class="row-between">
            <span class="spread-score">Spread: ${item.spread} pts</span>
            <span class="meta-caption">${item.status === "critical" ? "Uneven perception" : "Watch alignment"}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderInterventions() {
  const items = filterItems(dashboardData.interventions).sort(sortByStatus);
  const container = byId("interventionList");

  if (!items.length) {
    container.innerHTML = emptyState("No interventions match the current filters.");
    return;
  }

  container.innerHTML = items
    .map((item) => `
      <article class="intervention-card">
        <div class="intervention-head">
          <div>
            <h4 class="signal-title">${item.title}</h4>
            <p class="intervention-copy">${item.area}</p>
          </div>
          <div class="row-between">
            <span class="priority-chip ${statusClass(item.status)}">${labelForStatus(item.status)}</span>
            <span class="issue-chip is-blue">${item.progress}</span>
          </div>
        </div>
        <div class="intervention-flow">
          <div class="flow-step">
            <strong>Signal</strong>
            <span>${item.trigger}</span>
          </div>
          <div class="flow-step">
            <strong>Interpretation</strong>
            <span>${item.interpretation}</span>
          </div>
          <div class="flow-step">
            <strong>Action</strong>
            <span>${item.action}</span>
          </div>
          <div class="flow-step">
            <strong>Expected Shift</strong>
            <span>${item.expectedEffect}</span>
          </div>
        </div>
        <div class="intervention-meta">
          <span>Owner: ${item.owner}</span>
          <span>Due: ${item.due}</span>
          <span>Governance: ${formatGovernance(item.governance)}</span>
        </div>
        <div class="measure-tags">
          ${item.linkedMeasures.map((measure) => `<span class="measure-tag">${measure}</span>`).join("")}
        </div>
      </article>
    `)
    .join("");
}

function renderTrend() {
  const svg = byId("trendSvg");
  const axis = byId("trendAxis");
  const legend = byId("trendLegend");
  const { periods, series } = dashboardData.trend;
  const width = 760;
  const height = 280;
  const margin = { top: 18, right: 18, bottom: 28, left: 18 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;
  const stepX = chartWidth / (periods.length - 1);
  const gridValues = [20, 40, 60, 80];

  const grid = gridValues
    .map((value) => {
      const y = margin.top + chartHeight - (value / 100) * chartHeight;
      return `<line class="trend-grid-line" x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}"></line>`;
    })
    .join("");

  const paths = series
    .map((item) => {
      const points = item.values.map((value, index) => {
        const x = margin.left + index * stepX;
        const y = margin.top + chartHeight - (value / 100) * chartHeight;
        return `${x},${y}`;
      });
      const fillPoints = [
        `${margin.left},${height - margin.bottom}`,
        ...points,
        `${margin.left + (periods.length - 1) * stepX},${height - margin.bottom}`
      ].join(" ");
      const markers = item.values
        .map((value, index) => {
          const x = margin.left + index * stepX;
          const y = margin.top + chartHeight - (value / 100) * chartHeight;
          return `<circle class="trend-point" cx="${x}" cy="${y}" r="4" fill="${item.color}"></circle>`;
        })
        .join("");

      return `
        <polygon class="trend-fill" points="${fillPoints}" fill="${item.color}"></polygon>
        <polyline class="trend-path" points="${points.join(" ")}" stroke="${item.color}"></polyline>
        ${markers}
      `;
    })
    .join("");

  svg.innerHTML = `
    <rect x="0" y="0" width="${width}" height="${height}" rx="18" ry="18" fill="transparent"></rect>
    ${grid}
    ${paths}
  `;

  axis.innerHTML = periods.map((period) => `<span>${period}</span>`).join("");
  legend.innerHTML = series
    .map(
      (item) => `
        <span class="legend-chip">
          <i style="background:${item.color}"></i>
          ${item.label}
        </span>
      `
    )
    .join("");
}

function renderGovernance() {
  const items = filterItems(dashboardData.governance.measures).sort(sortByStatus);
  const container = byId("governanceGrid");
  const summary = dashboardData.governance.summary[state.governance] || dashboardData.governance.summary.all;

  byId("governanceSummary").textContent = summary;

  if (!items.length) {
    container.innerHTML = emptyState("No governance comparison measures match the current filters.");
    return;
  }

  container.innerHTML = items
    .map((item) => {
      const gap = getGovernanceGap(item);
      return `
        <article class="governance-card">
          <div class="row-between">
            <div>
              <h4 class="governance-title">${item.measure}</h4>
              <p class="signal-copy">${item.interpretation}</p>
            </div>
            <span class="status-chip ${statusClass(item.status)}">Gap ${gap} pts</span>
          </div>
          <div class="governance-levels">
            ${renderGovernanceLevel("Delivery / project", item.project, "project")}
            ${renderGovernanceLevel("Board / leadership", item.board, "board")}
            ${renderGovernanceLevel("Sponsor / client", item.sponsor, "sponsor")}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderGovernanceLevel(label, value, levelKey) {
  const focused = state.governance === "all" || state.governance === levelKey ? "focused" : "";
  return `
    <div class="governance-level ${focused}">
      <span>${label}</span>
      <div class="governance-bar"><span style="width:${value}%"></span></div>
      <strong>${value}</strong>
    </div>
  `;
}

function renderWeakSignals() {
  const items = filterItems(dashboardData.weakSignals).sort(sortByStatus);
  const container = byId("weakSignalList");

  if (!items.length) {
    container.innerHTML = emptyState("No weak signals match the current filters.");
    return;
  }

  container.innerHTML = items
    .map((item) => `
      <article class="weak-card">
        <div class="row-between">
          <h4 class="signal-title">${item.title}</h4>
          <span class="status-chip ${statusClass(item.status)}">${labelForStatus(item.status)}</span>
        </div>
        <p class="signal-copy"><strong>Signal:</strong> ${item.signal}</p>
        <p class="signal-copy"><strong>Why it matters:</strong> ${item.why}</p>
        <p class="signal-copy"><strong>Stone to turn over:</strong> ${item.nextProbe}</p>
      </article>
    `)
    .join("");
}

function renderStakeholders() {
  const items = filterItems(dashboardData.stakeholders).sort(sortByStatus);
  const container = byId("stakeholderList");

  if (!items.length) {
    container.innerHTML = emptyState("No stakeholder groups match the current filters.");
    return;
  }

  container.innerHTML = items
    .map((item) => {
      const trend = getSimpleTrend(item.score - item.previous);
      return `
        <article class="signal-card">
          <div class="signal-head">
            <div>
              <h4 class="signal-title">${item.group}</h4>
              <p class="signal-copy">${item.narrative}</p>
            </div>
            <span class="signal-score">${item.score}</span>
          </div>
          <div class="row-between">
            <div class="row-between">
              <span class="status-chip ${statusClass(item.status)}">${labelForStatus(item.status)}</span>
              <span class="issue-chip is-blue">${item.issueType}</span>
            </div>
            <span class="trend-chip ${trend.className}">${trend.label}</span>
          </div>
          <div class="meter"><span style="width:${item.score}%"></span></div>
        </article>
      `;
    })
    .join("");
}

function renderWorkforce() {
  const items = filterItems(dashboardData.workforce).sort(sortByStatus);
  const container = byId("workforceGrid");

  if (!items.length) {
    container.innerHTML = emptyState("No workforce HCD signals match the current filters.");
    return;
  }

  container.innerHTML = items
    .map((item) => {
      const delta = item.score - item.previous;
      const trend = getWorkforceTrend(item, delta);
      const meterFill = item.inverse
        ? "linear-gradient(90deg, rgba(141, 61, 50, 0.9), rgba(176, 106, 31, 0.9))"
        : "linear-gradient(90deg, rgba(176, 106, 31, 0.95), rgba(47, 108, 79, 0.95))";
      return `
        <article class="workforce-card">
          <div class="row-between">
            <h4 class="workforce-title">${item.title}</h4>
            <span class="status-chip ${statusClass(item.status)}">${labelForStatus(item.status)}</span>
          </div>
          <div class="row-between">
            <span class="workforce-score">${item.score}${item.inverse ? " risk" : "%"}</span>
            <span class="trend-chip ${trend.className}">${trend.label}</span>
          </div>
          <p class="signal-copy">${item.detail}</p>
          <div class="meter"><span style="width:${item.score}%; background:${meterFill};"></span></div>
        </article>
      `;
    })
    .join("");
}

function renderInsights() {
  const concerns = filterItems(dashboardData.insights.concerns);
  const suggestions = filterItems(dashboardData.insights.suggestions);
  const quotes = filterItems(dashboardData.insights.quotes);

  byId("insightSummary").textContent = dashboardData.insights.summary;
  byId("concernChips").innerHTML = concerns.length
    ? concerns.map((item) => `<span class="theme-chip ${statusClass(item.status)}">${item.label}</span>`).join("")
    : emptyState("No recurring concerns match the current filters.");
  byId("suggestionChips").innerHTML = suggestions.length
    ? suggestions.map((item) => `<span class="theme-chip ${statusClass(item.status)}">${item.label}</span>`).join("")
    : emptyState("No recurring suggestions match the current filters.");

  byId("quoteList").innerHTML = quotes.length
    ? quotes
        .map(
          (item) => `
            <article class="quote-card">
              <h4 class="quote-title">${item.title}</h4>
              <p class="quote-text">"${item.quote}"</p>
              <div class="quote-meta">
                <span class="meta-caption">${item.source}</span>
                <span class="status-chip ${statusClass(item.status)}">${item.area}</span>
              </div>
            </article>
          `
        )
        .join("")
    : emptyState("No qualitative quotes match the current filters.");
}

function renderControls() {
  const items = filterItems(dashboardData.controls).sort(sortByStatus);
  const container = byId("controlsList");

  if (!items.length) {
    container.innerHTML = emptyState("No controls signals match the current filters.");
    return;
  }

  container.innerHTML = items
    .map((item) => {
      const delta = formatControlDelta(item.value, item.previous);
      return `
        <article class="control-card">
          <div class="control-head">
            <p class="panel-label">${item.title}</p>
            <span class="status-chip ${statusClass(item.status)}">${labelForStatus(item.status)}</span>
          </div>
          <strong>${item.value}</strong>
          <p class="control-meta">${delta}</p>
          <p class="control-copy">${item.consequence}</p>
        </article>
      `;
    })
    .join("");
}

function getSelectedPackages() {
  return state.area === "all"
    ? dashboardData.packages
    : dashboardData.packages.filter((item) => item.area === state.area);
}

function getAggregateMetric(metricKey) {
  const packages = getSelectedPackages();
  const current = average(packages.map((item) => item.metrics[metricKey].current));
  const previous = average(packages.map((item) => item.metrics[metricKey].previous));

  return {
    current,
    previous,
    delta: current - previous
  };
}

function filterItems(items) {
  return items.filter((item) => {
    const areaMatch = matchesArea(item);
    const viewMatch = matchesView(item.status);
    const governanceMatch = matchesGovernance(item);
    const signalTypeMatch = matchesSignalType(item);
    return areaMatch && viewMatch && governanceMatch && signalTypeMatch;
  });
}

function matchesArea(item) {
  if (state.area === "all") {
    return true;
  }
  if (item.area) {
    return item.area === state.area;
  }
  if (item.areas) {
    return item.areas.includes(state.area);
  }
  return true;
}

function matchesView(status) {
  if (state.view === "all" || !status) {
    return true;
  }
  return status === state.view;
}

function matchesGovernance(item) {
  if (state.governance === "all" || !item.governance) {
    return true;
  }
  return item.governance.includes(state.governance);
}

function matchesSignalType(item) {
  if (state.signalType === "all" || !item.signalTypes) {
    return true;
  }
  return item.signalTypes.includes(state.signalType);
}

function getMetricTone(definition, delta) {
  if (Math.abs(delta) < definition.steadyThreshold) {
    return { className: "tone-watch", label: "Holding" };
  }
  const improving = definition.higherIsBetter ? delta > 0 : delta < 0;
  return improving
    ? { className: "tone-good", label: "Improving" }
    : { className: "tone-risk", label: "Deteriorating" };
}

function formatMetricValue(definition, value) {
  const rounded = Math.round(value);
  if (definition.unit === "percent") {
    return `${rounded}%`;
  }
  if (definition.unit === "days") {
    return `${rounded} days`;
  }
  return `${rounded}`;
}

function formatMetricDelta(definition, delta) {
  const rounded = Math.round(delta);
  const prefix = rounded > 0 ? "+" : "";
  if (definition.unit === "percent") {
    return `${prefix}${rounded} pts`;
  }
  if (definition.unit === "days") {
    return `${prefix}${rounded} days`;
  }
  return `${prefix}${rounded} pts`;
}

function getLargestGovernanceGap() {
  return [...dashboardData.governance.measures].sort(
    (left, right) => getGovernanceGap(right) - getGovernanceGap(left)
  )[0];
}

function getGovernanceGap(item) {
  return Math.max(item.project, item.board, item.sponsor) - Math.min(item.project, item.board, item.sponsor);
}

function getCongruenceTone(value) {
  const mapping = {
    "hidden-risk": { label: "Hidden risk", className: "tone-risk" },
    "recovery-potential": { label: "Recovery potential", className: "tone-good" },
    "urgent-intervention": { label: "Urgent intervention", className: "tone-risk" },
    "mixed-picture": { label: "Mixed picture", className: "tone-watch" }
  };
  return mapping[value] || { label: value, className: "tone-watch" };
}

function controlStatusLabel(status) {
  const labels = {
    green: "Green",
    amber: "Amber",
    red: "Red"
  };
  return labels[status] || status;
}

function controlStatusClass(status) {
  return {
    green: "is-green",
    amber: "is-amber",
    red: "is-red"
  }[status] || "is-blue";
}

function hcdStatusLabel(status) {
  const labels = {
    green: "Stable",
    amber: "Under strain",
    red: "Deteriorating"
  };
  return labels[status] || status;
}

function labelForStatus(status) {
  const labels = {
    critical: "Critical",
    watch: "Watchlist",
    stable: "Stable"
  };
  return labels[status] || status;
}

function statusClass(status) {
  return `status-${status}`;
}

function getSimpleTrend(delta) {
  if (delta >= 2) {
    return { className: "trend-good", label: `Up ${delta}` };
  }
  if (delta <= -2) {
    return { className: "trend-risk", label: `Down ${Math.abs(delta)}` };
  }
  return { className: "trend-watch", label: "Flat" };
}

function getWorkforceTrend(item, delta) {
  if (Math.abs(delta) < 2) {
    return { className: "trend-watch", label: "Holding" };
  }
  const improving = item.inverse ? delta < 0 : delta > 0;
  return improving
    ? { className: "trend-good", label: "Improving" }
    : { className: "trend-risk", label: "Worsening" };
}

function formatControlDelta(current, previous) {
  return `Previous period: ${previous} | Current period: ${current}`;
}

function formatGovernance(levels) {
  const labels = {
    project: "Project",
    board: "Board",
    sponsor: "Sponsor"
  };
  return levels.map((item) => labels[item]).join(", ");
}

function emptyState(message) {
  return `<div class="empty-state">${message}</div>`;
}

function average(values) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function sortByStatus(left, right) {
  const rank = {
    critical: 0,
    watch: 1,
    stable: 2
  };
  return (rank[left.status] ?? 99) - (rank[right.status] ?? 99);
}

init();
