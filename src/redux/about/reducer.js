import { COMENT_CREATE, COMENT_DELETE, COMENT_UPDATE, DECREMENT, INCREMENT, INPUT_TEXT } from "./types"

const initialState = {
    text: "",
    likes: 0, // like
    comments: [],
}

export const aboutReducer = (state = initialState, action) => {
    switch (action.type) {
        case INPUT_TEXT:
            return {
                ...state,
                text: action.text
            }
        // like
        case INCREMENT:
            return {
                ...state,
                likes: state.likes + 1
            }
        case DECREMENT:
            return {
                ...state,
                likes: state.likes - 1
            }

        case COMENT_CREATE:
            return {
                ...state,
                comments: [...state.comments, action.data]
            }
        case COMENT_DELETE:
            return (() => {
                const { id } = action;
                const { comments } = state;
                const itemIndex = comments.findIndex(res => res.id === id)
                /// findIndexy veradardznum e tiv te vorerord indexna commentsi
                const nextComments = [
                    ...comments.slice(0, itemIndex),
                    ...comments.slice(itemIndex + 1)
                ];
                return {
                    ...state,
                    comments: nextComments
                }
            })() // stex () functian enq kanchel vor asxati
            case COMENT_UPDATE: {
            const { data } = action;
            const { comments } = state;
            const itemIndex = comments.findIndex(res => res.id === data.id);

            const nextComments = [
                ...comments.slice(0, itemIndex),
                data,
                ...comments.slice(itemIndex + 1)
            ];

            return {
                ...state,
                comments: nextComments
            }
        }
        default:
            return state;
    }
}