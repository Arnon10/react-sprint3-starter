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

        let noteInfo = info

        if (noteType === 'NoteTodos') {
            noteInfo = {
                title: info.title,
                todos: info.txt
                    .split(',')
                    .map(txt => ({
                        txt: txt.trim(),
                        isDone: false
                    }))
                    .filter(todo => todo.txt)
            }
        }

        const savedNote = {
            type: noteType,
            isPinned: false,
            style: {
                backgroundColor: '#ffffff'
            },
            info: noteInfo
        }

        if (note) {
            onUpdateNote({
                ...note,
                type: noteType,
                info: noteInfo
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

            <div className="note-edit-box">

                <div className="note-inputs">

                    {noteType === 'NoteTxt' && (
                        <input
                            type="text"
                            name="txt"
                            placeholder="Take a note..."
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
                        <React.Fragment>
                            <input
                                type="text"
                                name="title"
                                placeholder="Title"
                                value={info.title}
                                onChange={handleChange}
                            />

                            <input
                                type="text"
                                name="txt"
                                placeholder="Your tasks, separated by commas"
                                value={info.txt}
                                onChange={handleChange}
                            />
                        </React.Fragment>
                    )}

                </div>

                <div className="note-type-picker">

                    <button
                        className={noteType === 'NoteTxt' ? 'active' : ''}
                        onClick={() => setNoteType('NoteTxt')}
                    >
                        📝
                    </button>

                    <button
                        className={noteType === 'NoteImg' ? 'active' : ''}
                        onClick={() => setNoteType('NoteImg')}
                    >
                        🖼️
                    </button>

                    <button
                        className={noteType === 'NoteTodos' ? 'active' : ''}
                        onClick={() => setNoteType('NoteTodos')}
                    >
                        ☑️
                    </button>

                </div>

            </div>

            <button className="save-btn" onClick={handleSave}>
                Save
            </button>

        </section>
    )
}