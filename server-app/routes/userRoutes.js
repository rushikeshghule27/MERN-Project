import express from "express";
import { create,getAllusers,getUserById,updateUser,deleteUser } from "../controller/userController.js";

const router = express.Router();

router.post("/", create);
router.get("/",getAllusers);
router.get("/:id", getUserById); 
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);


export default router;
