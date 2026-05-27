const express=require("express");
const router=express.Router();
const userController=require("../controller/user.js")

router.post("/signUp",userController.signUp);
router.post("/transfer",userController.transfer);


module.exports=router;