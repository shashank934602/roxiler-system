import { useEffect, useState } from "react";
import API from "../utils/api";
import RatingStars from "../components/RatingStars";

export default function OwnerDashboard() {
  const [store, setStore] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStoreData = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await API.get("/dashboard/owner/store");
      setStore(data.store);
      setRatings(data.ratings);
    } catch (err) {
      setError("Failed to load store data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStoreData();
  }, []);

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Owner Dashboard</h1>

      {/* Store Info */}
      <div className="card bg-base-100 shadow-md p-4 mb-6">
        <h2 className="text-xl font-semibold">{store.name}</h2>
        <p className="text-sm text-gray-500 mb-2">{store.address}</p>
        <div className="flex items-center gap-2">
          <span>({store.average_rating ? Number(store.average_rating).toFixed(1) : "0.0"})</span>

          <RatingStars rating={store.average_rating || 0} />
          <span>({store.average_rating?.toFixed(1) || "0.0"})</span>
        </div>
      </div>

      {/* Users Who Rated */}
      <h2 className="text-xl font-bold mb-2">Users Who Rated</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {ratings.map(({ user, rating }) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td><RatingStars rating={rating} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
