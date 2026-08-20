import { NoteTxt } from "./NoteTxt.jsx"
import { NoteImg } from "./NoteImg.jsx"
import { NoteTodos } from "./NoteTodos.jsx"

export function NotePreview({ note, onRemoveNote }) {

    const DynamicCmp = getDynamicCmp(note.type)

    return (
        <article className="note-preview" style={note.style}>
            <DynamicCmp info={note.info} />
            <button onClick={() => onRemoveNote(note.id)}>Delete</button>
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