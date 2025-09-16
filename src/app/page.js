import Link from "next/link";
import React from "react";

const Home = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center gap-10">
      <h1 className="text-2xl">Hoş Geldiniz</h1>
      <Link className="border text-4xl p-5 text-amber-100" href={"/gallery"}>
        Galeriyi ziyaret et
      </Link>
    </div>
  );
};

export default Home;
