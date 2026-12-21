const catchAsync = require("../utils/catchAsync");
const FeesNotes = require("../db/FeesNotes");

// Get fees notes (always one document)
exports.feesNotesGet = catchAsync(async (req, res, next) => {
  try {
    let notes = await FeesNotes.findOne();
    if (!notes) {
      notes = await FeesNotes.create({});
    }
    res.status(200).json({
      status: true,
      message: "Fees notes retrieved successfully!",
      data: notes,
    });
  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "An unknown error occurred. Please try again later.",
    });
  }
});

// Update fees notes
exports.feesNotesEdit = catchAsync(async (req, res, next) => {
  try {
    const {
      point1Text,
      point2Text,
      admissionFeeRows,
      point3Text,
      point4Text,
      examFeeRows,
      point5Text,
      sportFeeRows,
    } = req.body;

    let notes = await FeesNotes.findOne();
    if (!notes) {
      notes = await FeesNotes.create({});
    }

    if (point1Text !== undefined) notes.point1Text = point1Text;
    if (point2Text !== undefined) notes.point2Text = point2Text;
    if (admissionFeeRows !== undefined) notes.admissionFeeRows = admissionFeeRows;
    if (point3Text !== undefined) notes.point3Text = point3Text;
    if (point4Text !== undefined) notes.point4Text = point4Text;
    if (examFeeRows !== undefined) notes.examFeeRows = examFeeRows;
    if (point5Text !== undefined) notes.point5Text = point5Text;
    if (sportFeeRows !== undefined) notes.sportFeeRows = sportFeeRows;

    await notes.save();

    res.status(200).json({
      status: true,
      message: "Fees notes updated successfully!",
      data: notes,
    });
  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "An unknown error occurred. Please try again later.",
    });
  }
});
