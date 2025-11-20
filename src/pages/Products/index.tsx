import { Outlet } from "react-router";

const MainProducts = () => {
  return (
    <div className="flex flex-col bg-red-500  w-full">
      <header className="bg-primary text-primary-foreground p-4">
        <h1 className="text-3xl font-semibold">Products</h1>
        <div className="flex items-center justify-between">
          <form className="flex items-center">
            <label className="sr-only" htmlFor="search">
              Search
            </label>
            <input
              type="search"
              id="search"
              className="px-4 py-2 border rounded-md"
              placeholder="Search products"
            />
          </form>
        </div>
      </header>
      <main className="flex-1 p-4">
        <Outlet />
      </main>
    </div>
  );
};

export default MainProducts;
