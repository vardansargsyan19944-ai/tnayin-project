import aboutNkar from "../../assets/nkar.jpg";
import Title from "../../components/Title/Title";
import Likes from "../../components/Likes/Likes";
import Comments from "../../components/Comments/Comments";

const AboutPage = () => {
    return (
        <div className="about">
            <div className="relative max-w-[600px] mx-auto my-[140px]">
                <div className="flex p-[20px] shadow-[0_0_0_5px_rgb(71,111,111)] mx-[20px] mb-[20px]">
                    <div className="flex flex-col max-w-[60%]">
                        <img src={aboutNkar} alt="nkar" />
                        <Title />
                        <Likes />
                    </div>
                    <Comments />
                </div>
            </div>
        </div>
    );
}

export default AboutPage;