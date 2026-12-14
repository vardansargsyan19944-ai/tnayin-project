import { useState } from 'react'
import ToDoForm from '../../components/ToDoForm/ToDoForm'
import ToDo from '../../components/ToDo/ToDo'

const Contact = () => {
    const [todos, setTodos] = useState([])

    const addTask = (userInput) => {
        if (userInput) {
            const newItem = {
                id: Math.random().toString(36).substr(2, 9),
                task: userInput,
            }
            setTodos([...todos, newItem])
        }
    }

    const editTask = (id, updatedTask) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, task: updatedTask } : todo
            )
        )
    }

    const removeTask = (id) => {
        setTodos([...todos.filter((todo) => todo.id !== id)])
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0f172a] to-[#1e293b] pt-[50px] font-sans">
            <div className="mx-auto w-[500px] max-w-[92vw] rounded-[20px] bg-white/[0.08] p-[25px] text-white shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-[15px]">
                <h1 className="mb-[20px] text-center text-2xl font-bold">
                    Todo List
                </h1>

                <p className="mb-[20px] text-center opacity-70">
                    Tasks: {todos.length}
                </p>

                <ToDoForm addTask={addTask} />

                {todos.map((todo) => (
                    <ToDo
                        key={todo.id}
                        todo={todo}
                        editTask={editTask}
                        removeTask={removeTask}
                    />
                ))}
            </div>
        </div>
    )
}

export default Contact