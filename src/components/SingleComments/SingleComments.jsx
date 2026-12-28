import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { commentDelete, commentUpdate } from "../../redux/about/actions";

function SingleComments({ data }) {
    const [commentText, setCommentText] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const { text, id } = data;
    const dispatch = useDispatch();

    const handleUpdate = (e) => {
        e.preventDefault();
        dispatch(commentUpdate(commentText, id));
        setIsEditing(false);
    }

    const handleDelete = (e) => {
        e.preventDefault();
        dispatch(commentDelete(id));
    }

    useEffect(() => {
        if (text) {
            setCommentText(text);
        }
    }, [text]);

    const handleInput = (e) => {
        setCommentText(e.target.value);
    }

    return (
        <form
            onSubmit={handleUpdate}
            className="flex items-center justify-between gap-2 mt-2 ml-[15px] w-[200px] bg-gray-50 border border-gray-200 rounded-md px-2.5 py-1.5 shadow-sm"
        >
            {isEditing ? (
                <input
                    type="text"
                    value={commentText}
                    onChange={handleInput}
                    autoFocus
                    className="w-full text-sm bg-white border border-blue-400 rounded px-2 py-0.5 outline-none focus:ring-2 focus:ring-blue-200"
                />
            ) : (
                <span className="text-sm text-gray-800 break-words flex-1">
                    {commentText}
                </span>
            )}

            <div className="flex items-center gap-1 shrink-0">
                {!isEditing && (
                    <button
                        type="button"
                        onClick={() => setIsEditing(true)}
                        className="w-6 h-6 flex items-center justify-center rounded text-gray-500 hover:text-blue-600 hover:bg-blue-100 transition-colors cursor-pointer text-sm"
                        title="Խմբագրել"
                    >
                        ✎
                    </button>
                )}
                <button
                    type="button"
                    onClick={handleDelete}
                    className="w-6 h-6 flex items-center justify-center rounded text-red-500 hover:text-red-700 hover:bg-red-100 transition-colors cursor-pointer font-bold text-xs"
                    title="Ջնջել"
                >
                    ✕
                </button>
            </div>

            <input type="submit" hidden />
        </form>
    );
}

export default SingleComments;