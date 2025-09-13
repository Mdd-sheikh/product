import express from 'express'
import mongoose from 'mongoose'
import { customersdata, } from './model/order.js'
import cors from 'cors'



const app = express()
const port = process.env.PORT || 5000

app.use(express.json());
app.use(cors());


// mongoose coneected 
mongoose.connect("mongodb+srv://designorg56_db_user:12345@users.joovwuf.mongodb.net/?retryWrites=true&w=majority&appName=users").then(() => {
    console.log("connected");

}).catch((error) => {
    console.error("not connected", error)
})



app.get("/", (req, res) => {
    res.send("server is running")

})
// 
app.get("/adminorder", async (req, res) => {
    try {

        const customers = new customersdata({
            sl_no: "1235",
            product_name: "perfumebox",
            stock_quantity: "12",
            size: "s",
            process:"order"
        })

        await customers.save()

        res.send({ success: true, messege: "your data is send suceessfully" });
    } catch (error) {
        console.error("error something wrong");
        res.send("error!")

    }
})


// find customers data in /adminorderdata
app.get("/adminorderdata", async (req, res) => {
    try {
        const find = await customersdata.find()
        res.json(find)
    } catch (error) {
        res.json({ success: false, messege: "not find" })
    }
})
// post data 

app.post("/adminorder", async (req, res) => {
    try {
        console.log("comes from frontend", req.body);

        const data = new customersdata(req.body)
        await data.save()
        res.json({ success: true, messege: "data post successfully" })
    } catch (error) {
        console.error("error 404!")
        res.json({ success: false, messege: "not send " })
    }
})

// delete data

app.delete("/adminorderdata/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await customersdata.findByIdAndDelete(id);
        res.json({ success: true, messege: "delete suceesfully" })
    } catch (error) {
        res.json({ success: false, messege: "not send" })
    }
})

// update data

app.put("/adminorderdata/:id",async(req,res)=>{
    try{
        const {process} = req.body;
    await customersdata.findByIdAndUpdate(
        req.params.id,
        {process},
        {new:true}
    );
    res.json({sucess:true,messege:"update suceessfully"})
    }catch(error){
       res.json({sucess:false,messege:"missing or error"})
    }
})




app.listen(port, () => {
    console.log(` server is running on http://localhost:${port}`);

})