
import { noteService } from '../services/note.service.js'
import { NoteList } from '../cmps/NoteList.jsx'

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


    if (!notes) return <div>loading...</div>

    return (
        <section className="container">
            <h1>Notes</h1>
            <NoteList notes={notes} />
        </section>
    )
}
