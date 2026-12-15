// YouTube library: broad topics, then subtopics. Each subtopic links to searches
// inside the seed channels, so links never point at a video that might be removed.
// Admins add individual videos from the Library page; those embed in the app.

export const channels = [
  { handle: "rescueacademyEMS", name: "Rescue Academy EMS", about: "Paramedic-level lectures and skill walkthroughs." },
  { handle: "TheParamedicCoach", name: "The Paramedic Coach", about: "Exam prep, ECGs and cardiology for paramedic students." },
  { handle: "TheWorldsOkayestMedicPodcast", name: "The World's Okayest Medic Podcast", about: "Long-form EMS podcast with clinical deep dives." },
  { handle: "masteryourmedics", name: "Master Your Medics", about: "Medication reviews and drug math for EMS." },
  { handle: "the_resuscitationist", name: "The Resuscitationist", about: "Critical care, airway and resuscitation." },
  { handle: "MedicosisPerfectionalis", name: "Medicosis Perfectionalis", about: "Physiology, pathophysiology and pharmacology explained." },
  { handle: "SummitMedicalAcademy", name: "Summit Medical Academy", about: "EMT and paramedic course content and NREMT review." },
  { handle: "BasicallyEMS", name: "Basically EMS", about: "Plain-language EMS concepts and skills." },
];

// [topic slug, topic name, [[subtopic slug, subtopic name, search query, [channel handles]]]]
export const topics = [
  ["airway", "Airway and Ventilation", [
    ["airway-basics", "Basic airway and BVM", "BVM airway", ["rescueacademyEMS", "BasicallyEMS", "SummitMedicalAcademy"]],
    ["advanced-airway", "Intubation and RSI", "intubation RSI", ["the_resuscitationist", "rescueacademyEMS", "TheWorldsOkayestMedicPodcast"]],
    ["capnography", "Capnography", "capnography", ["the_resuscitationist", "TheParamedicCoach", "rescueacademyEMS"]],
    ["respiratory", "Asthma, COPD and CPAP", "asthma COPD CPAP", ["MedicosisPerfectionalis", "SummitMedicalAcademy", "BasicallyEMS"]],
  ]],
  ["cardiology", "Cardiology and ECG", [
    ["ecg-basics", "ECG basics and rhythms", "ECG rhythms", ["TheParamedicCoach", "SummitMedicalAcademy", "MedicosisPerfectionalis"]],
    ["12-lead", "12-lead and STEMI", "12 lead STEMI", ["TheParamedicCoach", "rescueacademyEMS", "the_resuscitationist"]],
    ["acls", "Cardiac arrest and ACLS", "ACLS cardiac arrest", ["the_resuscitationist", "TheParamedicCoach", "SummitMedicalAcademy"]],
  ]],
  ["trauma", "Trauma", [
    ["hemorrhage", "Hemorrhage control and shock", "hemorrhage shock trauma", ["rescueacademyEMS", "TheWorldsOkayestMedicPodcast", "BasicallyEMS"]],
    ["chest-trauma", "Chest trauma", "tension pneumothorax", ["the_resuscitationist", "rescueacademyEMS", "SummitMedicalAcademy"]],
    ["tbi-spine", "Head and spine injuries", "head injury spinal", ["SummitMedicalAcademy", "BasicallyEMS", "MedicosisPerfectionalis"]],
    ["burns", "Burns", "burns", ["SummitMedicalAcademy", "BasicallyEMS"]],
  ]],
  ["medical", "Medical Emergencies", [
    ["neuro", "Stroke and seizures", "stroke seizure", ["MedicosisPerfectionalis", "SummitMedicalAcademy", "rescueacademyEMS"]],
    ["endocrine", "Diabetes and endocrine", "diabetes DKA hypoglycemia", ["MedicosisPerfectionalis", "BasicallyEMS"]],
    ["tox", "Toxicology", "overdose toxicology", ["TheWorldsOkayestMedicPodcast", "MedicosisPerfectionalis", "rescueacademyEMS"]],
    ["sepsis-anaphylaxis", "Sepsis and anaphylaxis", "sepsis anaphylaxis", ["the_resuscitationist", "SummitMedicalAcademy"]],
  ]],
  ["pharm", "Pharmacology", [
    ["ems-drugs", "EMS medications", "medications", ["masteryourmedics", "MedicosisPerfectionalis", "TheParamedicCoach"]],
    ["drug-math", "Drug math", "drug math calculations", ["masteryourmedics", "TheParamedicCoach", "SummitMedicalAcademy"]],
  ]],
  ["ob-peds", "OB and Pediatrics", [
    ["ob", "Obstetrics and childbirth", "childbirth OB", ["SummitMedicalAcademy", "BasicallyEMS", "MedicosisPerfectionalis"]],
    ["peds", "Pediatrics and neonatal", "pediatric", ["rescueacademyEMS", "SummitMedicalAcademy", "TheParamedicCoach"]],
  ]],
  ["operations", "EMS Operations", [
    ["mci", "Triage and MCI", "triage MCI", ["SummitMedicalAcademy", "rescueacademyEMS", "BasicallyEMS"]],
    ["legal", "Legal and documentation", "legal documentation", ["TheWorldsOkayestMedicPodcast", "SummitMedicalAcademy"]],
  ]],
  ["exam-prep", "Exam Prep", [
    ["nremt", "NREMT review", "NREMT", ["TheParamedicCoach", "SummitMedicalAcademy", "rescueacademyEMS"]],
    ["critical-care", "Critical care and flight (IBSC)", "critical care flight", ["the_resuscitationist", "TheWorldsOkayestMedicPodcast", "rescueacademyEMS"]],
  ]],
];
