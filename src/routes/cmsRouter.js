const express = require("express");
const router = express.Router();
const cmsController = require("../controllers/cmsController");

router.get("/", cmsController.index);
router.get("/addUser", cmsController.addUser);
router.post("/login", cmsController.manageLogging);
router.get("/login", cmsController.login);
router.get("/:userSlug/delete", cmsController.manageDeletingUser);
router.post("/:userSlug/edit", cmsController.manageEditingUser);
router.get("/:userSlug/edit", cmsController.editUser);
router.post("/:userSlug/addNewPage", cmsController.manageAddingNewPage);
router.get("/:userSlug/addNewPage", cmsController.addNewPage);
router.post("/:userSlug/:pageSlug/edit", cmsController.manageEditingPage);
router.get("/:userSlug/:pageSlug/edit", cmsController.editPage);
router.get("/:userSlug/:pageSlug/delete", cmsController.manageDeletingPage);
router.post("/:userSlug", cmsController.manageAddingUser);
router.get("/:userSlug", cmsController.show);

module.exports = router;