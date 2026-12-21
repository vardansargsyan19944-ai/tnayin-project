import nkar3 from "../../assets/nkar3.webp";
import Title from "../../components/Title/Title";

const AboutPage = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="max-w-md w-full">
                <div className="bg-white rounded-xl shadow-md overflow-hidden p-5">
                    <div className="flex flex-col items-center">
                        <img
                            src={nkar3}
                            alt="nkar"
                            className="w-full h-64 object-cover rounded-lg"
                        />
                        <Title />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;