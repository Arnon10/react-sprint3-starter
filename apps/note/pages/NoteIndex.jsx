
import { noteService } from '../services/note.service.js'
import { NoteList } from '../cmps/NoteList.jsx'
import { NoteEdit } from '../cmps/NoteEdit.jsx'

const { useState, useEffect } = React

export function NoteIndex() {

    const [notes, setNotes] = useState(null)

    const [noteToEdit, setNoteToEdit] = useState(null)

    useEffect(() => {
        loadNotes()
    }, [])

    function loadNotes() {
        noteService.query()
            .then(notes => {
                setNotes(notes)
            })
            .catch(err => {
                console.log('err: ', err)
            })
    }

    function onAddNote(note) {
        noteService.post(note)
            .then(savedNote => {
                setNotes(prevNotes => [...prevNotes, savedNote])
            })
            .catch(err => {
                console.log('err:', err)
            })
    }

    function onRemoveNote(noteId) {
        noteService.remove(noteId)
            .then(() => {
                setNotes(prevNotes =>
                    prevNotes.filter(note => note.id !== noteId)
                )
            })
            .catch(err => {
                console.log('err:', err)
            })
    }

    function onUpdateNote(updatedNote) {
        noteService.put(updatedNote)
            .then(savedNote => {
                setNotes(prevNotes =>
                    prevNotes.map(note =>
                        note.id === savedNote.id ? savedNote : note
                    )
                )

                setNoteToEdit(null)
            })
            .catch(err => {
                console.log('err:', err)
            })
    }

    function onChangeColor(noteId, color) {
    const note = notes.find(note => note.id === noteId)

    const updatedNote = {
        ...note,
        style: {
            ...note.style,
            backgroundColor: color
        }
    }

    noteService.put(updatedNote)
        .then(savedNote => {
            setNotes(prevNotes =>
                prevNotes.map(note =>
                    note.id === savedNote.id ? savedNote : note
                )
            )
        })
        .catch(err => console.log('err:', err))
}


    if (!notes) return <div>loading...</div>

    return (
        <section className="container">
            <h1>Notes</h1>

            <NoteEdit onAddNote={onAddNote} note={noteToEdit} onUpdateNote={onUpdateNote} />

            <NoteList notes={notes} onRemoveNote={onRemoveNote} onEditNote={setNoteToEdit} onChangeColor={onChangeColor} />
        </section>
    )
}
