
export function NoteList({ notes }) {
    return (
        <section className="note-list">
            {notes.map(note => (
                <div key={note.id}>
                    {note.info.txt}
                </div>
            ))}
        </section>
    )
}
