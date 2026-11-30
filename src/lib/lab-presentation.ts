export type LabPresentation = "default" | "good" | "compromise";
export const labPresentations = [
  { id: "default", label: "Default", description: "Bad, but shiny" },
  { id: "good", label: "Good", description: "Plain, clear operating context" },
  {
    id: "compromise",
    label: "Compromise",
    description: "Shiny, with context and clear values",
  },
] as const;
export const labExamples = [
  {
    id: "overview",
    label: "Overview",
    level: 1,
    title: "Find the affected building",
    context: "Campus services / operator overview",
    notes: {
      default:
        "The buildings look impressive, but isolated temperatures do not tell you which service is off target or whether a shared utility is involved.",
      good: "The overview brings deviations, trends, priority conditions and the utility-to-building relationship together. Normal areas stay quiet.",
      compromise:
        "The site model stays. Clear temperature/target pairs, condition text, quality and utility labels supply the operating context around it.",
    },
  },
  {
    id: "ahu",
    label: "AHU",
    level: 2,
    title: "See whether the AHU is delivering",
    context: "AHU-01 / West building / Floors 1–2",
    notes: {
      default:
        "A rotating fan follows its command. The equipment artwork does not establish run proof, airflow, temperature direction or successful cooling.",
      good: "The air path, target, history, fan proof and valve feedback support a quick check of the service. Select the coil or a sensor to jump to its example below.",
      compromise:
        "The 3D cutaway remains, with command/proof comparisons, targets, quality, trends and text explanations placed around the equipment. Assess the extra space and attention it uses.",
    },
  },
  {
    id: "coil",
    label: "Coil",
    level: 3,
    title: "Diagnose the cooling response",
    context: "CC-01 / valve travel and coil water",
    notes: {
      default:
        "The bright coil and valve command suggest cooling, but neither the command nor a blue pipe proves valve travel or measured water flow.",
      good: "Command, independent position feedback and entering/leaving water temperatures separate a travel problem from warm water arriving at the coil. Quality and travel allowance govern the comparison.",
      compromise:
        "The equipment keeps depth and shine, but position feedback, water temperatures, quality and a written fault indication stay next to the component they describe.",
    },
  },
  {
    id: "point",
    label: "Point details",
    level: 4,
    title: "Check that the observation is trustworthy",
    context: "AHU-01 / independent point diagnostics",
    notes: {
      default:
        "A polished gauge gives a precise-looking number with little explanation of its source, age or quality. Precision alone does not make it a current observation.",
      good: "The point name, signal source, engineering range, quality and sample age make the value interpretable. Retained feedback is not treated as current proof.",
      compromise:
        "The gauge stays, alongside full labels, signal identity, quality, age and text explaining the observation. The visual effect supplies no additional measurement.",
    },
  },
  {
    id: "actions",
    label: "Actions",
    level: 2,
    title: "Make a deliberate operating change",
    context: "SAT-01 / target entry and controller feedback",
    notes: {
      default:
        "A large, glossy command readout draws attention away from the measured response. Opening its controller reveals the information needed to review a change.",
      good: "Keep measured temperature, accepted target and write state separate. Review and confirm the request; acknowledgement does not establish a physical response.",
      compromise:
        "The controller uses a brighter visual treatment while preserving explicit labels, units, validation, confirmation and write feedback. Decoration must not hide a pending or rejected write.",
    },
  },
] as const;
