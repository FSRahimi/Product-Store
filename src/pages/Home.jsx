import { useQuery } from "@tanstack/react-query";
import { useContext } from "react";

import { fetchProducts } from "../api/productApi";
import ProductCard from "../components/ProductCard";
import SettingsPanel from "../components/SettingsPanel";
import { SettingsContext } from "../context/SettingsContext";

function Home() {
  const { state } = useContext(SettingsContext);

  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts
  });

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>Error loading products</h2>;
  }

  const filteredProducts =
    state.selectedCategory === "all"
      ? data
      : data.filter((product) => product.category === state.selectedCategory);

  return (
    <div className={state.darkMode ? "dark-container" : "light-container"}>
      <SettingsPanel />

      <div
        className={state.view === "grid" ? "products-grid" : "products-list"}
      >
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Home;
