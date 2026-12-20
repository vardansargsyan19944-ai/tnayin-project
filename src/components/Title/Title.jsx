import { useDispatch, useSelector } from "react-redux";
import { inputText } from "../../redux/about/actions";

export default function Title() {
    const text = useSelector((state) => {
        const { text } = state;
        return text.text;
    });

    const dispatch = useDispatch();

    const handleChange = (e) => {
        dispatch(inputText(e.target.value));
    };

    return (
        <div className="flex flex-col gap-3 mt-4 w-full">
            <div className="w-full">
                <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
                    type="text"
                    placeholder="Գրեք տեքստ..."
                    onChange={handleChange}
                />
            </div>
            <p className="text-lg font-medium text-gray-700 break-words min-h-[1.75rem]">
                {text}
            </p>
        </div>
    );
}