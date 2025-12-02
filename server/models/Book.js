const mongoose= require ("mongoose")

const BookSchema= new mongoose.Schema({
    bookNumber:Number,
    bookauthor:String,
    bookstatus:String,
   
})
const BookModel=new mongoose.model("books", BookSchema)
module.exports=BookModel
