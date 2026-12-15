
/*
G NURSE RESEARCH HUB NIGERIA
OSCE CLINICAL SCENARIO BANK

Educational simulation only.
All patients and clinical details are fictional.
*/

window.GNURSE_OSCE_SCENARIOS = [

{
    id: "scenario-001",
    title: "Scenario 1: Patient with Difficulty Breathing",
    category: "Medical-Surgical Nursing",
    difficulty: "Intermediate",
    time: 8,

    patient: {
        name: "Mr. Daniel Musa",
        age: 58,
        sex: "Male",
        location: "Medical ward"
    },

    presentingComplaint:
        "The patient reports increasing difficulty breathing and chest discomfort.",

    history:
        "The patient has experienced progressive breathlessness since the previous evening. He reports coughing and difficulty lying flat. He has a previous history of hypertension.",

    observations: {
        temperature: "37.2°C",
        pulse: "112 beats/min",
        respiration: "28 breaths/min",
        bloodPressure: "158/96 mmHg",
        oxygenSaturation: "90% on room air"
    },

    tasks: [
        "Perform an initial assessment of the patient's condition.",
        "Identify the abnormal observations.",
        "Explain the immediate nursing priorities.",
        "State the importance of reporting the patient's condition promptly.",
        "Identify the observations that require continued monitoring."
    ],

    questions: [
        {
            question: "Which observation indicates impaired oxygenation?",
            answer: "An oxygen saturation of 90% on room air is concerning and requires prompt clinical assessment."
        },
        {
            question: "What should the nurse do first?",
            answer: "Assess airway, breathing and circulation, summon appropriate clinical assistance and follow the emergency escalation protocol."
        },
        {
            question: "Why should the patient be monitored closely?",
            answer: "The patient has breathlessness, tachycardia, increased respiratory rate and low oxygen saturation, which may indicate clinical deterioration."
        }
    ],

    examinerFocus: [
        "Recognizes respiratory distress.",
        "Identifies abnormal vital signs.",
        "Prioritizes immediate assessment and escalation.",
        "Communicates findings clearly.",
        "Documents observations accurately."
    ]
},

{
    id: "scenario-002",
    title: "Scenario 2: Patient with Suspected Hypoglycaemia",
    category: "Medical-Surgical Nursing",
    difficulty: "Intermediate",
    time: 8,

    patient: {
        name: "Mrs. Grace John",
        age: 46,
        sex: "Female",
        location: "Outpatient department"
    },

    presentingComplaint:
        "The patient is sweating, trembling and reporting dizziness.",

    history:
        "The patient has diabetes mellitus and reports taking her usual glucose-lowering medication but missing breakfast.",

    observations: {
        temperature: "36.5°C",
        pulse: "108 beats/min",
        respiration: "20 breaths/min",
        bloodPressure: "110/70 mmHg",
        oxygenSaturation: "98% on room air",
        bloodGlucose: "2.8 mmol/L"
    },

    tasks: [
        "Assess the patient's level of consciousness.",
        "Identify the likely clinical problem.",
        "Explain the immediate nursing actions.",
        "Describe how blood glucose should be reassessed.",
        "Explain the importance of patient education."
    ],

    questions: [
        {
            question: "What is the likely clinical problem?",
            answer: "The patient has hypoglycaemia, supported by a blood glucose reading of 2.8 mmol/L and compatible symptoms."
        },
        {
            question: "What should be assessed before giving oral glucose?",
            answer: "Assess consciousness and ability to swallow safely. A patient who is unconscious or unable to swallow safely must not be given anything orally."
        },
        {
            question: "What should happen after treatment?",
            answer: "Recheck blood glucose according to the applicable hypoglycaemia protocol, reassess symptoms and provide follow-up care."
        }
    ],

    examinerFocus: [
        "Recognizes signs of hypoglycaemia.",
        "Interprets the glucose reading correctly.",
        "Checks consciousness and swallowing ability.",
        "Selects an appropriate response according to protocol.",
        "Explains prevention of future episodes."
    ]
},

{
    id: "scenario-003",
    title: "Scenario 3: Postoperative Patient with Pain",
    category: "Perioperative Nursing",
    difficulty: "Basic",
    time: 7,

    patient: {
        name: "Mr. Samuel Peter",
        age: 35,
        sex: "Male",
        location: "Surgical ward"
    },

    presentingComplaint:
        "The patient reports severe pain around the surgical incision.",

    history:
        "The patient underwent abdominal surgery several hours ago. He reports pain rated 8 out of 10 and is reluctant to move because of discomfort.",

    observations: {
        temperature: "37.4°C",
        pulse: "104 beats/min",
        respiration: "22 breaths/min",
        bloodPressure: "130/84 mmHg",
        oxygenSaturation: "97% on room air",
        painScore: "8/10"
    },

    tasks: [
        "Assess the patient's pain.",
        "Identify factors that may worsen the pain.",
        "Explain appropriate nursing interventions.",
        "Describe how prescribed analgesics should be administered safely.",
        "Explain how pain relief should be evaluated."
    ],

    questions: [
        {
            question: "Which pain assessment information should be obtained?",
            answer: "Assess location, onset, character, severity, duration, aggravating factors, relieving factors and effect on function."
        },
        {
            question: "What should the nurse do before administering analgesics?",
            answer: "Verify the prescription, patient identity, allergies, medication, dose, route and relevant contraindications."
        },
        {
            question: "How should the nurse evaluate pain management?",
            answer: "Reassess pain using an appropriate pain scale and observe the patient's comfort, function and possible adverse medication effects."
        }
    ],

    examinerFocus: [
        "Uses an appropriate pain assessment tool.",
        "Demonstrates therapeutic communication.",
        "Checks medication safety.",
        "Provides appropriate comfort measures.",
        "Reassesses and documents pain."
    ]
},

{
    id: "scenario-004",
    title: "Scenario 4: Pregnant Woman with Vaginal Bleeding",
    category: "Maternal and Child Health Nursing",
    difficulty: "Advanced",
    time: 10,

    patient: {
        name: "Mrs. Esther Bello",
        age: 29,
        sex: "Female",
        location: "Maternity emergency unit"
    },

    presentingComplaint:
        "The patient reports vaginal bleeding during pregnancy with lower abdominal pain.",

    history:
        "The patient reports that she is approximately 32 weeks pregnant. She noticed vaginal bleeding and abdominal discomfort earlier today. Her previous antenatal history is incomplete.",

    observations: {
        temperature: "36.8°C",
        pulse: "116 beats/min",
        respiration: "24 breaths/min",
        bloodPressure: "94/60 mmHg",
        oxygenSaturation: "97% on room air"
    },

    tasks: [
        "Identify the emergency warning signs.",
        "Explain the immediate maternal assessment priorities.",
        "Describe the need for urgent obstetric review.",
        "Identify observations requiring continuous or frequent monitoring.",
        "Explain appropriate documentation and communication."
    ],

    questions: [
        {
            question: "Why is this patient a high priority?",
            answer: "Bleeding during pregnancy, abdominal pain, tachycardia and low blood pressure may indicate a serious obstetric emergency."
        },
        {
            question: "What should the nurse prioritize?",
            answer: "Urgent escalation, maternal assessment using an appropriate emergency approach, monitoring and preparation for further management by the obstetric team."
        },
        {
            question: "Should a digital vaginal examination be performed before assessment?",
            answer: "No. Digital vaginal examination should be avoided until placenta praevia has been excluded by appropriate clinical assessment."
        }
    ],

    examinerFocus: [
        "Recognizes obstetric danger signs.",
        "Escalates the emergency immediately.",
        "Prioritizes maternal assessment and monitoring.",
        "Avoids inappropriate vaginal examination.",
        "Communicates findings accurately."
    ]
},

{
    id: "scenario-005",
    title: "Scenario 5: Child with Diarrhoea and Dehydration",
    category: "Paediatric Nursing",
    difficulty: "Intermediate",
    time: 8,

    patient: {
        name: "Baby David",
        age: "18 months",
        sex: "Male",
        location: "Paediatric emergency unit"
    },

    presentingComplaint:
        "The caregiver reports frequent watery stools and reduced activity.",

    history:
        "The child has had frequent watery stools for two days and has vomited twice. The caregiver reports reduced fluid intake and fewer wet nappies.",

    observations: {
        temperature: "37.8°C",
        pulse: "132 beats/min",
        respiration: "30 breaths/min",
        capillaryRefill: "3 seconds",
        generalCondition: "Irritable and less active",
        feeding: "Reduced intake"
    },

    tasks: [
        "Assess the child's hydration status.",
        "Identify possible signs of dehydration.",
        "Explain the importance of continued fluid assessment.",
        "Describe appropriate oral rehydration principles.",
        "Identify signs that require urgent escalation."
    ],

    questions: [
        {
            question: "Which findings may suggest dehydration?",
            answer: "Reduced urine output, reduced activity, tachycardia and prolonged capillary refill are concerning findings that require assessment."
        },
        {
            question: "What is the role of oral rehydration solution?",
            answer: "Oral rehydration solution replaces water and electrolytes lost through diarrhoea and vomiting when the child can safely take oral fluids."
        },
        {
            question: "What should the nurse monitor?",
            answer: "General condition, hydration signs, intake, output, vomiting, stool frequency and response to rehydration."
        }
    ],

    examinerFocus: [
        "Assesses hydration appropriately.",
        "Recognizes danger signs.",
        "Explains oral rehydration principles.",
        "Monitors intake and output.",
        "Provides caregiver education."
    ]
},

{
    id: "scenario-006",
    title: "Scenario 6: Patient with Possible Stroke",
    category: "Emergency Nursing",
    difficulty: "Advanced",
    time: 10,

    patient: {
        name: "Mr. Ibrahim Yusuf",
        age: 67,
        sex: "Male",
        location: "Emergency department"
    },

    presentingComplaint:
        "The patient suddenly developed weakness on one side of the body and difficulty speaking.",

    history:
        "The caregiver reports that the patient was speaking normally earlier but suddenly developed facial asymmetry, right-sided weakness and difficulty speaking. The exact time symptoms began needs clarification.",

    observations: {
        temperature: "36.9°C",
        pulse: "96 beats/min",
        respiration: "21 breaths/min",
        bloodPressure: "176/102 mmHg",
        oxygenSaturation: "96% on room air",
        bloodGlucose: "5.6 mmol/L"
    },

    tasks: [
        "Recognize possible stroke symptoms.",
        "Establish the time the patient was last known well.",
        "Explain immediate assessment and escalation priorities.",
        "Identify why blood glucose measurement is important.",
        "Explain why oral food, fluids and medication should be withheld until swallowing safety is assessed."
    ],

    questions: [
        {
            question: "Which clinical condition should be suspected?",
            answer: "Acute stroke should be suspected because of sudden facial asymmetry, unilateral weakness and speech difficulty."
        },
        {
            question: "Why is the last-known-well time important?",
            answer: "It helps the stroke team determine eligibility for time-sensitive investigations and treatment."
        },
        {
            question: "Why should oral intake be withheld initially?",
            answer: "The patient may have impaired swallowing and an increased risk of aspiration. Swallowing safety must be assessed before oral intake."
        }
    ],

    examinerFocus: [
        "Recognizes stroke warning signs.",
        "Establishes last-known-well time.",
        "Escalates promptly.",
        "Supports airway and physiological assessment.",
        "Recognizes aspiration risk."
    ]
}

];
          
