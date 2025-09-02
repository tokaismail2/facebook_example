const express = require("express");
const router = express.Router();
const {
  createUser,
  updateUserPutMethod,
  getUserById,
  getUsers,
  deleteUserById
} = require("../controllers/userController");

const {
  createUserSchema,
  updateUserPutSchema,

} = require("../utils/validation/userValidation");

const validate = require("../middelewares/validate");
const{
    uploadLocal,
    uploadCDN
}= require('../middelewares/multer-upload');
const uploadImageKit = require("../middelewares/uploadImageKit");

const {authenticateAdmin , authenticateUser} = require('../middelewares/authenticateUser')


router.post(
  "/",
  // single image
  uploadCDN.single('photo'),
  uploadImageKit(false),
  validate(createUserSchema),
  authenticateAdmin,
  createUser
);

router.put(
  "/:id",
  // single image
  uploadCDN.single('photo'),
  uploadImageKit(false),
  validate(updateUserPutSchema),
  authenticateUser,
  updateUserPutMethod
  
);


router.get("/",authenticateAdmin, getUsers);
router.get("/:id",authenticateAdmin, getUserById);
router.delete("/:id", deleteUserById);

module.exports = router;
