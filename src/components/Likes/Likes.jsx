import { decrementLikes, incrementLikes } from "../../redux/about/actions";
import { connect } from "react-redux";

function Likes(props) {
    console.log("render>", props);

    return (
        <div className="flex justify-around mt-5 w-full gap-2">
            <button
                className="border-2 border-[wheat] basis-[48%] p-[5px] text-center text-[15px] text-[purple] transition-all duration-500 hover:border-[grey] hover:text-[pink] cursor-pointer"
                onClick={props.onIncrementLikes}
            >
                ❤️ {props.likes}
            </button>
            <button
                className="border-2 border-[wheat] basis-[48%] p-[5px] text-center text-[15px] text-[purple] transition-all duration-500 hover:border-[grey] hover:text-[pink] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                disabled={props.likes === 0}
                onClick={props.onDecrementLikes}
            >
                dislike
            </button>
        </div>
    );
}

function mapStateToProps(state) {
    const { likes } = state;
    return {
        likes: likes.likes,
    };
}

function mapDispatchToProps(dispatch) {
    return {
        onIncrementLikes: () => dispatch(incrementLikes()),
        onDecrementLikes: () => dispatch(decrementLikes()),
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(Likes);