const mongoose = require("mongoose");
const { schema } = require("./listing");
const { string } = require("joi");
const Schema = mongoose.Schema;

const reviewschema=new Schema({
    comment:String,
    rating:{
        type:Number,
        min:0,
        max:5
    },
    createdat:{
        type:Date,
        default:Date.now()
    },
    author:{
        type:Schema.Types.ObjectId,
            ref:"user"
    }
})
module.exports=mongoose.model("review",reviewschema);