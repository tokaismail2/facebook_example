const express = require("express");
const router = express.Router();


const {
  createPost,
  updatePostPutMethod,
  getPostById,
  getPosts,
  deletePostId
} = require("../controllers/postController");

const {
  createPostSchema,
  updatePostPutSchema,
} = require("../utils/validation/postValidatio");

const validate = require("../middelewares/validate");

const {
  uploadLocal,
  uploadCDN,
} = require("../middelewares/multer-upload");

const uploadImageKit = require("../middelewares/uploadImageKit");


const {authenticateUser} = require('../middelewares/authenticateUser')

// Create Post
router.post(
  "/",
  //multiple images
  uploadLocal.array("photo" , 2),   
  uploadImageKit(true),  
  validate(createPostSchema),   
  authenticateUser,
  createPost
);


router.put(
  "/:id",
  //multiple images
  uploadLocal.array("photo" , 2),   
  uploadImageKit(true),  
  validate(updatePostPutSchema),  
  authenticateUser, 
  updatePostPutMethod
);

router.get("/", authenticateUser,getPosts);
router.get("/:id",authenticateUser, getPostById);
router.delete("/:id",authenticateUser, deletePostId);

module.exports = router;
