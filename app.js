const dashboardData = {
  reportingDate: "April 2026",
  programmeName: "Strategic Misrepresentation Assurance",
  programmePhase: "APM Governance Interest Network synthesis",
  nextMilestone: "Bias challenge and decision-quality review",
  directorPrompt:
    "Where is the story cleaner than the evidence, who feels unable to challenge it, and what will restore truth into governance before commitment?",
  principles: [
    "Anonymous",
    "Transparent",
    "Little and often",
    "Inclusive",
    "Non-intrusive",
    "Action-oriented",
    "Evidence-based"
  ],
  packages: [
    {
      area: "Business case and approvals",
      status: "critical",
      governance: ["project", "board", "sponsor"],
      signalTypes: ["controls", "hcd", "stakeholder"],
      controlsStatus: "green",
      hcdStatus: "red",
      congruence: "hidden-risk",
      meaning:
        "The approval story is coherent, but reference evidence, contrary assumptions and challenge records are thinner than the confidence language implies.",
      directorAction:
        "Pause the advocacy rhythm and run an assumptions hearing with named evidence owners, independent challenge and a visible record of unresolved uncertainty.",
      metrics: {
        evidenceIntegrity: { current: 58, previous: 64 },
        challengeSafety: { current: 52, previous: 57 },
        referenceClassFit: { current: 46, previous: 49 },
        decisionHygiene: { current: 54, previous: 58 },
        misrepresentationRisk: { current: 76, previous: 68 },
        actionReadiness: { current: 61, previous: 65 }
      }
    },
    {
      area: "Forecasting and benefits",
      status: "critical",
      governance: ["project", "board", "sponsor"],
      signalTypes: ["controls", "hcd"],
      controlsStatus: "amber",
      hcdStatus: "red",
      congruence: "urgent-intervention",
      meaning:
        "Cost, duration and benefits forecasts are being defended through best-case logic while downside ranges and historical comparators remain underused.",
      directorAction:
        "Rebuild the forecast around reference class ranges, explicit optimism bias adjustment and a separate team to test benefit assumptions.",
      metrics: {
        evidenceIntegrity: { current: 55, previous: 59 },
        challengeSafety: { current: 50, previous: 52 },
        referenceClassFit: { current: 41, previous: 44 },
        decisionHygiene: { current: 49, previous: 53 },
        misrepresentationRisk: { current: 82, previous: 75 },
        actionReadiness: { current: 57, previous: 60 }
      }
    },
    {
      area: "Governance culture",
      status: "critical",
      governance: ["project", "board", "sponsor"],
      signalTypes: ["hcd", "stakeholder"],
      controlsStatus: "amber",
      hcdStatus: "red",
      congruence: "hidden-risk",
      meaning:
        "People describe open governance in principle, but dissent is becoming quieter when senior expectations are already visible.",
      directorAction:
        "Protect challenge by collecting independent views before group discussion and publishing the questions that changed the decision.",
      metrics: {
        evidenceIntegrity: { current: 62, previous: 63 },
        challengeSafety: { current: 48, previous: 55 },
        referenceClassFit: { current: 54, previous: 55 },
        decisionHygiene: { current: 51, previous: 56 },
        misrepresentationRisk: { current: 79, previous: 69 },
        actionReadiness: { current: 60, previous: 66 }
      }
    },
    {
      area: "Delivery reporting and PMO",
      status: "watch",
      governance: ["project", "board"],
      signalTypes: ["controls", "hcd"],
      controlsStatus: "green",
      hcdStatus: "amber",
      congruence: "hidden-risk",
      meaning:
        "RAG status is tidy, but late issue escalation, premature risk downgrades and re-baselining language suggest reporting pressure is shaping the facts.",
      directorAction:
        "Connect status reports to forecast accuracy trends, risk ageing and anonymous confidence checks so the PMO can expose drift without blame.",
      metrics: {
        evidenceIntegrity: { current: 66, previous: 67 },
        challengeSafety: { current: 59, previous: 61 },
        referenceClassFit: { current: 58, previous: 56 },
        decisionHygiene: { current: 60, previous: 59 },
        misrepresentationRisk: { current: 66, previous: 63 },
        actionReadiness: { current: 68, previous: 66 }
      }
    },
    {
      area: "Commercial and supply chain",
      status: "watch",
      governance: ["project", "board", "sponsor"],
      signalTypes: ["controls", "stakeholder", "hcd"],
      controlsStatus: "amber",
      hcdStatus: "amber",
      congruence: "mixed-picture",
      meaning:
        "Commercial positioning and relationship protection are making some commitments sound firmer than delivery partners privately believe.",
      directorAction:
        "Use supplier confidence data, payment certainty checks and independent schedule evidence before accepting highly polished partner commitments.",
      metrics: {
        evidenceIntegrity: { current: 64, previous: 61 },
        challengeSafety: { current: 60, previous: 58 },
        referenceClassFit: { current: 57, previous: 54 },
        decisionHygiene: { current: 63, previous: 61 },
        misrepresentationRisk: { current: 61, previous: 64 },
        actionReadiness: { current: 69, previous: 65 }
      }
    },
    {
      area: "Stakeholder narrative",
      status: "critical",
      governance: ["board", "sponsor"],
      signalTypes: ["stakeholder", "hcd", "controls"],
      controlsStatus: "green",
      hcdStatus: "red",
      congruence: "hidden-risk",
      meaning:
        "Public and sponsor-facing language is ahead of the evidence base, creating a risk that advocacy becomes a constraint on honest delivery choices.",
      directorAction:
        "Separate advocacy from assurance: show confidence ranges, unresolved assumptions and stakeholder impacts in plain language before external commitments harden.",
      metrics: {
        evidenceIntegrity: { current: 56, previous: 63 },
        challengeSafety: { current: 53, previous: 58 },
        referenceClassFit: { current: 50, previous: 52 },
        decisionHygiene: { current: 55, previous: 57 },
        misrepresentationRisk: { current: 78, previous: 67 },
        actionReadiness: { current: 59, previous: 64 }
      }
    },
    {
      area: "AI and data assurance",
      status: "stable",
      governance: ["project", "board"],
      signalTypes: ["controls", "hcd"],
      controlsStatus: "amber",
      hcdStatus: "green",
      congruence: "recovery-potential",
      meaning:
        "AI and analytics are starting to strengthen challenge, but model outputs still need human scrutiny, provenance and decision logs.",
      directorAction:
        "Keep AI as a thought partner and anomaly detector, with human ownership of assumptions, prompts, evidence limits and final judgement.",
      metrics: {
        evidenceIntegrity: { current: 72, previous: 66 },
        challengeSafety: { current: 70, previous: 65 },
        referenceClassFit: { current: 69, previous: 61 },
        decisionHygiene: { current: 71, previous: 64 },
        misrepresentationRisk: { current: 48, previous: 57 },
        actionReadiness: { current: 76, previous: 70 }
      }
    }
  ],
  variation: [
    {
      measure: "Confidence in the approved case",
      average: 66,
      spread: 31,
      interpretation: "Polarised",
      note:
        "Senior confidence is materially higher than delivery and assurance confidence, which is a classic place for over-advocacy to hide.",
      status: "critical",
      signalTypes: ["hcd", "stakeholder"],
      governance: ["project", "board", "sponsor"]
    },
    {
      measure: "Evidence quality behind key assumptions",
      average: 59,
      spread: 24,
      interpretation: "Fragmented",
      note:
        "Some assumptions have named evidence and history; others rest on expert confidence and selective comparators.",
      status: "critical",
      signalTypes: ["controls"],
      governance: ["project", "board"]
    },
    {
      measure: "Psychological safety to challenge",
      average: 56,
      spread: 28,
      interpretation: "Uneven",
      note:
        "People can challenge technical details more safely than the strategic story, especially once sponsor preference is known.",
      status: "critical",
      signalTypes: ["hcd"],
      governance: ["project", "board", "sponsor"]
    },
    {
      measure: "Reference class discipline",
      average: 54,
      spread: 22,
      interpretation: "Mixed",
      note:
        "Outside-view evidence is used in pockets, but not yet consistently enough to counter uniqueness bias or best-case planning.",
      status: "watch",
      signalTypes: ["controls"],
      governance: ["project", "board"]
    },
    {
      measure: "Forecast accountability",
      average: 62,
      spread: 19,
      interpretation: "Mixed",
      note:
        "Track records are discussed informally but are not yet visible enough to change forecasting behaviour.",
      status: "watch",
      signalTypes: ["controls", "hcd"],
      governance: ["board", "sponsor"]
    },
    {
      measure: "Decision hygiene consistency",
      average: 58,
      spread: 26,
      interpretation: "Fragmented",
      note:
        "Some decisions use independent pre-reads and criteria; others still anchor around the most senior voice in the room.",
      status: "critical",
      signalTypes: ["hcd", "controls"],
      governance: ["project", "board", "sponsor"]
    }
  ],
  governance: {
    summary: {
      all:
        "The greatest gap is between delivery-level nervousness and board-level confidence. The issue is not bad intent; it is that advocacy, incentives and weak challenge are beginning to shape what counts as evidence.",
      project:
        "Delivery teams see more uncertainty, weaker assumption evidence and less safety to challenge than the formal narrative currently records.",
      board:
        "The board view is more confident than the evidence trail supports, particularly around benefits, forecast ranges and stakeholder readiness.",
      sponsor:
        "Sponsor confidence remains high. The next governance task is to make confidence conditional on transparent assumptions, not polished assurance language."
    },
    measures: [
      {
        measure: "Confidence in approval narrative",
        project: 55,
        board: 82,
        sponsor: 86,
        status: "critical",
        interpretation:
          "Confidence climbs with distance from delivery reality, increasing the risk that a crafted narrative becomes self-reinforcing.",
        signalTypes: ["hcd", "stakeholder"],
        governance: ["project", "board", "sponsor"]
      },
      {
        measure: "Evidence confidence",
        project: 58,
        board: 72,
        sponsor: 77,
        status: "watch",
        interpretation:
          "Evidence is trusted more strongly at senior levels than by the teams closest to unresolved assumptions.",
        signalTypes: ["controls"],
        governance: ["project", "board", "sponsor"]
      },
      {
        measure: "Comfort challenging sponsor preference",
        project: 47,
        board: 61,
        sponsor: 74,
        status: "critical",
        interpretation:
          "The people most likely to see the practical flaw feel least able to test the preferred answer openly.",
        signalTypes: ["hcd"],
        governance: ["project", "board", "sponsor"]
      },
      {
        measure: "Perceived optimism bias exposure",
        project: 80,
        board: 63,
        sponsor: 56,
        status: "critical",
        interpretation:
          "Delivery teams perceive stronger optimism bias than senior governance currently acknowledges.",
        signalTypes: ["hcd", "controls"],
        governance: ["project", "board", "sponsor"]
      },
      {
        measure: "Decision criteria clarity",
        project: 62,
        board: 75,
        sponsor: 79,
        status: "watch",
        interpretation:
          "Criteria exist, but teams are less convinced they are applied consistently when approval pressure rises.",
        signalTypes: ["controls", "hcd"],
        governance: ["project", "board", "sponsor"]
      }
    ]
  },
  interventions: [
    {
      title: "Run an assumptions hearing before the next approval gate",
      area: "Business case and approvals",
      status: "critical",
      progress: "Schedule requested",
      trigger:
        "The approved story is clearer than the evidence trail for uncertainty, comparators and dissenting views.",
      interpretation:
        "This is a hidden-risk pattern: the case may be defensible, but the governance system cannot yet see where it is fragile.",
      action:
        "Bring assumption owners, assurance, delivery and sponsor representatives into a structured review of evidence, unknowns and confidence ranges.",
      expectedEffect:
        "Improve evidence integrity, lower misrepresentation risk and create a record that makes later re-baselining harder to normalise.",
      owner: "SRO and PMO Assurance Lead",
      due: "24 Apr",
      linkedMeasures: [
        "Evidence Integrity",
        "Misrepresentation Risk",
        "Reference Class Fit"
      ],
      governance: ["board", "sponsor"],
      signalTypes: ["controls", "hcd", "stakeholder"]
    },
    {
      title: "Separate forecasting from approval advocacy",
      area: "Forecasting and benefits",
      status: "critical",
      progress: "Independent review brief drafted",
      trigger:
        "Forecasts are leaning on best-case narratives while downside ranges and historic comparators are not yet driving the conversation.",
      interpretation:
        "The people who benefit from approval should not be the only people producing the numbers that justify approval.",
      action:
        "Create an independent forecast cell to test cost, duration and benefits against reference classes and named evidence sources.",
      expectedEffect:
        "Reduce optimism bias, make forecast accountability visible and give decision-makers a clearer outside view.",
      owner: "Commercial Director",
      due: "01 May",
      linkedMeasures: [
        "Reference Class Fit",
        "Forecast Accountability",
        "Decision Hygiene"
      ],
      governance: ["project", "board", "sponsor"],
      signalTypes: ["controls"]
    },
    {
      title: "Introduce independent views before group discussion",
      area: "Governance culture",
      status: "critical",
      progress: "Trial agreed for next board pack",
      trigger:
        "Fast consensus appears in rooms where the preferred direction is already known.",
      interpretation:
        "Herding and anchoring can make a group sound aligned before it has actually tested the decision.",
      action:
        "Collect anonymous pre-reads, risk ratings and challenge questions before the meeting, then compare them with the final decision record.",
      expectedEffect:
        "Increase challenge safety, expose suppressed dissent and improve the quality of decision records.",
      owner: "Governance Manager",
      due: "26 Apr",
      linkedMeasures: [
        "Challenge Safety",
        "Decision Hygiene",
        "Psychological Safety to Challenge"
      ],
      governance: ["project", "board"],
      signalTypes: ["hcd"]
    },
    {
      title: "Connect PMO status to forecast accuracy over time",
      area: "Delivery reporting and PMO",
      status: "watch",
      progress: "Data model in build",
      trigger:
        "Re-baselining and risk downgrades are visible, but root-cause learning and forecast track records are not yet easy to inspect.",
      interpretation:
        "Status reporting becomes safer when the PMO can show patterns without making one person carry the blame.",
      action:
        "Track original forecast, current forecast, actuals, reason codes and confidence sentiment at every key gate.",
      expectedEffect:
        "Make repeated optimism visible, support reference class forecasting and reduce late-stage surprises.",
      owner: "PMO Director",
      due: "03 May",
      linkedMeasures: [
        "Evidence Integrity",
        "Forecast Accountability",
        "Action Readiness"
      ],
      governance: ["project", "board"],
      signalTypes: ["controls", "hcd"]
    },
    {
      title: "Use AI as a challenge partner with human ownership",
      area: "AI and data assurance",
      status: "stable",
      progress: "Prompt protocol active",
      trigger:
        "AI tools are helping identify assumptions and options, but outputs need traceability and human judgement.",
      interpretation:
        "Automation can either expose bias or amplify it. The difference is provenance, challenge and accountable use.",
      action:
        "Use AI to generate challenge questions, noise checks and alternative scenarios, then log prompts, evidence limits and human decisions.",
      expectedEffect:
        "Improve decision hygiene without outsourcing accountability for judgement.",
      owner: "Digital Assurance Lead",
      due: "Rolling",
      linkedMeasures: [
        "Decision Hygiene",
        "Evidence Integrity",
        "Action Readiness"
      ],
      governance: ["project", "board"],
      signalTypes: ["controls", "hcd"]
    }
  ],
  weakSignals: [
    {
      title: "A proposal is becoming easier to sell than to evidence",
      area: "Business case and approvals",
      status: "critical",
      signal:
        "Language is becoming more confident while the unresolved-assumption log is not shrinking.",
      why:
        "Strategic misrepresentation often begins when advocacy becomes the default mode and uncertainty is made socially inconvenient.",
      nextProbe:
        "Ask which assumption would most damage the case if it failed, and who has independently tested it.",
      governance: ["board", "sponsor"],
      signalTypes: ["controls", "hcd"]
    },
    {
      title: "Best-case ranges are crowding out the outside view",
      area: "Forecasting and benefits",
      status: "critical",
      signal:
        "Forecast conversations focus on how the current plan can work, with limited comparison to similar past projects.",
      why:
        "Optimism bias and uniqueness bias are strongest when teams believe their project is too special for reference evidence.",
      nextProbe:
        "Show the reference class spread before discussing the preferred forecast.",
      governance: ["project", "board", "sponsor"],
      signalTypes: ["controls"]
    },
    {
      title: "No one is nervous in a decision that should carry uncertainty",
      area: "Governance culture",
      status: "critical",
      signal:
        "Consensus is quick, challenge is polite and the decision record contains few alternative views.",
      why:
        "Comfort can be a warning sign when the project is complex, political or under time pressure.",
      nextProbe:
        "Collect anonymous concerns and compare them with what was spoken aloud in the room.",
      governance: ["project", "board"],
      signalTypes: ["hcd"]
    },
    {
      title: "Risks are closing faster than evidence is improving",
      area: "Delivery reporting and PMO",
      status: "watch",
      signal:
        "Risk registers show downward movement, but issue age, forecast drift or field confidence do not move in the same direction.",
      why:
        "Premature risk downgrades can create false comfort and delay intervention until the issue is harder to recover.",
      nextProbe:
        "Sample closed risks and require evidence of the control, owner and observed effect.",
      governance: ["project", "board"],
      signalTypes: ["controls", "hcd"]
    },
    {
      title: "External commitments are beginning to constrain delivery truth",
      area: "Stakeholder narrative",
      status: "watch",
      signal:
        "Public or sponsor-facing dates sound fixed before integration uncertainty has been properly tested.",
      why:
        "A polished external promise can become a behavioural constraint that discourages honest reporting.",
      nextProbe:
        "Ask what evidence would justify changing the public commitment before it becomes irreversible.",
      governance: ["board", "sponsor"],
      signalTypes: ["stakeholder", "controls"]
    }
  ],
  stakeholders: [
    {
      group: "Sponsor / client",
      score: 78,
      previous: 82,
      status: "watch",
      issueType: "Confidence",
      narrative:
        "Confidence remains high, but it is beginning to depend on narrative coherence rather than visible assumption testing.",
      areas: ["Business case and approvals", "Forecasting and benefits", "Stakeholder narrative"],
      governance: ["board", "sponsor"],
      signalTypes: ["stakeholder"]
    },
    {
      group: "Main board / investment committee",
      score: 71,
      previous: 74,
      status: "watch",
      issueType: "Decision quality",
      narrative:
        "The board wants sharper evidence of downside ranges, independent challenge and how dissent changed the recommendation.",
      areas: ["Business case and approvals", "Forecasting and benefits", "Governance culture"],
      governance: ["board"],
      signalTypes: ["stakeholder", "controls"]
    },
    {
      group: "Delivery leaders",
      score: 55,
      previous: 61,
      status: "critical",
      issueType: "Challenge safety",
      narrative:
        "Delivery leaders are closer to unresolved complexity and less confident that the formal story is ready for commitment.",
      areas: ["Governance culture", "Delivery reporting and PMO", "Forecasting and benefits"],
      governance: ["project", "board"],
      signalTypes: ["hcd"]
    },
    {
      group: "PMO and assurance",
      score: 64,
      previous: 62,
      status: "watch",
      issueType: "Evidence quality",
      narrative:
        "Assurance is improving the evidence trail but still needs authority to challenge weak assumptions before papers are effectively settled.",
      areas: ["Delivery reporting and PMO", "Business case and approvals", "AI and data assurance"],
      governance: ["project", "board"],
      signalTypes: ["controls", "hcd"]
    },
    {
      group: "Commercial partners",
      score: 60,
      previous: 58,
      status: "watch",
      issueType: "Commitment realism",
      narrative:
        "Partners are signalling that some delivery commitments are commercially attractive but operationally fragile.",
      areas: ["Commercial and supply chain", "Forecasting and benefits"],
      governance: ["project", "board", "sponsor"],
      signalTypes: ["stakeholder", "hcd"]
    }
  ],
  workforce: [
    {
      title: "Psychological safety to challenge",
      score: 56,
      previous: 62,
      status: "critical",
      detail:
        "People can challenge details, but challenge becomes harder when it tests the strategic direction or sponsor preference.",
      areas: ["Governance culture", "Business case and approvals"],
      governance: ["project", "board", "sponsor"],
      signalTypes: ["hcd"]
    },
    {
      title: "Evidence integrity",
      score: 60,
      previous: 63,
      status: "watch",
      detail:
        "The evidence base is improving in some domains but remains uneven around benefits, comparators and confidence ranges.",
      areas: ["Business case and approvals", "Forecasting and benefits", "Delivery reporting and PMO"],
      governance: ["project", "board"],
      signalTypes: ["controls"]
    },
    {
      title: "Groupthink exposure",
      score: 72,
      previous: 65,
      status: "critical",
      inverse: true,
      detail:
        "Fast alignment, senior anchoring and politeness are increasing the risk that weak signals are edited out of the room.",
      areas: ["Governance culture", "Stakeholder narrative"],
      governance: ["board", "sponsor"],
      signalTypes: ["hcd", "stakeholder"]
    },
    {
      title: "Reference class confidence",
      score: 54,
      previous: 52,
      status: "watch",
      detail:
        "Teams are starting to use outside-view evidence, but it is not yet a mandatory part of every major estimate or benefit claim.",
      areas: ["Forecasting and benefits", "AI and data assurance"],
      governance: ["project", "board"],
      signalTypes: ["controls"]
    },
    {
      title: "Decision hygiene",
      score: 58,
      previous: 60,
      status: "watch",
      detail:
        "Decision criteria exist, but independent pre-judgement, noise checks and assumption records are inconsistently applied.",
      areas: ["Business case and approvals", "Governance culture", "AI and data assurance"],
      governance: ["project", "board", "sponsor"],
      signalTypes: ["hcd", "controls"]
    },
    {
      title: "Misrepresentation pressure",
      score: 74,
      previous: 66,
      status: "critical",
      inverse: true,
      detail:
        "Approval pressure, reputational concern and commercial incentives are increasing the temptation to over-simplify uncertainty.",
      areas: ["Business case and approvals", "Commercial and supply chain", "Stakeholder narrative"],
      governance: ["project", "board", "sponsor"],
      signalTypes: ["hcd", "stakeholder"]
    },
    {
      title: "Anonymous signal quality",
      score: 67,
      previous: 59,
      status: "stable",
      detail:
        "Small, anonymous feedback loops are surfacing more useful concerns before formal governance papers are finalised.",
      areas: ["Governance culture", "Delivery reporting and PMO"],
      governance: ["project", "board"],
      signalTypes: ["hcd"]
    },
    {
      title: "Action follow-through",
      score: 63,
      previous: 65,
      status: "watch",
      detail:
        "Challenge is only trusted when people can see that it changes decisions, owners or evidence requirements.",
      areas: ["Governance culture", "Delivery reporting and PMO", "Forecasting and benefits"],
      governance: ["project", "board"],
      signalTypes: ["hcd", "controls"]
    }
  ],
  insights: {
    summary:
      "Repeated language this period is less about technical capability and more about whether the organisation is still allowed to be honest before commitment.",
    concerns: [
      {
        label: "story ahead of evidence",
        status: "critical",
        areas: ["Business case and approvals", "Stakeholder narrative"],
        governance: ["board", "sponsor"],
        signalTypes: ["stakeholder", "controls"]
      },
      {
        label: "best-case planning",
        status: "critical",
        areas: ["Forecasting and benefits"],
        governance: ["project", "board", "sponsor"],
        signalTypes: ["controls"]
      },
      {
        label: "quiet dissent",
        status: "critical",
        areas: ["Governance culture"],
        governance: ["project", "board"],
        signalTypes: ["hcd"]
      },
      {
        label: "premature risk downgrades",
        status: "watch",
        areas: ["Delivery reporting and PMO"],
        governance: ["project", "board"],
        signalTypes: ["controls"]
      },
      {
        label: "commercially polished commitments",
        status: "watch",
        areas: ["Commercial and supply chain"],
        governance: ["project", "board", "sponsor"],
        signalTypes: ["stakeholder", "hcd"]
      }
    ],
    suggestions: [
      {
        label: "sanity-check before selling upward",
        status: "stable",
        areas: ["Business case and approvals"],
        governance: ["project", "board"],
        signalTypes: ["hcd"]
      },
      {
        label: "show the outside view first",
        status: "critical",
        areas: ["Forecasting and benefits"],
        governance: ["project", "board", "sponsor"],
        signalTypes: ["controls"]
      },
      {
        label: "collect challenge before discussion",
        status: "critical",
        areas: ["Governance culture"],
        governance: ["project", "board"],
        signalTypes: ["hcd"]
      },
      {
        label: "name the evidence owner",
        status: "watch",
        areas: ["Business case and approvals", "Delivery reporting and PMO"],
        governance: ["project", "board"],
        signalTypes: ["controls"]
      }
    ],
    quotes: [
      {
        title: "The decision is becoming easier than the evidence",
        quote:
          "We can explain the case cleanly, but the harder question is whether we can still explain the uncertainty honestly.",
        source: "Assurance reviewer",
        area: "Business case and approvals",
        status: "critical",
        governance: ["project", "board"],
        signalTypes: ["controls", "hcd"]
      },
      {
        title: "Challenge is being edited before the meeting",
        quote:
          "People are not silent because they agree. They are silent because they know where the answer is supposed to land.",
        source: "Delivery director",
        area: "Governance culture",
        status: "critical",
        governance: ["project", "board"],
        signalTypes: ["hcd"]
      },
      {
        title: "The outside view changes the conversation",
        quote:
          "Once the reference class is visible, the preferred forecast has to earn its confidence instead of inheriting it.",
        source: "PMO analytics lead",
        area: "Forecasting and benefits",
        status: "watch",
        governance: ["project", "board"],
        signalTypes: ["controls"]
      }
    ]
  },
  controls: [
    {
      title: "Assumptions without named evidence owner",
      value: "14",
      previous: "9",
      status: "critical",
      areas: ["Business case and approvals", "Forecasting and benefits"],
      governance: ["project", "board"],
      signalTypes: ["controls"],
      consequence:
        "The case can still move through governance, but accountability for the weakest assumptions is not yet clear enough."
    },
    {
      title: "Forecasts outside reference class P50",
      value: "5 of 7",
      previous: "4 of 7",
      status: "critical",
      areas: ["Forecasting and benefits"],
      governance: ["project", "board", "sponsor"],
      signalTypes: ["controls"],
      consequence:
        "The preferred plan is more optimistic than comparable history, so decision-makers need explicit justification for the difference."
    },
    {
      title: "Risks downgraded without effect evidence",
      value: "11",
      previous: "8",
      status: "watch",
      areas: ["Delivery reporting and PMO"],
      governance: ["project", "board"],
      signalTypes: ["controls"],
      consequence:
        "Risk movement is outpacing proof that controls have changed the underlying exposure."
    },
    {
      title: "Anonymous challenge participation",
      value: "68%",
      previous: "51%",
      status: "stable",
      areas: ["Governance culture", "Delivery reporting and PMO"],
      governance: ["project", "board"],
      signalTypes: ["hcd"],
      consequence:
        "More people are using the safe channel, which gives governance earlier access to concerns that may not surface in the room."
    },
    {
      title: "Decision records with alternatives considered",
      value: "42%",
      previous: "47%",
      status: "watch",
      areas: ["Governance culture", "Business case and approvals"],
      governance: ["project", "board", "sponsor"],
      signalTypes: ["controls", "hcd"],
      consequence:
        "Too many decision records still show the chosen path without enough evidence of what was rejected and why."
    },
    {
      title: "External commitments before assurance close",
      value: "3",
      previous: "1",
      status: "critical",
      areas: ["Stakeholder narrative"],
      governance: ["board", "sponsor"],
      signalTypes: ["stakeholder", "controls"],
      consequence:
        "Commitments made ahead of assurance can become behavioural constraints that make later truth-telling harder."
    }
  ],
  trend: {
    periods: ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8"],
    series: [
      {
        key: "misrepresentationPressure",
        label: "Misrepresentation pressure",
        color: "#8d3d32",
        values: [48, 52, 55, 58, 63, 67, 71, 76]
      },
      {
        key: "challengeSafety",
        label: "Challenge safety",
        color: "#2b607a",
        values: [68, 66, 64, 62, 60, 58, 56, 54]
      },
      {
        key: "referenceClassUse",
        label: "Reference class use",
        color: "#2f6c4f",
        values: [34, 37, 39, 42, 46, 50, 55, 59]
      },
      {
        key: "evidenceIntegrity",
        label: "Evidence integrity",
        color: "#b06a1f",
        values: [64, 65, 64, 63, 62, 61, 60, 59]
      },
      {
        key: "actionReadiness",
        label: "Action readiness",
        color: "#3a4954",
        values: [57, 58, 59, 60, 61, 62, 63, 65]
      }
    ]
  }
};

const metricDefinitions = [
  {
    key: "evidenceIntegrity",
    label: "Evidence Integrity",
    accent: "amber",
    higherIsBetter: true,
    unit: "score",
    steadyThreshold: 0.8,
    detail: "Whether claims, assumptions and forecasts have named evidence, owners and visible limits."
  },
  {
    key: "challengeSafety",
    label: "Challenge Safety",
    accent: "blue",
    higherIsBetter: true,
    unit: "percent",
    steadyThreshold: 0.8,
    detail: "The extent to which people can test the preferred narrative without career, political or relational penalty."
  },
  {
    key: "referenceClassFit",
    label: "Reference Class Fit",
    accent: "green",
    higherIsBetter: true,
    unit: "percent",
    steadyThreshold: 0.8,
    detail: "How well estimates and benefits are anchored in comparable historic evidence, not uniqueness stories."
  },
  {
    key: "decisionHygiene",
    label: "Decision Hygiene",
    accent: "ink",
    higherIsBetter: true,
    unit: "score",
    steadyThreshold: 0.8,
    detail: "Use of independent pre-judgement, clear criteria, noise checks and assumption records."
  },
  {
    key: "misrepresentationRisk",
    label: "Misrepresentation Risk",
    accent: "red",
    higherIsBetter: false,
    unit: "risk",
    steadyThreshold: 0.8,
    detail: "Exposure to distorted reporting created by incentives, pressure, weak challenge or polished advocacy."
  },
  {
    key: "actionReadiness",
    label: "Action Readiness",
    accent: "green",
    higherIsBetter: true,
    unit: "percent",
    steadyThreshold: 0.8,
    detail: "Whether the governance system has owners, interventions and cadence to correct the distortion."
  }
];

const state = {
  area: "all",
  view: "all",
  governance: "all",
  signalType: "all"
};

const byId = (id) => document.getElementById(id);
const metricByKey = Object.fromEntries(metricDefinitions.map((item) => [item.key, item]));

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
  const domains = getSelectedPackages();
  const riskDefinition = metricByKey.misrepresentationRisk;
  const challengeDefinition = metricByKey.challengeSafety;
  const actionDefinition = metricByKey.actionReadiness;
  const hiddenRisks = domains.filter((item) => item.congruence === "hidden-risk");
  const highestRisk = [...domains].sort(
    (left, right) => right.metrics.misrepresentationRisk.current - left.metrics.misrepresentationRisk.current
  )[0];
  const lowestChallenge = [...domains].sort(
    (left, right) => left.metrics.challengeSafety.current - right.metrics.challengeSafety.current
  )[0];
  const governanceGap = getLargestGovernanceGap();
  const actionReadiness = getAggregateMetric("actionReadiness");
  const plural = hiddenRisks.length === 1 ? "domain is" : "domains are";

  byId("heroTitle").textContent =
    state.area === "all" ? "Truth in the room, early enough to act" : `${state.area} | bias-aware view`;
  byId("heroCopy").textContent =
    state.area === "all"
      ? `${hiddenRisks.length} ${plural} showing evidence/narrative incongruence. ${highestRisk.area} carries the highest misrepresentation risk at ${formatMetricValue(riskDefinition, highestRisk.metrics.misrepresentationRisk.current)}. Action readiness is ${formatMetricValue(actionDefinition, actionReadiness.current)}.`
      : `${state.area} is being read through evidence, challenge safety and stakeholder narrative together. Misrepresentation risk is ${formatMetricValue(riskDefinition, highestRisk.metrics.misrepresentationRisk.current)} and challenge safety is ${formatMetricValue(challengeDefinition, lowestChallenge.metrics.challengeSafety.current)}.`;

  byId("heroReadout").innerHTML = `
    <article class="hero-readout-card">
      <p class="micro-label">Highest distortion risk</p>
      <strong>${highestRisk.area}</strong>
      <p class="panel-foot">${highestRisk.meaning}</p>
    </article>
    <article class="hero-readout-card">
      <p class="micro-label">Lowest challenge safety</p>
      <strong>${lowestChallenge.area}</strong>
      <p class="panel-foot">Challenge safety is ${formatMetricValue(challengeDefinition, lowestChallenge.metrics.challengeSafety.current)}, which means weak signals may be edited before governance hears them.</p>
    </article>
    <article class="hero-readout-card">
      <p class="micro-label">Largest governance gap</p>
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
    container.innerHTML = emptyState("No evidence congruence rows match the current filters.");
    return;
  }

  container.innerHTML = rows
    .map((item) => {
      const congruenceTone = getCongruenceTone(item.congruence);

      return `
        <article class="congruence-row">
          <div>
            <h4 class="congruence-title">${item.area}</h4>
            <p class="meta-caption">${item.status === "critical" ? "Needs active challenge" : "Continue close monitoring"}</p>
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
            <span class="meta-caption">${item.status === "critical" ? "Challenge may be unsafe" : "Watch alignment"}</span>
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
    container.innerHTML = emptyState("No culture and challenge signals match the current filters.");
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
    container.innerHTML = emptyState("No evidence signals match the current filters.");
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
  if (definition.unit === "risk") {
    return `${rounded} risk`;
  }
  return `${rounded}`;
}

function formatMetricDelta(definition, delta) {
  const rounded = Math.round(delta);
  const prefix = rounded > 0 ? "+" : "";
  if (definition.unit === "percent" || definition.unit === "risk") {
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
    green: "Strong",
    amber: "Partial",
    red: "Weak"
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
    green: "Safe challenge",
    amber: "Constrained",
    red: "Suppressed"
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
