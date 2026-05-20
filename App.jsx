import { FaHome, FaUsers, FaImage, FaPlusCircle, FaTrash } from "react-icons/fa";

function Card({ title, value }) {
  return (
    <div className="bg-zinc-900 p-5 rounded-2xl shadow-lg">
      <h2 className="text-gray-400 text-sm">{title}</h2>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white flex">
      <aside className="w-72 bg-zinc-950 p-6 hidden md:block">
        <h1 className="text-3xl font-bold text-yellow-400 mb-10">
          MIQASIF ADMIN
        </h1>

        <ul className="space-y-6">
          <li className="flex items-center gap-3 hover:text-yellow-400 cursor-pointer">
            <FaHome /> Dashboard
          </li>

          <li className="flex items-center gap-3 hover:text-yellow-400 cursor-pointer">
            <FaPlusCircle /> Add Property
          </li>

          <li className="flex items-center gap-3 hover:text-yellow-400 cursor-pointer">
            <FaTrash /> Delete Property
          </li>

          <li className="flex items-center gap-3 hover:text-yellow-400 cursor-pointer">
            <FaImage /> Banner Upload
          </li>

          <li className="flex items-center gap-3 hover:text-yellow-400 cursor-pointer">
            <FaUsers /> Users
          </li>
        </ul>
      </aside>

      <main className="flex-1 p-6">
        <h1 className="text-4xl font-bold mb-8">Luxury Dashboard</h1>

        <div className="grid md:grid-cols-3 gap-5">
          <Card title="Total Properties" value="120" />
          <Card title="Active Users" value="845" />
          <Card title="Featured Banners" value="12" />
        </div>

        <div className="bg-zinc-900 mt-10 p-6 rounded-2xl">
          <h2 className="text-2xl font-bold mb-5">Banner Upload</h2>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Banner Title"
              className="w-full p-3 rounded-lg bg-zinc-800 outline-none"
            />

            <input
              type="file"
              className="w-full p-3 rounded-lg bg-zinc-800"
            />

            <button className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold">
              Upload Banner
            </button>
          </div>
        </div>

        <div className="bg-zinc-900 mt-10 p-6 rounded-2xl">
          <h2 className="text-2xl font-bold mb-5">Add Property</h2>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Property Name"
              className="w-full p-3 rounded-lg bg-zinc-800 outline-none"
            />

            <input
              type="text"
              placeholder="Location"
              className="w-full p-3 rounded-lg bg-zinc-800 outline-none"
            />

            <input
              type="number"
              placeholder="Price"
              className="w-full p-3 rounded-lg bg-zinc-800 outline-none"
            />

            <input
              type="file"
              multiple
              className="w-full p-3 rounded-lg bg-zinc-800"
            />

            <button className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold">
              Save Property
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
