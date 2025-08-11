const Task=require("../models/Task")
const asyncWrapper=require("../middleware/async")
const {createCustomError}=require("../errors/custom-error")
const getTasks=asyncWrapper(async (req,res)=>{
    const tasks=await Task.find({})
    res.status(200).json({tasks})
}
)

const createTask=asyncWrapper( async (req,res)=>{
    const task=await Task.create(req.body)
    res.status(201).json({task:task})
})

const getTask=asyncWrapper(async (req,res,next)=>{
    const id=req.params.id;
    const task=await Task.findOne({"_id":id})
    if(!task){
       return next(createCustomError("NOT FOUND",404))
    }
     res.status(200).json({task})
}
)
const deleteTask=asyncWrapper(async (req,res)=>{
    const {id}=req.params;
    const task=await Task.findOneAndDelete({"_id":id})
    if(!task) {
       return next(createCustomError("NOT FOUND",404))
    }
            //res.status(200).send()
     res.status(200).json({task:null,status:"Deleted successfully"})
    }
    )
const updateTask=asyncWrapper(async (req,res)=>{
    const {id:taskID}=req.params;
    const updated_task=await Task.findOneAndUpdate({_id:taskID},req.body,{
        new:true,runValidators:true
    })
    if(!updated_task){
       return next(createCustomError("NOT FOUND",404))
    }
    res.status(200).json({task:updated_task})
}
)

module.exports={getTasks,getTask,deleteTask,updateTask,createTask}