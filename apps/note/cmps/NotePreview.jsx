import { NoteTxt } from "./NoteTxt.jsx"
import { NoteImg } from "./NoteImg.jsx"
import { NoteTodos } from "./NoteTodos.jsx"

export function NotePreview({ note, onRemoveNote, onEditNote, onChangeColor }) {

    const DynamicCmp = getDynamicCmp(note.type)

    return (
        <article className="note-preview" style={note.style}>
            <DynamicCmp info={note.info} />
            <div className="note-actions">

                <button onClick={() => onEditNote(note)}>
                    ✏️
                </button>

                <button onClick={() => onRemoveNote(note.id)}>
                    🗑️
                </button>

                <label className="color-btn">
                    🎨
                    <input
                        type="color"
                        value={note.style.backgroundColor}
                        onChange={ev => onChangeColor(note.id, ev.target.value)}
                    />
                </label>

                <button>
                    📌
                </button>

            </div>
        </article>
    )
}

function getDynamicCmp(type) {
    switch (type) {
        case 'NoteTxt':
            return NoteTxt
        case 'NoteImg':
            return NoteImg
        case 'NoteTodos':
            return NoteTodos
    }
}