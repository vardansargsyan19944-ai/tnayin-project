import GlobalCard from "../../components/GlobalCard/GlobalCard";
import { cards } from "../../datas/datas";

export default function HomePage() {
  return (
    <div className="mt-[50px] flex flex-wrap justify-center gap-[20px]">
      {cards.map((item) => (
        <GlobalCard
          key={item.id}
          img={item.img}
          link={item.link}
          title={item.title}
        />
      ))}
    </div>
  );
}