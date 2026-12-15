// Paramedic topic modules with level-up quiz questions.
// Draft content written for alpha review: verify against your local protocols
// and the current AHA / NREMT / NAEMSP guidance before relying on it.
//
// Question shape: { k: stable key, q: stem, c: [choices], a: correct index,
//                   r: [optional per-choice rationale], x: explanation, d: difficulty 1-5 }

const AIRWAY = "Airway, Respiration and Ventilation";
const CARDIO = "Cardiology and Resuscitation";
const TRAUMA = "Trauma";
const MEDICAL = "Medical/OB/GYN";
const OPS = "EMS Operations";
const JUDGMENT = "Clinical Judgment";

export const modules = [
  // ------------------------------------------------------------------ AIRWAY
  {
    slug: "airway-management",
    domain: AIRWAY,
    title: "Airway Management and Ventilation",
    summary: "Assessment, adjuncts, BVM technique, advanced airways and how to confirm and troubleshoot them.",
    body: `## Why it matters
Airway and ventilation problems kill faster than almost anything else you treat. The exam rewards a stepwise approach: open, clear, maintain, ventilate, then escalate.

## Basic airway
- **Open:** head-tilt chin-lift, or jaw thrust when spinal injury is suspected.
- **Clear:** suction no longer than about 10 to 15 seconds at a time in adults; pre-oxygenate between passes.
- **OPA:** only for patients without a gag reflex. Size from the corner of the mouth to the angle of the jaw (or earlobe).
- **NPA:** tolerated with a gag reflex. Size from the nostril to the earlobe. Avoid with suspected basilar skull fracture or major midface trauma.

## Ventilation
- Adult with a pulse who is not breathing adequately: **1 breath every 6 seconds** (10 per minute).
- Give just enough volume to see chest rise, over about 1 second. Over-ventilation raises intrathoracic pressure and cuts venous return.
- Two-person BVM with an adjunct is far more effective than one-person technique.

## Advanced airways
- **Supraglottic airways (SGA)** are fast and need no laryngoscopy. They are a reasonable first advanced airway in cardiac arrest.
- **Endotracheal intubation** protects best against aspiration but takes skill and interrupts other care.
- **Confirm every tube with continuous waveform capnography.** Breath sounds, chest rise and tube fogging are supportive only.
- Normal EtCO2 is about **35 to 45 mmHg**.

## Troubleshooting: DOPE
When an intubated patient deteriorates, take them off the ventilator and bag by hand, then work through:
- **D**isplacement of the tube
- **O**bstruction (secretions, kinks, biting)
- **P**neumothorax
- **E**quipment failure (oxygen supply, ventilator, circuit)

## Drug-assisted intubation pearls
- Pre-oxygenate and resuscitate before induction: "resuscitate before you intubate." Hypotension and hypoxia at induction cause peri-intubation arrest.
- **Succinylcholine** raises potassium. Avoid with known hyperkalemia, crush injury, burns or denervation older than about 24 hours, and a history of malignant hyperthermia.
- Have a failed-airway plan (SGA, then cricothyrotomy) before you start.`,
    questions: [
      { k: "pm-aw-01", q: "Which method is the most reliable way to confirm and continuously monitor endotracheal tube placement?",
        c: ["Bilateral breath sounds", "Continuous waveform capnography", "Condensation in the tube", "Improving SpO2"], a: 1,
        x: "Waveform capnography shows CO2 with every breath and alarms immediately if the tube dislodges. The other findings are supportive but can be present with a misplaced tube.", d: 2 },
      { k: "pm-aw-02", q: "An adult patient has a pulse but is apneic. At what rate should you ventilate with a BVM?",
        c: ["1 breath every 3 seconds", "1 breath every 6 seconds", "1 breath every 10 seconds", "As fast as the bag refills"], a: 1,
        x: "Adults with a pulse who need rescue breathing get 1 breath every 6 seconds (10 per minute). Faster rates cause hyperventilation and reduce venous return.", d: 1 },
      { k: "pm-aw-03", q: "Which finding is the strongest reason to avoid a nasopharyngeal airway?",
        c: ["Intact gag reflex", "Clear fluid draining from the nose after head trauma", "Patient is conscious", "Clenched teeth"], a: 1,
        x: "Clear fluid (possible CSF) after head trauma suggests a basilar skull fracture. An NPA could be misdirected. A gag reflex, consciousness and clenched teeth are reasons an NPA is chosen over an OPA.", d: 2 },
      { k: "pm-aw-04", q: "A ventilated, intubated patient suddenly desaturates and the high-pressure alarm sounds. What should you do first?",
        c: ["Increase the FiO2 on the ventilator", "Disconnect from the ventilator and ventilate with a BVM", "Pull the tube and place an SGA", "Give a paralytic"], a: 1,
        x: "Removing the ventilator eliminates equipment as a cause and lets you feel compliance while you work through DOPE (displacement, obstruction, pneumothorax, equipment).", d: 3 },
      { k: "pm-aw-05", q: "How is an oropharyngeal airway correctly sized?",
        c: ["Tip of the nose to the earlobe", "Corner of the mouth to the angle of the jaw", "Width of the patient's little finger", "Center of the lips to the chin"], a: 1,
        x: "Measure from the corner of the mouth to the angle of the jaw (or earlobe). Nostril to earlobe is for an NPA.", d: 1 },
      { k: "pm-aw-06", q: "A capnography waveform with a sloped 'shark fin' upstroke most suggests:",
        c: ["Esophageal intubation", "Bronchospasm or obstructed expiration", "Return of spontaneous circulation", "Hyperventilation"], a: 1,
        x: "Slow emptying of the lungs (asthma, COPD, bronchospasm) gives the rounded shark-fin shape. Esophageal intubation gives a flat line or rapidly fading waveform.", d: 2 },
      { k: "pm-aw-07", q: "Succinylcholine should be avoided in which patient?",
        c: ["A 30-year-old with an isolated femur fracture", "A dialysis patient who missed two treatments", "A patient with a GCS of 6 after a fall", "A patient with status asthmaticus"], a: 1,
        x: "Succinylcholine raises serum potassium. A dialysis patient who missed treatments is likely already hyperkalemic, so a non-depolarizing agent such as rocuronium is preferred.", d: 3 },
    ],
  },
  {
    slug: "respiratory-emergencies",
    domain: AIRWAY,
    title: "Respiratory Emergencies",
    summary: "Asthma, COPD, pulmonary edema, PE and pneumonia, plus CPAP and bronchodilators.",
    body: `## The big picture
Ask two questions: is the patient moving air, and are they tiring? Fatigue, altered mental status and a quiet chest mean respiratory failure is close.

## Asthma
- Reversible bronchospasm with wheezing, prolonged expiration and tripod positioning.
- A **silent chest** in a struggling asthmatic means almost no air movement. This is ominous.
- Treat with a beta-2 agonist (**albuterol**), often combined with ipratropium; add steroids, magnesium and IM epinephrine for severe cases.

## COPD
- Emphysema and chronic bronchitis. Patients often live with low baseline SpO2.
- Titrate oxygen to an SpO2 of about **88 to 92 percent**, but never withhold oxygen from a hypoxic patient.
- CPAP or BiPAP helps exacerbations.

## Acute cardiogenic pulmonary edema
- Sudden dyspnea, crackles, pink frothy sputum, often severe hypertension.
- **CPAP** and high-dose **nitroglycerin** are the mainstays.

## CPAP contraindications
- Hypotension (commonly SBP below 90)
- Unable to protect the airway or follow commands, vomiting
- Suspected pneumothorax, facial trauma, apnea

## Pulmonary embolism
- Sudden pleuritic chest pain, tachycardia, tachypnea and hypoxia, often with **clear lungs**.
- Risk factors: recent surgery, immobility, long travel, pregnancy, estrogen, cancer, prior clot.

## Pneumonia
- Fever, productive cough, focal crackles. Consider sepsis.`,
    questions: [
      { k: "pm-rs-01", q: "Which patient should NOT receive CPAP?",
        c: ["Crackles, SpO2 86%, BP 188/104", "COPD exacerbation, alert, BP 150/90", "Pulmonary edema, BP 82/50", "Asthma, alert, able to follow commands"], a: 2,
        x: "CPAP raises intrathoracic pressure and lowers preload. A hypotensive patient can crash. The other patients are reasonable CPAP candidates.", d: 2 },
      { k: "pm-rs-02", q: "A known asthmatic is exhausted, drowsy and you hear almost no breath sounds. This most likely means:",
        c: ["The bronchospasm is resolving", "Severe obstruction with impending respiratory failure", "The patient is hyperventilating", "Pneumonia has developed"], a: 1,
        x: "A silent chest means so little air is moving that wheezes cannot be heard. With fatigue and drowsiness, prepare to assist ventilations.", d: 2 },
      { k: "pm-rs-03", q: "For a COPD patient in respiratory distress, what SpO2 range is commonly targeted?",
        c: ["80 to 84%", "88 to 92%", "94 to 98%", "100%"], a: 1,
        x: "88 to 92% balances hypoxia against the risk of worsening hypercapnia in CO2-retaining patients. Never withhold oxygen from a hypoxic patient.", d: 2 },
      { k: "pm-rs-04", q: "Albuterol relieves bronchospasm mainly by:",
        c: ["Blocking muscarinic receptors", "Stimulating beta-2 receptors", "Stimulating alpha-1 receptors", "Reducing airway inflammation"], a: 1,
        x: "Albuterol is a beta-2 agonist that relaxes bronchial smooth muscle. Ipratropium is the anticholinergic; steroids reduce inflammation.", d: 1 },
      { k: "pm-rs-05", q: "A 34-year-old woman on oral contraceptives has sudden sharp chest pain after a long flight. HR 122, SpO2 89%, lungs clear. The most likely cause is:",
        c: ["Spontaneous pneumothorax", "Pulmonary embolism", "Asthma", "Pneumonia"], a: 1,
        x: "Sudden pleuritic pain, tachycardia and hypoxia with clear lungs and clot risk factors (estrogen, immobility) point to PE.", d: 2 },
      { k: "pm-rs-06", q: "A hypertensive patient has crackles to the apices and pink frothy sputum. The best initial treatment combination is:",
        c: ["Albuterol and ipratropium", "CPAP and nitroglycerin", "Large fluid bolus", "Epinephrine IM"], a: 1,
        x: "This is acute cardiogenic pulmonary edema. CPAP recruits alveoli and nitroglycerin reduces preload and afterload.", d: 2 },
    ],
  },

  // ------------------------------------------------------------------ CARDIOLOGY
  {
    slug: "cardiac-arrest-acls",
    domain: CARDIO,
    title: "Cardiac Arrest and Resuscitation",
    summary: "High-quality CPR, shockable and non-shockable rhythms, drugs, reversible causes and post-ROSC care.",
    body: `## High-quality CPR
- Rate **100 to 120** per minute.
- Adult depth **at least 2 inches (5 cm) but no more than 2.4 inches (6 cm)**.
- Allow full chest recoil, minimize pauses to under 10 seconds, and avoid over-ventilation.
- Switch compressors about every 2 minutes.
- **EtCO2** below 10 mmHg suggests poor compressions; a sudden rise toward normal suggests **ROSC**.

## Shockable rhythms: VF and pulseless VT
- Defibrillate as soon as possible, then resume CPR immediately.
- **Epinephrine 1 mg** IV/IO every 3 to 5 minutes, typically after the second shock.
- **Amiodarone 300 mg**, then 150 mg; or **lidocaine** 1 to 1.5 mg/kg, then 0.5 to 0.75 mg/kg.

## Non-shockable rhythms: PEA and asystole
- Give **epinephrine 1 mg as soon as possible**, then every 3 to 5 minutes.
- Do not shock. Hunt for reversible causes.

## Reversible causes: Hs and Ts
- **Hs:** hypovolemia, hypoxia, hydrogen ion (acidosis), hypo/hyperkalemia, hypothermia
- **Ts:** tension pneumothorax, tamponade, toxins, thrombosis (pulmonary), thrombosis (coronary)

## After ROSC
- Get a 12-lead ECG. Avoid hypotension: SBP at least 90 and MAP at least 65.
- Titrate oxygen to an SpO2 of **92 to 98 percent**. Avoid hyperventilation; aim for normal EtCO2.
- Check glucose and transport to a center that can do PCI and post-arrest care.`,
    questions: [
      { k: "pm-ca-01", q: "What compression rate is recommended for adult CPR?",
        c: ["80 to 100 per minute", "100 to 120 per minute", "120 to 140 per minute", "At least 140 per minute"], a: 1,
        x: "100 to 120 compressions per minute. Faster rates usually sacrifice depth and recoil.", d: 1 },
      { k: "pm-ca-02", q: "What is the first dose of amiodarone for refractory VF in an adult?",
        c: ["150 mg IV/IO", "300 mg IV/IO", "1 mg/kg IV/IO", "5 mg/kg IV/IO"], a: 1,
        x: "300 mg IV/IO first, then 150 mg. 150 mg over 10 minutes is the dose for stable wide-complex tachycardia with a pulse.", d: 2 },
      { k: "pm-ca-03", q: "A patient in asystole has an IO established. What is the priority medication?",
        c: ["Atropine 1 mg", "Amiodarone 300 mg", "Epinephrine 1 mg", "Sodium bicarbonate 1 mEq/kg"], a: 2,
        x: "For non-shockable rhythms, give epinephrine as soon as possible. Atropine is no longer recommended for asystole.", d: 1 },
      { k: "pm-ca-04", q: "During CPR, EtCO2 suddenly rises from 12 mmHg to 42 mmHg. This most likely indicates:",
        c: ["The tube is in the esophagus", "Compressor fatigue", "Return of spontaneous circulation", "Hyperventilation"], a: 2,
        x: "An abrupt sustained rise in EtCO2 reflects restored blood flow carrying CO2 to the lungs, often the first sign of ROSC.", d: 2 },
      { k: "pm-ca-05", q: "What compression depth is recommended for an average adult?",
        c: ["1 to 1.5 inches", "At least 2 inches but no more than 2.4 inches", "About one-half the chest depth", "At least 3 inches"], a: 1,
        x: "At least 2 inches (5 cm) but not more than 2.4 inches (6 cm).", d: 1 },
      { k: "pm-ca-06", q: "After ROSC, what SpO2 range should you target?",
        c: ["85 to 89%", "92 to 98%", "100% at all times", "Whatever the patient achieves on room air"], a: 1,
        x: "Both hypoxia and hyperoxia harm the post-arrest brain. Titrate oxygen to 92 to 98%.", d: 2 },
      { k: "pm-ca-07", q: "A dialysis patient who missed two treatments is in PEA with a wide, bizarre rhythm. Which treatment best addresses the likely cause?",
        c: ["Calcium and sodium bicarbonate", "Needle decompression", "Fluid bolus only", "Amiodarone"], a: 0,
        x: "Missed dialysis points to hyperkalemia. Calcium stabilizes the myocardium and sodium bicarbonate shifts potassium into cells.", d: 3 },
    ],
  },
  {
    slug: "ecg-acs-dysrhythmias",
    domain: CARDIO,
    title: "ECG, ACS and Dysrhythmias",
    summary: "STEMI localization, chest pain treatment, heart blocks, bradycardia and tachycardia algorithms.",
    body: `## Acute coronary syndrome
- Give **aspirin 162 to 325 mg chewed** unless allergic or actively bleeding.
- **Nitroglycerin** for ongoing pain if SBP is adequate. Avoid with recent PDE-5 inhibitor use (sildenafil, vardenafil within about 24 hours, tadalafil within about 48 hours) and suspected right ventricular infarction.
- Get a 12-lead within 10 minutes of patient contact and transmit early.

## Localizing STEMI
- **Inferior:** II, III, aVF. Usually the right coronary artery. Get a right-sided lead (V4R) to look for RV involvement.
- **Septal:** V1, V2. **Anterior:** V3, V4. **Lateral:** I, aVL, V5, V6.
- RV infarcts are preload dependent: nitroglycerin can drop the pressure sharply. Treat hypotension with fluid.

## Heart blocks
- **First degree:** PR longer than 0.20 s, every P conducts.
- **Second degree type I (Wenckebach):** PR gets progressively longer until a QRS drops.
- **Second degree type II:** constant PR with suddenly dropped QRS complexes. Can deteriorate.
- **Third degree:** P waves and QRS complexes are independent (AV dissociation).

## Symptomatic bradycardia
- **Atropine 1 mg** IV every 3 to 5 minutes, up to 3 mg.
- If ineffective: transcutaneous pacing or an epinephrine or dopamine infusion.

## Tachycardia with a pulse
- **Unstable** (hypotension, altered mental status, shock, ischemic chest pain, acute heart failure): **synchronized cardioversion**.
- **Stable, narrow, regular (SVT):** vagal maneuvers, then **adenosine 6 mg rapid IV push** with a flush, then 12 mg.
- **Stable wide-complex:** consider amiodarone 150 mg over 10 minutes and expert consultation.`,
    questions: [
      { k: "pm-ecg-01", q: "ST elevation in leads II, III and aVF indicates an infarct in which region?",
        c: ["Anterior", "Lateral", "Inferior", "Septal"], a: 2,
        x: "II, III and aVF look at the inferior wall, usually supplied by the right coronary artery.", d: 1 },
      { k: "pm-ecg-02", q: "A patient with an inferior STEMI is hypotensive with clear lungs. Before giving nitroglycerin you should:",
        c: ["Give a second aspirin", "Obtain a right-sided ECG (V4R)", "Start CPAP", "Give atropine"], a: 1,
        x: "Inferior STEMI with hypotension and clear lungs suggests right ventricular involvement. Those patients are preload dependent and nitroglycerin can cause profound hypotension.", d: 3 },
      { k: "pm-ecg-03", q: "What is the initial adult dose of adenosine for stable SVT?",
        c: ["3 mg slow IV push", "6 mg rapid IV push followed by a flush", "12 mg IM", "0.5 mg rapid IV push"], a: 1,
        x: "Adenosine has a half-life of seconds. Give 6 mg rapidly through a proximal IV with an immediate flush; 12 mg if needed.", d: 2 },
      { k: "pm-ecg-04", q: "What is the adult dose of atropine for symptomatic bradycardia?",
        c: ["0.5 mg every 3 to 5 minutes, max 3 mg", "1 mg every 3 to 5 minutes, max 3 mg", "2 mg once", "0.02 mg/kg"], a: 1,
        x: "Current AHA guidance uses 1 mg every 3 to 5 minutes up to 3 mg. Older references list 0.5 mg, so check your protocol.", d: 2 },
      { k: "pm-ecg-05", q: "The PR interval gets progressively longer until a QRS complex is dropped. This rhythm is:",
        c: ["First-degree AV block", "Second-degree AV block type I", "Second-degree AV block type II", "Third-degree AV block"], a: 1,
        x: "Progressive PR lengthening with a dropped beat is Wenckebach (Mobitz I). Type II has a constant PR before the dropped beat.", d: 2 },
      { k: "pm-ecg-06", q: "A patient in a narrow tachycardia at 190 is confused with a BP of 70/40. The best treatment is:",
        c: ["Vagal maneuvers", "Adenosine 6 mg", "Synchronized cardioversion", "Unsynchronized defibrillation"], a: 2,
        x: "Hypotension and altered mental status make this unstable. Synchronized cardioversion is indicated; sedate if time and pressure allow.", d: 2 },
      { k: "pm-ecg-07", q: "Which history most clearly contraindicates nitroglycerin in a chest pain patient?",
        c: ["Took aspirin this morning", "Took sildenafil 12 hours ago", "BP 148/92", "History of asthma"], a: 1,
        x: "PDE-5 inhibitors combined with nitrates can cause severe, refractory hypotension.", d: 1 },
    ],
  },

  // ------------------------------------------------------------------ TRAUMA
  {
    slug: "hemorrhage-chest-trauma",
    domain: TRAUMA,
    title: "Hemorrhage Control, Shock and Chest Trauma",
    summary: "Tourniquets, packing, permissive hypotension, TXA, tension pneumothorax and tamponade.",
    body: `## Priorities
Massive hemorrhage kills before airway problems do. Many systems use **MARCH** or **XABCDE**: control exsanguinating bleeding first.

## Hemorrhage control
- **Tourniquet** for life-threatening extremity bleeding: place it high and tight, or 2 to 3 inches above the wound, never over a joint. Tighten until bleeding stops and distal pulses are gone. Note the time.
- **Wound packing** with hemostatic gauze plus direct pressure for junctional wounds (groin, axilla, neck).
- Keep the patient warm. The **lethal triad** is hypothermia, acidosis and coagulopathy.

## Fluids and blood
- In penetrating torso trauma without head injury, many protocols use **permissive hypotension** (SBP about 80 to 90, or a palpable radial pulse) until surgical control.
- Avoid hypotension in traumatic brain injury.
- **Tranexamic acid (TXA)** helps only if given **within 3 hours** of injury, ideally sooner.
- Blood products are preferred over crystalloid where available.

## Tension pneumothorax
- Severe distress, absent breath sounds on one side, hypotension, JVD. Tracheal deviation is a late sign.
- Treat with **needle decompression** (2nd intercostal space midclavicular, or 4th/5th intercostal space anterior to midaxillary line per protocol).

## Cardiac tamponade
- **Beck's triad:** hypotension, JVD and muffled heart sounds.
- Needs rapid transport for pericardial decompression.

## Other chest injuries
- **Flail chest:** two or more adjacent ribs broken in two or more places; paradoxical movement. Support ventilation and treat pain.
- **Open pneumothorax:** vented chest seal.`,
    questions: [
      { k: "pm-hem-01", q: "A patient has bright red blood spurting from a thigh wound. What is the first intervention?",
        c: ["Elevate the leg", "Apply a tourniquet high and tight on the thigh", "Start two large-bore IVs", "Apply a pressure point above the wound"], a: 1,
        x: "Life-threatening extremity bleeding gets a tourniquet immediately. Elevation and pressure points are not reliable.", d: 1 },
      { k: "pm-hem-02", q: "Beck's triad consists of:",
        c: ["Hypertension, bradycardia, irregular respirations", "Hypotension, JVD, muffled heart sounds", "Tachycardia, tracheal deviation, absent breath sounds", "Hypotension, bradycardia, warm dry skin"], a: 1,
        x: "Beck's triad points to cardiac tamponade. Hypertension, bradycardia and irregular respirations is Cushing's triad.", d: 1 },
      { k: "pm-hem-03", q: "A stabbing victim has absent breath sounds on the left, JVD, SpO2 82% and BP 70/40. What is the priority?",
        c: ["Occlusive dressing only", "Needle decompression of the left chest", "Fluid bolus to SBP 120", "Intubation"], a: 1,
        x: "These are signs of tension pneumothorax with obstructive shock. Needle decompression relieves it immediately.", d: 2 },
      { k: "pm-hem-04", q: "TXA is most likely to benefit a bleeding trauma patient when given:",
        c: ["Within 3 hours of injury", "Only after arrival at the trauma center", "Between 6 and 12 hours after injury", "Only for head injuries"], a: 0,
        x: "Benefit is greatest when given early. Trials found no benefit, and possible harm, beyond 3 hours.", d: 2 },
      { k: "pm-hem-05", q: "The trauma 'lethal triad' is:",
        c: ["Hypoxia, hypotension, hypoglycemia", "Hypothermia, acidosis, coagulopathy", "Tachycardia, tachypnea, hypotension", "Hypothermia, hypoxia, hypercapnia"], a: 1,
        x: "Each worsens the others. Keeping patients warm is a real treatment.", d: 1 },
      { k: "pm-hem-06", q: "Permissive hypotension is generally NOT appropriate for which patient?",
        c: ["Gunshot wound to the abdomen", "Stab wound to the flank", "Motorcycle crash with a GCS of 7", "Penetrating chest wound with a radial pulse"], a: 2,
        x: "Hypotension worsens secondary brain injury. Patients with suspected TBI need a normal-to-high blood pressure.", d: 3 },
    ],
  },
  {
    slug: "head-spine-burns",
    domain: TRAUMA,
    title: "Head, Spine and Burn Injuries",
    summary: "GCS, herniation, TBI targets, neurogenic shock, rule of nines and burn fluids.",
    body: `## Traumatic brain injury
- Secondary injury is what you can prevent. Avoid **hypoxia** (SpO2 below 90), **hypotension** and **hyperventilation**.
- Target EtCO2 about **35 to 40 mmHg**. Only hyperventilate mildly (about 30 to 35) for signs of herniation, per protocol.
- **Cushing's triad** (rising ICP): hypertension with widening pulse pressure, bradycardia and irregular respirations.

## Glasgow Coma Scale
- **Eyes (4):** spontaneous 4, to voice 3, to pain 2, none 1
- **Verbal (5):** oriented 5, confused 4, inappropriate words 3, incomprehensible sounds 2, none 1
- **Motor (6):** obeys 6, localizes 5, withdraws 4, flexion 3, extension 2, none 1

## Spinal injury
- Use spinal motion restriction based on mechanism and findings, not routine long-board use.
- **Neurogenic shock:** loss of sympathetic tone gives hypotension with **bradycardia** and **warm, dry skin** below the injury.

## Burns
- **Rule of nines (adult):** head 9, each arm 9, anterior trunk 18, posterior trunk 18, each leg 18, perineum 1.
- The patient's palm (with fingers) is about 1 percent.
- Count partial and full thickness only, not superficial burns.
- **Parkland formula:** 4 mL x kg x %TBSA over 24 hours, half in the first 8 hours from the time of the burn. Some burn centers now start at 2 mL; follow protocol.
- Think airway early with facial burns, singed nasal hair, soot or a hoarse voice. Consider carbon monoxide and cyanide in enclosed-space fires.`,
    questions: [
      { k: "pm-hsb-01", q: "A patient opens eyes to pain, says inappropriate words and withdraws from pain. What is the GCS?",
        c: ["7", "8", "9", "10"], a: 2,
        x: "Eyes 2 + verbal 3 + motor 4 = 9.", d: 2 },
      { k: "pm-hsb-02", q: "Hypertension, bradycardia and irregular respirations after head trauma suggest:",
        c: ["Neurogenic shock", "Rising intracranial pressure", "Hypovolemic shock", "Cardiac tamponade"], a: 1,
        x: "This is Cushing's triad, a late sign of increased ICP and possible herniation.", d: 1 },
      { k: "pm-hsb-03", q: "An adult has partial-thickness burns to the entire right arm and the entire anterior trunk. Using the rule of nines, what is the TBSA?",
        c: ["18%", "27%", "36%", "45%"], a: 1,
        x: "Right arm 9% + anterior trunk 18% = 27%.", d: 1 },
      { k: "pm-hsb-04", q: "Using the Parkland formula (4 mL/kg/%TBSA), how much fluid should an 80 kg patient with 50% TBSA burns receive in the first 8 hours?",
        c: ["4,000 mL", "8,000 mL", "12,000 mL", "16,000 mL"], a: 1,
        x: "4 x 80 x 50 = 16,000 mL over 24 hours. Half (8,000 mL) is given in the first 8 hours from the time of injury.", d: 3 },
      { k: "pm-hsb-05", q: "After a diving injury a patient has BP 78/40, HR 52 and warm, dry skin. This is most consistent with:",
        c: ["Hypovolemic shock", "Neurogenic shock", "Septic shock", "Cardiogenic shock"], a: 1,
        x: "Loss of sympathetic tone causes vasodilation and unopposed vagal tone, so the patient is hypotensive, bradycardic and warm.", d: 2 },
      { k: "pm-hsb-06", q: "In an intubated TBI patient without signs of herniation, what EtCO2 should you target?",
        c: ["20 to 25 mmHg", "25 to 30 mmHg", "35 to 40 mmHg", "45 to 55 mmHg"], a: 2,
        x: "Normocapnia (about 35 to 40) is the target. Routine hyperventilation constricts cerebral vessels and worsens ischemia.", d: 2 },
    ],
  },

  // ------------------------------------------------------------------ MEDICAL
  {
    slug: "neuro-endocrine",
    domain: MEDICAL,
    title: "Neurologic and Endocrine Emergencies",
    summary: "Stroke, seizures, hypoglycemia, DKA and HHS.",
    body: `## Stroke
- Screen with a tool such as **BE-FAST** (balance, eyes, face, arm, speech, time) and use a large vessel occlusion scale if your system has one.
- The single most important time is **last known well**, not when symptoms were found.
- **Always check glucose.** Hypoglycemia is a classic stroke mimic.
- Don't treat hypertension unless protocol directs; pre-notify the stroke center.

## Seizures
- **Status epilepticus:** seizure lasting 5 minutes or more, or repeated seizures without return to baseline.
- First-line: a benzodiazepine. **IM midazolam 10 mg** for adults over 40 kg (5 mg for 13 to 40 kg) was as effective as IV lorazepam in the RAMPART trial.
- Look for causes: hypoglycemia, hypoxia, eclampsia, toxins, withdrawal, head trauma.

## Hypoglycemia
- Altered, sweaty, tachycardic patients may mimic intoxication or stroke.
- Treat with **oral glucose** if they can swallow, **IV dextrose** (D10 is commonly used), or **glucagon 1 mg IM** without IV access.

## DKA
- High glucose, dehydration, ketones, **fruity breath** and **Kussmaul respirations** (deep, rapid breathing that blows off CO2 to compensate for metabolic acidosis).
- Fluids are the main prehospital treatment.

## HHS
- Usually older type 2 diabetics with extreme hyperglycemia and profound dehydration, little or no ketosis, and altered mental status.`,
    questions: [
      { k: "pm-ne-01", q: "Which time point matters most for determining stroke treatment eligibility?",
        c: ["When the family found the patient", "When EMS arrived", "When the patient was last known well", "When symptoms became severe"], a: 2,
        x: "Treatment windows run from last known well. A patient who woke with symptoms was last known well when they went to sleep.", d: 1 },
      { k: "pm-ne-02", q: "Status epilepticus is defined as:",
        c: ["Any seizure lasting longer than 1 minute", "A seizure lasting 5 minutes or more, or repeated seizures without return to baseline", "Two seizures in one day", "Any seizure in a patient with epilepsy"], a: 1,
        x: "Current definitions use 5 minutes, because seizures that last that long rarely stop on their own.", d: 1 },
      { k: "pm-ne-03", q: "An actively seizing 80 kg adult has no IV access. Based on the RAMPART trial, what is an appropriate first dose?",
        c: ["Midazolam 2 mg IM", "Midazolam 10 mg IM", "Diazepam 2 mg IM", "Lorazepam 10 mg IM"], a: 1,
        x: "RAMPART used 10 mg IM midazolam for adults over 40 kg, and it worked at least as well as IV lorazepam.", d: 2 },
      { k: "pm-ne-04", q: "A diabetic patient with a glucose of 520 has deep, rapid respirations. This breathing pattern is:",
        c: ["Cheyne-Stokes, from brainstem injury", "Kussmaul, compensating for metabolic acidosis", "Biot's, from increased ICP", "Agonal, from cardiac arrest"], a: 1,
        x: "Kussmaul respirations blow off CO2 to offset the acidosis of DKA.", d: 1 },
      { k: "pm-ne-05", q: "A hypoglycemic patient is unresponsive and you cannot obtain IV or IO access. What is an appropriate treatment?",
        c: ["Oral glucose paste", "Glucagon 1 mg IM", "Insulin SQ", "Thiamine only"], a: 1,
        x: "Oral glucose is unsafe without a protected airway. Glucagon IM raises glucose by releasing liver glycogen.", d: 1 },
      { k: "pm-ne-06", q: "Which assessment should be done on every patient with stroke-like symptoms?",
        c: ["Blood glucose", "Orthostatic vitals", "Peak flow", "Pupil response to light only"], a: 0,
        x: "Hypoglycemia can perfectly mimic a stroke, and it is fixable in minutes.", d: 1 },
    ],
  },
  {
    slug: "tox-anaphylaxis-shock",
    domain: MEDICAL,
    title: "Toxicology, Anaphylaxis and Sepsis",
    summary: "Toxidromes and antidotes, anaphylaxis treatment and recognizing septic shock.",
    body: `## Toxidromes
- **Opioid:** pinpoint pupils, respiratory depression, decreased mental status. Ventilate first; titrate **naloxone** to adequate breathing, not full wakefulness.
- **Cholinergic (organophosphates, nerve agents):** salivation, lacrimation, urination, defecation, GI upset, emesis, bronchorrhea, bradycardia. Treat with **atropine** (large doses, titrated to drying secretions) and pralidoxime.
- **Anticholinergic:** hot, dry, red, blind (dilated pupils), mad (delirium), tachycardic.
- **Sympathomimetic (cocaine, meth):** like anticholinergic but **sweaty**. Benzodiazepines for agitation and hyperthermia.

## Specific antidotes
- **Tricyclic antidepressants:** wide QRS, seizures, hypotension. **Sodium bicarbonate**.
- **Beta-blockers:** bradycardia and hypotension. **Glucagon**; high-dose insulin in hospital.
- **Calcium channel blockers:** **calcium**, plus glucagon and pressors.
- **Carbon monoxide:** high-flow oxygen; SpO2 is falsely normal.
- **Cyanide:** hydroxocobalamin.

## Anaphylaxis
- Skin or mucosal signs plus airway, breathing or circulatory compromise, or GI symptoms after a likely allergen.
- **Epinephrine IM is first-line:** 0.01 mg/kg of 1 mg/mL, max 0.5 mg in adults (0.3 mg in many children), into the lateral thigh. Repeat every 5 to 15 minutes as needed.
- Antihistamines and steroids are secondary and do not treat shock or airway swelling.

## Sepsis
- Suspected infection plus signs of organ dysfunction. Screening tools such as qSOFA look for RR at least 22, altered mentation and SBP 100 or less.
- Fluid resuscitation, early notification and pressors (norepinephrine preferred) for persistent hypotension.`,
    questions: [
      { k: "pm-tox-01", q: "What is the first-line medication for anaphylaxis with hypotension and wheezing?",
        c: ["Diphenhydramine IV", "Epinephrine IM, 1 mg/mL, in the lateral thigh", "Methylprednisolone IV", "Albuterol nebulizer"], a: 1,
        x: "Epinephrine reverses vasodilation, bronchospasm and airway edema. The others are adjuncts.", d: 1 },
      { k: "pm-tox-02", q: "An overdose patient has a QRS of 0.16 s, hypotension and a seizure. A tricyclic antidepressant is suspected. Which treatment addresses the cardiac toxicity?",
        c: ["Naloxone", "Sodium bicarbonate", "Flumazenil", "Atropine"], a: 1,
        x: "Sodium bicarbonate overcomes the sodium-channel blockade and narrows the QRS.", d: 2 },
      { k: "pm-tox-03", q: "A farm worker has pinpoint pupils, profuse salivation, wheezing with heavy secretions and a HR of 44. What is the key antidote?",
        c: ["Naloxone", "Atropine", "Glucagon", "Hydroxocobalamin"], a: 1,
        x: "This is cholinergic toxicity (likely organophosphate). Atropine is titrated until secretions dry; pralidoxime is added.", d: 2 },
      { k: "pm-tox-04", q: "When giving naloxone to a suspected opioid overdose, the goal is to:",
        c: ["Fully wake the patient", "Restore adequate spontaneous breathing", "Make the pupils dilate", "Prevent all future overdoses"], a: 1,
        x: "Titrating to breathing avoids precipitating violent withdrawal, vomiting and refusal of care.", d: 1 },
      { k: "pm-tox-05", q: "A patient who overdosed on metoprolol remains bradycardic and hypotensive after atropine. Which drug is a classic antidote?",
        c: ["Glucagon", "Flumazenil", "Naloxone", "Physostigmine"], a: 0,
        x: "Glucagon raises cAMP through a pathway that bypasses beta receptors.", d: 2 },
      { k: "pm-tox-06", q: "A patient with a UTI has RR 26, new confusion and SBP 92. These findings are most concerning for:",
        c: ["Simple dehydration", "Sepsis", "Hypoglycemia", "Anxiety"], a: 1,
        x: "Suspected infection plus all three qSOFA criteria strongly suggests sepsis with organ dysfunction.", d: 2 },
    ],
  },
  {
    slug: "ob-gyn-neonatal",
    domain: MEDICAL,
    title: "Obstetrics and Neonatal Resuscitation",
    summary: "Pregnancy complications, delivery problems and newborn resuscitation.",
    body: `## Pregnancy physiology
- Heart rate rises and blood pressure falls slightly; blood volume rises about 40 to 50 percent, so shock is recognized late.
- **Supine hypotensive syndrome:** the uterus compresses the vena cava. Position the patient on her **left side** or manually displace the uterus.

## Hypertensive disorders
- **Preeclampsia:** hypertension after 20 weeks with headache, vision changes, edema or RUQ pain.
- **Eclampsia:** preeclampsia with seizures. **Magnesium sulfate** (commonly 4 to 6 g IV over 15 to 20 minutes) is the drug of choice.

## Third-trimester bleeding
- **Placenta previa:** painless bright red bleeding.
- **Abruptio placentae:** painful, rigid abdomen, dark bleeding that may be concealed.

## Delivery complications
- **Prolapsed cord:** elevate the presenting part off the cord with a gloved hand, position knee-chest or Trendelenburg, keep the cord moist, and transport fast.
- **Shoulder dystocia:** **McRoberts maneuver** (hyperflex the thighs to the abdomen) with suprapubic pressure.
- **Postpartum hemorrhage:** fundal massage, breastfeeding, TXA or oxytocin per protocol.

## Newborn resuscitation
- Warm, dry, stimulate, and position the airway in the first 30 seconds.
- **HR below 100** or apnea/gasping: **positive-pressure ventilation**. This is the most important step.
- **HR below 60** after 30 seconds of effective PPV: start compressions at a **3:1** ratio (90 compressions and 30 breaths per minute).
- APGAR at 1 and 5 minutes: appearance, pulse, grimace, activity, respiration.`,
    questions: [
      { k: "pm-ob-01", q: "A 36-week pregnant patient with a BP of 170/110 has a tonic-clonic seizure. The drug of choice is:",
        c: ["Magnesium sulfate", "Labetalol", "Oxytocin", "Phenobarbital"], a: 0,
        x: "Magnesium sulfate is the treatment of choice for eclamptic seizures. Benzodiazepines are a backup if magnesium is unavailable.", d: 1 },
      { k: "pm-ob-02", q: "A third-trimester patient has painless, bright red vaginal bleeding. This is most consistent with:",
        c: ["Abruptio placentae", "Placenta previa", "Uterine rupture", "Ectopic pregnancy"], a: 1,
        x: "Previa is classically painless. Abruption is painful with a rigid abdomen.", d: 1 },
      { k: "pm-ob-03", q: "During delivery the umbilical cord presents before the baby. What should you do?",
        c: ["Push the cord back into the uterus", "Clamp and cut the cord", "Elevate the presenting part off the cord and position the mother knee-chest", "Pull gently on the cord to speed delivery"], a: 2,
        x: "Taking pressure off the cord keeps blood flowing to the baby during rapid transport.", d: 2 },
      { k: "pm-ob-04", q: "A newborn has a HR of 80 and weak respirations after warming, drying and stimulating. The next step is:",
        c: ["Chest compressions", "Positive-pressure ventilation", "Epinephrine", "Blow-by oxygen and observe"], a: 1,
        x: "HR below 100 with poor breathing calls for PPV. Ventilation fixes most newborn bradycardia.", d: 2 },
      { k: "pm-ob-05", q: "What compression-to-ventilation ratio is used in newborn resuscitation?",
        c: ["15:2", "30:2", "3:1", "5:1"], a: 2,
        x: "3 compressions to 1 breath, for 90 compressions and 30 breaths per minute.", d: 1 },
      { k: "pm-ob-06", q: "A 34-week pregnant patient becomes dizzy and hypotensive lying flat on the stretcher. The best first action is:",
        c: ["Give a fluid bolus", "Place her on her left side", "Elevate her legs", "Give oxygen by non-rebreather only"], a: 1,
        x: "Left lateral positioning takes the uterus off the inferior vena cava and restores venous return.", d: 1 },
      { k: "pm-ob-07", q: "The baby's head delivers and then retracts against the perineum (turtle sign). What is the first maneuver?",
        c: ["Pull firmly on the head", "McRoberts maneuver with suprapubic pressure", "Fundal pressure", "Push the head back in"], a: 1,
        x: "This is shoulder dystocia. McRoberts widens the pelvic outlet; avoid fundal pressure and traction on the head.", d: 2 },
    ],
  },

  // ------------------------------------------------------------------ OPERATIONS
  {
    slug: "ems-operations",
    domain: OPS,
    title: "EMS Operations, MCI and Legal",
    summary: "START and JumpSTART triage, incident command, hazmat zones, consent and liability.",
    body: `## START triage (adults)
- Can walk: **minor (green)**.
- Not breathing after repositioning the airway: **deceased/expectant (black)**.
- **Respirations over 30:** immediate (red).
- **No radial pulse or capillary refill over 2 seconds:** immediate.
- **Cannot follow simple commands:** immediate.
- Otherwise: **delayed (yellow)**.

## JumpSTART (children)
- Apneic child with a pulse: give **5 rescue breaths**. If breathing resumes, immediate; if not, expectant.
- Respirations under 15 or over 45: immediate.

## Incident command
- ICS and NIMS give one command structure with standard roles: command, operations, planning, logistics and finance/administration.
- Keep span of control at about 3 to 7 (ideally 5) people per supervisor.

## Hazardous materials
- **Hot zone:** contamination. Only trained, protected entry teams.
- **Warm zone:** decontamination corridor.
- **Cold zone:** command, staging and treatment.
- Approach upwind and uphill, and use the Emergency Response Guidebook.

## Legal
- **Negligence** requires duty, breach of duty, damages and proximate cause.
- **Abandonment:** ending care without handing off to equal or higher care.
- A valid **refusal** requires decision-making capacity and informed understanding of the risks. Document thoroughly.
- Implied consent covers unresponsive patients needing emergency care.`,
    questions: [
      { k: "pm-ops-01", q: "Using START triage, an adult who can walk to a designated area is tagged:",
        c: ["Immediate (red)", "Delayed (yellow)", "Minor (green)", "Expectant (black)"], a: 2,
        x: "Walking wounded are minor until re-triaged.", d: 1 },
      { k: "pm-ops-02", q: "Using START, a non-ambulatory adult breathing 34 times per minute is tagged:",
        c: ["Immediate (red)", "Delayed (yellow)", "Minor (green)", "Expectant (black)"], a: 0,
        x: "Respirations over 30 meet the immediate criterion.", d: 1 },
      { k: "pm-ops-03", q: "In JumpSTART, an apneic child with a palpable pulse should receive:",
        c: ["Immediate black tag", "Five rescue breaths, then re-evaluate", "Two minutes of CPR", "A yellow tag"], a: 1,
        x: "Children often arrest from respiratory causes, so JumpSTART gives 5 rescue breaths. If breathing resumes the child is immediate.", d: 2 },
      { k: "pm-ops-04", q: "At a hazmat incident, decontamination takes place in the:",
        c: ["Hot zone", "Warm zone", "Cold zone", "Staging area"], a: 1,
        x: "The warm zone holds the decontamination corridor between the hot and cold zones.", d: 1 },
      { k: "pm-ops-05", q: "Which is NOT one of the elements a plaintiff must prove for negligence?",
        c: ["Duty to act", "Breach of duty", "Intent to cause harm", "Damages caused by the breach"], a: 2,
        x: "Negligence does not require intent. The elements are duty, breach, damages and proximate cause.", d: 2 },
      { k: "pm-ops-06", q: "Which is required for a patient's refusal of care to be valid?",
        c: ["A family member's signature", "Decision-making capacity and an informed understanding of the risks", "Medical control must agree", "The patient must be over 21"], a: 1,
        x: "Capacity plus informed understanding is the core. Many systems also require contacting medical control, but that is protocol, not the legal basis.", d: 2 },
      { k: "pm-ops-07", q: "Leaving a patient at the ED waiting room without giving a report to staff is an example of:",
        c: ["Assault", "Abandonment", "Libel", "Battery"], a: 1,
        x: "Ending care without transferring to someone of equal or higher training is abandonment.", d: 1 },
    ],
  },

  // ------------------------------------------------------------------ CLINICAL JUDGMENT
  {
    slug: "pharmacology-drug-math",
    domain: JUDGMENT,
    title: "Pharmacology and Drug Math",
    summary: "Weight-based dosing, concentrations, drip rates and the rights of medication administration.",
    body: `## Rights of medication administration
Right patient, drug, dose, route, time, documentation, and increasingly right indication and right to refuse.

## The one formula you need
**Volume to give = desired dose / concentration on hand.**
- Example: you want 0.5 mg of a drug supplied as 1 mg in 10 mL (0.1 mg/mL). 0.5 / 0.1 = **5 mL**.

## Weight-based dosing
- Convert pounds to kilograms: **divide by 2.2**.
- Example: fentanyl 1 mcg/kg for an 80 kg patient = 80 mcg. At 50 mcg/mL that is **1.6 mL**.

## Drip rates
**gtt/min = (volume in mL x drip set in gtt/mL) / time in minutes**
- Example: 500 mL over 60 minutes with a 15 gtt/mL set = 500 x 15 / 60 = **125 gtt/min**.

## Percent solutions
- A percent solution is grams per 100 mL. **D10** has 10 g per 100 mL, so 250 mL holds 25 g.

## Pediatric pearls
- Use a length-based tape whenever possible.
- Pediatric cardiac arrest epinephrine is **0.01 mg/kg** (0.1 mg/mL concentration, so 0.1 mL/kg).

## Ketamine
- Dissociative anesthetic; preserves airway reflexes and respiratory drive in most patients and tends to raise heart rate and blood pressure.`,
    questions: [
      { k: "pm-pharm-01", q: "You need to give fentanyl 1 mcg/kg to an 80 kg patient. Fentanyl is supplied as 50 mcg/mL. How many mL do you give?",
        c: ["0.8 mL", "1.6 mL", "2.5 mL", "4 mL"], a: 1,
        x: "80 mcg / 50 mcg per mL = 1.6 mL.", d: 2 },
      { k: "pm-pharm-02", q: "You need to infuse 500 mL over 1 hour using a 15 gtt/mL set. What is the drip rate?",
        c: ["83 gtt/min", "100 gtt/min", "125 gtt/min", "150 gtt/min"], a: 2,
        x: "(500 x 15) / 60 = 125 gtt/min.", d: 2 },
      { k: "pm-pharm-03", q: "How many grams of dextrose are in 250 mL of D10?",
        c: ["10 g", "25 g", "50 g", "100 g"], a: 1,
        x: "10% means 10 g per 100 mL, so 250 mL contains 25 g.", d: 2 },
      { k: "pm-pharm-04", q: "A 20 kg child in cardiac arrest needs epinephrine 0.01 mg/kg. Using 0.1 mg/mL epinephrine, how much do you give?",
        c: ["0.2 mL", "1 mL", "2 mL", "20 mL"], a: 2,
        x: "0.01 x 20 = 0.2 mg. 0.2 mg / 0.1 mg per mL = 2 mL.", d: 3 },
      { k: "pm-pharm-05", q: "A patient weighs 176 lb. What is the weight in kilograms?",
        c: ["70 kg", "80 kg", "88 kg", "387 kg"], a: 1,
        x: "176 / 2.2 = 80 kg.", d: 1 },
      { k: "pm-pharm-06", q: "Which statement about ketamine is most accurate?",
        c: ["It commonly causes profound hypotension", "It is a dissociative agent that tends to preserve respiratory drive and raise BP and HR", "It is an opioid agonist reversed by naloxone", "It is a paralytic"], a: 1,
        x: "Ketamine's sympathomimetic effects and preserved airway reflexes make it useful for analgesia, sedation and induction in unstable patients.", d: 2 },
    ],
  },
  {
    slug: "assessment-shock-recognition",
    domain: JUDGMENT,
    title: "Assessment and Shock Recognition",
    summary: "Spotting compensated shock, shock index, special populations and pediatric vital signs.",
    body: `## Compensated vs. decompensated shock
- **Early (compensated):** anxiety, tachycardia, cool pale skin, delayed capillary refill, **narrowing pulse pressure**. Blood pressure may be normal.
- **Late (decompensated):** hypotension and altered mental status.
- Don't wait for hypotension to call it shock.

## Shock index
- **Heart rate / systolic BP.** Normal is roughly 0.5 to 0.7. **Above 1.0** suggests significant shock even when vitals look "okay."

## Special populations
- **Older adults:** beta-blockers, pacemakers and stiff vessels blunt tachycardia. A "normal" HR and a SBP of 100 may be shock in a patient whose baseline is 160.
- **Athletes and pregnant patients** also compensate well and decompensate late.

## Pediatric pearls
- Hypotension in children 1 to 10 years: SBP below **70 + (2 x age in years)**.
- Children compensate for a long time, then crash. **Bradycardia in a hypoxic child is a pre-arrest sign.**
- Use the Pediatric Assessment Triangle: appearance, work of breathing, circulation to skin.

## Building a differential
Start broad, then narrow with history (OPQRST, SAMPLE), focused exam and tools (12-lead, glucose, EtCO2). Treat the worst likely cause first.`,
    questions: [
      { k: "pm-cj-01", q: "Which finding is an early sign of compensated hypovolemic shock?",
        c: ["Hypotension", "Tachycardia with a narrowing pulse pressure", "Bradycardia", "Fixed, dilated pupils"], a: 1,
        x: "Catecholamines raise HR and constrict vessels, which raises diastolic pressure and narrows the pulse pressure. Hypotension is late.", d: 1 },
      { k: "pm-cj-02", q: "A trauma patient has HR 120 and BP 100/70. What is the shock index, and what does it suggest?",
        c: ["0.6, normal", "0.83, normal", "1.2, significant shock likely", "1.7, normal for trauma"], a: 2,
        x: "120 / 100 = 1.2. A shock index above 1.0 suggests significant blood loss or shock.", d: 2 },
      { k: "pm-cj-03", q: "A 78-year-old on metoprolol fell and has pelvic pain. HR 72, BP 104/68. Her usual BP is 160/90. You should:",
        c: ["Reassure her that her vitals are normal", "Suspect shock, since the beta-blocker can mask tachycardia", "Treat for neurogenic shock", "Give nitroglycerin for the high usual BP"], a: 1,
        x: "Beta-blockers prevent compensatory tachycardia, and a pressure 56 mmHg below her baseline is a large drop.", d: 3 },
      { k: "pm-cj-04", q: "What is the lower limit of normal systolic BP for a 6-year-old?",
        c: ["70 mmHg", "76 mmHg", "82 mmHg", "90 mmHg"], a: 2,
        x: "70 + (2 x 6) = 82 mmHg. Below that is hypotension.", d: 2 },
      { k: "pm-cj-05", q: "A hypoxic 2-year-old with respiratory distress drops from a HR of 160 to 70. This indicates:",
        c: ["Improvement after oxygen", "Impending cardiopulmonary arrest", "A normal toddler heart rate", "Vagal response to crying"], a: 1,
        x: "Bradycardia in a hypoxic child is a pre-arrest sign. Ventilate immediately.", d: 2 },
      { k: "pm-cj-06", q: "Which tool helps you judge how sick a child is from the doorway?",
        c: ["APGAR score", "Pediatric Assessment Triangle", "Rule of nines", "Cincinnati Stroke Scale"], a: 1,
        x: "The PAT looks at appearance, work of breathing and circulation to the skin before you touch the child.", d: 1 },
    ],
  },
];
