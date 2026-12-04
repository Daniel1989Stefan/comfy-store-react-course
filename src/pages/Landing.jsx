import { QueryClient } from "@tanstack/react-query";
import { Hero, FeaturedGrid } from "../components";
import { customFetch } from "../utils";
// import { useLoaderData } from "react-router-dom";

const url = `/products?featured=true`;

const featuredProductsQuery = {
  queryKey: ["featuredProducts"],
  queryFn: () => customFetch(url),
};

export const loader = (queryClient) => async () => {
  const response = await queryClient.ensureQueryData(featuredProductsQuery);

  // console.log(response);

  // const response = await customFetch(url); //foolosit inainte de queryClient

  const products = response.data.data;
  return { products };
}; //-> funcția loader  se ocupă cu încărcarea datelor înainte ca o pagină (componentă) să fie randată. Va fi folosita pt a detecta o eroare legata de API, in acest fel sa incarcam o eroare personalizata

const Landing = () => {
  // const { products } = useLoaderData();
  return (
    <>
      <Hero />
      <FeaturedGrid />
    </>
  );
};

export default Landing;
