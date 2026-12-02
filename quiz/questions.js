
const questions = [
  {
    id: 1,
    statement: "Everyone admitted to a psychiatric ward receives ECT.",
    answer: "myth",
    explanation:
      "ECT is recommended only when clinically indicated. Most people admitted to psychiatric wards do not receive ECT."
  },
  {
    id: 2,
    statement: "ECT is given only after discussing the treatment and obtaining informed consent.",
    answer: "fact",
    explanation:
      "The treating team discusses the proposed treatment, its potential benefits and risks, and alternatives. Informed consent is an essential part of the process."
  },
  {
    id: 3,
    statement: "Receiving ECT means that a person's illness is hopeless or that they will need treatment for life.",
    answer: "myth",
    explanation:
      "ECT is one of several treatment options. Many people receive a limited course, and the need for further treatment depends on their clinical condition and response."
  },
  {
    id: 4,
    statement: "Modern ECT is performed under general anaesthesia.",
    answer: "fact",
    explanation:
      "ECT is administered under general anaesthesia with a muscle relaxant. The patient is not conscious during the procedure."
  },
  {
    id: 5,
    statement: "ECT should never be considered for children, older adults or pregnant women.",
    answer: "myth",
    explanation:
      "ECT may be considered in these groups when clinically appropriate. The decision requires an individual assessment of potential benefits and risks."
  },
  {
    id: 6,
    statement: "ECT works by wiping out unwanted memories.",
    answer: "myth",
    explanation:
      "ECT is not a memory-erasing treatment. Temporary memory difficulties can occur, and some people may experience more persistent gaps in memories around the treatment period."
  },
  {
    id: 7,
    statement: "ECT inevitably causes brain damage, reduces intelligence or changes a person's personality.",
    answer: "myth",
    explanation:
      "These are not inevitable outcomes of modern ECT. However, temporary memory and other cognitive side effects can occur and should be discussed with the treating team."
  },
  {
    id: 8,
    statement: "ECT is usually administered as a course of multiple treatment sessions.",
    answer: "fact",
    explanation:
      "ECT is generally given over multiple sessions. The number and frequency depend on the person's condition, response and clinical needs."
  },
  {
    id: 9,
    statement: "ECT is used only for the treatment of depression.",
    answer: "myth",
    explanation:
      "ECT may also be used in selected cases of bipolar disorder, schizophrenia-spectrum disorders and catatonia, depending on the clinical presentation."
  },
  {
    id: 10,
    statement: "The electrical stimulation during ECT continues for several minutes.",
    answer: "myth",
    explanation:
      "The electrical stimulus itself is brief, generally lasting a few seconds. Brain activity is monitored during treatment."
  },
  {
    id: 11,
    statement: "Headache, nausea and muscle aches can occur after ECT.",
    answer: "fact",
    explanation:
      "These are recognised short-term side effects. They are usually temporary, although their severity and duration can vary."
  },
  {
    id: 12,
    statement: "Patients can leave immediately after ECT without any recovery monitoring.",
    answer: "myth",
    explanation:
      "Patients are monitored after the procedure while recovering from anaesthesia. They are discharged or transferred from recovery when clinically appropriate."
  },
  {
    id: 13,
    statement: "Patients must follow fasting instructions before undergoing ECT.",
    answer: "fact",
    explanation:
      "Because ECT is performed under general anaesthesia, patients need to follow the fasting instructions provided by their treating team."
  },
  {
    id: 14,
    statement: "During ECT, patients experience violent, uncontrolled body convulsions.",
    answer: "myth",
    explanation:
      "Modern ECT uses general anaesthesia and a muscle relaxant to greatly reduce visible body movements. The therapeutic seizure occurs in the brain."
  },
  {
    id: 15,
    statement: "ECT can sometimes be administered without admitting the patient to a hospital ward.",
    answer: "fact",
    explanation:
      "Selected patients may receive ECT as outpatients, depending on their clinical condition, medical fitness and the facilities available. Appropriate monitoring and recovery arrangements are still essential."
  }
];

// Export the question bank for use by quiz.js.
if (typeof module !== "undefined" && module.exports) {
  module.exports = questions;
}
