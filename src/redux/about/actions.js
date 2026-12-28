import { COMENT_CREATE, COMENT_DELETE, COMENT_UPDATE, DECREMENT, INCREMENT, INPUT_TEXT } from "./types";

export function inputText(text) {
    return {
        type: INPUT_TEXT,
        text
    }
}

///like

export function incrementLikes() {
    return {
        type: INCREMENT
    }
}

export function decrementLikes() {
    return {
        type: DECREMENT
    }
}

export function commentCreate(text, id) {
    return {
        type: COMENT_CREATE,
        data: { text, id }
    }
}

export function commentDelete(id) {
    return {
        type: COMENT_DELETE,
        id
    }
}

export function commentUpdate(text, id) {
    return {
        type: COMENT_UPDATE,
        data: { text, id }
    }
}