const express=require("express")
const app =express()

app.use(express.json());

let notes=[];

app.get("/",(req,res)=>{
    res.json(notes)
})

app.post("/notes",(req,res)=>{
    const note={
        id:Date.now(),
        text:req.body.text,
    };
    notes.push(note)
    res.json({message:"notes added",note})
});
app.get("/notes/:id", (req, res) => {
    const id = Number(req.params.id);
    const note = notes.find(n => n.id === id);

    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }

    res.json(note);
});

//deleted note
app.delete("/notes/:id",(req,res)=>{
    const id =Number(req.params.id);
    notes=notes.filter((n)=> n.id!==id)
    res.json({message:"note deleted"});
})
app.listen(3000,()=>console.log("notes api runnig"))

