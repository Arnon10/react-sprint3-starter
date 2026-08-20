
import { noteService } from '../services/note.service.js'
import { NoteList } from '../cmps/NoteList.jsx'
import { NoteEdit } from '../cmps/NoteEdit.jsx'

const { useState, useEffect } = React

export function NoteIndex() {

    const [notes, setNotes] = useState(null)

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


    if (!notes) return <div>loading...</div>

    return (
        <section className="container">
            <h1>Notes</h1>

            <NoteEdit onAddNote={onAddNote} />

            <NoteList notes={notes} onRemoveNote={onRemoveNote} />
        </section>
    )
}
