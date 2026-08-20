
export function NoteTodos({info}){
    return (
        <div>
            <h3>{info.title}</h3>

            <ul>
                {info.todos.map(todo => (
                    <li key={todo.txt}>
                        {todo.txt}
                    </li>
                ))}
            </ul>
        </div>
    )
}