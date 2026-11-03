import express from "express"


const app=express()
app.use(express.json())
const bookData = JSON.parse(new URL("./data/books.json", import.meta.url), "utf-8")
app.get("/api/v1/books",(req,res)=>{
    try{
   let id=req.params.id
   const book = bookData.find(book => book.id === id)
   if(!book){
    res.status(404).json({
        status:"Fail",
        message:'Book not found for this id :${id}'
    })
}else{
    res.status(200).json({
        status:"Success",
        data:{
            book : book
        }
    })
}


 
}catch(error){
    res.status(404).json({
        status:"fail",
        message:"Bokks not found"
    })
}
})

// app.get("/api/v1/books/:id",(req,res)=>{
//    let id=req.params.id
//    const book = bookData.find(book => book.id === id)
//    res.send(book)
// })
app.get("/api/v1/books",(req,res)=>{
    console.log("Post req")
    console.log(req.body)

   


app.patch("/api/v1/books/:id",(req,res)=>{
    let id=req.params.id
    const book = bookData.find(book => book.id === id)
    let index = bookData.indexOf(bookToUpdate)
    const updatedBook = Object.assign(bookToUpdate, req.body)
    bookData[index] = updatedBook
    res.status(200).json({
        status:"Success",
        data:{ 
            book: updatedBook
            message:"Book updated successfully"
        }
    })
}   

app.listen(3000,()=>{
    console.log("Server is running ..........")
})
