import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchSingleProduct } from "../api/productApi";

function ProductDetails() {
  const { id } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchSingleProduct(id)
  });

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>Error loading product</h2>;

  return (
    <div>
      <img src={data.image} width="200" />
      <h2>{data.title}</h2>
      <p>{data.description}</p>
      <p>${data.price}</p>
    </div>
  );
}

export default ProductDetails;
