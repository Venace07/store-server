const express = require("express")
const q = require("./query")
const app = express()
const cors = require("cors")
const path = require("path")
const multer = require("multer")

app.use(cors())
app.use(express.json())

app.use("/images", express.static(path.join(__dirname, "public/images")))

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "public/images")
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + path.extname(file.originalname)
        cb(null, uniqueName)
    }
})

const upload = multer({storage})

app.post("/upload", upload.single("image"), (req, res) => {
    if (!req.file){
        return res.status(400).json({error: "No File uploaded"})
    }
    const imageurl = `http://localhost:8800/images/${req.file.filename}`
    res.json({imageurl})
})

app.get("/", async (req,res) => {
    try {
        const Items = await q.allItems()
        res.json(Items)
    }catch (err){
        res.status(500).json({error: err.message})
    }
})


app.post("/item", async(req, res) => {
    try{
        const{title, description, price, cover} = req.body
        const result = await q.insert(title, description, price, cover)
        res.json(result)
    }catch(err){
        console.error("Insert error:", err)
        res.status(500).json({error: err.message})
    }
})

app.get("/item/:id", async (req, res) => {
    const id = req.params.id;
    try {
      const items = await q.getOneItem(id);
      if (!items.length) return res.status(404).json({ message: "Item not found" });
      res.json(items[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

app.delete("/delete/:id", async(req, res) => {
    const IdItems = req.params.id

    try {
        const result = await q.deleteItem(IdItems)
        res.json({message: "deleted", result})
    } catch (error) {
        console.error("Delete error", error)
        res.status(500)
    }
})

app.put("/update/:id", async(req, res) => {
    const IdItems = req.params.id
    const { title, description, price, cover } = req.body

    try {
        const result = await q.update(IdItems, title, description, price, cover)
        res.json({message: "updated", result})
    } catch (error) {
        console.error("updated error", error)
        res.status(500)
    }
})

app.listen(8800, () => {
    console.log("Connected")
})