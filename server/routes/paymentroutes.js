const express = require("express");
const router = express.Router();
const { createCheckoutSession } = require("../Controller/paymentController");


router.post("/checkout", createCheckoutSession);

module.exports = router;
