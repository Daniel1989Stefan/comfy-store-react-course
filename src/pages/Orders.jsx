//
import { redirect, useLoaderData } from "react-router-dom";
import { customFetch } from "../utils";
import {
  ComplexPaginationContainer,
  OrdersList,
  SectionTitle,
} from "../components";

const ordersQuery = (params, user) => {
  return {
    queryKey: [
      "orders",
      user.username,
      params.page ? parseInt(params.page) : 1,
    ],
    queryFn: () =>
      customFetch.get("/orders", {
        params,
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      }),
  };
};

export const loader =
  (store, queryClient) =>
  async ({ request }) => {
    const user = store.getState().userState.user;

    if (!user) {
      return redirect("./login");
    }
    const params = Object.fromEntries([
      ...new URL(request.url).searchParams.entries(),
    ]);
    try {
      const response = await queryClient.ensureQueryData(
        ordersQuery(params, user),
      );
      // const response = await customFetch.get("/orders", {
      //   params,
      //   headers: {
      //     Authorization: `Bearer ${user.token}`,
      //   },
      // }); //-> inlocuit cu ordersQuery
      // console.log(response);

      return { orders: response.data.data, meta: response.data.meta };
    } catch (error) {
      console.log("FULL ERROR:", error);
      const errorMessage =
        error?.response?.data?.error?.message ||
        `there was an error on orders list`;
      console.log(errorMessage);

      if (error?.response?.status === 401 || error?.response?.status === 403)
        return redirect("/login");

      alert(`${errorMessage}`);
      return null;
    }
  };

const Orders = () => {
  const { meta } = useLoaderData();

  if (!meta || meta.pagination.total < 1) {
    return <SectionTitle text="please make an order" />;
  }
  return (
    <>
      <SectionTitle text="Your Orders" />
      <OrdersList />

      <ComplexPaginationContainer />
    </>
  );
};

export default Orders;
