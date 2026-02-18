
let notes = [
    { id: 1, title: "Learn Node", content: "Study Express and dotenv" },
    { id: 2, title: "Build API", content: "Create CRUD endpoints" },
    { id: 3, title: "Test API", content: "Use Postman to test endpoints" }
]

// GET /api/notes
const getNotes = (req, res) => {
    res.json(notes)
}

// GET /api/notes/:id
const getNoteById = (req, res) => {
    const note = notes.find(n => n.id === parseInt(req.params.id))

    if (!note) {
        return res.status(404).json({ message: "Note not found" })
    }

    res.json(note)
}

// POST /api/notes
const createNote = (req, res) => {
    const { title, content } = req.body

    if (!title || !content) {
        return res.status(400).json({ message: "Title and content required" })
    }

    const newNote = {
        id: notes.length + 1,
        title,
        content
    }

    notes.push(newNote)
    res.status(201).json(newNote)
}

// DELETE /api/notes/:id
const deleteNote = (req, res) => {
    const id = parseInt(req.params.id)
    const index = notes.findIndex(n => n.id === id)

    if (index === -1) {
        return res.status(404).json({ message: "Note not found" })
    }

    notes.splice(index, 1)
    res.json({ message: "Note deleted" })
}

//Update /api/notes/:id 
const updateNote = (req,res) => {
    const id = parseInt(req.params.id)
    const note = notes.find(n=> n.id === id)
    if(!note){
        return res.status(404).json({message: "Note not found"})
    }
    const {title, content} = req.body
    if(title) note.title = title
    if(content) note.content = content
    res.json(note)
}

module.exports = {
    getNotes,
    getNoteById,
    createNote,
    deleteNote,
    updateNote
}
