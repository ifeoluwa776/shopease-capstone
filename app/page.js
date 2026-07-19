import ProductCard from "../components/ProductCard";

async function getProducts() {
  const res = await fetch("https://dummyjson.com/products");

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await res.json();

return data.products.map((product) => ({
  id: product.id,
  title: product.title,
  description: product.description,
  price: product.price,
  category: product.category,
  image: product.images[0],
  rating: product.rating,
  inStock: product.stock > 0,
}));
}

export default async function HomePage() {
  const products = await getProducts();
  return (
    <div className="bg-gray-100 py-8">
      <div className="container-custom">

        {/* Hero Banner */}
        <section className="mb-8 overflow-hidden rounded-xl bg-gradient-to-r from-orange-500 to-orange-400 text-white shadow-lg">
          <div className="flex flex-col items-center justify-between gap-6 p-8 md:flex-row">

            <div className="max-w-xl">
              <span className="inline-block rounded-full bg-white px-3 py-1 text-sm font-semibold text-orange-500">
                Official Store
              </span>

              <h1 className="mt-4 text-4xl font-bold leading-tight">
                Shop Smarter with ShopEase
              </h1>

              <p className="mt-3 text-orange-100">
                Discover quality products at amazing prices. Enjoy fast
                delivery, secure shopping and exciting deals every day.
              </p>

              <button className="mt-6 rounded-lg bg-white px-6 py-3 font-semibold text-orange-500 transition hover:bg-gray-100">
                Shop Now
              </button>
            </div>

            <div className="rounded-xl bg-white/10 p-6 text-center">
              <p className="text-lg">🔥 Flash Sale</p>
              <h2 className="mt-2 text-5xl font-bold">50% OFF</h2>
              <p className="mt-2">Selected Items</p>
            </div>

          </div>
        </section>

        {/* Section Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">
            Top Deals For You
          </h2>

          <span className="text-sm text-gray-500">
            {products.length} Products
          </span>
        </div>

        {/* Products */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      </div>
    </div>
  );
}