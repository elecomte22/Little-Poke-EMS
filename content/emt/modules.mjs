// EMT topic modules with level-up quiz questions.
// Draft content written for alpha review: verify against your local protocols, the
// 2025 AHA guidelines and the National EMS Scope of Practice Model before relying on it.
// Question shape is documented in content/paramedic/modules.mjs.

const SCENE = "Scene Size-Up and Safety";
const PRIMARY = "Primary Assessment";
const SECONDARY = "Secondary Assessment";
const TREATMENT = "Patient Treatment and Transport";
const OPS = "Operations";

export const modules = [
  {
    slug: "emt-scene-size-up", domain: SCENE,
    title: "Scene Size-Up and Mechanism of Injury",
    summary: "Safety decisions, crash patterns, blast phases, toxic exposures and resource requests.",
    body: `## Every call, same order
Scene safety, standard precautions, MOI or NOI, number of patients, additional resources, and whether spinal motion restriction is likely.

## Reading a crash
- **Frontal, up and over:** head, neck, chest and abdomen.
- **Frontal, down and under:** knees, femurs, hips and pelvis.
- **Lateral (T-bone):** chest, pelvis and neck on the struck side.
- **Rear-end:** neck (whiplash).
- **Rollover:** unpredictable, with a high risk of ejection.
- Three collisions happen: vehicle, body, then organs.

## Significant mechanism
Ejection, death in the same passenger compartment, major intrusion, a fall of more than **10 feet**, or a pedestrian thrown or run over.

## Blast injuries
- **Primary:** pressure wave, which hurts air-filled organs (lungs, ears, bowel).
- **Secondary:** flying debris.
- **Tertiary:** the patient is thrown.
- **Quaternary:** burns, crush and everything else.

## Toxic and hazmat clues
- **Zones:** hot (contaminated), warm (decontamination), cold (treatment and command).
- NFPA 704 diamond: blue is health, red is fire, yellow is reactivity, white is special hazards.
- Suicide by chemical and confined spaces need specialist teams. Do not enter.

## Violence
Stage until cleared. Keep an exit path, stay between the patient and the door, and leave if the scene changes.`,
    questions: [
      { k: "emt-sc-01", q: "In a frontal collision, an unrestrained driver slid down and under the dashboard. Which injuries should you most expect?",
        c: ["Skull and cervical spine", "Knee, femur and hip", "Forearm and wrist", "Lateral chest"], a: 1,
        x: "In the down-and-under path the knees strike the dash and energy travels up the femurs to the hips and pelvis.", d: 2 },
      { k: "emt-sc-02", q: "On an NFPA 704 placard, what does the blue section describe?",
        c: ["Flammability", "Reactivity", "Special hazards", "Health hazard"], a: 3,
        x: "Blue is health, red is flammability, yellow is reactivity and white is special hazards. Ratings run from 0 to 4.", d: 1 },
      { k: "emt-sc-03", q: "In a hazmat incident, where should an EMT without hazmat training treat patients?",
        c: ["Hot zone", "Warm zone", "Cold zone", "Any zone with gloves on"], a: 2,
        x: "Patients come to you in the cold zone after decontamination.", d: 1 },
      { k: "emt-sc-04", q: "A patient close to an explosion has ringing ears, shortness of breath and no visible wounds. This suggests which type of blast injury?",
        c: ["Primary", "Secondary", "Tertiary", "Quaternary"], a: 0,
        x: "The pressure wave injures air-filled organs such as the ears and lungs, often with no external signs.", d: 2 },
      { k: "emt-sc-05", q: "You find two workers unresponsive at the bottom of a manure pit. What should you do first?",
        c: ["Enter with an N95 mask", "Lower a co-worker on a rope", "Hold your breath and pull them out", "Stay out and request a confined-space rescue team"], a: 3,
        x: "Confined spaces may hold toxic gas or too little oxygen. Would-be rescuers often become victims. An N95 does not supply oxygen.", d: 1 },
      { k: "emt-sc-06", q: "Which crash finding most strongly suggests serious injury to a surviving passenger?",
        c: ["Deployed front and side airbags", "Death of another person in the same compartment", "Broken tail light and bent rear bumper", "Fender damage from a low-speed impact"], a: 1,
        x: "Someone in the same compartment was exposed to similar forces. This is a national field triage mechanism criterion.", d: 2 },
      { k: "emt-sc-07", q: "You arrive at a bus crash with about 20 injured people. After confirming safety, what is your first priority?",
        c: ["Treat the closest patient", "Transport the most critical patient", "Report the situation and request resources", "Start taking vital signs"], a: 2,
        x: "The first crew sizes up, declares a mass-casualty incident, requests resources and begins triage. Leaving with one patient strands the others.", d: 2 },
      { k: "emt-sc-08", q: "A car is struck on the driver's side at an intersection. Which injury pattern should you most expect in the driver?",
        c: ["Chest and pelvis on the struck side", "Both wrists", "Whiplash without other injury", "Bilateral knees"], a: 0,
        x: "Little vehicle structure separates the occupant from a side impact, so the near-side chest, pelvis and neck absorb the force.", d: 2 },
      { k: "emt-sc-09", q: "A patient with fever and a productive cough may have an airborne infection. Besides your own N95, what is a useful step?",
        c: ["Close the vents to keep the air still", "Put a surgical mask on the patient if tolerated", "Place an N95 on the ambulance driver only", "Wait for the fever to break before transport"], a: 1,
        x: "Masking the source reduces spread. Also ventilate the patient compartment and notify the hospital.", d: 2 },
      { k: "emt-sc-10", q: "You are stuck by a contaminated needle. After making the patient safe, what should you do first?",
        c: ["Squeeze the finger and bandage it", "Finish the shift and then report it", "Wait for symptoms", "Wash the area and report it promptly"], a: 3,
        x: "Wash with soap and water and report right away. HIV post-exposure treatment works best when started within hours.", d: 1 },
    ],
  },
  {
    slug: "emt-primary-assessment", domain: PRIMARY,
    title: "Primary Assessment and Transport Priority",
    summary: "Finding life threats, Glasgow Coma Scale, pediatric assessment triangle and load-and-go decisions.",
    body: `## Sequence
General impression, exsanguinating bleeding, responsiveness, airway, breathing, circulation, then the transport decision.

## Glasgow Coma Scale (3 to 15)
- **Eyes:** 4 spontaneous, 3 to voice, 2 to pain, 1 none.
- **Verbal:** 5 oriented, 4 confused, 3 inappropriate words, 2 sounds, 1 none.
- **Motor:** 6 obeys, 5 localizes, 4 withdraws, 3 abnormal flexion, 2 extension, 1 none.

## Perfusion
- Check pulse, skin and bleeding.
- **Capillary refill** over 2 seconds suggests poor perfusion, and is most reliable in children.

## Pediatric assessment triangle
**Appearance, work of breathing, circulation to the skin.** You can do it from across the room. Children compensate well and then crash quickly. **Bradycardia in a sick child usually means hypoxia.**

## High-priority patients
Unresponsive or altered, difficulty breathing, signs of shock, uncontrolled bleeding, chest pain with SBP below 100, severe pain, or complicated birth.

## Scene time
Aim for **10 minutes or less** on scene with critical trauma. Do the rest on the way.`,
    questions: [
      { k: "emt-pa-01", q: "A patient opens their eyes to voice, is confused and obeys commands. What is their GCS?",
        c: ["11", "12", "13", "14"], a: 2, x: "Eyes 3, verbal 4, motor 6 adds up to 13.", d: 2 },
      { k: "emt-pa-02", q: "What are the three parts of the pediatric assessment triangle?",
        c: ["Appearance, work of breathing, circulation to skin", "Airway, breathing, circulation", "Pulse, blood pressure, respirations", "Alertness, temperature, weight"], a: 0,
        x: "The triangle is a hands-off first look that tells you how sick the child is before you touch them.", d: 1 },
      { k: "emt-pa-03", q: "A 3-year-old in respiratory distress becomes sleepy and their heart rate falls from 150 to 56. What does this most likely mean?",
        c: ["The child is improving", "The child has a heart defect", "The child is falling asleep normally", "The child is severely hypoxic and near arrest"], a: 3,
        x: "Bradycardia in a sick child is usually caused by hypoxia. Ventilate now. If the rate stays below 60 with poor perfusion, start CPR.", d: 2 },
      { k: "emt-pa-04", q: "Which patient needs rapid transport most?",
        c: ["Isolated wrist fracture, good pulses", "Rigid abdomen after a fall, pulse 124, pale skin", "Ankle sprain, pain 8 out of 10", "Scalp cut, bleeding controlled, alert"], a: 1,
        x: "A rigid abdomen with tachycardia and pale skin points to internal bleeding, which needs a surgeon.", d: 2 },
      { k: "emt-pa-05", q: "An unresponsive trauma patient has gurgling breaths and a femur fracture. What do you do first?",
        c: ["Splint the femur", "Take a blood pressure", "Suction the airway", "Apply a non-rebreather mask"], a: 2,
        x: "Airway comes before breathing devices, fractures and vital signs unless there is exsanguinating bleeding.", d: 1 },
      { k: "emt-pa-06", q: "You press on a child's fingernail and color returns in 4 seconds in a warm room. This suggests:",
        c: ["Poor perfusion", "Normal circulation", "Fever", "High blood pressure"], a: 0,
        x: "Capillary refill over 2 seconds suggests poor perfusion. Cold surroundings can also slow it.", d: 1 },
      { k: "emt-pa-07", q: "What is the usual target for scene time with a critical trauma patient who is not trapped?",
        c: ["30 minutes or less", "20 minutes or less", "15 minutes or less", "10 minutes or less"], a: 3,
        x: "Treat only life threats on scene and complete the remaining assessment during transport.", d: 1 },
      { k: "emt-pa-08", q: "A responsive patient speaks in two-word sentences and is using neck muscles to breathe. How would you classify them?",
        c: ["Stable, routine transport", "High priority with respiratory distress", "Normal for an anxious patient", "Low priority until SpO2 is measured"], a: 1,
        x: "Two-word speech and accessory muscle use are signs of serious distress. Begin treatment without waiting for a number.", d: 1 },
    ],
  },
  {
    slug: "emt-airway-oxygenation", domain: PRIMARY,
    title: "Airway, Oxygenation and Ventilation",
    summary: "Distress versus failure, adjuncts, BVM, CPAP, oxygen targets and lung sounds.",
    body: `## Distress or failure?
- **Distress:** working hard but still moving air and alert.
- **Failure:** tiring, altered, slow or shallow breathing, cyanosis. **Ventilate with a BVM.**

## Adjuncts
- **OPA:** no gag reflex.
- **NPA:** tolerated with a gag reflex. Measure from the nostril to the earlobe. Avoid with suspected basilar skull fracture or major midface trauma.

## Oxygen
- Titrate to an SpO2 of at least **94 percent** in most patients.
- COPD: about **88 to 92 percent**, but never withhold oxygen from a patient in distress.
- Pulse oximetry can read falsely **normal in carbon monoxide poisoning** and is unreliable with cold hands or shock.

## CPAP
- For alert patients in moderate to severe distress from pulmonary edema, COPD or asthma, per protocol.
- **Do not use** with apnea, inability to follow commands, vomiting, low blood pressure, suspected pneumothorax or facial trauma.

## Lung sounds
- **Wheezes:** narrowed lower airways.
- **Crackles:** fluid.
- **Rhonchi:** mucus in larger airways.
- **Stridor:** upper airway narrowing. Listen on inspiration.

## Stoma patients
Ventilate through the stoma using an infant or child mask, and seal the mouth and nose if air leaks.`,
    questions: [
      { k: "emt-ao-01", q: "Which patient is the best candidate for CPAP?",
        c: ["Apneic with a pulse", "Drowsy, will not follow commands", "Alert, crackles, SpO2 86%, BP 168/94", "Alert, short of breath, BP 78/40"], a: 2,
        x: "CPAP needs an alert, breathing patient with adequate blood pressure. The others need a BVM or have a contraindication.", d: 2 },
      { k: "emt-ao-02", q: "How do you measure a nasopharyngeal airway?",
        c: ["Corner of the mouth to the earlobe", "Tip of the nose to the earlobe", "Nostril to the corner of the eye", "Chin to the Adam's apple"], a: 1,
        x: "Measure from the nostril (tip of the nose) to the earlobe or angle of the jaw. Use water-based lubricant.", d: 1 },
      { k: "emt-ao-03", q: "A high-pitched sound heard on inspiration in a child with a barking cough is:",
        c: ["Stridor", "Crackles", "Rhonchi", "Wheezing"], a: 0,
        x: "Stridor comes from upper airway narrowing. With a barking cough it suggests croup.", d: 1 },
      { k: "emt-ao-04", q: "A house fire victim has a headache and confusion. The pulse oximeter reads 99%. What should you do?",
        c: ["Withhold oxygen because the reading is normal", "Apply 2 L/min by cannula", "Repeat the reading in 10 minutes", "Give high-concentration oxygen"], a: 3,
        x: "A standard oximeter cannot tell carbon monoxide from oxygen on hemoglobin. Treat the patient and exposure, not the number.", d: 2 },
      { k: "emt-ao-05", q: "An asthmatic patient who was struggling to breathe is now drowsy, breathing 8 times a minute with shallow breaths. What do you do?",
        c: ["Assist ventilations with a BVM", "Give a non-rebreather mask", "Help with another inhaler dose", "Apply CPAP"], a: 0,
        x: "This is respiratory failure. The patient is not moving enough air for a mask, inhaler or CPAP to work.", d: 2 },
      { k: "emt-ao-06", q: "Which finding is the best sign that BVM ventilations are effective?",
        c: ["The bag empties without resistance", "The abdomen expands with each breath", "The chest rises with each breath", "The mask fogs up between breaths"], a: 2,
        x: "Visible chest rise is the main sign. An expanding abdomen means air is going into the stomach.", d: 1 },
      { k: "emt-ao-07", q: "A patient with a permanent stoma is not breathing. How should you ventilate?",
        c: ["Insert an OPA and seal the mouth", "Place a child-size mask over the stoma", "Use a nasal cannula at the stoma", "Use abdominal thrusts"], a: 1,
        x: "After a total laryngectomy the mouth and nose no longer connect to the lungs. Ventilate at the stoma.", d: 2 },
      { k: "emt-ao-08", q: "Crackles in both lung bases in a patient who sleeps on three pillows most likely indicate:",
        c: ["Severe asthma attack", "Croup or epiglottitis", "Foreign body obstruction", "Congestive heart failure"], a: 3,
        x: "Orthopnea plus crackles suggests fluid in the lungs from heart failure. Sit the patient upright.", d: 1 },
      { k: "emt-ao-09", q: "Which oxygen saturation target is appropriate for most COPD patients?",
        c: ["70 to 75%", "80 to 84%", "88 to 92%", "98 to 100%"], a: 2,
        x: "Aim for about 88 to 92%, while never withholding oxygen from a hypoxic patient in distress.", d: 1 },
    ],
  },
  {
    slug: "emt-shock-resuscitation", domain: PRIMARY,
    title: "Shock and Cardiac Arrest",
    summary: "Types and stages of shock, CPR and AED decisions, ROSC and special arrest situations.",
    body: `## Shock is poor tissue perfusion
Three causes: a **pump** problem, a **pipe** (vessel) problem, or a **fluid** problem.
- **Hypovolemic:** bleeding, vomiting, burns.
- **Cardiogenic:** the heart fails to pump. Crackles and chest pain.
- **Distributive:** septic, anaphylactic, neurogenic.
- **Obstructive:** tension pneumothorax, tamponade, pulmonary embolism.

## Stages
- **Compensated:** normal blood pressure, fast pulse, anxiety, pale skin.
- **Decompensated:** falling blood pressure, altered mental status.
- Children keep a normal pressure until late.

## Care
Control bleeding, give oxygen, lay flat, prevent heat loss and transport early.

## Cardiac arrest
- 100 to 120 per minute, at least 2 inches in adults, full recoil, minimal pauses.
- Use the AED as soon as it is available.
- **Pregnant, uterus at or above the navel:** move the uterus to the patient's **left by hand** during compressions.
- **Hypothermic, drowning and opioid arrests:** ventilation matters.

## After ROSC
Keep the airway open, breathe for the patient at 1 breath every 6 seconds, titrate oxygen, monitor closely and leave the AED pads on.

## Do not start CPR
Valid DNR, rigor mortis, dependent lividity, decapitation or decomposition.`,
    questions: [
      { k: "emt-sh-01", q: "A trauma patient is anxious, pale and sweaty with a pulse of 122 and BP of 118/76. This is:",
        c: ["Normal for an injured patient", "Decompensated shock", "Compensated shock", "Neurogenic shock"], a: 2,
        x: "The blood pressure is still normal because the body is compensating. Do not wait for it to fall.", d: 2 },
      { k: "emt-sh-02", q: "After a diving accident, a patient cannot move their legs. BP is 80/50, pulse 58, and the skin is warm and dry. Which type of shock is this?",
        c: ["Hypovolemic", "Neurogenic", "Cardiogenic", "Anaphylactic"], a: 1,
        x: "Spinal injury removes sympathetic tone, so vessels dilate and the heart does not speed up.", d: 2 },
      { k: "emt-sh-03", q: "A woman who is 34 weeks pregnant is in cardiac arrest. Along with high-quality CPR, what should you do?",
        c: ["Push the uterus to her left by hand", "Do compressions with her on her right side", "Skip the AED", "Reduce compression depth to 1 inch"], a: 0,
        x: "Moving the uterus takes weight off the vena cava. Compressions and defibrillation are otherwise unchanged.", d: 3 },
      { k: "emt-sh-04", q: "During CPR the patient begins to move and has a strong carotid pulse but is not breathing. You should:",
        c: ["Continue compressions for 2 more minutes", "Remove the AED pads", "Place the patient in the recovery position", "Ventilate once every 6 seconds"], a: 3,
        x: "This is ROSC with apnea. Give rescue breaths, reassess the pulse often and leave the pads in place.", d: 2 },
      { k: "emt-sh-05", q: "In which situation is it appropriate not to start CPR?",
        c: ["The patient is over 90", "Rigor mortis is present", "The family looks upset", "The arrest was not witnessed"], a: 1,
        x: "Rigor mortis is an obvious sign of death. Age and an unwitnessed collapse are not reasons to withhold CPR.", d: 1 },
      { k: "emt-sh-06", q: "Which finding points to cardiogenic rather than hypovolemic shock?",
        c: ["Rapid pulse", "Pale skin", "Crackles in the lungs", "Low blood pressure"], a: 2,
        x: "A failing pump backs fluid up into the lungs. The other findings occur in both types.", d: 2 },
      { k: "emt-sh-07", q: "You are alone and find an unresponsive child with no pulse. You did not see the collapse. What should you do first?",
        c: ["Give about 2 minutes of CPR, then get the AED if none is at hand", "Move the child to your vehicle and drive to the hospital", "Leave right away to find an AED and then start CPR", "Give 5 back blows and 5 abdominal thrusts, then CPR"], a: 0,
        x: "Most pediatric arrests come from breathing problems, so a lone rescuer gives 2 minutes of CPR before leaving. For a witnessed sudden collapse, get help and the AED first.", d: 3 },
      { k: "emt-sh-08", q: "Why should you keep a patient in hemorrhagic shock warm?",
        c: ["To raise the heart rate", "To dilate skin vessels", "To help them sleep", "To help the blood clot"], a: 3,
        x: "Hypothermia impairs clotting. With acidosis and coagulopathy it makes bleeding much more deadly.", d: 2 },
    ],
  },
  {
    slug: "emt-secondary-assessment", domain: SECONDARY,
    title: "Secondary Assessment and Vital Signs",
    summary: "Focused or full exam, vital signs, stroke scales, blood glucose and trending.",
    body: `## Which exam?
- **Significant MOI or unresponsive:** rapid head-to-toe exam.
- **Isolated injury or responsive medical patient:** focused exam based on the complaint.

## Vital signs
- Adult: pulse 60 to 100, respirations 12 to 20, systolic about 90 to 140.
- Lowest acceptable systolic for ages 1 to 10: **70 + (2 x age in years)**.
- **Pulse pressure** is systolic minus diastolic. Narrow suggests blood loss, tamponade or tension pneumothorax. Wide suggests rising pressure in the skull.
- **Cushing's triad:** high blood pressure, slow pulse, irregular breathing.

## Pupils
Pinpoint suggests opioids. One large, unreactive pupil with altered mental status suggests brain swelling or herniation.

## Stroke
- Cincinnati: facial droop, arm drift, abnormal speech.
- Always check **blood glucose**. Low sugar can look like a stroke.

## Blood glucose
Typical fasting range is about 70 to 100 mg/dL. Below **60 to 70 mg/dL** with symptoms is treated as hypoglycemia, per protocol.

## Reassessment
Repeat the primary assessment, vital signs and the effect of treatment: every 5 minutes if unstable, 15 if stable.`,
    questions: [
      { k: "emt-sa-01", q: "What is the lowest acceptable systolic blood pressure for a 5-year-old?",
        c: ["60 mmHg", "80 mmHg", "90 mmHg", "100 mmHg"], a: 1, x: "70 + (2 x 5) = 80 mmHg. A lower reading is hypotension and a late sign of shock.", d: 2 },
      { k: "emt-sa-02", q: "A patient with a head injury has a BP of 210/100, a pulse of 48 and irregular breathing. This indicates:",
        c: ["Hemorrhagic shock", "Neurogenic shock", "A normal stress response", "Rising intracranial pressure"], a: 3,
        x: "This is Cushing's triad, a late sign of brain herniation. Transport to a trauma center immediately.", d: 2 },
      { k: "emt-sa-03", q: "You suspect a stroke. Which quick test can rule out a common condition that mimics it?",
        c: ["Blood glucose", "Temperature", "Orthostatic blood pressure", "Pulse oximetry"], a: 0,
        x: "Hypoglycemia can cause weakness, slurred speech and confusion, and it can be corrected.", d: 1 },
      { k: "emt-sa-04", q: "A patient fell 20 feet and is awake with only arm pain. Which exam should you perform?",
        c: ["Only an exam of the arm", "No exam until the hospital", "A full head-to-toe exam", "A stroke scale"], a: 2,
        x: "A significant mechanism calls for a complete exam. A painful injury can distract from others.", d: 1 },
      { k: "emt-sa-05", q: "Blood pressures over 10 minutes are 120/80, 112/88 and 104/90. What is the trend?",
        c: ["Widening pulse pressure", "Narrowing pulse pressure", "Improving perfusion", "Normal variation"], a: 1,
        x: "Pulse pressure went from 40 to 24 to 14. A narrowing pulse pressure suggests blood loss or an obstructive cause such as tamponade.", d: 3 },
    ],
  },
  {
    slug: "emt-medical-pharmacology", domain: TREATMENT,
    title: "Medical Emergencies and EMT Medications",
    summary: "Chest pain, breathing problems, diabetes, allergy and overdose, with the drugs EMTs give or assist.",
    body: `## Before any drug
Right **patient, drug, dose, route, time** and documentation. Check the expiry date, allergies and your protocol or medical direction.

## Common EMT medications
- **Aspirin:** 162 to 324 mg chewed for suspected heart attack. Not with a true allergy or active bleeding.
- **Nitroglycerin (assist):** 0.4 mg under the tongue every 5 minutes, up to 3 doses. Hold if systolic is below 100 (per protocol), or after sildenafil or a similar drug within 24 to 48 hours.
- **Oral glucose:** awake and able to swallow.
- **Epinephrine auto-injector:** 0.3 mg adult, 0.15 mg child (about 15 to 30 kg), outer mid-thigh.
- **Albuterol inhaler or nebulizer (assist or per protocol):** bronchospasm.
- **Naloxone:** intranasal or auto-injector, given until breathing is adequate.
- **Activated charcoal:** some protocols only, and only if alert.

## Clues
- **Heart attack** may present without chest pain in older adults, women and people with diabetes.
- **DKA:** gradual, high sugar, deep fast breathing, fruity breath, dehydration.
- **Hypoglycemia:** sudden, sweating, confusion.
- **Sepsis:** infection plus altered mental status, fast breathing or low blood pressure.

## Abdominal and behavioral
- A tearing pain into the back with unequal pulses suggests aortic dissection. A pulsating mass suggests an aneurysm, so do not press again.
- Rule out low sugar and hypoxia before you call a problem behavioral. Never restrain a patient **face down**.`,
    questions: [
      { k: "emt-md-01", q: "A man with chest pain wants help taking his nitroglycerin. BP is 142/88. He took sildenafil last night. You should:",
        c: ["Assist with one tablet", "Not give nitroglycerin", "Give half a tablet", "Give it if his pain is above 5"], a: 1,
        x: "Nitroglycerin with an erectile dysfunction drug such as sildenafil can cause severe low blood pressure.", d: 2 },
      { k: "emt-md-02", q: "What is the usual adult dose from an epinephrine auto-injector?",
        c: ["0.03 mg", "0.15 mg", "0.3 mg", "3 mg"], a: 2,
        x: "Adults get 0.3 mg in the outer mid-thigh. The 0.15 mg version is for smaller children.", d: 1 },
      { k: "emt-md-03", q: "A diabetic patient has been ill for 3 days, with deep rapid breathing, fruity breath and dry skin. The most likely problem is:",
        c: ["Diabetic ketoacidosis", "Insulin-induced hypoglycemia", "Acute ischemic stroke", "Anaphylactic reaction"], a: 0,
        x: "Slow onset, dehydration, fruity breath and Kussmaul breathing point to DKA. Hypoglycemia comes on quickly.", d: 1 },
      { k: "emt-md-04", q: "A patient with suspected opioid overdose is breathing 4 times a minute and has a pulse. What is the correct order of care?",
        c: ["Naloxone, then wait to see the effect", "Compressions, then naloxone", "CPAP, then naloxone", "Ventilate with a BVM, then give naloxone"], a: 3,
        x: "Hypoxia is what kills. Breathe for the patient first, then reverse the opioid.", d: 2 },
      { k: "emt-md-05", q: "Which patient should receive oral glucose?",
        c: ["Unresponsive with snoring respirations, glucose 38 mg/dL", "Having an active seizure, glucose 45 mg/dL", "Awake and shaky, swallowing normally, glucose 52 mg/dL", "Awake, thirsty and urinating often, glucose 410 mg/dL"], a: 2,
        x: "Oral glucose needs an awake patient who can protect their airway and swallow.", d: 1 },
      { k: "emt-md-06", q: "A 68-year-old has sudden tearing pain between the shoulder blades and different blood pressures in each arm. What should you suspect?",
        c: ["Muscle strain", "Aortic dissection", "Pneumonia", "Kidney stone"], a: 1,
        x: "Tearing pain to the back with unequal pulses or pressures is classic. Handle gently and transport rapidly.", d: 2 },
      { k: "emt-md-07", q: "Why should a restrained patient never be transported face down?",
        c: ["It can stop them from breathing adequately", "It makes the straps loosen", "It raises the blood sugar", "It is uncomfortable for the crew"], a: 0,
        x: "Prone restraint is linked to asphyxia and sudden death. Keep the patient face up or on their side and monitor constantly.", d: 1 },
      { k: "emt-md-08", q: "An 80-year-old from a nursing home has a urinary infection, new confusion, a respiratory rate of 26 and a BP of 88/50. What should you suspect?",
        c: ["Normal aging", "Migraine", "Hyperglycemia", "Sepsis"], a: 3,
        x: "Infection with confusion, fast breathing and low blood pressure is sepsis. Notify the hospital early.", d: 1 },
    ],
  },
  {
    slug: "emt-trauma-care", domain: TREATMENT,
    title: "Trauma Care and Transport Decisions",
    summary: "Chest injuries, head injury, burns, orthopedic care, spinal motion restriction and trauma center criteria.",
    body: `## Chest
- **Open pneumothorax:** vented chest seal.
- **Tension pneumothorax:** severe distress, absent sounds on one side, low blood pressure, distended neck veins. Lift any seal and transport fast or meet ALS.
- **Flail chest:** two or more adjacent ribs broken in two or more places. Support with positive-pressure ventilation if breathing is inadequate.
- **Tamponade (Beck's triad):** low blood pressure, distended neck veins, muffled heart sounds.

## Head injury
Avoid even brief **hypoxia and hypotension**. Do not hyperventilate routinely.

## Burns: rule of nines (adult)
Head 9, each arm 9, chest and abdomen 18, back 18, each leg 18, genitals 1. The patient's palm with fingers is about 1 percent. Do not count superficial burns.

## Orthopedic
- **Traction splint:** isolated mid-shaft femur fracture. Not with hip, pelvis, knee or lower-leg injury.
- **Pelvic binder:** over the greater trochanters.

## Spinal motion restriction
Consider with altered mental status, midline spinal pain, a neurologic deficit, a distracting injury, or intoxication with a significant mechanism.

## Highest-risk field triage criteria
Penetrating injury to the head, neck, torso or proximal limbs, cannot follow commands, respirations under 10 or over 29, SpO2 under 90 percent, or in ages 10 to 64 a systolic below 90 or a heart rate higher than the systolic. Go to the highest-level trauma center available.`,
    questions: [
      { k: "emt-tr-01", q: "An adult has partial-thickness burns to the entire front of the chest and abdomen and all of one arm. What is the total burn area?",
        c: ["18%", "22.5%", "27%", "36%"], a: 2, x: "The front of the trunk is 18% and one arm is 9%, for a total of 27%.", d: 2 },
      { k: "emt-tr-02", q: "After you seal an open chest wound, the patient becomes more short of breath and the neck veins bulge. What should you do first?",
        c: ["Lift a corner of the seal to release air", "Place a second seal on top of the first", "Lay the patient flat with legs raised", "Apply CPAP to help the lung expand"], a: 0,
        x: "Trapped air is building into a tension pneumothorax. Release it, then replace the seal. CPAP would make it worse.", d: 2 },
      { k: "emt-tr-03", q: "Which injury is suitable for a traction splint?",
        c: ["Hip fracture", "Mid-thigh fracture with a knee injury", "Femur fracture near a pelvic fracture", "Isolated mid-shaft femur fracture"], a: 3,
        x: "Traction pulls against the pelvis and ankle, so injuries to the hip, pelvis, knee or lower leg rule it out.", d: 1 },
      { k: "emt-tr-04", q: "Which trauma patient meets a highest-risk national field triage criterion?",
        c: ["Fall from standing, alert, wrist pain", "Gunshot wound to the abdomen, BP 124/80", "Low-speed crash with neck soreness", "Dog bite to the hand"], a: 1,
        x: "Penetrating injury to the torso qualifies whatever the vital signs. Go to the highest-level trauma center available.", d: 2 },
      { k: "emt-tr-05", q: "Which two problems most worsen outcomes after a severe head injury?",
        c: ["Hypoxia and hypotension", "Fever and nausea", "Pain and anxiety", "Hypertension and tachycardia"], a: 0,
        x: "Even brief low oxygen or low blood pressure greatly raises the risk of death after brain injury.", d: 2 },
    ],
  },
  {
    slug: "emt-ob-peds", domain: TREATMENT,
    title: "Obstetrics, Newborns and Children",
    summary: "Delivery, pregnancy complications, newborn care and common pediatric emergencies.",
    body: `## Normal delivery
Support the head, check for the cord around the neck, guide the shoulders and dry the baby. In a baby who is doing well, wait **at least 60 seconds** before clamping the cord. Signs that the placenta is separating include a gush of blood and a lengthening cord.

## Complications
- **Prolapsed cord:** knees to chest or hips raised, gloved fingers lift the presenting part off the cord, keep the cord moist, and transport fast.
- **Breech:** support the body. If the head does not deliver, make an airway with your fingers and transport.
- **Limb presentation:** never pull. Raise the hips and transport.
- **Placenta previa:** painless bright red bleeding. **Abruption:** painful, rigid uterus.
- **Eclampsia:** seizure in pregnancy, usually with high blood pressure.
- Late pregnancy with low blood pressure: lay on the **left side**.

## Newborn
- **APGAR** at 1 and 5 minutes: Appearance, Pulse, Grimace, Activity, Respirations, each scored 0 to 2.
- Heart rate under **100** or not breathing: ventilate.
- Heart rate under **60** after 30 seconds of good ventilation: compressions at **3:1**.

## Children
- **Croup:** barking cough, low fever, stridor.
- **Epiglottitis:** sudden high fever, drooling, tripod position. Keep the child calm and do not look in the throat.
- **Febrile seizure:** usually brief. Manage the airway and transport.`,
    questions: [
      { k: "emt-ob-01", q: "You see the umbilical cord at the vaginal opening before the baby. What should you do?",
        c: ["Gently push the cord back into the vagina", "Clamp and cut the cord before the baby delivers", "Lift the baby's head off the cord with gloved fingers", "Have the mother sit up and push hard with contractions"], a: 2,
        x: "Pressure from the head cuts off the baby's blood supply. Keep pressure off the cord, raise the hips and transport.", d: 2 },
      { k: "emt-ob-02", q: "One minute after birth a baby has a pink body with blue hands, heart rate 130, a strong cry, active movement and a vigorous cough. What is the APGAR score?",
        c: ["7", "8", "10", "9"], a: 3,
        x: "Appearance 1 (blue hands), pulse 2, grimace 2, activity 2 and respirations 2 total 9.", d: 2 },
      { k: "emt-ob-03", q: "A 4-year-old has a sudden high fever, is drooling and leans forward to breathe. What is the best care?",
        c: ["Keep the child calm and upright and transport", "Look in the throat with a tongue blade", "Lay the child flat", "Insert an OPA"], a: 0,
        x: "This suggests epiglottitis. Agitation or touching the throat can cause complete obstruction.", d: 2 },
      { k: "emt-ob-04", q: "A woman 36 weeks pregnant feels faint while lying on her back. BP is 84/50. What should you do first?",
        c: ["Sit her up and give water", "Turn her onto her left side", "Give nitroglycerin", "Raise her arms"], a: 1,
        x: "The uterus is pressing on the vena cava and reducing blood return. Turning her left often fixes it.", d: 1 },
      { k: "emt-ob-05", q: "A newborn's heart rate is 50 after 30 seconds of effective ventilation. What is the next step?",
        c: ["Dry the baby again", "Give 15:2 CPR", "Observe for another minute", "Start compressions at a 3:1 ratio"], a: 3,
        x: "Below 60 despite good ventilation means start compressions with 3 compressions to 1 breath.", d: 2 },
    ],
  },
  {
    slug: "emt-operations", domain: OPS,
    title: "EMS Operations, Legal and Communication",
    summary: "Driving, consent, HIPAA, radio reports, documentation, triage and incident command.",
    body: `## Emergency driving
Drive with **due regard** for others. Lights and sirens ask for the right of way but do not guarantee it. Intersections are the most dangerous spot, so come to a full stop at a red light.

## Legal
- **Negligence** needs all four: duty, breach, damages and causation.
- **Assault** is causing fear of harm. **Battery** is touching without consent.
- **Minors:** a parent or guardian consents. Emergencies fall under implied consent. Emancipated minors decide for themselves.
- **HIPAA** allows sharing for treatment, payment and operations.
- **Advance directives:** follow a valid DNR. It does not mean do not treat.

## Communication and documentation
- Repeat medical direction orders back word for word (**echo**).
- Correct a paper error with a single line, your initials and the date. Never erase.
- If it was not written down, it was not done.

## Multiple-casualty incidents
- **ICS** gives one clear chain of command. Span of control is 3 to 7, with 5 ideal.
- **START:** respirations, perfusion, mental status (30, 2, can do).
- **JumpSTART** for children: a child with a pulse who is not breathing gets **5 rescue breaths** first.

## Special scenes
- Landing zone about 100 by 100 feet, flat and clear.
- **DUMBELS or SLUDGEM** signs in several patients suggests nerve agent or organophosphate exposure.`,
    questions: [
      { k: "emt-op-01", q: "Which four elements must be shown to prove negligence?",
        c: ["Duty, breach, damages, causation", "Duty, consent, injury, intent", "Assault, battery, injury, cost", "Breach, refusal, intent, damages"], a: 0,
        x: "All four must be present. Intent is not required.", d: 1 },
      { k: "emt-op-02", q: "You are driving with lights and siren toward a red light. What is the safest action?",
        c: ["Speed up to clear the intersection", "Go through at the posted limit", "Stop, check every lane, then proceed", "Turn off the siren and continue"], a: 2,
        x: "Most serious ambulance crashes happen at intersections. Stop and clear each lane.", d: 1 },
      { k: "emt-op-03", q: "You restrain an alert adult with capacity and apply oxygen after they clearly refused care. This could be:",
        c: ["Abandonment", "Battery", "Libel", "Implied consent"], a: 1,
        x: "Touching a competent patient without consent is battery.", d: 1 },
      { k: "emt-op-04", q: "In START triage, an adult has respirations of 24, a radial pulse and cannot follow simple commands. Which category?",
        c: ["Minor", "Delayed", "Expectant", "Immediate"], a: 3,
        x: "Failing any step (respirations, perfusion or mental status) makes the patient immediate.", d: 2 },
      { k: "emt-op-05", q: "Using JumpSTART, a child is not breathing after you open the airway but has a pulse. What is next?",
        c: ["Tag the child black", "Give 5 rescue breaths", "Begin 15:2 CPR", "Tag the child yellow"], a: 1,
        x: "Children often stop breathing before the heart stops. If breathing restarts tag red. If not, tag black.", d: 3 },
      { k: "emt-op-06", q: "A physician gives you a medication order by radio. What should you do first?",
        c: ["Give the drug immediately", "Ask your partner to confirm it", "Write it down after giving it", "Repeat the order back word for word"], a: 3,
        x: "The echo method catches errors. Question any order that seems wrong.", d: 1 },
      { k: "emt-op-07", q: "Several people at a train station are drooling, tearing and vomiting, with pinpoint pupils. What should you suspect?",
        c: ["Nerve agent exposure", "Carbon monoxide poisoning", "Food poisoning", "Panic attacks"], a: 0,
        x: "These are signs of a nerve agent or organophosphate. Stay out, move upwind and call for hazmat and decontamination.", d: 2 },
      { k: "emt-op-08", q: "You wrote the wrong blood pressure on a paper report. How should you correct it?",
        c: ["Erase it completely and write in the correct value", "Cover it with correction fluid and write over the top", "Draw one line through it, initial it and write the correct value", "Start a new report and throw the first copy away"], a: 2,
        x: "The original entry must stay readable so nobody can claim the record was altered.", d: 1 },
    ],
  },
];
