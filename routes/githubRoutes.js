const express = require("express");

const router = express.Router();

const githubController =
require("../controllers/githubController");

const validateUsername =
require("../middleware/validateUsername");

const rateLimiter =
require("../middleware/rateLimiter");

router.use(rateLimiter);

// console.log("githubRoutes loaded");

// router.get("/test", (req, res) => {
//     res.send("Working");
// });

// console.log("analyzeProfile =", githubController.analyzeProfile);
// console.log("getAllProfiles =", githubController.getAllProfiles);
// console.log("getSingleProfile =", githubController.getSingleProfile);
// console.log("searchProfiles =", githubController.searchProfiles);


router.get(
    "/analyze/:username",
    validateUsername,
    githubController.analyzeProfile
);

router.get(
    "/profiles",
    githubController.getAllProfiles
);

router.get(
    "/profiles/:username",
    githubController.getSingleProfile
);

router.get(
    "/search",
    githubController.searchProfiles
);

module.exports = router;