
/*
G NURSE RESEARCH HUB NIGERIA
OSCE ADDITIONAL STATION BANK

Each station contains:
id
title
description
instruction
items: [assessment action, critical safety item]
*/

window.GNURSE_OSCE_STATIONS = [

{
    id: "patient-identification",
    title: "Station 7: Patient Identification",
    description: "Correct identification before nursing care.",
    instruction: "Demonstrate how to identify a patient correctly before carrying out a nursing intervention.",
    items: [
        ["Introduces self to the patient.", false],
        ["Asks the patient to state their full name.", true],
        ["Checks the patient's identification band.", true],
        ["Confirms a second approved identifier.", true],
        ["Compares identifiers with the care documentation.", true],
        ["Does not use bed or room number as an identifier.", true],
        ["Explains the planned procedure.", false],
        ["Obtains consent where appropriate.", false],
        ["Maintains patient privacy.", false],
        ["Reports any identification discrepancy before proceeding.", true]
    ]
},

{
    id: "bed-making",
    title: "Station 8: Occupied Bed Making",
    description: "Making an occupied hospital bed safely and comfortably.",
    instruction: "Demonstrate how to change bed linen while maintaining the patient's comfort, privacy and safety.",
    items: [
        ["Explains the procedure to the patient.", false],
        ["Performs hand hygiene.", true],
        ["Collects the required clean linen.", false],
        ["Provides privacy.", false],
        ["Ensures the bed is at a safe working height.", false],
        ["Assists the patient into a safe position.", true],
        ["Maintains patient safety throughout the procedure.", true],
        ["Removes soiled linen without shaking it.", true],
        ["Avoids placing linen on the floor.", false],
        ["Replaces linen smoothly without wrinkles.", false],
        ["Repositions the patient comfortably.", false],
        ["Places the bed in a safe position.", true],
        ["Performs hand hygiene after the procedure.", true]
    ]
},

{
    id: "oral-medication",
    title: "Station 9: Oral Medication Administration",
    description: "Safe administration of prescribed oral medication.",
    instruction: "Demonstrate safe preparation and administration of oral medication using a simulation setup.",
    items: [
        ["Reviews the medication prescription.", true],
        ["Identifies the patient correctly.", true],
        ["Checks medication allergies.", true],
        ["Checks medication name and prescribed dose.", true],
        ["Checks route and administration time.", true],
        ["Checks expiry date and medication integrity.", true],
        ["Performs hand hygiene.", true],
        ["Explains the medication to the patient.", false],
        ["Assesses whether the patient can swallow safely.", true],
        ["Administers medication using the correct technique.", true],
        ["Does not leave medication unattended.", false],
        ["Documents administration accurately.", true],
        ["Monitors and reports adverse reactions.", true]
    ]
},

{
    id: "blood-glucose",
    title: "Station 10: Blood Glucose Monitoring",
    description: "Capillary blood glucose measurement.",
    instruction: "Demonstrate blood glucose monitoring using a training glucometer and simulation materials.",
    items: [
        ["Confirms patient identity.", true],
        ["Explains the procedure and obtains consent.", false],
        ["Performs hand hygiene.", true],
        ["Prepares the glucometer and testing strip.", false],
        ["Checks the meter and strip requirements.", false],
        ["Uses appropriate protective equipment.", true],
        ["Selects an appropriate puncture site.", false],
        ["Uses a single-use safety lancet.", true],
        ["Collects the blood sample correctly.", false],
        ["Obtains and interprets the displayed reading.", false],
        ["Disposes of the lancet in a sharps container.", true],
        ["Documents the result.", false],
        ["Reports abnormal readings according to protocol.", true]
    ]
},

{
    id: "patient-transfer",
    title: "Station 11: Patient Transfer",
    description: "Safe transfer of a patient from bed to wheelchair.",
    instruction: "Demonstrate safe patient transfer using appropriate equipment and a simulation partner.",
    items: [
        ["Assesses the patient's mobility and ability to participate.", true],
        ["Explains the transfer procedure.", false],
        ["Obtains consent.", false],
        ["Performs hand hygiene.", false],
        ["Uses appropriate footwear and equipment.", false],
        ["Positions the wheelchair correctly.", true],
        ["Applies wheelchair brakes.", true],
        ["Moves footrests out of the way.", false],
        ["Uses correct body mechanics.", true],
        ["Provides assistance appropriate to the patient's ability.", true],
        ["Transfers the patient safely.", true],
        ["Ensures comfort and correct positioning.", false],
        ["Documents the transfer when required.", false]
    ]
},

{
    id: "cardiopulmonary-resuscitation",
    title: "Station 12: Basic Life Support",
    description: "Recognition of cardiac arrest and initial response.",
    instruction: "Demonstrate basic life support on an approved training manikin. Follow current local emergency protocols and training guidance.",
    items: [
        ["Checks the scene for safety.", true],
        ["Checks responsiveness.", true],
        ["Calls for help and activates the emergency response system.", true],
        ["Requests an automated external defibrillator (AED).", true],
        ["Assesses breathing and pulse according to current training guidance.", true],
        ["Recognizes cardiac arrest.", true],
        ["Begins high-quality CPR when indicated.", true],
        ["Allows full chest recoil.", true],
        ["Minimizes interruptions in chest compressions.", true],
        ["Uses the AED according to its prompts.", true],
        ["Ensures nobody touches the patient during shock delivery.", true],
        ["Resumes CPR promptly when indicated.", true]
    ]
},

{
    id: "intake-output",
    title: "Station 13: Fluid Intake and Output Charting",
    description: "Measurement and documentation of fluid balance.",
    instruction: "Demonstrate how to measure, calculate and record a patient's fluid intake and output using a sample chart.",
    items: [
        ["Explains the importance of fluid balance monitoring.", false],
        ["Identifies the correct patient and chart.", true],
        ["Identifies the required monitoring period.", false],
        ["Measures oral fluid intake accurately.", false],
        ["Records relevant intravenous fluid intake.", false],
        ["Measures urine output correctly.", false],
        ["Records other relevant measurable losses.", false],
        ["Uses consistent units of measurement.", false],
        ["Calculates total intake correctly.", false],
        ["Calculates total output correctly.", false],
        ["Determines the fluid balance accurately.", false],
        ["Reports concerning findings appropriately.", true]
    ]
},

{
    id: "patient-communication",
    title: "Station 14: Therapeutic Communication",
    description: "Communication with a patient experiencing anxiety.",
    instruction: "Demonstrate therapeutic communication with a patient who expresses fear about an upcoming procedure.",
    items: [
        ["Introduces self and establishes rapport.", false],
        ["Provides privacy and an appropriate environment.", false],
        ["Uses an open and welcoming approach.", false],
        ["Allows the patient to express concerns.", false],
        ["Uses active listening.", false],
        ["Maintains appropriate eye contact and body language.", false],
        ["Avoids judgmental language.", false],
        ["Acknowledges the patient's feelings.", false],
        ["Provides clear and understandable information.", false],
        ["Checks the patient's understanding.", false],
        ["Respects patient choices and confidentiality.", true],
        ["Documents relevant communication when required.", false]
    ]
},

{
    id: "specimen-collection",
    title: "Station 15: Urine Specimen Collection",
    description: "Collection and handling of a urine specimen.",
    instruction: "Demonstrate appropriate urine specimen collection using a simulation setup.",
    items: [
        ["Confirms patient identity.", true],
        ["Explains the procedure.", false],
        ["Provides the appropriate specimen container.", false],
        ["Performs hand hygiene.", true],
        ["Uses appropriate protective equipment.", true],
        ["Explains the correct collection method.", false],
        ["Avoids contaminating the specimen.", true],
        ["Labels the specimen correctly at the point of collection.", true],
        ["Completes the laboratory request form.", false],
        ["Transports or stores the specimen according to protocol.", true],
        ["Disposes of waste safely.", true],
        ["Documents specimen collection.", false]
    ]
}

];

window.GNURSE_OSCE_GUIDANCE = {

    "vital-signs": {
        standard: "The candidate should demonstrate correct measurement techniques, appropriate patient preparation, accurate recording and recognition of abnormal findings.",
        points: [
            "Confirm patient identity, explain the procedure and obtain consent.",
            "Use appropriate equipment and measurement techniques.",
            "Allow the patient to rest when required before measurement.",
            "Measure and record temperature, pulse, respiration and blood pressure accurately.",
            "Recognize readings outside the expected range and report concerning findings."
        ]
    },

    "handwashing": {
        standard: "The candidate should demonstrate all relevant hand hygiene steps using an appropriate technique and duration.",
        points: [
            "Wet hands and apply sufficient soap.",
            "Rub palms together and clean the backs of both hands.",
            "Clean between fingers and around thumbs.",
            "Clean fingertips, nails and wrists as appropriate.",
            "Rinse thoroughly and dry with a clean disposable towel.",
            "Avoid recontaminating clean hands."
        ]
    },

    "injection": {
        standard: "The candidate should demonstrate safe medication checks, aseptic preparation, correct route-specific technique and safe sharps disposal.",
        points: [
            "Verify the prescription and patient identity.",
            "Check medication, dose, route, expiry date and allergies.",
            "Prepare equipment using aseptic technique.",
            "Select an appropriate site according to the prescribed route.",
            "Use the correct route-specific administration technique.",
            "Dispose of sharps immediately in an approved sharps container.",
            "Document administration and monitor the patient."
        ]
    },

    "wound-dressing": {
        standard: "The candidate should demonstrate safe wound assessment, infection prevention and appropriate dressing application.",
        points: [
            "Explain the procedure and maintain privacy.",
            "Perform hand hygiene and use appropriate protective equipment.",
            "Remove the old dressing safely.",
            "Assess the wound and observe relevant changes.",
            "Maintain aseptic technique where indicated.",
            "Apply an appropriate dressing.",
            "Dispose of waste safely and document findings."
        ]
    },

    "urinary-catheter": {
        standard: "The candidate should demonstrate catheter care that reduces infection risk and maintains unobstructed urine drainage.",
        points: [
            "Explain care and maintain patient privacy.",
            "Perform hand hygiene and use appropriate protective equipment.",
            "Maintain the closed drainage system.",
            "Keep the drainage bag below bladder level and off the floor.",
            "Prevent kinking or obstruction of the tubing.",
            "Provide appropriate catheter and perineal care.",
            "Monitor urine output and report concerning findings."
        ]
    },

    "oxygen": {
        standard: "The candidate should demonstrate safe use of prescribed oxygen equipment and appropriate monitoring.",
        points: [
            "Check the prescription and identify the patient.",
            "Assess respiratory condition and oxygen saturation.",
            "Select the prescribed delivery device.",
            "Check equipment and oxygen supply.",
            "Set the prescribed flow or concentration.",
            "Apply the device correctly.",
            "Monitor response and observe oxygen safety precautions.",
            "Document findings and care."
        ]
    },

    "patient-identification": {
        standard: "The candidate should correctly verify patient identity using approved identifiers before providing care.",
        points: [
            "Ask the patient to state their identifying details.",
            "Check the identification band.",
            "Use the required approved identifiers.",
            "Compare identifiers with the care documentation.",
            "Never use bed or room number as an identifier.",
            "Stop and resolve any discrepancy before proceeding."
        ]
    },

    "bed-making": {
        standard: "The candidate should change linen while protecting patient comfort, dignity and safety.",
        points: [
            "Explain the procedure and prepare clean linen.",
            "Perform hand hygiene.",
            "Provide privacy and maintain safe positioning.",
            "Remove soiled linen without shaking it.",
            "Avoid placing linen on the floor.",
            "Apply clean linen smoothly.",
            "Reposition the patient and leave the bed safe and comfortable."
        ]
    },

    "oral-medication": {
        standard: "The candidate should demonstrate safe medication preparation, administration and documentation.",
        points: [
            "Check the prescription and patient identity.",
            "Verify allergies, medication, dose, route and time.",
            "Check expiry date and medication integrity.",
            "Assess the patient's ability to swallow safely.",
            "Explain the medication and administer correctly.",
            "Document administration accurately.",
            "Monitor and report adverse reactions."
        ]
    },

    "blood-glucose": {
        standard: "The candidate should demonstrate safe capillary blood glucose monitoring and appropriate documentation.",
        points: [
            "Confirm identity and explain the procedure.",
            "Prepare the meter and compatible testing strip.",
            "Perform hand hygiene and use appropriate protective equipment.",
            "Use a single-use safety lancet.",
            "Collect the sample correctly.",
            "Read and interpret the displayed result.",
            "Dispose of sharps safely.",
            "Document and report abnormal results."
        ]
    },

    "patient-transfer": {
        standard: "The candidate should assess mobility, prepare equipment and transfer the patient while preventing falls and injury.",
        points: [
            "Assess mobility and the level of assistance required.",
            "Explain the procedure and obtain consent.",
            "Position the wheelchair correctly.",
            "Apply wheelchair brakes and move footrests.",
            "Use appropriate body mechanics and transfer aids.",
            "Provide suitable assistance throughout the transfer.",
            "Ensure the patient is comfortable and safely positioned."
        ]
    },

    "cardiopulmonary-resuscitation": {
        standard: "The candidate should demonstrate a safe and prompt basic life support response on a training manikin, following current recognized training guidance.",
        points: [
            "Check the scene for danger.",
            "Assess responsiveness.",
            "Activate emergency assistance and request an AED.",
            "Assess breathing and pulse according to current training guidance.",
            "Recognize cardiac arrest and begin CPR when indicated.",
            "Maintain high-quality compressions and minimize interruptions.",
            "Use the AED safely and follow its prompts.",
            "Resume CPR promptly when indicated."
        ]
    },

    "intake-output": {
        standard: "The candidate should accurately measure, calculate and document fluid intake and output.",
        points: [
            "Identify the correct patient and monitoring period.",
            "Record oral and relevant intravenous fluid intake.",
            "Measure urine output and other relevant losses.",
            "Use consistent measurement units.",
            "Calculate total intake accurately.",
            "Calculate total output accurately.",
            "Determine fluid balance and report concerning findings."
        ]
    },

    "patient-communication": {
        standard: "The candidate should use therapeutic communication, active listening, empathy and respect for patient dignity.",
        points: [
            "Introduce self and establish rapport.",
            "Provide privacy and an appropriate environment.",
            "Use open-ended questions and active listening.",
            "Allow the patient to express concerns.",
            "Acknowledge feelings without judgment.",
            "Give clear and understandable information.",
            "Check understanding and respect confidentiality."
        ]
    },

    "specimen-collection": {
        standard: "The candidate should collect, label and handle a urine specimen without contamination or identification errors.",
        points: [
            "Confirm patient identity and explain the collection method.",
            "Provide the correct specimen container.",
            "Perform hand hygiene and use protective equipment.",
            "Explain the appropriate collection technique.",
            "Avoid contamination of the specimen.",
            "Label the specimen correctly at the point of collection.",
            "Complete documentation and arrange appropriate transport."
        ]
    }
};

      
