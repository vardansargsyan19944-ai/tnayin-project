import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { commentCreate } from "../../redux/about/actions";
import SingleComments from "../SingleComments/SingleComments";
import uniqid from "uniqid";

function Comments() {
  const [textComment, setTextComment] = useState("");
  const comments = useSelector((state) => state.about?.comments ?? []);
  const dispatch = useDispatch();

  const handleInput = (e) => {
    setTextComment(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!textComment.trim()) return;

    const id = uniqid();
    dispatch(commentCreate(textComment.trim(), id));
    setTextComment("");
  };

  return (
    <div className="card-comments p-4 space-y-3">
      <form onSubmit={handleSubmit} className="comment-item-create">
        <input
          type="text"
          value={textComment}
          onChange={handleInput}
          placeholder="Գրիր մեկնաբանություն..."
          className="card-input w-[200px] h-[35px] border-[5px] border-black outline-none ml-[15px] px-2 transition-colors hover:border-[7px] hover:border-pink-300 focus:border-pink-400"
        />
        <input type="submit" hidden />
      </form>

      {!!comments.length &&
        comments.map((res) => <SingleComments key={res.id} data={res} />)}
    </div>
  );
}

export default Comments;