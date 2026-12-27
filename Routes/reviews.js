
const express = require("express");
const router = express.Router({ mergeParams: true });

const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");

const { validateReview,isLoggedIn,isReviewAu } = require("../middileware.js");
const reviewControler=require("../controllers/reviews.js");

// POST REVIEW
router.post("/", isLoggedIn,validateReview, wrapAsync(reviewControler.createReview));

// DELETE REVIEW
router.delete("/:reviewId", isLoggedIn,isReviewAu, wrapAsync(reviewControler.destroyReview));

module.exports = router;
