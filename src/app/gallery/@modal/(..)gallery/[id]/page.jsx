"use client";
import { data } from "@/app/constants";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";

const Detail = ({ params }) => {
  const { id } = useParams();
  const item = data.find((i) => i.id === id);

  const router = useRouter();

  const close = () => {
    router.back();
  };
  const refresh = () => {
    window.location.reload();
  };
  return (
    <div className="fixed inset-0 bg-black/60 grid place-items-center">
      <div className="bg-white rounded-md px-10 pb-10 text-black text-5xl flex-col gap-5">
        <div className="flex justify-between my-5 text-lg">
          <button
            onClick={close}
            className="size-10 border border-black rounded-lg transition hover:bg-black/10"
          >
            X
          </button>
          <button
            onClick={refresh}
            className="size-10 border border-black rounded-lg transition hover:bg-black/10"
          >
            ?
          </button>
        </div>

        <Image
          className="w-full max-h-[400px] object-cover aspect-square rounded-md"
          src={item.src}
          alt={item.name}
        />
        <div className="text-center mt-5">
          <h2 className="text-xl font-semibold">- {item.name} -</h2>
          <h2 className="text-xs text-gray-700">
            <span className="text-gray-400 mr-2">by</span>
            {item.photographer}
          </h2>
        </div>
      </div>
    </div>
  );
};

export default Detail;
