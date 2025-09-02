const express = require('express'); 
const { register, login , forgetPassword , verifyResetCode ,updatePassword } = require('../controllers/authController');
const router = express.Router();


const {
  uploadLocal,
  uploadCDN,
} = require("../middelewares/multer-upload");
const uploadImageKit = require("../middelewares/uploadImageKit");


router.post('/register',  uploadLocal.array("photo" , 2),   
  uploadImageKit(true), register);

router.post('/login', login);



module.exports = router;




