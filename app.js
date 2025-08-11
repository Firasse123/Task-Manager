const connectDB=require("./db/connect")
const express=require("express");
const app=express();
const tasks=require("./Routes/tasks")
const notFound=require("./middleware/notFound")
const errorHandlerMiddleware=require("./middleware/error-handler")
require("dotenv").config()
//middleware
app.use(express.json())
app.use(express.static("./public1"))


app.use("/api/v1/tasks",tasks);
app.use(notFound)
app.use(errorHandlerMiddleware)

const port=process.env.PORT || 3000
const start=async()=>{
    try{
        await connectDB(process.env.MONGO_URL);
        app.listen(port,()=>{
        console.log(`Server is listening on port ${port}... `);
})
    }  
    catch(error){
        console.log(error)

    }
}
start();


