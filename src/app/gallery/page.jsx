import React from "react";
import { data } from "../constants";
import Link from "next/link";
import Image from "next/image";

const page = () => {
  return (
    <div className="min-h-screen p-5">
      <h1 className="text-center text-3xl font-bold my-10">
        Dünyanın 7 Harikası
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {data.map((item) => (
          <Link href={`/gallery/${item.id}`} key={item.id}>
            <Image
              src={item.src}
              quality={20}
              alt={item.name}
              className="w-full object-cover rouned:md aspect-square"
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default page;
