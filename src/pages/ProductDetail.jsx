import { useParams } from "react-router-dom";
import API from "../api/API";
import { queryClient } from "../main";
import { useQuery } from "@tanstack/react-query";

const ProductDetail = () => {
  const { id } = useParams();

  const {
    data: user,
    error,
    refetch,
    isFetching,
    isPending,
    isLoading
  } = useQuery({
    queryKey: ["user", id],
    queryFn: async () => {
      const { data } = await API.get("/users/${id");
      return data;
    },
    enabled: !!id,
  });

  if (error) {
    return <h1 style={{ color: "red" }}> {error.message}</h1>;
  }

  console.log(error);

  return (
    <div>
      <h1>Name:{user?.name}</h1>
      <h3>Website:{user?.website}</h3>
      <button onClick={refetch}>refetch</button>
    </div>
  );
};

export default ProductDetail;
