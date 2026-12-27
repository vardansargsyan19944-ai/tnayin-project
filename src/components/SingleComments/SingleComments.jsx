
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { commentDelete } from "../../redux/about/actions";

function SingleComments({ data }) {
  const [commentText, setCommentText] = useState("");
  const { text, id } = data;
  const dispatch = useDispatch();

  const handleUpdate = (e) => {
    e.preventDefault();
  };

  const handleDelete = (e) => {
    e.preventDefault();
    dispatch(commentDelete(id));
  };

  useEffect(() => {
    if (text) {
      setCommentText(text);
    }
  }, [text]);

  const handleInput = (e) => {
    setCommentText(e.target.value);
  };

  return (
    <form
      onSubmit={handleUpdate}
      className="comment-item flex items-center gap-2"
    >
      <span
        onClick={handleDelete}
        className="comment-item-delete cursor-pointer w-[10px] text-red-600 font-bold select-none ml-[15px] [text-shadow:0_0_1px_darkred]"
      >
        X
      </span>
      <input
        type="text"
        value={commentText}
        onChange={handleInput}
        className="border border-gray-300 rounded px-2 py-1 outline-none focus:border-pink-400"
      />
      <input type="submit" hidden />
    </form>
  );
}

export default SingleComments;