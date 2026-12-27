
import {
  COMENT_CREATE,
  COMENT_DELETE,
  DECREMENT,
  INCREMENT,
  INPUT_TEXT,
} from "./types";

const initialState = {
  text: "",
  likes: 0,
  comments: [],
};

export const aboutReducer = (state = initialState, action) => {
  switch (action.type) {
    case INPUT_TEXT:
      return {
        ...state,
        text: action.text,
      };
    case INCREMENT:
      return {
        ...state,
        likes: state.likes + 1,
      };
    case DECREMENT:
      return {
        ...state,
        likes: state.likes - 1,
      };
    case COMENT_CREATE:
      return {
        ...state,
        comments: [...state.comments, action.data],
      };
    case COMENT_DELETE: {
      const { id } = action;
      const itemIndex = state.comments.findIndex((res) => res.id === id);
      if (itemIndex === -1) return state;

      const nextComments = [
        ...state.comments.slice(0, itemIndex),
        ...state.comments.slice(itemIndex + 1),
      ];

      return {
        ...state,
        comments: nextComments,
      };
    }
    default:
      return state;
  }
};