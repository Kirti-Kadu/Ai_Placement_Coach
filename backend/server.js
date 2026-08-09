import {app} from "./app.js";
import connectDB from "./data/database.js";

connectDB();

app.listen(3008,()=>{
  console.log("Server is working");
})
