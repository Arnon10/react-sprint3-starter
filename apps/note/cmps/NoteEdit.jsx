const { useState } = React

export function NoteEdit({ onAddNote }) {

    const [txt, setTxt] = useState('')

    function handleChange(ev) {
        const target = ev.target
        setTxt(target.value)
    }

    function handleSave() {
        const note = {
            type: 'NoteTxt',
            isPinned: false,
            style: {
                backGroundColor: '#ffffff'
            },
            info: {
                txt
            }
        }

        onAddNote(note)
    }

    return (
        <section className="note-edit">
            <input type="text" placeholder="Take a note" value={txt} onChange={handleChange} />

            <button onClick={handleSave}>Save</button>
        </section>
    )
}