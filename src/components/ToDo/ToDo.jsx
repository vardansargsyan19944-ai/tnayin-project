function ToDo({ todo, removeTask }) {
    return (
        <div className="ff-task">
            <span>{todo.task}</span>

            <button
                className="ff-delete-btn"
                onClick={() => removeTask(todo.id)}
            >
                🗑
            </button>
        </div>

    )
}

export default ToDo