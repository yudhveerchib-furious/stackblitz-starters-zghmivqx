import { Timestamp } from "bson"
import mongoose from "mongoose"


import mangoose from "mongoose"
const todoSchema = new mongoose.Schema({
   content: {
     type: String,
     required: true,

   },
   complete: { //sort of checkmark
     type:Boolean,
     default: false
   },
   createdBy: {
     type: mongoose.Schema.Types.ObjectId,
     //mongoose sai liya schema oor schema sai liya types with reference
     ref: "Todo"
    },
    subTodos: {
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: ('Subtodo')
      }
    },
    
 
}, {Timestamps: true})



export const Todo = mongoose.model("Todo", todoSchema)