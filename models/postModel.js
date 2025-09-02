const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required"],
    minlength: [3, "Title must be at least 3 characters"],
  },
  content: {
    type: String,
    required: [true, "Content is required"],
    minlength: [10, "Content must be at least 10 characters"],
  },
  photo: {
    type: String,
    default: "no-image.png",
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // relation
    required: true,
  },
});

const Post = mongoose.model("Post", postSchema);
module.exports = Post;
