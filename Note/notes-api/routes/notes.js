const express = require('express')
const router = express.Router()

const {
    getNotes,
    getNoteById,
    createNote,
    deleteNote,
    updateNote
} = require('../controllers/notesController')



router.get('/', getNotes)
router.get('/:id', getNoteById)
router.post('/', createNote)
router.delete('/:id', deleteNote)
router.put('/:id', updateNote)

module.exports = router


    

