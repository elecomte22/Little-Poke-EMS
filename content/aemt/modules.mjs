// AEMT topic modules with level-up quiz questions.
// Draft content written for alpha review: verify against your local protocols, the
// 2025 AHA guidelines and the National EMS Scope of Practice Model before relying on it.
// Question shape is documented in content/paramedic/modules.mjs.

const AIRWAY = "Airway, Respiration and Ventilation";
const CARDIO = "Cardiology and Resuscitation";
const TRAUMA = "Trauma";
const MEDICAL = "Medical/OB/GYN";
const OPS = "EMS Operations";
const JUDGMENT = "Clinical Judgment";

export const modules = [
  {
    slug: "aemt-airway", domain: AIRWAY,
    title: "Airway, Supraglottic Devices and Capnography",
    summary: "Respiratory physiology, supraglottic airways, EtCO2 and treating bronchospasm and pulmonary edema.",
    body: `## Oxygenation is not ventilation
- **Oxygenation** gets oxygen into the blood (SpO2).
- **Ventilation** moves air and removes CO2 (**EtCO2, normally 35 to 45 mmHg**).
- Minute volume = tidal volume x respiratory rate. Shallow breaths mostly move dead space (about 150 mL in an adult).

## Supraglottic airways
- For unresponsive patients with **no gag reflex** when BVM is not enough or in cardiac arrest.
- Avoid with an intact gag reflex, caustic ingestion or known esophageal disease (device dependent).
- Confirm with chest rise, bilateral breath sounds, a quiet epigastrium and **waveform capnography**. Recheck after every move.
- They do not fully protect against aspiration.

## Reading EtCO2
- **High:** hypoventilation. **Low:** hyperventilation or poor perfusion.
- **Shark fin:** bronchospasm.
- **Sudden loss of waveform:** displaced device, disconnection or arrest.
- **Sudden rise during CPR:** possible ROSC.

## Ventilation with an advanced airway in arrest
1 breath every 6 seconds with continuous compressions.

## Bronchospasm and edema
- Asthma and COPD: albuterol 2.5 mg by nebulizer, with ipratropium if your protocol allows.
- Pulmonary edema: sit upright, CPAP, and nitroglycerin if blood pressure allows.`,
    questions: [
      { k: "aemt-aw-01", q: "A patient breathes 30 times a minute with a tidal volume of 200 mL. Dead space is 150 mL. What is the alveolar minute volume?",
        c: ["1,500 mL", "4,500 mL", "6,000 mL", "10,500 mL"], a: 0,
        x: "(200 - 150) x 30 = 1,500 mL. Total minute volume looks fine at 6,000 mL, but little air reaches the alveoli.", d: 3 },
      { k: "aemt-aw-02", q: "Which patient is suited to a supraglottic airway?",
        c: ["Responsive to pain with a gag reflex", "Alert with severe asthma", "Unresponsive after swallowing drain cleaner", "In cardiac arrest with no gag reflex"], a: 3,
        x: "The patient must be unresponsive without a gag reflex. Caustic ingestion is a contraindication because the tissue may be damaged.", d: 1 },
      { k: "aemt-aw-03", q: "What does an EtCO2 of 68 mmHg in a sedated, slowly breathing patient show?",
        c: ["Hyperventilation", "Hypoventilation", "Good perfusion", "A displaced sensor"], a: 1,
        x: "CO2 builds up when ventilation is inadequate. Assist breathing even if SpO2 still looks acceptable.", d: 2 },
      { k: "aemt-aw-04", q: "During CPR with a supraglottic airway, EtCO2 jumps from 14 to 42 mmHg. This most likely means:",
        c: ["The airway is displaced", "Ventilations are too fast", "Return of spontaneous circulation", "Compressions are too shallow"], a: 2,
        x: "Restored blood flow suddenly carries much more CO2 to the lungs. Check for a pulse at the next rhythm check.", d: 2 },
      { k: "aemt-aw-05", q: "After moving a patient with a supraglottic airway to the stretcher, the capnography waveform goes flat. What should you do first?",
        c: ["Check the patient and the airway position", "Replace the battery", "Give albuterol", "Increase the ventilation rate"], a: 0,
        x: "A flat line after a move means a displaced airway until proven otherwise. If you cannot confirm placement, remove it and use a BVM.", d: 2 },
      { k: "aemt-aw-06", q: "At what rate should you ventilate an adult in cardiac arrest who has an advanced airway?",
        c: ["1 breath every 3 seconds", "1 breath every 6 seconds", "2 breaths every 15 compressions", "20 breaths per minute"], a: 1,
        x: "Give 1 breath every 6 seconds while compressions continue without pausing.", d: 1 },
      { k: "aemt-aw-07", q: "What is the usual adult dose of nebulized albuterol?",
        c: ["0.25 mg", "0.5 mg", "2.5 mg", "25 mg"], a: 2,
        x: "Albuterol 2.5 mg by nebulizer is the standard dose. The 0.5 mg figure is the usual ipratropium dose.", d: 1 },
      { k: "aemt-aw-08", q: "Which effect of albuterol should you expect as a side effect?",
        c: ["Bradycardia and sweating", "Pinpoint pupils", "Sleepiness and dry skin", "Tachycardia and tremor"], a: 3,
        x: "Albuterol mainly affects beta-2 receptors but has some beta-1 effect, so the heart rate rises and tremor is common.", d: 1 },
    ],
  },
  {
    slug: "aemt-cardiology", domain: CARDIO,
    title: "Cardiology and Resuscitation",
    summary: "Cardiac physiology, acute coronary syndrome, heart failure and arrest care at the AEMT level.",
    body: `## Physiology
- **Cardiac output = stroke volume x heart rate.**
- **Preload** is the filling of the heart. **Afterload** is the resistance it pumps against.
- Coronary arteries fill mainly during **diastole**.
- Conduction: SA node, AV node, bundle of His, bundle branches, Purkinje fibers.

## Acute coronary syndrome
- Aspirin 162 to 324 mg chewed.
- Nitroglycerin 0.4 mg SL every 5 minutes, up to 3 doses. Avoid with systolic below 100 (per protocol), recent sildenafil-type drugs or suspected **right ventricular infarction**, because these patients depend on preload.
- Oxygen only if SpO2 is below **90 percent** or the patient is in distress.
- Acquire and transmit a **12-lead ECG** early and go to a PCI center.
- Start an IV, but do not delay transport.

## Heart failure
- **Left:** crackles, dyspnea, pink sputum.
- **Right:** distended neck veins, swollen legs, enlarged liver.

## Cardiac arrest
- CPR and defibrillation come before IV access and airway devices.
- **IV is tried first. Use IO if IV access fails or is not feasible** (2025 AHA).
- Epinephrine 1 mg of 0.1 mg/mL IV/IO every 3 to 5 minutes, where your scope allows.
- Look for reversible causes (Hs and Ts).

## Post-ROSC
Avoid hypoxia and hypotension, titrate ventilation to EtCO2 of 35 to 45 mmHg, and get a 12-lead.`,
    questions: [
      { k: "aemt-ca-01", q: "What does preload refer to?",
        c: ["Resistance the ventricles pump against", "Strength of each ventricular contraction", "Blood filling the ventricles before contraction", "Speed of conduction through the ventricles"], a: 2,
        x: "Preload is the stretch from venous return at the end of diastole. Arterial resistance is afterload.", d: 1 },
      { k: "aemt-ca-02", q: "A patient with an inferior heart attack and suspected right ventricular involvement has a BP of 98/60. Which drug is most dangerous?",
        c: ["Nitroglycerin", "Aspirin", "Oxygen", "Normal saline"], a: 0,
        x: "A failing right ventricle depends on preload. Nitroglycerin drops preload and can cause severe hypotension.", d: 3 },
      { k: "aemt-ca-03", q: "You are treating an adult in cardiac arrest. What access strategy matches the 2025 AHA guidelines?",
        c: ["IO first for every patient, then IV after ROSC", "Delay all access until ROSC is achieved", "Give all drugs IM until the hospital", "Try IV first, IO if IV fails or is not feasible"], a: 3,
        x: "Trials did not show better outcomes with IO first. IV is the preferred first attempt, with IO as backup.", d: 2 },
      { k: "aemt-ca-04", q: "Which findings suggest right-sided heart failure?",
        c: ["Crackles and pink sputum", "Neck vein distention and swollen legs", "Wheezing and barking cough", "Dry skin and thirst"], a: 1,
        x: "Blood backs up into the body when the right ventricle fails. Left-sided failure backs up into the lungs.", d: 1 },
      { k: "aemt-ca-05", q: "A patient has crushing chest pain, SpO2 of 97% on room air and no respiratory distress. What is correct about oxygen?",
        c: ["It is not routinely needed", "Give 15 L/min by non-rebreather", "Apply CPAP", "Give it before aspirin"], a: 0,
        x: "Extra oxygen does not help patients with normal saturation. Give it if SpO2 is below 90% or they are in distress.", d: 2 },
      { k: "aemt-ca-06", q: "A patient has a stroke volume of 70 mL and a heart rate of 80. What is the cardiac output?",
        c: ["1.1 L/min", "3.5 L/min", "5.6 L/min", "15 L/min"], a: 2,
        x: "70 mL x 80 = 5,600 mL/min, or 5.6 L/min.", d: 2 },
      { k: "aemt-ca-07", q: "Which action has the highest priority in a witnessed adult cardiac arrest?",
        c: ["Starting an IV", "Placing a supraglottic airway", "Checking blood glucose", "Compressions and early defibrillation"], a: 3,
        x: "Compressions and defibrillation have the strongest link to survival. Access and airways must not interrupt them.", d: 1 },
      { k: "aemt-ca-08", q: "After ROSC, a ventilated patient has an EtCO2 of 24 mmHg and is being bagged 24 times a minute. You should:",
        c: ["Bag faster", "Slow the ventilation rate", "Stop ventilating", "Resume compressions"], a: 1,
        x: "The patient is being hyperventilated, which reduces blood flow to the brain. Slow down and aim for 35 to 45 mmHg.", d: 2 },
    ],
  },
  {
    slug: "aemt-trauma", domain: TRAUMA,
    title: "Trauma and Hemorrhagic Shock",
    summary: "Stages of blood loss, permissive hypotension, chest and head trauma, burns and crush injury.",
    body: `## Hemorrhagic shock (adult)
- **Class I:** up to 15 percent loss, few signs.
- **Class II:** 15 to 30 percent, fast pulse, narrow pulse pressure, anxiety.
- **Class III:** 30 to 40 percent, falling blood pressure, confusion.
- **Class IV:** over 40 percent, lethargic, near arrest.

## Trauma fluids
- Stop the bleeding first. IV access must not delay transport.
- Give isotonic crystalloid in small boluses (such as 250 mL) to reach a systolic of about **80 to 90** or a radial pulse in uncontrolled bleeding.
- With **traumatic brain injury**, hypotension is harmful. Keep systolic at **110 or higher** in adults.
- Too much crystalloid dilutes clotting factors, cools the patient and raises pressure on clots.

## The lethal triad
**Hypothermia, acidosis and coagulopathy.** Warm fluids and keep the patient covered.

## Burns
- Fluid need for a large burn in adults: 2 mL x kg x percent burned over 24 hours (4 mL for electrical burns), half in the first 8 hours. Follow local protocol.
- Watch for airway burns: hoarseness, soot, singed nasal hair.

## Crush injury
Releasing a limb trapped for hours can release potassium and acid. Start IV fluid **before** release, per protocol.

## Head injury
Prevent hypoxia. Ventilate to normal EtCO2. Mild hyperventilation (EtCO2 30 to 35) is only for signs of active herniation.`,
    questions: [
      { k: "aemt-tr-01", q: "A stabbing victim with uncontrolled abdominal bleeding is alert, with a BP of 86/60. No head injury. What is the best fluid plan?",
        c: ["2 liters wide open through two large-bore IVs", "Steady infusion to bring systolic up to 120 or higher", "No fluid at all, even if the radial pulse is lost", "Small boluses only as needed to keep systolic about 80 to 90"], a: 3,
        x: "Permissive hypotension supports vital organs without breaking up clots. Surgery is the definitive care, so go now.", d: 2 },
      { k: "aemt-tr-02", q: "Why is permissive hypotension avoided in a patient with severe traumatic brain injury?",
        c: ["It causes a dangerous rise in blood sugar", "The injured brain needs adequate perfusion pressure", "It makes pupil checks impossible to interpret", "It speeds up clotting in the brain's vessels"], a: 1,
        x: "Swelling raises pressure in the skull, so a higher blood pressure is needed to push blood into the brain.", d: 2 },
      { k: "aemt-tr-03", q: "Which three problems make up the lethal triad of trauma?",
        c: ["Hypothermia, acidosis, coagulopathy", "Hypoxia, hypotension, hyperglycemia", "Bradycardia, hypertension, irregular breathing", "Tachycardia, fever, hypotension"], a: 0,
        x: "Each one makes the others worse. Bradycardia with hypertension and irregular breathing is Cushing's triad.", d: 1 },
      { k: "aemt-tr-04", q: "An 80 kg adult has 30% partial-thickness thermal burns. Using 2 mL x kg x % burned, how much fluid is due in the first 8 hours?",
        c: ["1,200 mL", "4,800 mL", "2,400 mL", "9,600 mL"], a: 2,
        x: "2 x 80 x 30 = 4,800 mL over 24 hours. Half, 2,400 mL, is given in the first 8 hours from the time of the burn.", d: 3 },
      { k: "aemt-tr-05", q: "A worker's leg has been pinned under concrete for 5 hours. What should be done before the weight is lifted, per protocol?",
        c: ["Give nitroglycerin", "Start IV fluids", "Give oral fluids", "Massage the leg"], a: 1,
        x: "Release can send potassium, acid and myoglobin into the circulation. Fluid beforehand helps protect the heart and kidneys. Request ALS.", d: 3 },
      { k: "aemt-tr-06", q: "An adult trauma patient is confused with a pulse of 130, respirations of 34 and a BP of 82/50. This best fits which class of hemorrhage?",
        c: ["Class I", "Class II", "No significant blood loss", "Class III"], a: 3,
        x: "Falling blood pressure with confusion usually appears at 30 to 40 percent blood loss, which is class III.", d: 2 },
      { k: "aemt-tr-07", q: "A burn patient has a hoarse voice and soot around the nose. What is your main concern?",
        c: ["Airway swelling and obstruction", "Fluid overload from IV fluids", "Infection of the burned skin", "Low blood sugar from stress"], a: 0,
        x: "Hoarseness and soot suggest an inhalation injury. The airway can swell shut quickly, so request ALS and transport early.", d: 1 },
    ],
  },
  {
    slug: "aemt-medical", domain: MEDICAL,
    title: "Medical Emergencies",
    summary: "Diabetes, anaphylaxis, overdose, stroke, seizures and sepsis with AEMT treatments.",
    body: `## Hypoglycemia
- **Dextrose IV:** 10 percent (D10) is widely preferred. 100 mL of D10 contains 10 g. 50 mL of D50 contains 25 g.
- **Glucagon** 1 mg IM for adults when there is no IV. It works by releasing liver glycogen, so it can fail in malnourished patients or those with alcohol use disorder. It takes 10 to 20 minutes.
- D50 damages tissue if it leaks, so confirm the IV is patent.

## Hyperglycemia
DKA and HHS patients are dehydrated. Give isotonic fluid per protocol.

## Anaphylaxis
- **Epinephrine 1 mg/mL, 0.3 to 0.5 mg IM** in the outer thigh. Repeat every 5 to 15 minutes if needed.
- Children: 0.01 mg/kg IM, up to 0.3 mg.
- IV fluid for low blood pressure and albuterol for wheezing come **after** epinephrine.

## Opioid overdose
Ventilate first. Naloxone 0.4 to 2 mg IV, IM or IN, titrated to **breathing**, not wakefulness. It wears off before many opioids, so watch for recurrence.

## Stroke
Check glucose, record last known well, notify the stroke center. Give dextrose only if hypoglycemia is confirmed.

## Sepsis
Infection plus poor perfusion. A **low EtCO2 (25 mmHg or less)** supports it. Give oxygen, IV fluid boluses and early notification.

## Seizures
Status epilepticus is over 5 minutes, or repeated seizures without waking. Manage the airway, check glucose and call ALS for a benzodiazepine.`,
    questions: [
      { k: "aemt-md-01", q: "An unresponsive patient has a glucose of 34 mg/dL and you cannot get an IV. What is the best treatment?",
        c: ["Oral glucose", "Glucagon 1 mg IM", "Naloxone 2 mg IN", "D50 given IM"], a: 1,
        x: "Glucagon works without IV access. Nothing goes by mouth, and dextrose must never be given IM.", d: 1 },
      { k: "aemt-md-02", q: "In which patient is glucagon least likely to work?",
        c: ["A teenager with diabetes who skipped lunch", "A well-nourished adult who took extra insulin", "A malnourished patient with alcohol use disorder", "An athlete who is hypoglycemic after a short run"], a: 2,
        x: "Glucagon needs glycogen stored in the liver. Malnutrition and alcohol use disorder deplete it.", d: 2 },
      { k: "aemt-md-03", q: "What is the correct first treatment for an adult with anaphylaxis, wheezing and a BP of 78/40?",
        c: ["1 liter of normal saline by rapid IV infusion", "Albuterol 2.5 mg by nebulizer", "Diphenhydramine 50 mg IM or slow IV", "Epinephrine 1 mg/mL, 0.3 to 0.5 mg IM"], a: 3,
        x: "IM epinephrine reverses the vessel dilation and bronchospasm. The other treatments are added afterward.", d: 1 },
      { k: "aemt-md-04", q: "What is the main goal when titrating naloxone?",
        c: ["Adequate breathing", "Full alertness", "Dilated pupils", "A heart rate above 100"], a: 0,
        x: "Enough to restore breathing is enough. Full reversal can cause withdrawal, vomiting and agitation.", d: 1 },
      { k: "aemt-md-05", q: "You give 250 mL of D10. How many grams of dextrose is that?",
        c: ["2.5 g", "10 g", "25 g", "50 g"], a: 2,
        x: "D10 is 10 g per 100 mL, so 250 mL contains 25 g, the same as 50 mL of D50.", d: 2 },
      { k: "aemt-md-06", q: "Which set of findings best supports sepsis?",
        c: ["Temp 98.4 F, HR 72, EtCO2 38", "Temp 102.6 F, HR 124, RR 28, EtCO2 20", "Temp 98.6 F, HR 54, EtCO2 50", "Temp 99 F, HR 88, EtCO2 40"], a: 1,
        x: "Fever, tachycardia, fast breathing and an EtCO2 of 25 or less suggest infection with poor perfusion.", d: 2 },
      { k: "aemt-md-07", q: "Forty minutes after naloxone restored breathing, a patient becomes drowsy with respirations of 6. The most likely reason is:",
        c: ["The patient is allergic to naloxone", "The patient has become hyperglycemic", "The naloxone dose was too large", "The naloxone wore off before the opioid"], a: 3,
        x: "Many opioids last longer than naloxone's 30 to 90 minutes. Support breathing and repeat the dose.", d: 1 },
      { k: "aemt-md-08", q: "A patient has been seizing for 7 minutes. Which action is within AEMT care and most urgent?",
        c: ["Support the airway and oxygenation, and request ALS", "Insert an OPA between the teeth", "Give oral glucose", "Wait for the seizure to stop on its own"], a: 0,
        x: "This is status epilepticus. Prevent hypoxia, check glucose and arrange a benzodiazepine through ALS.", d: 2 },
    ],
  },
  {
    slug: "aemt-ob-peds", domain: MEDICAL,
    title: "OB, Newborn, Pediatric and Environmental Care",
    summary: "Pregnancy complications, newborn resuscitation, pediatric dosing, heat, cold, bites and dialysis patients.",
    body: `## Pregnancy
- **Ectopic pregnancy:** early pregnancy, one-sided pain, possible shock. Treat as internal bleeding.
- **Preeclampsia:** BP of 140/90 or higher after 20 weeks, headache, vision changes. A seizure makes it **eclampsia**. Keep the patient calm, on the left side, and call ALS for magnesium.
- **Postpartum hemorrhage:** massage the uterus, let the baby breastfeed, give fluids and transport.
- Blood volume is up by about 40 to 50 percent late in pregnancy, so shock signs appear **late**.

## Newborn
Warm, dry and stimulate. Ventilate if the heart rate is under 100. Compress at 3:1 if under 60 after effective ventilation.

## Pediatrics
- Fluid bolus: **20 mL/kg** isotonic crystalloid (10 mL/kg for newborns or heart problems). Reassess after each one.
- Use a length-based tape for weight and doses.
- Common IO site: proximal tibia.
- Dehydration: sunken fontanelle, no tears, few wet diapers.

## Environmental
- **Heat stroke:** altered mental status. Cool first, transport second.
- **Severe hypothermia:** handle gently, because rough movement can trigger ventricular fibrillation.
- **Pit viper bite:** keep the limb still at about heart level and mark the swelling. No tourniquet, ice or cutting.

## Dialysis patients
Never take a blood pressure or start an IV in the arm with a fistula. Missed dialysis can cause high potassium and fluid overload.`,
    questions: [
      { k: "aemt-op-01", q: "A 25-year-old with a missed period has sudden one-sided lower abdominal pain. BP is 84/52 and pulse 128. What should you suspect?",
        c: ["Acute appendicitis", "Urinary tract infection", "Ruptured ectopic pregnancy", "Placenta previa"], a: 2,
        x: "Early pregnancy, one-sided pain and shock point to a ruptured ectopic pregnancy. Previa occurs later and is usually painless.", d: 2 },
      { k: "aemt-op-02", q: "A dehydrated 15 kg child has poor perfusion. What is the first isotonic fluid bolus at 20 mL/kg?",
        c: ["300 mL", "150 mL", "75 mL", "750 mL"], a: 0, x: "20 mL x 15 kg = 300 mL. Reassess lungs and perfusion before repeating.", d: 1 },
      { k: "aemt-op-03", q: "A woman 35 weeks pregnant has a BP of 170/112, a severe headache and blurred vision. What complication are you preparing for?",
        c: ["Hypoglycemia", "Cord prolapse", "Anaphylaxis", "A seizure"], a: 3,
        x: "These are signs of severe preeclampsia, which can progress to eclampsia. Reduce light and noise, position on the left side and call ALS.", d: 2 },
      { k: "aemt-op-04", q: "A mother is bleeding heavily after delivering the placenta. The uterus feels soft. What should you do first?",
        c: ["Pack the vagina with gauze", "Massage the uterus firmly", "Lay her on her right side", "Give nitroglycerin"], a: 1,
        x: "A soft uterus is not contracting, which is the most common cause of postpartum bleeding. Never pack the vagina.", d: 1 },
      { k: "aemt-op-05", q: "A dialysis patient has a working fistula in the left arm. Where should you start an IV?",
        c: ["In the fistula", "In the left hand", "In the right arm", "In the left upper arm"], a: 2,
        x: "Avoid IVs and blood pressures in the fistula arm to protect the access.", d: 1 },
      { k: "aemt-op-06", q: "Which care is correct for a rattlesnake bite to the hand?",
        c: ["Apply a tight tourniquet above the elbow", "Cut across the wound and suction the venom", "Pack the hand in ice and keep it above the heart", "Keep the arm still and mark the edge of the swelling"], a: 3,
        x: "Limit movement, remove rings, track swelling with a pen and time, and transport for antivenom.", d: 1 },
      { k: "aemt-op-07", q: "Why must a severely hypothermic patient be moved gently?",
        c: ["Rough handling can trigger ventricular fibrillation", "The skin tears easily when it is cold", "Movement quickly raises the blood sugar", "Movement pushes frostbite into deeper tissue"], a: 0,
        x: "A very cold heart is irritable. Keep the patient flat, handle gently and warm the trunk.", d: 2 },
      { k: "aemt-op-08", q: "Why may signs of shock appear late in a woman in her third trimester?",
        c: ["Her heart rate is lower than normal", "Her blood volume is higher than normal", "Her blood pressure is always high", "The baby supplies her with blood"], a: 1,
        x: "Extra blood volume lets her lose a lot before signs appear. The baby may already be in trouble.", d: 2 },
    ],
  },
  {
    slug: "aemt-operations", domain: OPS,
    title: "EMS Operations at the AEMT Level",
    summary: "Scope of practice, medication accountability, sharps safety, incident command and triage.",
    body: `## Working within scope
- Your **scope** is set by your state, your agency and your medical director. The national model is a guide.
- **Standard of care** is what a reasonable provider with your training would do.
- **Offline direction** is written protocols. **Online direction** is a live order from a physician.
- Refuse and question an order outside your scope or one that would harm the patient.

## Medication errors
Tell the receiving team and medical direction right away, monitor the patient, document the facts and follow the reporting policy. Never hide an error.

## Sharps and exposure
Drop needles straight into a sharps container. Do not recap. After an exposure wash, report and get evaluated within hours.

## Incident command
- **Command, Operations, Planning, Logistics, Finance.**
- Medical branch: triage, treatment and transport.
- The first crew on scene sets up command until relieved.

## Triage
- START: respirations over 30, no radial pulse or not following commands is **immediate**.
- During START the only treatments are opening the airway and stopping severe bleeding.
- **SALT:** Sort, Assess, Lifesaving interventions, Treatment and/or transport.

## Air transport
Think about it for long ground times, long extrication, or when the patient needs specialty care or critical care skills.`,
    questions: [
      { k: "aemt-ops-01", q: "You realize you gave twice the intended dose of a drug. What should you do first?",
        c: ["Assess the patient and contact medical direction", "Finish the report and omit the error", "Wait to see if symptoms develop", "Tell only your partner"], a: 0,
        x: "Patient safety comes first. Report honestly, monitor and document the facts.", d: 1 },
      { k: "aemt-ops-02", q: "Written protocols that let you treat without calling a physician are an example of:",
        c: ["Online medical direction", "Implied consent", "Offline medical direction", "Reciprocity"], a: 2,
        x: "Offline (indirect) direction includes standing orders, training and quality review. A live radio or phone order is online direction.", d: 1 },
      { k: "aemt-ops-03", q: "At a mass-casualty incident you are the triage officer using START. Which treatment may you give while triaging?",
        c: ["Start an IV", "Give CPR to a pulseless adult", "Splint a fracture", "Control severe bleeding"], a: 3,
        x: "START allows only quick lifesaving steps: opening the airway and controlling major bleeding. Then move on.", d: 2 },
      { k: "aemt-ops-04", q: "A physician on the radio orders a procedure you are not trained or authorized to perform. You should:",
        c: ["Perform it, because a physician's order expands your scope", "Explain that it is outside your scope and ask for another plan", "Acknowledge the order, skip it and tell nobody", "Ask a bystander who is a nurse to perform it for you"], a: 1,
        x: "An order does not expand your scope. State your level clearly and ask for an alternative.", d: 1 },
      { k: "aemt-ops-05", q: "What is the best way to dispose of a used IV needle?",
        c: ["Recap it with both hands, then discard it", "Set it on the bench seat until you arrive", "Hand it to your partner to throw away", "Drop it straight into a sharps container"], a: 3,
        x: "Immediate disposal at the point of use prevents needlestick injuries.", d: 1 },
      { k: "aemt-ops-06", q: "Which incident command section gets supplies and equipment to the scene?",
        c: ["Logistics", "Planning", "Finance", "Operations"], a: 0,
        x: "Logistics supplies resources, Planning tracks information, Operations does the work and Finance tracks cost.", d: 1 },
    ],
  },
  {
    slug: "aemt-iv-pharmacology", domain: JUDGMENT,
    title: "IV Therapy, Fluids and Drug Math",
    summary: "Fluid types, cannula choice, IV complications, drip rates and dose calculations.",
    body: `## Fluids
- **Isotonic** (normal saline, lactated Ringer's): stays mostly in the vessels at first. Used for volume.
- **Hypotonic** (such as 0.45 percent saline): moves water into cells.
- **Hypertonic** (such as 3 percent saline): pulls water out of cells.

## Access
- Smaller gauge number means a **larger** cannula. A short, large catheter flows fastest.
- Do not use a limb with a fistula, mastectomy with lymph node removal, infection or an injury above the site.
- **IO:** do not use a fractured bone or one with a recent IO attempt. A flush is needed for good flow.

## Complications
- **Infiltration:** cool, swollen, painful site. Stop, remove and restart elsewhere.
- **Phlebitis:** warm, red, tender vein.
- **Fluid overload:** crackles, dyspnea, rising blood pressure. Slow to a keep-open rate and sit the patient up.
- **Catheter shear:** never pull the catheter back over the needle.

## Math
- Volume to give = **desired dose / concentration**.
- Drip rate = **(volume in mL x drop factor) / time in minutes**.
- Pounds / 2.2 = kilograms.
- 1 mg = 1,000 mcg. 1 mg/mL epinephrine used to be labeled 1:1,000.

## Onset by route
Fastest to slowest is roughly IV/IO, inhaled, IM, subcutaneous, then oral.`,
    questions: [
      { k: "aemt-iv-01", q: "Order: 500 mL of saline over 60 minutes with a 15 gtt/mL set. What is the drip rate?",
        c: ["33 gtt/min", "125 gtt/min", "83 gtt/min", "250 gtt/min"], a: 1, x: "(500 x 15) / 60 = 125 drops per minute.", d: 2 },
      { k: "aemt-iv-02", q: "Which catheter gives the fastest flow?",
        c: ["22 gauge, 1 inch", "20 gauge, 2 inch", "18 gauge, 2 inch", "14 gauge, 1.25 inch"], a: 3,
        x: "Flow rises sharply with diameter and falls with length, so short and wide is best. A lower gauge number is wider.", d: 1 },
      { k: "aemt-iv-03", q: "An IV site is cool, swollen and painful, and the drip has slowed. What has most likely happened?",
        c: ["Infiltration", "Phlebitis", "Air embolism", "Allergic reaction"], a: 0,
        x: "Fluid is leaking into the tissue. Stop the infusion, remove the catheter and restart at another site.", d: 1 },
      { k: "aemt-iv-04", q: "You need to give 0.3 mg of epinephrine from a 1 mg/mL vial. How much do you draw up?",
        c: ["0.03 mL", "3 mL", "0.3 mL", "0.7 mL"], a: 2, x: "0.3 mg divided by 1 mg/mL is 0.3 mL.", d: 1 },
      { k: "aemt-iv-05", q: "Which fluid is isotonic?",
        c: ["0.45% sodium chloride", "3% sodium chloride", "Sterile water", "Lactated Ringer's"], a: 3,
        x: "Lactated Ringer's and 0.9% saline are isotonic. Half-normal saline is hypotonic and 3% saline is hypertonic.", d: 1 },
      { k: "aemt-iv-06", q: "During a fluid bolus, a patient with heart failure becomes short of breath with new crackles. What should you do first?",
        c: ["Speed up the bolus", "Stop the bolus and sit the patient up", "Lay the patient flat", "Switch to a hypotonic fluid"], a: 1,
        x: "This is fluid overload. Reduce to a keep-open rate, sit the patient upright, give oxygen and consider CPAP.", d: 2 },
      { k: "aemt-iv-07", q: "A child weighs 44 pounds and needs 0.01 mg/kg of epinephrine IM. What is the dose?",
        c: ["0.2 mg", "0.44 mg", "0.02 mg", "2 mg"], a: 0, x: "44 / 2.2 = 20 kg. 20 x 0.01 = 0.2 mg.", d: 2 },
      { k: "aemt-iv-08", q: "Which site must not be used for IO access?",
        c: ["The proximal tibia of an uninjured leg", "The proximal humerus of an uninjured arm", "The tibia of a leg with a tibia fracture", "The distal tibia of an uninjured leg"], a: 2,
        x: "Fluid would leak out through the fracture. Choose an intact bone.", d: 1 },
      { k: "aemt-iv-09", q: "Naloxone comes as 2 mg in 2 mL. You want to give 0.4 mg. What volume is needed?",
        c: ["0.2 mL", "0.4 mL", "0.8 mL", "4 mL"], a: 1, x: "2 mg in 2 mL is 1 mg/mL, so 0.4 mg is 0.4 mL.", d: 1 },
    ],
  },
  {
    slug: "aemt-clinical-judgment", domain: JUDGMENT,
    title: "Clinical Judgment Scenarios",
    summary: "Recognize cues, form a working diagnosis, choose the next step and judge the response.",
    body: `## A repeatable way to think
- **Recognize cues:** what stands out in the scene, history and vital signs?
- **Analyze:** what single problem explains most of the cues?
- **Prioritize:** what will kill the patient first?
- **Plan and act:** choose the treatment that fixes that problem.
- **Evaluate:** did it work? If not, rethink.

## Traps
- **Anchoring:** sticking to the first idea or the dispatch information.
- **Treating the monitor:** if the number does not fit the patient, check the patient first.
- **Doing too much on scene:** time-critical patients need a hospital.

## Patterns worth knowing
- Low blood pressure with **clear lungs:** think volume loss, sepsis or obstruction. Fluid may help.
- Low blood pressure with **crackles:** think pump failure. Be careful with fluid.
- Sudden dyspnea with **clear lungs** and risk factors for clots: pulmonary embolism.
- One-sided absent breath sounds with shock: tension pneumothorax.
- Altered mental status: always check oxygen and glucose.

## Beta-blockers
They can hide the fast pulse of shock. A "normal" pulse in an injured older adult is not reassuring.

## Test tip
Identify the most immediate threat in the stem, then choose the action that addresses it. Assess before treating only when the stem has not already given you the finding.`,
    questions: [
      { k: "aemt-cj-01", q: "A 74-year-old on metoprolol fell down stairs. They are pale and confused with a pulse of 74 and a BP of 96/58. How do you interpret the pulse?",
        c: ["It rules out shock", "It shows good compensation", "It means the patient is in pain", "The beta-blocker may be hiding shock"], a: 3,
        x: "Beta-blockers prevent the expected fast pulse. Pale skin, confusion and a low pressure in an older adult mean shock until proven otherwise.", d: 3 },
      { k: "aemt-cj-02", q: "Six days after knee surgery, a patient has sudden shortness of breath, pulse 126, SpO2 87% and clear lungs. The most likely cause is:",
        c: ["Pulmonary embolism", "Pulmonary edema", "Asthma", "Pneumonia"], a: 0,
        x: "Sudden dyspnea with hypoxia and clear lungs after surgery suggests a clot. Edema and asthma change the lung sounds.", d: 2 },
      { k: "aemt-cj-03", q: "You gave a 500 mL bolus to a hypotensive septic patient. BP rose from 82/48 to 88/52, and the lungs are clear. What is the best next step?",
        c: ["Stop all fluids and observe", "Give nitroglycerin 0.4 mg SL", "Give another bolus and reassess", "Start CPAP and stop the IV"], a: 2,
        x: "The response was partial and there is no sign of overload. Repeat the bolus per protocol and recheck the lungs.", d: 2 },
      { k: "aemt-cj-04", q: "You were dispatched for \"intoxicated male.\" He is confused and sweaty and smells of alcohol. What should you do early on?",
        c: ["Let him sleep it off", "Check his blood glucose", "Call police and leave", "Give naloxone"], a: 1,
        x: "Do not anchor on the dispatch information. Hypoglycemia is common with alcohol use and can look like intoxication.", d: 1 },
      { k: "aemt-cj-05", q: "A patient has a BP of 80/54, crackles to mid-lung and crushing chest pain. Why is a large fluid bolus a poor choice?",
        c: ["It would lower the glucose", "It would cause a fever", "It would slow the heart", "It would worsen pulmonary edema"], a: 3,
        x: "This is cardiogenic shock. The pump cannot handle more volume. Support breathing, transport and call ALS.", d: 2 },
      { k: "aemt-cj-06", q: "After a motorcycle crash, a patient has absent breath sounds on the right, bulging neck veins and a BP of 74/40. What is the most urgent need?",
        c: ["Chest decompression by ALS or the hospital", "Traction splinting of any femur fracture", "2 liters of normal saline wide open", "Nebulized albuterol and ipratropium"], a: 0,
        x: "This is a tension pneumothorax. Fluid will not fix it. Get to a provider who can decompress the chest now.", d: 2 },
      { k: "aemt-cj-07", q: "The pulse oximeter shows 74%, but the patient is pink, alert and speaking in full sentences. What should you do first?",
        c: ["Begin ventilating with a BVM", "Insert a supraglottic airway right away", "Check the probe placement and the pulse signal", "Apply CPAP and prepare for transport"], a: 2,
        x: "The number does not match the patient. Cold fingers, nail polish and movement cause false low readings.", d: 1 },
      { k: "aemt-cj-08", q: "Ten minutes after albuterol, an asthmatic has less wheezing but is drowsy, with an EtCO2 of 62. How do you interpret this?",
        c: ["The treatment worked and the patient is resting", "The patient is tiring and failing", "The patient is anxious and hyperventilating", "The capnography sensor has failed"], a: 1,
        x: "Less wheezing with drowsiness and rising CO2 means less air is moving. Assist ventilations now.", d: 3 },
      { k: "aemt-cj-09", q: "A diabetic patient is unresponsive with snoring respirations. Glucose is 30 mg/dL. What do you do first?",
        c: ["Start an IV", "Give glucagon", "Give oral glucose", "Open the airway"], a: 3,
        x: "Snoring means a partly blocked airway, which is the most immediate threat. Then treat the glucose.", d: 2 },
      { k: "aemt-cj-10", q: "A patient with penetrating chest trauma is 8 minutes from a trauma center. When should you start the IV?",
        c: ["During transport", "Before leaving the scene", "After two sets of vital signs on scene", "Only after calling the hospital"], a: 0,
        x: "Definitive care is surgical. IV access should never lengthen scene time in critical trauma.", d: 1 },
    ],
  },
];
