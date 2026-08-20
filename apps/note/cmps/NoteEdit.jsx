const { useState, useEffect } = React

export function NoteEdit({ onAddNote, note, onUpdateNote }) {

    const [info, setInfo] = useState(note
        ? note.info
        : {
            txt: '',
            url: '',
            title: ''
        }
    )

    const [noteType, setNoteType] = useState('NoteTxt')

    useEffect(() => {
        if (note) {
            setInfo(note.info)
        }
    }, [note])

    function handleChange({ target }) {
        const field = target.name
        const value = target.value

        setInfo(prevInfo => ({
            ...prevInfo,
            [field]: value
        }))
    }

    function handleSave() {
    const savedNote = {
        type: noteType,
        isPinned: false,
        style: {
            backgroundColor: '#ffffff'
        },
        info
    }

    if (note) {
        onUpdateNote({
            ...note,
            type: noteType,
            info
        })
    } else {
        onAddNote(savedNote)
    }

    setInfo({
        txt: '',
        url: '',
        title: ''
    })
}

    return (
        <section className="note-edit">

            {noteType === 'NoteTxt' && (
                <input
                    type="text"
                    name="txt"
                    placeholder="Take a note"
                    value={info.txt}
                    onChange={handleChange}
                />
            )}

            {noteType === 'NoteImg' && (
                <React.Fragment>
                    <input
                        type="text"
                        name="url"
                        placeholder="Image URL"
                        value={info.url}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="title"
                        placeholder="Image title"
                        value={info.title}
                        onChange={handleChange}
                    />
                </React.Fragment>
            )}

            {noteType === 'NoteTodos' && (
                <input
                    type="text"
                    name="txt"
                    placeholder="Add a todo"
                    value={info.txt}
                    onChange={handleChange}
                />
            )}

            <button onClick={handleSave}>Save</button>

            <div className="note-type-picker">
                <button onClick={() => setNoteType('NoteTxt')}>📝</button>
                <button onClick={() => setNoteType('NoteImg')}>🖼️</button>
                <button onClick={() => setNoteType('NoteTodos')}>☑️</button>
            </div>

        </section>
    )
}