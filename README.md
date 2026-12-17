# Nursing Assessment Centre — G Nurse Research Hub

## Ready-to-upload GitHub Pages package

This is a static, browser-only nursing assessment project. It requires no Supabase, database, paid server, build process, API key, or manual code edits.

### Upload
1. Download and extract `nursing-examination-platform.zip`.
2. Upload the **contents** of the `nursing-examination-platform` folder into the root of your existing GitHub Pages repository (or into the location where you want the test centre).
3. Preserve the folder names exactly.
4. Open `tests.html`.

### Pages
- `tests.html` — main test centre.
- `examinations/cbt.html` — timed MCQ assessment.
- `examinations/osce.html` — clinical skills checklist assessment.
- `examinations/results.html` — locally saved assessment history.

### Included study-year subject areas
- Year 1: Foundations of Nursing (4 sample MCQs)
- Year 1: Anatomy and Physiology (4 sample MCQs)
- Year 1: Biochemistry (4 sample MCQs)
- Year 1: Microbiology and Infection Prevention (4 sample MCQs)
- Year 1: Nutrition and Dietetics (4 sample MCQs)
- Year 2: Health Assessment and Physical Examination (4 sample MCQs)
- Year 2: Pharmacology (4 sample MCQs)
- Year 2: Medical-Surgical Nursing I (4 sample MCQs)
- Year 2: Pathology and Pathophysiology (4 sample MCQs)
- Year 2: Communication, Ethics and Nursing Law (4 sample MCQs)
- Year 3: Medical-Surgical Nursing II (4 sample MCQs)
- Year 3: Maternal and Newborn Nursing (4 sample MCQs)
- Year 3: Paediatric Nursing (4 sample MCQs)
- Year 3: Community Health Nursing (4 sample MCQs)
- Year 3: Epidemiology and Biostatistics (4 sample MCQs)
- Year 4: Critical Care and Emergency Nursing (4 sample MCQs)
- Year 4: Mental Health and Psychiatric Nursing (4 sample MCQs)
- Year 4: Research Methods and Evidence-Based Nursing (4 sample MCQs)
- Year 4: Leadership, Management and Nursing Administration (4 sample MCQs)
- Year 5: Advanced Medical-Surgical Nursing (4 sample MCQs)
- Year 5: Oncology and Palliative Nursing (4 sample MCQs)
- Year 5: Nursing Research Project and Professional Practice (4 sample MCQs)
- Year 5: Perioperative and Anaesthetic Nursing (4 sample MCQs)
- Year 5: Gerontological and Rehabilitation Nursing (4 sample MCQs)
- Year 5: Infection Control and Patient Safety (4 sample MCQs)

Total: 150 MCQs across 25 subject areas and 8 OSCE stations.

### CBT behaviour
- 30-minute countdown with automatic submission at expiry.
- Randomized question order and answer-option order.
- Subject and year selection, including all subjects in a selected year.
- Question navigation, answered-state indicators and progress bar.
- Automatic marking, explanations, answer review and 50% pass threshold.

### OSCE behaviour
- Eight clinical skills stations with station objectives and observable checklist items.
- Candidate and assessor fields.
- Critical safety failure recording.
- Examiner comments.
- Automatic score calculation; practice threshold is 70% with no critical failure.

### Results and privacy
- Assessment history is saved in the browser using localStorage.
- Records remain on the same browser/device and do not sync to a server.
- Clearing site data or using private browsing may remove records.
- No candidate data is transmitted to a backend.

### Important academic and clinical note
The year allocation is a practical organization of common nursing subject areas, not a claim that every nursing school uses the same five-year course sequence. Institutions and regulators may prescribe different course titles, sequencing and competencies. The questions and OSCE checklists are educational practice examples; they are not a substitute for approved curriculum materials, current clinical guidelines, local protocols, supervised practice or formal examiner-approved assessment tools. The included question bank is a starter bank (six questions per subject), not a full professional examination bank.

### Technical audit performed
- Checked that all HTML script and stylesheet references point to files included in this package.
- Checked that each registered subject has a question-bank file and each OSCE station has a station file.
- Checked that the pages use relative paths and can be hosted as static GitHub Pages content.
- Checked JavaScript syntax for all generated `.js` files.
