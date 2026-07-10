import express from "express";

const app = express();

const PORT = 3000;

let books = ["Atomic Habits", "Deep Work", "The Pragmatic Programmer", "Clean Code", "Designing Data-Intensive Applications", "The Psychology of Money", "The Almanack of Naval Ravikant", "The Lean Startup", "Zero to One", "The 7 Habits of Highly Effective People", "Thinking", "Fast and Slow", "Can't Hurt Me", "The Compound Effect", "So Good They Can't Ignore You", "The Courage to Be Disliked", "The Intelligent Investor", "Sapiens", "The Hard Thing About Hard Things", "Rework", "Start with Why"];


function getBookById(id:Number){
   return books[Number(id)];
}

app.use(express.json());


app.get("/books",(req,res)=>{
    
    if(books.length == 0){
        return res.json("No books found").status(404);
    }

    res.status(200).send(books);
});

app.get("/books/:id", (req,res)=>{
    const id = Number(req.params.id);
    const targetBook = getBookById(Number(id));
    if(!targetBook) return res.status(404).json(`No Book found the the id : ${id}`);
    res.status(200).send(targetBook);

});

app.post("/books" ,(req,res)=>{

    try{
    const newBook = String(req.body.newBook);
    books.push(newBook);
    res.status(200).json({
        message:"Books added",
        books
    });
    }catch(err){
        console.log(err);

        return res.status(500).json({
        message:"Internal Server Error"
    });
    }
   
}); 

app.put("/books/:id",(req,res)=>{
    const id= Number(req.params.id);
    const updatedBook = req.body.updatedBook;
    const bookToUpdate = getBookById(Number(id));

    books[id]=updatedBook;

    res.status(200).send(books);
});



app.delete("/books/:id",(req,res)=>{
    try{
    const id = Number(req.params.id);
    const bookTobeDeleted = getBookById(id);
    books.splice(id, 1);


    res.status(200).json(books);
    }catch(err){
        if(err){
            console.log(err);
        }
    }
    
   
   
});

app.listen(PORT, ()=>{
    console.log(`Server listening on http://localhost:${PORT}`);
});



