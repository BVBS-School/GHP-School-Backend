const mongoose = require("mongoose");

// Admission Fee table rows
const admissionFeeRowSchema = mongoose.Schema({
  className: { type: String },
  amount: { type: Number },
});

// Exam Fee table rows
const examFeeRowSchema = mongoose.Schema({
  className: { type: String },
  octoberAmount: { type: Number },
  januaryAmount: { type: Number },
});

// Sport Fee table rows
const sportFeeRowSchema = mongoose.Schema({
  className: { type: String },
  amount: { type: Number },
});

const feesNotesSchema = mongoose.Schema({
  point1Text: { type: String, default: "Admission form fee Rs. 500/- only for new admission." },
  point2Text: { type: String, default: "Admission fee for new student one time only." },
  admissionFeeRows: { type: [admissionFeeRowSchema], default: [] },
  point3Text: { type: String, default: "Renewal fee Rs. 1000/- for students of X class passed from this school." },
  point4Text: { type: String, default: "Exam Fee -" },
  examFeeRows: { type: [examFeeRowSchema], default: [] },
  point5Text: { type: String, default: "Sport Fee in April -" },
  sportFeeRows: { type: [sportFeeRowSchema], default: [] },
});

module.exports = mongoose.model("FeesNotes", feesNotesSchema);
