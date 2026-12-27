import aboutNkar from "../../assets/nkar3.webp";
import Title from "../../components/Title/Title";
import Likes from "../../components/Likes/Likes";
import Comments from "../../components/Comments/Comments";

const AboutPage = () => {
  return (
    <div className="about min-h-screen w-full flex justify-center p-6 bg-gray-50">
      <div className="wrap w-full max-w-4xl">
        <div className="card1 bg-white rounded-xl shadow-md overflow-hidden">
          <div className="card-image relative">
            <img
              src={aboutNkar}
              alt="nkar"
              className="w-full h-72 object-cover"
            />
            <Title />
            <Likes />
          </div>
          <Comments />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;