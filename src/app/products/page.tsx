"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/client/api";
import { queryClient } from "../lib/client/query-client";
import { useSession } from "next-auth/react";
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from "react";

export default function Schema() {
  const { data: schema, isLoading: isschemaLoading } = useQuery({
    queryKey: ["schema"],
    queryFn: async () => {
      return (await api.schema.get()).data; 
    },
  });

  const refetchSchema = () => {

    queryClient.refetchQueries({
      queryKey: ["schema"],
    });
  };

  return (
    <div className="bg-foreground flex md:flex-row flex-col md:text-white text-green-400 md:text-9xl text-xl md:gap-10 gap-4">
      <p>Products</p>
      <p>catalog</p>
      <div className="text-xl text-red-500">
        {isschemaLoading
          ? "Loading..."
          : schema?.map((schema: { id: Key | null | undefined; name: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; brandId: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; season: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }) => ( 
              <div key={schema.id}>
                <p>{schema.name}</p>
                {schema.brandId && <p className="text-sm">Brand ID: {schema.brandId}</p>}
                {schema.season && <p className="text-sm">Season: {schema.season}</p>}
              </div>
            ))}
        <button
          onClick={refetchSchema}
          className="text-blue-500 bg-green-300 p-2 cursor-pointer"
        >
          Refetch products
        </button>
      </div>
    </div>
  );
}