import express from "express"
import mongoose from "mongoose"
const app = express()
mongoose.connect("mongodb://localhost:27017")
app.use(express.json())
const port = 3000
const data = [{
    "id": 1,
    "date": "2025-09-03",
    "steps": 8000,
    "calories": 2300,
    "sleepHours": 7
}, {
    "id": 2,
    "date": "2025-09-04",
    "steps": 10000,
    "calories": 2500,
    "sleepHours": 8
}

]
app.get("/", (req, res) => {
    res.send("hi from prep")
})
app.get("/entries", (req, res) => {
    res.json(data)
})
app.post("/entries", (req, res) => {
    const { date, steps, calories, sleepHours } = req.body
    const newentries = {
        id: data.length + 1,
        date: date,
        steps: steps,
        calories: calories,
        sleepHours: sleepHours
    }
    data.push(newentries)
    res.json(newentries)

})
app.patch("/entries/:id", (req, res) => {
const {id} = req.params
const { date, steps, calories, sleepHours } = req.body
const entry = data.find(data =>data.id===parseInt(id))
if(!entry){
    return res.status(404).json("entry not found")}
    if(date!==undefined) entry.date=date
    if(calories!==undefined)entry.calories=calories
    if(steps!==undefined)entry.steps=steps
    if(sleepHours!==undefined)entry.sleepHours=sleepHours
    res.json(entry)
})
app.delete("/entries/:id", (req, res) => {
    const {id}=req.params
    const index = data.findIndex(data=>data.id===parseInt(id))
    if(index === -1){return res.status(404).json("entry not found")}
    const deleted = data.splice(index,1)
    res.json({message: "deleted",deleted:deleted[0]})
})

app.listen(port, () => {
    console.log(`server is running at http://localhost:${port}`)
})