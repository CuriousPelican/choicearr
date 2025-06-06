import { updateFilm } from "./update.js";

export default function AdminPage() {
  const { update } = updateFilm();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center space-y-6">
        <h1 className="text-3xl font-bold text-gray-800">Admin Panel</h1>
        <p className="text-gray-600">Click the button below to update all films.</p>
        <button
          onClick={update}
          className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition font-semibold"
        >
          Update Films
        </button>
      </div>
    </div>
  );
}
