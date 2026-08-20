
import { NotePreview } from "./NotePreview.jsx"

export function NoteList({ notes, onRemoveNote, onEditNote }) {
    return (
        <section className="note-list">
            {notes.map(note => (
                <NotePreview
                    key={note.id}
                    note={note}
                    onRemoveNote={onRemoveNote}
                    onEditNote={onEditNote}
                />
            ))}
        </section>
    )
}
