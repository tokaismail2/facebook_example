const ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey: "public_XYVS8gu14Z6wKMwg6UbXHqShcWk=",
  privateKey: "private_o1UM2YE3lLggzc8kAmHTeoHmYy4=",
  urlEndpoint: "https://ik.imagekit.io/3qllbuurk"
});
const fs = require("fs").promises;

const uploadImageKit = (isMultipleFiles) => {
  return async (req, res, next) => {
    try {
      if (
        (!isMultipleFiles && !req.file) ||
        (isMultipleFiles && (!req.files || req.files.length === 0))
      ) {
        return next();
      }

      const files = isMultipleFiles ? req.files : [req.file];

      const uploadPromises = files.map(async (file) => {
        let fileData;

        if (file.buffer) {

          fileData = file.buffer;
        } else if (file.path) {
       
          fileData = await fs.readFile(file.path);
        } else {
          throw new Error("File data not found");
        }

        return imagekit.upload({
          file: fileData, 
          fileName: `${Date.now()}-${file.originalname}`,
          folder: "uploads",
        });
      });

      const results = await Promise.all(uploadPromises);

      req.images = results.map((r) => r.url);

      next();
    } catch (error) {
      console.log("ImageKit Upload Error:", error);
      next(error);
    }
  };
};

module.exports = uploadImageKit;
