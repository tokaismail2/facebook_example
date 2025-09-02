const ApiError = require("../utils/apiError");
const Post = require("../models/postModel");
const User = require("../models/userModel");
const ResponseTypes = require("../utils/responseTypes");
const responseWrapper = require("../utils/responseWrapper");

// create
const createPost = async (req, res, next) => {
  try {
    const userId = req.user?.userId; 
    const { title, content} = req.body;
    const imageUrls = req.images || [];

    if (!title || !content || !userId) {
      return next(new ApiError("Missing required fields", ResponseTypes.BAD_REQUEST.code));
    }

    const user = await User.findById(userId);
    if (!user) {
      return next(new ApiError("User not found", ResponseTypes.NOT_FOUND.code));
    }

    const newPost = await Post.create({
      title,
      content,
      userId,
      ...(imageUrls.length === 1
        ? { image: imageUrls[0] }
        : { images: imageUrls }),
    });

  responseWrapper(res , ResponseTypes.CREATED , "post created successfully" ,newPost )
  } catch (err) {
    next(new ApiError(err.message, ResponseTypes.SERVER_ERROR.code));
  }
};

const getPosts = async (req, res, next) => {
  try {
    const userId = req.user?.userId; 
    const posts = await Post.find({ userId }).populate("userId"); // user data
    responseWrapper(res , ResponseTypes.CREATED , "get posts successfully" ,posts )
  } catch (err) {
    next(new ApiError(err.message, ResponseTypes.SERVER_ERROR.code));
  }
};

// get by id
const getPostById = async (req, res, next) => {
  try {
    const userId = req.user?.userId;
    const post = await Post.findOne({
      _id: req.params.id,
      userId: userId,
    }).populate("userId", "name email"); 

    if (!post) {
      return 
    }

  responseWrapper(res , ResponseTypes.SUCCESS , "get post successfully" ,post )
  } catch (err) {
    next(new ApiError(err.message, ResponseTypes.SERVER_ERROR.code));
  }
};

// update
const updatePostPutMethod = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    const userId = req.user?.userId;

    if (!userId) {
      return next(new ApiError("Unauthorized", ResponseTypes.UNAUTHORIZED.code));
    }

    const updatedPost = await Post.findOneAndUpdate(
      { _id: req.params.id, userId: userId }, 
      { title, content },                     
      { new: true, runValidators: true }    
    );

    if (!updatedPost) {
      return next (new ApiError ("Post not found" , ResponseTypes.NOT_FOUND.code))
    }

     responseWrapper(res , ResponseTypes.CREATED , "post updated successfully", updatedPost )
  } catch (err) {
    next(new ApiError(err.message, 500));
  }
};

// delete
const deletePostId = async (req, res, next) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return next(new ApiError("Unauthorized", ResponseTypes.UNAUTHORIZED.code));
    }

    const deletedPost = await Post.findOneAndDelete({ _id: req.params.id, userId });

    if (!deletedPost) {
      return next(new ApiError("Post not found", ResponseTypes.NOT_FOUND.code));
    }

    responseWrapper(res, ResponseTypes.SUCCESS, "Post deleted successfully", deletedPost);
  } catch (err) {
    next(new ApiError(err.message, ResponseTypes.SERVER_ERROR.code));
  }
};


module.exports = {
  createPost,
  getPosts,
  getPostById,
  updatePostPutMethod,
  deletePostId,
};
