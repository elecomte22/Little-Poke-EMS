// EMR topic modules with level-up quiz questions.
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
    slug: "emr-scene-size-up", domain: SCENE,
    title: "Scene Size-Up and Safety",
    summary: "Hazards, PPE, mechanism of injury, patient count and calling for help early.",
    body: `## Your safety comes first
An injured responder cannot help anyone. If the scene is unsafe and you cannot make it safe, stay out and call the right resource.

## Size-up steps
- **Scene safety:** traffic, fire, downed wires, violence, hazardous materials, unstable vehicles.
- **Standard precautions:** gloves for every patient; add eye protection, a mask and a gown when splashing is likely.
- **Mechanism of injury (MOI) or nature of illness (NOI).**
- **Number of patients.**
- **Additional resources:** ask early, before you are committed to patient care.

## Common hazards
- **Downed wires:** treat every wire as live. Keep everyone back and call the utility company.
- **Hazmat:** stay uphill and upwind, at a distance, and use the Emergency Response Guidebook.
- **Violence:** stage away from the scene until law enforcement says it is secure.
- **Several people sick in one building** with no injuries suggests carbon monoxide or another toxic exposure.

## Infection control
- Wash hands after every call, even when you wore gloves. Use soap and water when hands are visibly soiled.
- Suspected tuberculosis or other airborne disease calls for an **N95 respirator**.
- Put sharps directly into a puncture-resistant container. Never recap by hand.`,
    questions: [
      { k: "emr-sc-01", q: "You arrive at a crash and see a power line lying across the car. The driver is awake and calling for help. What should you do?",
        c: ["Move the line with a dry wooden pole", "Tell the driver to stay in the car and keep everyone back", "Have the driver step out slowly", "Open the door while wearing rubber gloves"], a: 1,
        x: "Treat every downed line as live. The driver is safest inside the car unless it is on fire. Keep people away and wait for the utility company.", d: 2 },
      { k: "emr-sc-02", q: "Which task is part of the scene size-up?",
        c: ["Counting the patients", "Taking a blood pressure", "Opening the airway", "Asking about allergies"], a: 0,
        x: "Size-up covers safety, precautions, MOI or NOI, number of patients and additional resources. The other tasks need patient contact.", d: 1 },
      { k: "emr-sc-03", q: "You are sent to a stabbing and arrive before the police. What is the best action?",
        c: ["Enter quickly and quietly", "Call out for the patient from the front door", "Stage a safe distance away until the scene is secured", "Ask a bystander to bring the patient to you"], a: 2,
        x: "Violent scenes must be secured by law enforcement before you enter. Stage out of sight.", d: 1 },
      { k: "emr-sc-04", q: "Which protective equipment is most important when caring for a patient with suspected active tuberculosis?",
        c: ["Face shield", "Fluid-resistant gown", "Shoe covers", "N95 respirator"], a: 3,
        x: "Tuberculosis spreads through the air, so you need a fitted N95 or better. A face shield alone does not filter air.", d: 2 },
      { k: "emr-sc-05", q: "Four family members in one house have headaches, nausea and dizziness that started this morning. What should you suspect first?",
        c: ["Seasonal influenza", "Carbon monoxide poisoning", "Food poisoning from dinner", "Dehydration from the heat"], a: 1,
        x: "Several people with the same symptoms at the same time in one building suggests a toxic exposure. Get everyone out, including you, and call the fire department.", d: 2 },
      { k: "emr-sc-06", q: "A tanker truck is leaking an unknown liquid that is giving off vapor. Where should you position yourself?",
        c: ["Downhill and downwind", "Uphill and downwind", "Uphill and upwind", "Downhill and upwind"], a: 2,
        x: "Many vapors are heavier than air and collect in low areas, and wind carries them. Stay uphill, upwind and at a safe distance.", d: 1 },
      { k: "emr-sc-07", q: "When should you request additional ambulances for a crash with several patients?",
        c: ["After triage is finished", "After the first patient is packaged", "When the first ambulance has left", "As soon as you see you need them"], a: 3,
        x: "Call for resources during the size-up. Help takes time to arrive, and once you begin care you are less likely to call.", d: 1 },
      { k: "emr-sc-08", q: "A patient is bleeding heavily, with blood spurting from an arm wound. Which PPE is the best choice?",
        c: ["Gloves and hand sanitizer", "Gloves, eye protection and a mask", "Gloves and an N95 respirator", "A gown and shoe covers"], a: 1,
        x: "Spurting blood can reach your eyes, nose and mouth. Add eye protection and a mask to gloves, and a gown if one is available.", d: 1 },
      { k: "emr-sc-09", q: "Which finding describes a mechanism of injury rather than a nature of illness?",
        c: ["Chest pain that began at rest", "A history of diabetes", "A fall from a ladder", "Fever for three days"], a: 2,
        x: "Mechanism of injury is the force that caused trauma. Nature of illness describes a medical complaint.", d: 1 },
      { k: "emr-sc-10", q: "You removed your gloves after a call and your hands look clean. What should you do next?",
        c: ["Clean your hands", "Put on new gloves and drive", "Nothing, because gloves were worn", "Wipe your hands on a dry towel"], a: 0,
        x: "Gloves can have tiny holes and hands get contaminated during removal, so clean your hands after every patient.", d: 1 },
      { k: "emr-sc-11", q: "While you are treating a patient at home, a family member becomes angry and blocks the door. What is the best action?",
        c: ["Hold the family member down until police arrive", "Argue with them until they calm down and move", "Ignore them and continue the assessment", "Leave by another exit if you can and call for police"], a: 3,
        x: "Scene safety is reassessed throughout the call. If the scene turns dangerous, retreat and call law enforcement.", d: 2 },
      { k: "emr-sc-12", q: "Your vehicle is first to arrive at a highway crash. What is the main reason to park it at an angle upstream of the scene?",
        c: ["To speed up your departure", "To shield the work area from traffic", "To light the patients", "To mark the location for the helicopter"], a: 1,
        x: "Traffic is a leading cause of responder deaths. A blocking position puts a barrier between moving vehicles and the crew.", d: 2 },
    ],
  },
  {
    slug: "emr-primary-assessment", domain: PRIMARY,
    title: "Primary Assessment",
    summary: "General impression, AVPU, finding life threats and deciding priority.",
    body: `## Purpose
The primary assessment finds and fixes **immediate threats to life**. Fix each problem as you find it.

## Order of care
- **General impression:** how sick does the patient look from the doorway?
- **Severe bleeding you can see:** control it right away. In trauma, think **XABC**, with exsanguinating hemorrhage first.
- **Responsiveness (AVPU):** Alert, responds to Verbal, responds to Pain, Unresponsive.
- **Airway:** open and clear?
- **Breathing:** present, adequate rate and depth?
- **Circulation:** pulse, skin color, temperature and moisture.
- **Priority:** update incoming units on what you found.

## Unresponsive patient
Check for breathing and a pulse at the same time for **no more than 10 seconds**. No normal breathing and no pulse means start CPR.

## Pulse checks
- Responsive adult or child: **radial**.
- Unresponsive adult or child: **carotid** (femoral is also used in children).
- Infant under 1 year: **brachial**.

## Skin signs
- Pale, cool and moist: poor perfusion, think shock.
- Blue (cyanosis): low oxygen.
- Hot and dry or red: fever or heat illness.
- Yellow (jaundice): liver problem.`,
    questions: [
      { k: "emr-pa-01", q: "A patient opens their eyes only when you squeeze their shoulder firmly. On the AVPU scale they are:",
        c: ["A", "V", "P", "U"], a: 2, x: "Responding only to a painful stimulus is P. A patient who reacts to your voice would be V.", d: 1 },
      { k: "emr-pa-02", q: "What is the main goal of the primary assessment?",
        c: ["Find and treat immediate life threats", "Get a full medical history", "Record a set of vital signs", "Identify every injury"], a: 0,
        x: "The primary assessment looks for problems with airway, breathing, circulation and severe bleeding. History and full exams come later.", d: 1 },
      { k: "emr-pa-03", q: "Where should you check the pulse of an unresponsive 6-month-old?",
        c: ["Carotid artery", "Radial artery", "Pedal artery", "Brachial artery"], a: 3,
        x: "Infants have short necks that make the carotid hard to feel. Use the brachial artery on the inside of the upper arm.", d: 1 },
      { k: "emr-pa-04", q: "You find a trauma patient with bright red blood spurting from the thigh. They are moaning. What should you do first?",
        c: ["Apply oxygen", "Control the bleeding", "Open the airway", "Check the pupils"], a: 1,
        x: "Exsanguinating bleeding can kill in minutes, so it is controlled first. Moaning tells you the airway is at least partly open.", d: 2 },
      { k: "emr-pa-05", q: "What is the longest you should spend checking for breathing and a pulse in an unresponsive adult?",
        c: ["5 seconds", "10 seconds", "20 seconds", "30 seconds"], a: 1,
        x: "Take at least 5 but no more than 10 seconds. If you do not definitely feel a pulse, start compressions.", d: 1 },
      { k: "emr-pa-06", q: "A patient's skin is pale, cool and sweaty. This most likely indicates:",
        c: ["Heat stroke", "Liver disease", "An allergic reaction", "Poor perfusion"], a: 3,
        x: "The body moves blood away from the skin in shock, leaving it pale, cool and moist.", d: 1 },
      { k: "emr-pa-07", q: "An adult is breathing 6 times a minute with shallow breaths. You should first:",
        c: ["Assist breathing with a bag-valve-mask", "Apply a nasal cannula", "Coach them to breathe deeply", "Reassess in 5 minutes"], a: 0,
        x: "Six shallow breaths a minute is inadequate. Oxygen by cannula does not help a patient who is not moving enough air.", d: 2 },
      { k: "emr-pa-08", q: "Which patient should be reported to the incoming ambulance as the highest priority?",
        c: ["Alert with an ankle injury", "Alert with a nosebleed that has stopped", "Confused with a weak, rapid pulse", "Alert with a sore throat"], a: 2,
        x: "Altered mental status and a weak, rapid pulse are signs of shock or another life threat.", d: 1 },
    ],
  },
  {
    slug: "emr-airway-breathing", domain: PRIMARY,
    title: "Airway, Oxygen and Choking",
    summary: "Opening the airway, suction, OPA, bag-valve-mask rates and choking care for every age.",
    body: `## Open the airway
- **Head-tilt chin-lift** when you do not suspect a neck injury.
- **Jaw thrust** when you do. If it does not open the airway, use the head-tilt chin-lift, because the airway comes first.
- **Suction** what you can see, only as far as you can see, for about 10 to 15 seconds in an adult.
- **OPA:** unresponsive patients with **no gag reflex** only. Measure from the corner of the mouth to the angle of the jaw or earlobe.
- **Recovery position:** for an unresponsive patient who is breathing normally with no suspected spinal injury.

## Rescue breathing with a pulse
- Adult: **1 breath every 6 seconds**.
- Infant or child: **1 breath every 2 to 3 seconds**.
- Give each breath over about 1 second and stop when the chest rises.

## Oxygen devices
- Nasal cannula: 1 to 6 L/min.
- Non-rebreather mask: 10 to 15 L/min, with the reservoir bag full first.
- Bag-valve-mask: 15 L/min.

## Choking (2025 AHA)
- **Mild:** strong cough and able to speak. Encourage coughing and watch closely.
- **Severe, adult or child:** repeat **5 back blows then 5 abdominal thrusts**.
- **Severe, infant:** repeat **5 back blows then 5 chest thrusts** with the heel of one hand.
- **Late pregnancy or cannot reach around the abdomen:** use chest thrusts in place of abdominal thrusts.
- **Becomes unresponsive:** start CPR. Look in the mouth before breaths and remove only what you can see.`,
    questions: [
      { k: "emr-ab-01", q: "Which patient can receive an oropharyngeal airway?",
        c: ["Alert with trouble breathing", "Drowsy with a gag reflex", "Unresponsive with no gag reflex", "Having an active seizure with clenched teeth"], a: 2,
        x: "An OPA in a patient with a gag reflex causes vomiting and possible aspiration.", d: 1 },
      { k: "emr-ab-02", q: "How often should you give breaths to an apneic adult who has a pulse?",
        c: ["Every 2 to 3 seconds", "Every 6 seconds", "Every 10 seconds", "Every 12 seconds"], a: 1,
        x: "Adults get 1 breath every 6 seconds. One breath every 2 to 3 seconds is the rate for infants and children.", d: 1 },
      { k: "emr-ab-03", q: "An adult at a restaurant cannot speak or cough and is holding their throat. Under the 2025 AHA guidelines, you should start with:",
        c: ["A blind finger sweep", "Chest compressions", "2 rescue breaths", "5 back blows"], a: 3,
        x: "For severe choking in a responsive adult or child, repeat cycles of 5 back blows followed by 5 abdominal thrusts.", d: 2 },
      { k: "emr-ab-04", q: "A choking 8-month-old is awake but cannot cry. What is the correct care?",
        c: ["5 back blows then 5 chest thrusts", "5 back blows then 5 abdominal thrusts", "Abdominal thrusts only", "Blind finger sweeps"], a: 0,
        x: "Infants get back blows and chest thrusts. Abdominal thrusts can injure an infant's liver.", d: 2 },
      { k: "emr-ab-05", q: "An unresponsive patient fell from a roof. How should you open the airway first?",
        c: ["Head-tilt chin-lift", "Head-tilt neck-lift", "Jaw thrust", "Turn the head to one side"], a: 2,
        x: "The jaw thrust opens the airway with little neck movement. If it fails, use a head-tilt chin-lift.", d: 1 },
      { k: "emr-ab-06", q: "What is the correct oxygen flow for a non-rebreather mask?",
        c: ["1 to 2 L/min", "2 to 6 L/min", "6 to 8 L/min", "10 to 15 L/min"], a: 3,
        x: "A non-rebreather needs 10 to 15 L/min so the reservoir bag stays inflated.", d: 1 },
      { k: "emr-ab-07", q: "A choking adult becomes unresponsive while you are helping. What should you do next?",
        c: ["Continue abdominal thrusts on the floor", "Begin CPR, starting with compressions", "Sweep the mouth with your finger", "Place them in the recovery position"], a: 1,
        x: "Compressions can push the object out. Look in the mouth each time you open the airway and remove an object only if you see it.", d: 2 },
      { k: "emr-ab-08", q: "You squeeze the bag-valve-mask and the chest does not rise. What should you do first?",
        c: ["Squeeze the bag harder and faster", "Increase the oxygen flow to the bag", "Reposition the head and check the mask seal", "Start chest compressions at 30:2"], a: 2,
        x: "Poor head position and mask leaks are the most common causes. Squeezing harder pushes air into the stomach.", d: 2 },
      { k: "emr-ab-09", q: "You hear gurgling each time an unresponsive patient breathes. What should you do?",
        c: ["Suction the airway", "Insert an OPA right away", "Apply a nasal cannula", "Give abdominal thrusts"], a: 0,
        x: "Gurgling means fluid in the airway. Clear it before you ventilate or insert an adjunct.", d: 1 },
    ],
  },
  {
    slug: "emr-cpr-aed", domain: PRIMARY,
    title: "CPR and AED",
    summary: "High-quality compressions by age, ratios, safe AED use and opioid overdose.",
    body: `## High-quality CPR
- Rate **100 to 120 per minute** at every age.
- Let the chest recoil fully and keep pauses under 10 seconds.
- Change compressors about every 2 minutes.

## Depth
- Adult: **at least 2 inches**, no more than 2.4 inches.
- Child: about **2 inches**, one third of chest depth.
- Infant: about **1.5 inches**, one third of chest depth. Use the **two-thumb encircling** technique or the **heel of one hand**. The 2025 AHA guidelines dropped the two-finger technique.

## Ratios without an advanced airway
- Adult, 1 or 2 rescuers: **30:2**.
- Child or infant: **30:2** alone, **15:2** with two rescuers.

## AED
- Turn it on, attach pads to a **bare, dry** chest and follow the prompts.
- Keep compressing while pads go on.
- Make sure nobody touches the patient during analysis and shock.
- Resume compressions **immediately** after the shock.
- Move pads at least 1 inch from an implanted device. Remove medication patches and wipe the skin.
- Use child pads or settings under 8 years. If there are none, adult pads are acceptable.

## Opioid emergency
Pulse but not breathing normally: support breathing and give **naloxone**. No pulse: CPR and AED come first. Do not delay them for naloxone.`,
    questions: [
      { k: "emr-ca-01", q: "What is the correct compression rate for an adult in cardiac arrest?",
        c: ["60 to 80 per minute", "80 to 100 per minute", "100 to 120 per minute", "120 to 140 per minute"], a: 2,
        x: "100 to 120 per minute applies to all ages. Faster rates reduce depth and recoil.", d: 1 },
      { k: "emr-ca-02", q: "Two rescuers are giving CPR to a 4-year-old. Which ratio should they use?",
        c: ["15:2", "30:2", "5:1", "3:1"], a: 0,
        x: "Two rescuers use 15:2 for infants and children, because they need more ventilation. A lone rescuer uses 30:2.", d: 1 },
      { k: "emr-ca-03", q: "The AED has just delivered a shock. What do you do next?",
        c: ["Check for a pulse", "Resume chest compressions", "Analyze the rhythm again", "Give 2 breaths and wait"], a: 1,
        x: "Restart compressions right away and continue for about 2 minutes until the AED analyzes again.", d: 1 },
      { k: "emr-ca-04", q: "A man in cardiac arrest was pulled from a pool. Before attaching AED pads you should:",
        c: ["Wait for the ambulance", "Wrap him in a blanket", "Dry his chest", "Place both pads on his back"], a: 2,
        x: "Move him out of standing water and quickly dry the chest so the pads stick and current is not lost across wet skin.", d: 1 },
      { k: "emr-ca-05", q: "Which technique for infant compressions is recommended in the 2025 AHA guidelines when your hands cannot encircle the chest?",
        c: ["Two fingers", "One thumb", "Two hands stacked", "Heel of one hand"], a: 3,
        x: "The 2025 guidelines recommend two thumbs encircling or the heel of one hand. Two fingers often did not reach adequate depth.", d: 2 },
      { k: "emr-ca-06", q: "An unresponsive adult has a pulse of 88, breathes 4 times a minute and has pinpoint pupils. What is the most important first step?",
        c: ["Ventilate with a bag-valve-mask", "Start chest compressions", "Attach the AED and analyze", "Give oral glucose in the cheek"], a: 0,
        x: "This looks like an opioid overdose with a pulse. Support breathing first, then give naloxone.", d: 2 },
      { k: "emr-ca-07", q: "You see a hard lump under the skin below the collarbone where an AED pad should go. You should:",
        c: ["Not use the AED", "Place the pad directly over it", "Use only one pad", "Place the pad at least 1 inch away from it"], a: 3,
        x: "The lump is likely a pacemaker or defibrillator, which can block some of the shock. Move the pad and carry on.", d: 1 },
      { k: "emr-ca-08", q: "Why must the chest fully recoil between compressions?",
        c: ["To prevent rib fractures", "To let the heart refill with blood", "To rest the rescuer", "To let the AED analyze"], a: 1,
        x: "Leaning on the chest keeps pressure high inside it, so less blood returns to the heart and each compression moves less.", d: 2 },
    ],
  },
  {
    slug: "emr-secondary-assessment", domain: SECONDARY,
    title: "History, Vital Signs and Secondary Exam",
    summary: "SAMPLE, OPQRST, normal vital signs and the head-to-toe exam.",
    body: `## When
Start only after life threats are managed. If the patient gets worse, go back to the primary assessment.

## SAMPLE history
- **S**igns and symptoms
- **A**llergies
- **M**edications
- **P**ertinent past history
- **L**ast oral intake
- **E**vents leading up to this

## OPQRST for pain
Onset, Provocation or palliation, Quality, Region or radiation, Severity, Time.

## Resting vital signs
- Adult: pulse **60 to 100**, respirations **12 to 20**.
- Children breathe faster and have faster pulses. The younger the child, the faster the normal rate.

## Physical exam
Look and feel for **DCAP-BTLS**: Deformities, Contusions, Abrasions, Punctures, Burns, Tenderness, Lacerations, Swelling.

## Reassess
Every **5 minutes** if unstable, every **15 minutes** if stable.`,
    questions: [
      { k: "emr-sa-01", q: "\"What were you doing when the pain started?\" gathers which part of the SAMPLE history?",
        c: ["Allergies", "Past history", "Last oral intake", "Events leading up"], a: 3,
        x: "E stands for the events leading up to the injury or illness.", d: 1 },
      { k: "emr-sa-02", q: "Which set of resting vital signs is normal for an adult?",
        c: ["Pulse 76, respirations 16", "Pulse 48, respirations 8", "Pulse 118, respirations 26", "Pulse 88, respirations 30"], a: 0,
        x: "Normal adult values are a pulse of 60 to 100 and respirations of 12 to 20.", d: 1 },
      { k: "emr-sa-03", q: "How often should you reassess an unstable patient?",
        c: ["Every minute", "Every 5 minutes", "Every 15 minutes", "Only if they complain"], a: 1,
        x: "Reassess unstable patients at least every 5 minutes and stable patients every 15.", d: 1 },
      { k: "emr-sa-04", q: "\"Can you describe what the pain feels like?\" asks about which part of OPQRST?",
        c: ["Onset", "Provocation", "Quality", "Severity"], a: 2,
        x: "Quality is the patient's own description, such as sharp, dull or crushing.", d: 1 },
      { k: "emr-sa-05", q: "During the head-to-toe exam, a patient stops answering you and their breathing becomes noisy. You should:",
        c: ["Finish the exam quickly", "Return to the primary assessment", "Take another blood pressure", "Ask the family for a history"], a: 1,
        x: "Any change for the worse means going back to airway, breathing and circulation.", d: 1 },
    ],
  },
  {
    slug: "emr-bleeding-trauma", domain: TREATMENT,
    title: "Bleeding, Shock and Injuries",
    summary: "Direct pressure, wound packing, tourniquets, burns, splinting and spinal precautions.",
    body: `## Stop the bleeding
- **Direct pressure** works for most wounds.
- **Tourniquet** for life-threatening limb bleeding: 2 to 3 inches above the wound, not over a joint. Tighten until bleeding stops, note the time and do not loosen it.
- **Wound packing** with gauze, ideally hemostatic, plus firm pressure for deep wounds where a tourniquet cannot go, such as the groin, armpit or neck.

## Shock
- Early signs: anxiety, fast pulse, pale, cool and moist skin. Falling blood pressure is **late**.
- Lay the patient flat, keep them **warm**, give oxygen per protocol and nothing by mouth.

## Special wounds
- **Impaled object:** leave it in place and stabilize it. Remove only if it blocks the airway or CPR.
- **Open chest wound:** cover with a vented chest seal. If breathing worsens, lift the dressing.
- **Exposed bowel:** cover with moist sterile gauze and then an occlusive layer. Do not push it back in.
- **Amputated part:** wrap in moist sterile gauze, seal in a bag and keep it cool. No direct ice.

## Burns
Stop the burning, cool small burns with clean running water, remove jewelry and cover with a dry clean dressing. Brush off dry chemicals before flushing.

## Bones and spine
- Check pulse, movement and sensation (**PMS**) before and after splinting. Immobilize the joints above and below.
- Suspected spinal injury: hold the head in line and limit movement.`,
    questions: [
      { k: "emr-bt-01", q: "Direct pressure is not controlling severe bleeding from a forearm. What should you do next?",
        c: ["Elevate the arm and wait", "Apply ice", "Apply a tourniquet above the wound", "Remove the dressing and look for the source"], a: 2,
        x: "Life-threatening limb bleeding that continues despite pressure needs a tourniquet 2 to 3 inches above the wound.", d: 1 },
      { k: "emr-bt-02", q: "A patient has a deep, heavily bleeding wound in the groin crease. The best treatment is:",
        c: ["Pack the wound with gauze and hold firm pressure", "Place a tourniquet below the wound", "Cover it with a vented chest seal", "Apply a loose dressing"], a: 0,
        x: "A limb tourniquet cannot go above the groin. Pack the wound tightly and hold pressure.", d: 2 },
      { k: "emr-bt-03", q: "A knife is stuck in a patient's abdomen. They are alert and breathing normally. You should:",
        c: ["Pull it out slowly", "Stabilize it with bulky dressings", "Cut it flush with the skin", "Push gently to test its depth"], a: 1,
        x: "The object may be holding back bleeding. Secure it in place unless it blocks the airway or CPR.", d: 1 },
      { k: "emr-bt-04", q: "Which is an early sign of shock?",
        c: ["Low blood pressure", "Unresponsiveness", "Slow pulse", "Anxiety with a rapid pulse"], a: 3,
        x: "The body first compensates by speeding up the heart and tightening vessels. Blood pressure drops late.", d: 2 },
      { k: "emr-bt-05", q: "Dry powdered chemical is on a worker's arm. What should you do first?",
        c: ["Rinse with a small amount of water", "Neutralize it with vinegar", "Brush the powder off", "Cover it with a dry dressing"], a: 2,
        x: "Protect yourself, brush off the dry chemical, then flush with large amounts of water. A little water can activate some chemicals.", d: 2 },
      { k: "emr-bt-06", q: "What should you check before and after applying a splint?",
        c: ["Pulse, movement and sensation", "Blood pressure in both arms", "Pupil size", "Skin temperature of the forehead"], a: 0,
        x: "Checking beyond the injury shows whether the injury or the splint is harming blood flow or nerves.", d: 1 },
      { k: "emr-bt-07", q: "How should you care for a completely amputated finger?",
        c: ["Place it directly on ice in a cooler", "Soak it in a container of clean tap water", "Freeze it with dry ice until you arrive", "Wrap it in moist sterile gauze, bag it and keep it cool"], a: 3,
        x: "Direct contact with ice causes frostbite, and soaking damages tissue. Send the part with the patient.", d: 1 },
    ],
  },
  {
    slug: "emr-medical-emergencies", domain: TREATMENT,
    title: "Medical, Childbirth and Environmental Care",
    summary: "Chest pain, stroke, seizures, diabetes, allergic reactions, heat, cold and birth.",
    body: `## Chest pain
Rest in a comfortable position, limit effort, give oxygen if hypoxic or in distress, and have the AED ready.

## Stroke
**BE FAST:** Balance, Eyes, Face, Arms, Speech, Time. Find out when the patient was **last known well**.

## Seizure
Protect from injury, move objects away and do not restrain or put anything in the mouth. After it stops, open the airway, suction if needed and place in the recovery position. Longer than **5 minutes**, or repeated without waking, is an emergency.

## Diabetes
Low blood sugar comes on fast: confusion, sweating, shakiness. Give sugar by mouth only if awake and able to swallow, per protocol.

## Anaphylaxis
Hives plus trouble breathing or signs of shock. Use an **epinephrine auto-injector** in the outer mid-thigh, per protocol.

## Heat and cold
- **Heat stroke:** very hot with altered mental status. Cool right away, ideally by cold water immersion.
- **Hypothermia:** handle gently, remove wet clothes and warm the trunk. Do not rub frostbite.

## Childbirth
- **Crowning** means birth is about to happen. Prepare to deliver there.
- Support the head. Never pull. If the cord is around the neck, slip it over the head.
- Dry, warm and stimulate the baby. If it is not breathing after about 30 seconds, begin ventilations.
- For bleeding after delivery, massage the uterus firmly.`,
    questions: [
      { k: "emr-md-01", q: "What should you do for a patient who is having a seizure?",
        c: ["Hold their arms and legs still", "Put a bite block between the teeth", "Move nearby objects away and protect the head", "Pour water on their face"], a: 2,
        x: "Restraint and objects in the mouth cause injury. Protect the patient, then manage the airway when the seizure ends.", d: 1 },
      { k: "emr-md-02", q: "A patient stung by a bee has hives, wheezing and a swollen tongue. Which treatment is most important?",
        c: ["Cold pack on the sting", "Epinephrine auto-injector", "Oral antihistamine", "Oral glucose"], a: 1,
        x: "Hives with airway and breathing problems is anaphylaxis. Epinephrine treats the swelling, bronchospasm and low blood pressure.", d: 1 },
      { k: "emr-md-03", q: "A runner on a hot day is confused, with very hot skin. The best treatment is:",
        c: ["Rapid whole-body cooling", "Rest and sips of water", "Salt tablets", "Cooling only after the ambulance arrives"], a: 0,
        x: "Heat with altered mental status is heat stroke. Start cooling immediately. Do not give drinks to a confused patient.", d: 2 },
      { k: "emr-md-04", q: "Which question is most important to ask the family of a patient with sudden facial droop?",
        c: ["Has the patient eaten today?", "Does the patient smoke?", "Who is the patient's doctor?", "When was the patient last seen normal?"], a: 3,
        x: "Clot-removing and clot-dissolving treatments depend on the time last known well.", d: 1 },
      { k: "emr-md-05", q: "A woman in labor says the baby is coming, and you see the head at the vaginal opening. You should:",
        c: ["Have her cross her legs", "Prepare to deliver the baby now", "Walk her to the ambulance", "Push the head back gently"], a: 1,
        x: "Crowning means delivery is imminent. Never try to delay birth.", d: 1 },
      { k: "emr-md-06", q: "A diabetic patient is unresponsive. A family member wants to put sugary drink in their mouth. You should:",
        c: ["Help pour it slowly", "Give half of it", "Wait 5 minutes and then allow it", "Stop them and keep the airway open"], a: 3,
        x: "Nothing goes in the mouth of a patient who cannot swallow. They could choke or aspirate.", d: 1 },
      { k: "emr-md-07", q: "A newborn has been dried and stimulated but is still not breathing after about 30 seconds. What should you do?",
        c: ["Give ventilations with an infant bag-valve-mask", "Begin compressions right away", "Continue rubbing the back for 2 minutes", "Hold the baby upside down"], a: 0,
        x: "Most newborns who need help need ventilation. Compressions are added only if the heart rate stays below 60 despite good ventilations.", d: 3 },
    ],
  },
  {
    slug: "emr-operations", domain: OPS,
    title: "EMR Operations",
    summary: "Consent, reporting, handoff, triage, lifting and air medical safety.",
    body: `## Consent
- **Expressed:** a competent adult agrees to care.
- **Implied:** assumed when a patient is unresponsive or unable to decide.
- **Refusal:** the patient must be an adult with capacity who understands the risks. Document it.
- **Abandonment:** ending care without handing over to someone of equal or higher training.

## Reporting and privacy
You are generally a **mandated reporter** of suspected child and elder abuse. Share patient information only with those involved in care.

## Handoff
Give age, sex, chief complaint, what you found, what you did and how the patient responded.

## START triage
- Can walk: **green**
- Not breathing after opening the airway: **black**
- Respirations over 30, no radial pulse, or cannot follow commands: **red**
- Everyone else: **yellow**

## Lifting
Lift with your legs, keep the load close, keep your back straight and do not twist.

## Helicopters
Approach only when the crew signals, from the front where the pilot can see you. **Never go near the tail rotor.** Secure loose items.`,
    questions: [
      { k: "emr-op-01", q: "You treat an unresponsive adult who is alone. Which type of consent applies?",
        c: ["Expressed", "Implied", "Informed", "Involuntary"], a: 1,
        x: "The law assumes an unresponsive person would want lifesaving care.", d: 1 },
      { k: "emr-op-02", q: "You leave a patient before the ambulance arrives, with nobody of equal or higher training there. This is:",
        c: ["Assault", "Battery", "Abandonment", "False imprisonment"], a: 2,
        x: "Once you start care, you must continue until you hand over to someone with equal or higher training.", d: 1 },
      { k: "emr-op-03", q: "Using START triage, a patient cannot walk, breathes 36 times a minute and has a radial pulse. Which tag?",
        c: ["Green", "Yellow", "Black", "Red"], a: 3,
        x: "Respirations over 30 make the patient immediate (red).", d: 2 },
      { k: "emr-op-04", q: "From which direction should you approach a helicopter on the ground after the crew signals you?",
        c: ["The front", "The rear", "Under the tail", "The uphill side"], a: 0,
        x: "Approach from the front in view of the pilot. The tail rotor is hard to see, and on a slope the blades are closer to the ground uphill.", d: 1 },
      { k: "emr-op-05", q: "You see bruises in several stages of healing on a toddler, and the caregiver's story keeps changing. You should:",
        c: ["Confront the caregiver about the bruises", "Record it in your report but tell nobody", "Treat the child and report your suspicion as required", "Ask the neighbors about the family first"], a: 2,
        x: "EMS responders are generally mandated reporters. Stay neutral on scene, tell the receiving crew and file the required report.", d: 2 },
      { k: "emr-op-06", q: "Which is the safest way to lift a heavy object?",
        c: ["Bend at the waist with straight legs", "Bend the knees and keep the load close", "Hold the load at arm's length", "Twist while you lift"], a: 1,
        x: "Use your leg muscles, keep your back straight and hold the weight close to your body.", d: 1 },
      { k: "emr-op-07", q: "Which adult can legally refuse care?",
        c: ["One who is alert and understands the risks", "One who is confused after a head injury", "One who is severely intoxicated and cannot answer questions", "One who is unresponsive"], a: 0,
        x: "A refusal is valid only when the patient has decision-making capacity and has been told the risks.", d: 1 },
    ],
  },
];
