import { useState } from "react"

function ToDo({ todo, removeTask, editTask }) {
    const [isEditing, setIsEditing] = useState(false)
    const [editText, setEditText] = useState(todo.task)

    const handleSave = () => {
        const trimmed = editText.trim()
        if (!trimmed) return
        editTask(todo.id, trimmed)
        setIsEditing(false)
    }

    const handleCancel = () => {
        setEditText(todo.task)
        setIsEditing(false)
    }

    const handleKeyDown = (e) => {
        if (e.key === "Enter") handleSave()
        if (e.key === "Escape") handleCancel()
    }

    return (
        <div className="mt-[15px] flex items-center justify-between gap-3 rounded-[12px] bg-white/[0.08] p-[15px]">
            {isEditing ? (
                <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    autoFocus
                    className="flex-1 rounded-[8px] bg-white px-3 py-1.5 text-[15px] text-slate-900 outline-none"
                />
            ) : (
                <span className="flex-1 break-words">{todo.task}</span>
            )}

            <div className="flex items-center gap-2">
                {isEditing ? (
                    <>
                        <button
                            type="button"
                            onClick={handleSave}
                            className="cursor-pointer rounded-[10px] bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white transition duration-200 hover:bg-emerald-500"
                        >
                            ✅
                        </button>
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="cursor-pointer rounded-[10px] bg-slate-600 px-3 py-1.5 text-sm font-medium text-white transition duration-200 hover:bg-slate-500"
                        >
                            ✖
                        </button>
                    </>
                ) : (
                    <button
                        type="button"
                        onClick={() => {
                            setEditText(todo.task)
                            setIsEditing(true)
                        }}
                        title="Rename"
                        aria-label="Rename task"
                        className="cursor-pointer rounded-[12px] bg-amber-500 px-[12px] py-[8px] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-amber-400"
                    >
                        ✏️
                    </button>
                )}

                <button
                    type="button"
                    title="Delete"
                    aria-label="Delete task"
                    className="cursor-pointer rounded-[12px] bg-[rgb(8,27,198)] px-[12px] py-[8px] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[rgb(255,0,0)]"
                    onClick={() => removeTask(todo.id)}
                >
                    🗑
                </button>
            </div>
        </div>
    )
}

export default ToDo