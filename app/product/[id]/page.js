import Image from "next/image";
import Link from "next/link";
import { FaStar, FaArrowLeft } from "react-icons/fa";
import { notFound } from "next/navigation";
import AddToCartButton from "./AddToCartButton";


async function getProduct(id) {
  const res = await fetch(
    `https://dummyjson.com/products/${id}`
  );

  if (!res.ok) {
    return null;
  }

  const data = await res.json();

  return {
    id: data.id,
    title: data.title,
    description: data.description,
    price: data.price,
    category: data.category,
    image: data.images[0],
    rating: data.rating,
    inStock: data.stock > 0,
  };
}


export default async function ProductDetailPage({ params }) {

  const { id } = await params;

  const product = await getProduct(id);


  if (!product) {
    notFound();
  }


  const originalPrice = product.price * 1.35;


  return (
    <div className="bg-gray-100 py-10">

      <div className="mx-auto max-w-7xl px-4">


        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-orange-500 font-semibold hover:underline"
        >
          <FaArrowLeft />
          Back to Products
        </Link>



        <div className="grid gap-10 rounded-2xl bg-white p-8 shadow-lg md:grid-cols-2">


          {/* Product Image */}
          <div className="flex items-center justify-center rounded-xl bg-gray-50 p-8">

            <Image
              src={product.image}
              alt={product.title}
              width={450}
              height={450}
              className="object-contain"
            />

          </div>




          {/* Product Info */}
          <div>


            <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold uppercase text-orange-600">
              {product.category}
            </span>



            <h1 className="mt-4 text-3xl font-bold text-gray-800">
              {product.title}
            </h1>




            <div className="mt-4 flex items-center gap-2">

              <FaStar className="text-yellow-400" />

              <span className="font-medium text-gray-700">
                {product.rating} / 5
              </span>

            </div>





            <div className="mt-6">

              <h2 className="text-4xl font-bold text-orange-500">
                ${product.price.toFixed(2)}
              </h2>



              <div className="mt-2 flex items-center gap-3">

                <span className="text-lg text-gray-400 line-through">
                  ${originalPrice.toFixed(2)}
                </span>


                <span className="rounded bg-green-100 px-2 py-1 text-sm font-semibold text-green-700">
                  Save 25%
                </span>

              </div>

            </div>





            <div className="mt-8">

              <h3 className="mb-2 text-lg font-semibold">
                Product Description
              </h3>


              <p className="leading-7 text-gray-600">
                {product.description}
              </p>

            </div>






            <div className="mt-6">

              {product.inStock ? (

                <span className="rounded-full bg-green-100 px-4 py-2 text-green-700 font-medium">
                  ✅ In Stock
                </span>

              ) : (

                <span className="rounded-full bg-red-100 px-4 py-2 text-red-700 font-medium">
                  ❌ Out of Stock
                </span>

              )}

            </div>





            <AddToCartButton product={product} />



          </div>


        </div>


      </div>


    </div>
  );
}