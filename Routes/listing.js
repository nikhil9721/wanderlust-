const express=require("express");
const router= express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const expressError=require("../utils/expressError.js")
const {listingSchema}=require("../schema.js");
const Listing= require("../models/listing.js");
const {isLoggedIn,isOwner,validateListing}=require("../middileware.js");

const listingControler=require("../controllers/listing.js");
const multer=require("multer");
const {storage}=require("../cloudConfig.js");
const upload=multer({storage});

router
  .route("/")
.get(wrapAsync(listingControler.index))
.post( isLoggedIn, upload.single("listing[image]"),validateListing,wrapAsync( listingControler.createListing)
 );

// new route
router.get("/new",isLoggedIn,listingControler.renderNewform);



router.route("/:id")
.get(wrapAsync(listingControler.showListing))
.put(
     isLoggedIn,
           isOwner,
  upload.single("listing[image]"),
  validateListing,
    wrapAsync(listingControler.updateListing))
.delete(isLoggedIn, isOwner,wrapAsync(listingControler.deleteListing));

// edit route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingControler.editListing));



module.exports = router;
