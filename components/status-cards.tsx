import React, { use, Suspense } from "react";
import { PencilIcon, ReceiptEuro } from "lucide-react";
import { getProjects } from "@/lib/http-api";
import Link from "next/link";
import { DeleteModal } from "./delete-modal";

interface ItemProps {
  id: string;
  title: string;
  content: string;
  count: number;
  icon: React.SVGElementType;
}

export const StatusCards = () => {
  const data = use(getProjects());

  return (
    <Suspense fallback={<p> Data is loading...</p>}>
      {data?.map((item: ItemProps) => {
        return (
          <div className="flex flex-col mb-4" key={item.title}>
            <div
              className="flex flex-col w-[255px] h-[185px] bg-white hover:bg-green-900 group
               rounded-[15px] gap-4 p-4"
            >
              <div className="flex justify-between w-full items-center">
                <p className="group-hover:text-white text-2xl">{item.title}</p>
                <div className="bg-white rounded-full p-2">
                  <Link href={`/projects/${item.id}`}>
                    <PencilIcon className="hover:cursor-pointer" />
                  </Link>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <h2 className="text-4xl font-bold group-hover:text-white">
                  {item.count}
                </h2>
                <DeleteModal id={item.id} />
              </div>
              <div className="flex items-center">
                <ReceiptEuro className="text-sm text-green-500" />
                <p className="text-sm text-green-500 pl-1">{item.content}</p>
              </div>
            </div>
          </div>
        );
      })}
    </Suspense>
  );
};
