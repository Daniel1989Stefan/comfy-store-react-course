// import React from "react";
// import SingleProduct from "./SingleProduct";

import { Filters, PaginationContainer, ProductsContainer } from "../components";
import { customFetch } from "../utils";

const url = "/products";

const allProductsQuery = (queryParams) => {
  const { search, category, company, order, price, shipping, page } =
    queryParams;

  return {
    queryKey: [
      "products",
      search ?? "",
      category ?? "all",
      company ?? "all",
      order ?? "a-z",
      price ?? 100000,
      shipping ?? false,
      page ?? 1,
    ],
    queryFn: () =>
      customFetch(url, {
        params: queryParams,
      }),
  };
};

export const loader =
  (queryClient) =>
  async ({ request }) => {
    // const params = new URL(request.url).searchParams;
    // console.log("the params is: " + params); // -> the params is: search=a&category=all&company=all&order=a-z&price=100000

    // const search = params.get("search");
    // console.log("the search is: " + search); //-> ne arata doar ceea ce cautam in tab-ul search

    const params = Object.fromEntries([
      ...new URL(request.url).searchParams.entries(),
    ]);
    // console.log(params); //-> {search: 'a', category: 'all', company: 'all', order: 'a-z', price: '100000'}

    // console.log(request); // -> url: "http://localhost:5173/products?search=&category=all&company=all&order=high&price=60000"

    // const response = await customFetch(url, {
    //   params,
    // }); // in momentul in care face o cautare cu search product / bar, in params/link-ul web o sa avem search=bar
    const response = await queryClient.ensureQueryData(
      allProductsQuery(params),
    );
    // console.log(response);
    const products = response.data.data;
    // console.log("the response is" + response);
    // console.log(products);

    // console.log("log de pe Products.jsx");

    const meta = response.data.meta;
    // console.log(meta);

    return { products, meta, params };
  };

const Products = () => {
  return (
    <>
      <Filters />
      <ProductsContainer />
      <PaginationContainer />
    </>
  );
};

export default Products;
