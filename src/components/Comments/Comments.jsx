import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { commentCreate } from "../../redux/about/actions";
import SingleComments from "../SingleComments/SingleComments";
import uniqid from 'uniqid';

function Comments() {
    const [textComment, setTextComment] = useState('');
    const comments = useSelector(state => {
        const { comments } = state;
        return comments.comments;
    });
    console.log(comments);

    const dispatch = useDispatch();

    const handleInput = (e) => {
        setTextComment(e.target.value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const id = uniqid();
        dispatch(commentCreate(textComment, id));
        setTextComment("");
    }

    return (
        <div className="card-comments">
            <form onSubmit={handleSubmit} className="comment-item-create">
                <input
                    type="text"
                    className="w-[200px] h-[35px] border-[5px] border-black outline-none ml-[15px] hover:border-[7px] hover:border-[pink]"
                    value={textComment}
                    onChange={handleInput}
                />
                <input type="submit" hidden />
            </form>
            {!!comments?.length && comments.map(res => {
                return <SingleComments key={res.id} data={res} />;
            })}
        </div>
    );
}

export default Comments;