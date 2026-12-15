/**
 * Creates the Kyla Mary Massage client registration form (consent + health
 * intake) and a linked Google Sheet to collect responses, both owned by
 * whichever Google account runs this script.
 *
 * HOW TO RUN:
 * 1. Go to https://script.google.com/ (while signed in as the Google
 *    account that should own the form and spreadsheet).
 * 2. Click "New project".
 * 3. Delete the placeholder code and paste this entire file in its place.
 * 4. Click the Run button (▷) for the function createRegistrationForm.
 * 5. The first run asks you to authorize the script — click
 *    "Review permissions", choose your account, click "Advanced" ->
 *    "Go to ... (unsafe)" -> "Allow". This is normal for a script you just
 *    wrote yourself; it only touches your own Forms/Sheets.
 * 6. Open "Executions" (clock icon on the left) or View > Logs to see the
 *    printed links once it finishes: the live form link (share this with
 *    clients / put it on the website) and the response spreadsheet link.
 */
function createRegistrationForm() {
  var form = FormApp.create('Kyla Mary Massage — Client Registration');
  form.setDescription(
    'Please complete this form before your first session. It includes your ' +
    'consent for treatment and a brief health history so your session can ' +
    'be planned safely around anything you share here.'
  );
  form.setConfirmationMessage(
    'Thank you — your registration has been received. See you soon!'
  );
  form.setCollectEmail(false);

  // ---- Consent for Treatment ----
  form.addSectionHeaderItem()
    .setTitle('Consent for Treatment')
    .setHelpText(
      'Massage therapy is provided for general wellness, stress reduction, ' +
      'relaxation, and relief of muscular tension. It is not a substitute ' +
      'for medical care, diagnosis, or treatment by a physician or other ' +
      'licensed healthcare provider.\n\n' +
      'By submitting this form you acknowledge and agree that:\n' +
      '1. You are voluntarily requesting massage therapy services and ' +
      'understand its purpose and limitations as described above.\n' +
      '2. The therapist is licensed to practice massage therapy and will ' +
      'practice within the scope of that license.\n' +
      '3. You have disclosed (or will disclose before the session begins) ' +
      'all known medical conditions, injuries, surgeries, allergies, ' +
      'medications, and other health concerns that may affect the safety ' +
      'or appropriateness of massage, and understand that withholding ' +
      'information may increase the risk of adverse effects.\n' +
      '4. Massage carries some risk, which may include temporary soreness, ' +
      'superficial bruising, aggravation of an existing condition, or skin ' +
      'irritation/allergic reaction to oils or lotions. You agree to tell ' +
      'the therapist immediately if you feel pain, discomfort, dizziness, ' +
      'or any other concerning sensation.\n' +
      '5. Either you or the therapist may stop the session at any time, ' +
      'and you may request changes to pressure, technique, or areas worked ' +
      'at any moment.\n' +
      '6. You do not currently have any contagious illness or skin ' +
      'condition that could put the therapist or other clients at risk.\n' +
      '7. Information you share will be kept confidential within the ' +
      'limits of the law and professional ethics.\n' +
      '8. The therapist does not diagnose illness or disease, prescribe ' +
      'treatment, or provide medical advice; you are responsible for ' +
      'seeking appropriate medical care for any health concerns.\n' +
      '9. Your consent is informed and voluntary, and you may withdraw it ' +
      'at any time (except for actions already taken). You have had the ' +
      'opportunity to ask questions and they have been answered to your ' +
      'satisfaction.'
    );

  form.addCheckboxItem()
    .setTitle('Consent acknowledgment')
    .setChoiceValues([
      'I have read, understand, and agree to the Informed Consent & ' +
      'Release statement above, and give my informed consent to proceed ' +
      'with massage therapy.'
    ])
    .setRequired(true);

  form.addTextItem()
    .setTitle('Typed signature (type your full legal name)')
    .setHelpText('Typing your name here serves as your signature on this consent.')
    .setRequired(true);

  form.addDateItem()
    .setTitle('Date')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Parent/Guardian name (only if the client is a minor)')
    .setRequired(false);

  form.addTextItem()
    .setTitle('Parent/Guardian typed signature (only if the client is a minor)')
    .setRequired(false);

  // ---- 1. Client Information ----
  form.addSectionHeaderItem().setTitle('1. Client Information');

  form.addTextItem().setTitle('Full Name').setRequired(true);
  form.addTextItem().setTitle('Preferred Name').setRequired(false);
  form.addDateItem().setTitle('Date of Birth').setRequired(true);
  form.addTextItem().setTitle('Phone').setRequired(true);
  form.addTextItem().setTitle('Email').setRequired(true);
  form.addParagraphTextItem().setTitle('Address').setRequired(false);
  form.addTextItem().setTitle('Emergency Contact Name').setRequired(false);
  form.addTextItem().setTitle('Emergency Contact Phone').setRequired(false);
  form.addTextItem().setTitle('How did you hear about us?').setRequired(false);

  // ---- 2. Reason for Visit / Goals ----
  form.addSectionHeaderItem().setTitle('2. Reason for Visit / Goals');

  form.addCheckboxItem()
    .setTitle('What brings you in today? (Check all that apply)')
    .setChoiceValues([
      'Relaxation / Stress reduction',
      'Muscle tension / Pain relief',
      'Injury recovery / Rehabilitation',
      'Improve mobility / Flexibility',
      'Headache / Migraine relief',
      'Sleep improvement',
      'Other (describe below)'
    ])
    .setRequired(false);

  form.addParagraphTextItem()
    .setTitle('Please describe your main concerns or areas of focus')
    .setRequired(false);

  // ---- 3. Current Health & Medical History ----
  form.addSectionHeaderItem()
    .setTitle('3. Current Health & Medical History')
    .setHelpText('Check all that apply, and explain below.');

  form.addCheckboxItem()
    .setTitle('Cardiovascular / Circulatory')
    .setChoiceValues([
      'High blood pressure',
      'Low blood pressure',
      'Heart condition / Disease',
      'Blood clots / DVT',
      'Varicose veins',
      'Stroke / TIA',
      'Pacemaker or other implant'
    ])
    .setRequired(false);

  form.addCheckboxItem()
    .setTitle('Musculoskeletal')
    .setChoiceValues([
      'Recent injury or accident',
      'Fractures / Broken bones',
      'Arthritis (osteo or rheumatoid)',
      'Osteoporosis / Osteopenia',
      'Disc problems / Sciatica',
      'Joint replacement or surgery',
      'Chronic pain (neck, back, shoulders, etc.)'
    ])
    .setRequired(false);

  form.addCheckboxItem()
    .setTitle('Neurological')
    .setChoiceValues([
      'Numbness / Tingling',
      'Neuropathy',
      'Seizures / Epilepsy',
      'Multiple sclerosis',
      "Parkinson's",
      'Headaches / Migraines'
    ])
    .setRequired(false);

  form.addCheckboxItem()
    .setTitle('Other Conditions')
    .setChoiceValues([
      'Diabetes',
      'Cancer (current or history)',
      'Autoimmune disorder',
      'Kidney or liver disease',
      'Respiratory issues (asthma, COPD, etc.)',
      'Skin conditions (eczema, psoriasis, rashes, open wounds)',
      'Contagious conditions (cold, flu, COVID, skin infections, etc.)',
      'Pregnancy',
      'Recently postpartum',
      'Recent surgery (within last 6–12 months)'
    ])
    .setRequired(false);

  form.addTextItem()
    .setTitle('If pregnant, how many weeks?')
    .setRequired(false);

  form.addParagraphTextItem()
    .setTitle('Please explain any checked items above, including dates and current status')
    .setRequired(false);

  // ---- 4. Medications, Supplements & Allergies ----
  form.addSectionHeaderItem().setTitle('4. Medications, Supplements & Allergies');

  form.addParagraphTextItem()
    .setTitle('List all current medications, supplements, and herbs')
    .setRequired(false);

  form.addParagraphTextItem()
    .setTitle('Allergies (including oils, lotions, latex, nuts, etc.)')
    .setRequired(false);

  // ---- 5. Lifestyle & Activity ----
  form.addSectionHeaderItem().setTitle('5. Lifestyle & Activity');

  form.addTextItem().setTitle('Occupation / Daily activities').setRequired(false);

  form.addMultipleChoiceItem()
    .setTitle('Exercise / Activity level')
    .setChoiceValues(['Sedentary', 'Light', 'Moderate', 'Active'])
    .setRequired(false);

  form.addMultipleChoiceItem()
    .setTitle('Do you experience stress?')
    .setChoiceValues(['Low', 'Moderate', 'High'])
    .setRequired(false);

  form.addMultipleChoiceItem()
    .setTitle('Sleep quality')
    .setChoiceValues(['Good', 'Fair', 'Poor'])
    .setRequired(false);

  form.addTextItem()
    .setTitle('Any areas you do not want worked on?')
    .setRequired(false);

  // ---- 6. Previous Massage Experience ----
  form.addSectionHeaderItem().setTitle('6. Previous Massage Experience');

  form.addMultipleChoiceItem()
    .setTitle('Experience level')
    .setChoiceValues(['First massage', 'Occasional', 'Regular'])
    .setRequired(false);

  form.addParagraphTextItem()
    .setTitle('Any preferences or previous negative experiences?')
    .setRequired(false);

  // ---- Linked response spreadsheet ----
  var ss = SpreadsheetApp.create('Kyla Mary Massage - Client Registrations');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  Logger.log('FORM LIVE LINK (share with clients / put on the website): ' + form.getPublishedUrl());
  Logger.log('Form edit link (for Kyla only): ' + form.getEditUrl());
  Logger.log('Response spreadsheet: ' + ss.getUrl());
}
