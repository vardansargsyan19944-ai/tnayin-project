import { DECREMENT, INCREMENT, INPUT_TEXT } from "./types";

export function inputText(text) {
    return {
        type: INPUT_TEXT,
        text
    }
}



export function incrementLikes(){
    return{
        type:INCREMENT
    }
    
}

export function decrementLikes(){
    return{
        type:DECREMENT
    }
}



import { COMENT_CREATE, COMENT_DELETE } from "./types";

export function commentCreate(text, id) {
  return {
    type: COMENT_CREATE,
    data: { text, id },
  };
}

export function commentDelete(id) {
  return {
    type: COMENT_DELETE,
    id,
  };
}