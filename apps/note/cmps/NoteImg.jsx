
export function NoteImg({ info }) {
    return (
        <div>
            <img src={info.url} alt={info.title} />
            <p>{info.title}</p>
        </div>
    )
}