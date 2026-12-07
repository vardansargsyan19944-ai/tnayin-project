import { useState } from "react";

export default function GlobalCard({ img, link, title }) {
  const [showLink, setShowLink] = useState(false);

  return (
    <div className="flex w-[300px] flex-col items-center gap-[10px]">
      <img
        src={img}
        alt={title}
        onClick={() => setShowLink(!showLink)}
        className="h-[200px] w-full cursor-pointer rounded-[10px] object-cover transition duration-300 hover:scale-[1.03]"
      />

      {showLink && (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="text-[20px] text-blue-600 no-underline hover:underline"
        >
          {title}
        </a>
      )}
    </div>
  );
}