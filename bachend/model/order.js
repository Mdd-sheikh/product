import mongoose, { Schema } from "mongoose";



const customersschema = new Schema({
    product_name:String,
    size:String,
    stock_quantity:String,
    sl_no:String,
    process:String

}) 
export  const customersdata = mongoose.model("customresDetail",customersschema) 
