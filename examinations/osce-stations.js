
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
      
