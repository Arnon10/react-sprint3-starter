const { useState, useEffect } = React

export function NoteEdit({ onAddNote, note, onUpdateNote }) {

    const [txt, setTxt] = useState(note ? note.info.txt : '')

    useEffect(() => {
        if (note) {
            setTxt(note.info.txt)
        }
    }, [note])

    function handleChange(ev) {
        const target = ev.target
        setTxt(target.value)
    }

    function handleSave() {
        if (note) {
            const updatedNote = {
                ...note,
                info: {
                    ...note.info,
                    txt
                }
            }

            onUpdateNote(updatedNote)
            setTxt('')
        } else {
            const newNote = {
                type: 'NoteTxt',
                isPinned: false,
                style: {
                    backgroundColor: '#ffffff'
                },
                info: {
                    txt
                }
            }

            onAddNote(newNote)
            setTxt('')
        }
    }

    return (
        <section className="note-edit">
            <input type="text" placeholder="Take a note" value={txt} onChange={handleChange} />

            <button onClick={handleSave}>Save</button>
        </section>
    )
}