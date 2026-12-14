import { useState } from "react"

function ToDoForm({ addTask }) {
    const [userInput, setUserInput] = useState("")

    const handleChange = (e) => {
        setUserInput(e.currentTarget.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        addTask(userInput)
        setUserInput("")
    }

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handleSubmit(e)
        }
    }

    return (
        <form className="flex gap-[10px]" onSubmit={handleSubmit}>
            <input
                className="flex-1 rounded-[12px] border-none bg-white p-[12px] text-[16px] text-slate-900 outline-none"
                type="text"
                value={userInput}
                onChange={handleChange}
                onKeyDown={handleKeyPress}
                placeholder="Grel nshanakutyuny..."
            />
            <button className="cursor-pointer rounded-[12px] border-none bg-[#da0e0e] px-[20px] py-[12px] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#2563eb]">
                pahpanel
            </button>
        </form>
    )
}

export default ToDoForm

