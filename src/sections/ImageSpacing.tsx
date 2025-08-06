import booksImg from "@/assets/section/books.png";
import React from "react";

const ImageSpacing = () => {
  return (
    <div className="lg:h-[500px] md:h-[250px] h-[125px] w-full    ">
      <img
        alt="Livros"
        src={booksImg.src}
        className="w-full h-full bg-cover bg-no-repeat"
      />
    </div>
  );
};

export default ImageSpacing;
