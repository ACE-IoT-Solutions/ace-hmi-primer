export const glossary = [
  [
    "HMI",
    "Human-machine interface (HMI): the hardware and software through which users monitor and interact with a process control system.",
    "3.1.21",
  ],
  [
    "Situation awareness",
    "Understanding the actual process condition, its meaning, and how it may develop.",
    "3.1.36; 5.1.4",
  ],
  [
    "Task analysis",
    "A structured investigation of what users do and what information and actions those tasks require.",
    "3.1.40; 4.3.3",
  ],
  [
    "Primary user",
    "A user directly responsible for operating the equipment through the HMI.",
    "3.1.26; 4.3.3",
  ],
  [
    "Secondary user",
    "A user supporting operation, such as maintenance, engineering, or management.",
    "4.3.3",
  ],
  [
    "HMI philosophy",
    "The strategic principles and conceptual basis governing HMI design and management.",
    "4.2.1",
  ],
  [
    "Style guide",
    "Facility or company rules and examples that turn the philosophy into design and implementation guidance.",
    "4.2.2",
  ],
  [
    "Toolkit",
    "Reusable display elements, templates, symbols, and faceplates that implement the style guide.",
    "4.2.3",
  ],
  [
    "Salience",
    "The degree to which an element attracts attention relative to other information.",
    "3.1.32",
  ],
  [
    "Redundant coding",
    "Communicating a condition through more than one visual cue, such as text plus color.",
    "5.2.1.2",
  ],
  [
    "Display hierarchy",
    "Organization of information from a broad operational overview to focused detail and diagnostics.",
    "6.3",
  ],
  [
    "Level 1",
    "Broad overview of an operator’s span of responsibility and key process conditions.",
    "6.3.1",
  ],
  [
    "Level 2",
    "Task-based process operating display used for routine monitoring and changes.",
    "6.3.2",
  ],
  [
    "Level 3",
    "System or subsystem detail supporting non-routine tasks and diagnosis.",
    "6.3.3",
  ],
  [
    "Level 4",
    "Focused diagnostic information, help, procedures, and point or interlock details.",
    "6.3.4",
  ],
  [
    "Faceplate",
    "A compact interface for an equipment item or control function, often shown as a popup.",
    "3.1.17; 7.2.1.6",
  ],
  [
    "Trend",
    "A presentation of real-time or historical values over time.",
    "3.1.42; 6.2",
  ],
  [
    "Call-up time",
    "Time from a display request until its elements have refreshed.",
    "8.3.1",
  ],
  [
    "Display refresh",
    "Ongoing updating of display information after the display has opened.",
    "8.3.2",
  ],
  [
    "Write time",
    "Time from initiating a change until the controller receives it.",
    "8.3.3",
  ],
  [
    "Write refresh time",
    "Time from an HMI action until feedback about the action is displayed.",
    "8.3.4",
  ],
  [
    "Verification",
    "Objective evidence that an activity’s outputs meet its defined objectives and requirements.",
    "3.1.45",
  ],
  [
    "Validation",
    "Evidence that the installed HMI meets applicable requirements and specifications, supported by lifecycle work.",
    "3.1.44; 4.6.3",
  ],
  [
    "Management of Change",
    "Management of Change (MOC): a controlled process for assessing, authorizing, implementing, and documenting changes and their effects.",
    "4.6.1",
  ],
  [
    "Stale data",
    "A retained observation that is no longer known to represent the current process state. An applied term in this primer.",
    "ACE practice; related to 5.1.4",
  ],
  [
    "Command and proof",
    "Requested equipment action and separately observed status. A request alone does not establish the physical response.",
    "ACE practice; related to 8.3.4",
  ],
  [
    "Alarm",
    "An abnormal equipment or process condition requiring an operator response, indicated audibly or visually.",
    "3.1.1",
  ],
  [
    "Alert",
    "An indication requiring awareness, kept separate from alarms because it does not meet the alarm criteria.",
    "3.1.2",
  ],
  [
    "Display style",
    "The form used to present information on a display or a region of it.",
    "3.1.15; 6.2",
  ],
  [
    "Dashboard",
    "A display that brings selected indicators together to support a defined monitoring task.",
    "3.1.13",
  ],
  [
    "Drill-down",
    "Navigation from a broad view to more focused information.",
    "3.1.16",
  ],
  [
    "Yoking",
    "Opening a related combination of displays or contents through one navigation action.",
    "3.1.46; 7.2.2",
  ],
  [
    "Popup",
    "A secondary display shown over part of another display, often for intermittent detail or interaction.",
    "3.1.29",
  ],
  [
    "Graphic element",
    "A constituent visual item from which a display or symbol is built.",
    "3.1.18",
  ],
  [
    "Graphic symbol",
    "A visual representation with an assigned equipment, process or functional meaning.",
    "3.1.19",
  ],
  [
    "Console",
    "An operator workspace comprising one or more stations and supporting arrangements.",
    "3.1.9",
  ],
  [
    "Station",
    "A user interface location comprising monitor(s), software, input devices and related outputs.",
    "3.1.37",
  ],
  ["Screen", "The image-showing portion of a single monitor.", "3.1.33"],
  [
    "Platform",
    "The hardware and software foundation supporting the HMI application.",
    "3.1.27",
  ],
  [
    "Script",
    "Code that performs tasks within or in support of the HMI platform.",
    "3.1.34",
  ],
  [
    "Usability",
    "How effectively, efficiently and satisfactorily specified users achieve goals in their context.",
    "3.1.43",
  ],
  [
    "Commissioning",
    "Final testing, field checks and documentation with process-data connections to confirm requirements.",
    "3.1.8; 4.4.5",
  ],
  [
    "Aspect ratio",
    "The ratio of horizontal to vertical screen dimensions in pixels; changing it can distort a display.",
    "3.1.3",
  ],
  [
    "Override / forced value",
    "An applied state in which an explicit manual or higher-priority value holds a point instead of its normal automatic demand.",
    "ACE practice; 9.1.1(c, k)",
  ],
  [
    "ANSI",
    "American National Standards Institute. In ANSI/ISA-101.01-2015, ANSI identifies the American national standards context; it is not a clause number.",
    "Reading aid · organization name",
  ],
  [
    "ISA",
    "International Society of Automation, the organization publishing the ISA-101 standards series. ISA-101 is a series identifier; ANSI/ISA-101.01-2015 identifies the edition used in this primer.",
    "Reading aid · organization and document identifier",
  ],
  [
    "Standard and clause references",
    "ANSI/ISA-101.01-2015 names the complete standard and its 2015 edition. A clause is a numbered section within that document. The symbol § means section: § 4.2.3 points to clause 4.2.3, not another standard. A reference tells you where to look; a clause may contain requirements, recommendations or definitions, so its number alone does not establish mandatory wording.",
    "Reading aid · references throughout this primer",
  ],
  [
    "AHU",
    "Air-handling unit (AHU): building equipment that conditions and delivers air. AHU-01 is an example equipment identifier in the lab.",
    "ACE building terminology",
  ],
  [
    "HVAC",
    "Heating, ventilation, and air conditioning (HVAC): the building systems that provide these services.",
    "ACE building terminology",
  ],
  [
    "BAS",
    "Building automation system (BAS): a system for monitoring and controlling building services. Building management system (BMS) is another common term; project scope and naming vary.",
    "ACE building terminology",
  ],
  [
    "BMS",
    "Building management system (BMS): a common name for a system used to supervise building services; compare building automation system (BAS).",
    "ACE building terminology",
  ],
  [
    "SCADA",
    "Supervisory control and data acquisition (SCADA): supervisory monitoring and control of distributed processes or equipment.",
    "Reading aid · control-system terminology",
  ],
  [
    "RTU",
    "Remote terminal unit (RTU): a remote control/telemetry device in the SCADA context used in this primer. In building practice RTU can also mean rooftop unit; read the surrounding context.",
    "Reading aid · context-dependent abbreviation",
  ],
  [
    "BACnet",
    "Building Automation and Control Networks (BACnet): a communications protocol used in building automation. The lab’s priority-8 override is an illustrative application, not a complete protocol implementation.",
    "ACE building terminology",
  ],
  [
    "3D",
    "Three-dimensional (3D): a rendering that represents depth or spatial form. A 3D equipment image does not, by itself, provide additional process measurements.",
    "ACE graphics terminology",
  ],
];
