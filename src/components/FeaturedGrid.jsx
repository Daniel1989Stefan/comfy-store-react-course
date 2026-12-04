//folosit doar pt a randa 3 prod pt pagina Landing.jsx
import { formatPrice } from "../utils/index";
import { Link, useLoaderData } from "react-router-dom";

const FeaturedGrid = () => {
  const { products } = useLoaderData();
  const theFirstThreeProducts = products.slice(0, 3);
  // console.log(theFirstThreeProducts); //arata un array nu mai mult de 3 elemente

  return (
    <div className="pt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {theFirstThreeProducts.map((product) => {
        const { title, price, image } = product.attributes;
        const dollarsAmount = formatPrice(price);
        return (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="card w-full shadow-xl hover:shadow-2xl transition duration-300"
          >
            <figure className="px-4 pt-4">
              <img
                src={image}
                alt={title}
                className="rounded-xl h-64 md:h-48 w-full object-cover"
              />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title capitalize tracking-wider">{title}</h2>
              {/* <span className="text-secondary">${price / 100}</span> */}
              <span className="text-secondary">{dollarsAmount}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default FeaturedGrid;
