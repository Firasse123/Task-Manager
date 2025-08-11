const express=require("express");
const router=express.Router();
const {getTasks,getTask,deleteTask,updateTask,createTask}=require("../Controllers/tasks")


router.route("/").get(getTasks).post(createTask)
router.route("/:id").get(getTask).patch(updateTask).delete(deleteTask)


module.exports=router;
