const { verifyToken } = require("../controller/AuthController");
const { feesNotesGet, feesNotesEdit } = require("../controller/FeesNotesController");

const router = require("express").Router();

router.get("/get", feesNotesGet);
router.post("/edit", verifyToken, feesNotesEdit);

module.exports = router;
