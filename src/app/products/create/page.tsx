/** biome-ignore-all lint/correctness/noUnusedFunctionParameters: <explanation> */
/** biome-ignore-all lint/a11y/useButtonType: <explanation> */
"use client";

import { api } from "@/app/lib/client/api";
import { queryClient } from "@/app/lib/client/query-client";
import { useForm } from "@tanstack/react-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";
import z from "zod";

export default function CreateProductPage() {
  const productSchema = z.object({
    name: z
      .string({ message: "Name is required" })
      .min(3, "Name must be at least 3 characters")
      .max(30),
    brandId: z.string({ message: "Brand is required" }),
    zadieId: z.string({ message: "Zadie is required" }),
    desinersId: z.string({ message: "Designer is required" }),
    season: z.enum(["sumer", "autumn", "string", "winter"]).optional(), 
    descripcion: z.string().optional()
  });

  const { data: brands } = useQuery({
    queryKey: ["brands"],
    queryFn: async () => {
      return (await api.brand.get()).data;
    },
  });

  const { data: designers } = useQuery({
    queryKey: ["designers"],
    queryFn: async () => {
      return (await api.designers.get()).data;
    },
  });

  const { data: zadieList } = useQuery({
    queryKey: ["zadie"],
    queryFn: async () => {
      return (await api.zadie.get()).data;
    },
  });

  const { data: products, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      return (await api.schema.get()).data;
    },
  });

  const createProductMutation = useMutation({
    mutationKey: ["createProduct"],
    mutationFn: async (data: z.infer<typeof productSchema>) => {
      const res = await api.schema.post(data); 

      if (res.error) {
        throw new Error(res.error.value.message);
      }
    },
    onSuccess: () => {
      alert("Product created successfully");
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
    onError: (error) => {
      alert(error.message);
    },
  });

  const form = useForm({
    defaultValues: {} as z.infer<typeof productSchema>,
    onSubmit: async (values) => {
      await createProductMutation.mutateAsync(values.value);
    },
  });

  const deleteMutation = useMutation({
    mutationKey: ["deleteProduct"],
    mutationFn: async (productId: string) => {
      await api.schema({ id: productId }).delete(); 
    },
    onSuccess: () => {
      alert("Product deleted successfully");
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  return (
    <div className=" container mx-auto p-4 flex flex-col gap-4">
      <form
        onSubmit={(e) => {
          e.stopPropagation();
          e.preventDefault();
          form.handleSubmit();
        }}
        className="flex flex-col gap-4 border border-yellow-800 rounded-xl p-4"
      >
        <form.Field name="name">
          {(field) => (
            <div className="flex flex-col gap-1">
              <p>Name</p>
              <input
                className="bg-green-400 placeholder:text-blue-400"
                placeholder="Type name"
                value={field.state.value || ""}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </div>
          )}
        </form.Field>

        <form.Field name="brandId">
          {(field) => (
            <div>
              <p>Brand</p>
              <select
                value={field.state.value || ""}
                onChange={(e) => field.handleChange(e.target.value)}
              >
                <option value="">Select brand</option>
                {brands?.map((brand) => (
                  <option value={brand.id} key={brand.id}>
                    {brand.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </form.Field>

        <form.Field name="zadieId">
          {(field) => (
            <div>
              <p>Zadie</p>
              <select
                value={field.state.value || ""}
                onChange={(e) => field.handleChange(e.target.value)}
              >
                <option value="">Select zadie</option>
                {zadieList?.map((zadie) => (
                  <option value={zadie.id} key={zadie.id}>
                    {zadie.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </form.Field>

        <form.Field name="desinersId">
          {(field) => (
            <div>
              <p>Designer</p>
              <select
                value={field.state.value || ""}
                onChange={(e) => field.handleChange(e.target.value)}
              >
                <option value="">Select designer</option>
                {designers?.map((designer) => (
                  <option value={designer.id} key={designer.id}>
                    {designer.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </form.Field>

        <form.Field name="season">
          {(field) => (
            <div>
              <p>Season</p>
              <select
                value={field.state.value || ""}
                onChange={(e) => field.handleChange(e.target.value as any)}
              >
                <option value="">Select season</option>
                <option value="sumer">Summer</option>
                <option value="autumn">Autumn</option>
                <option value="string">Spring</option>
                <option value="winter">Winter</option>
              </select>
            </div>
          )}
        </form.Field>

        <form.Field name="descripcion">
          {(field) => (
            <div className="flex flex-col gap-1">
              <p>Description</p>
              <textarea
                className="bg-green-400 placeholder:text-blue-400"
                placeholder="Type description"
                value={field.state.value || ""}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </div>
          )}
        </form.Field>

        <form.Field name="photoIds">
          {(field) => (
            <div className="bg-purple-300 w-96 p-4 rounded-xl border border-purple-600">
              <ImageInput 
                onSuccess={(id) => {
                  const currentIds = field.state.value || [];
                  field.handleChange([...currentIds, id]);
                }} 
              />
              {field.state.value && field.state.value.length > 0 && (
                <div className="mt-2 text-sm">
                  Uploaded photos: {field.state.value.length}
                </div>
              )}
            </div>
          )}
        </form.Field>

        <form.Subscribe>
          {(state) => (
            <button
              type="submit"
              className="bg-amber-500 text-white p-2 rounded-xl"
            >
              Create
            </button>
          )}
        </form.Subscribe>
      </form>

      <div className="flex flex-row gap-4 flex-wrap">
        {isLoading && <p>Loading...</p>}
        {!isLoading &&
          products?.map((prod) => (
            <div
              className="flex flex-col items-center justify-center bg-zinc-400/20 border border-zinc-600 rounded-md p-4"
              key={prod.id}
            >
              <div className="relative w-20 h-20 bg-red-400">
                {prod.photoIds && prod.photoIds[0] && (
                  <img
                    className="object-cover w-full h-full"
                    alt="product foto"
                    width={1920}
                    height={1080}
                    src={`${window.location.origin}/api/file/${prod.photoIds[0]}`}
                  />
                )}
              </div>
              <p>{prod.name}</p>
              <p>Brand: {prod.brandId}</p>
              <button
                onClick={() => deleteMutation.mutate(prod.id)}
                className="bg-red-500 text-white p-2 mt-2"
              >
                Delete
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}

function ImageInput({ onSuccess }: { onSuccess: (id: string) => void }) {
  const saveFileMutation = useMutation({
    mutationKey: ["saveFile"],
    mutationFn: async (image: File) => {
      const res = await api.file.post({
        file: image,
      });

      if (res.error) {
        throw new Error(res.error.value.message);
      }

      console.log(res.data);

      return res.data;
    },
    onError: (error) => {
      alert(error.message);
    },
    onSuccess: (data) => {
      alert("File saved successfully");
      onSuccess(data);
    },
  });

  return (
    <input
      type="file"
      className="cursor-pointer"
      onChange={(e) => e.target.files?.[0] && saveFileMutation.mutate(e.target.files[0])}
    />
  );
}