import { useEffect, useState, useContext } from "react";
import API from "../utils/api";
import StoreCard from "../components/StoreCard";
import { AuthContext } from "../context/AuthContext.jsx";

export default function Stores() {
  const { user } = useContext(AuthContext); // get user from context
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState({ name: "", address: "" });

  const fetchStores = async () => {
    if (!user) return; // don't fetch if not logged in
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (search.name) params.append("name", search.name);
      if (search.address) params.append("address", search.address);

      const { data } = await API.get(`/stores?${params.toString()}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setStores(data);
    } catch (err) {
      setError("Failed to load stores");
    } finally {
      setLoading(false);
    }
  };

  const handleRate = async (storeId, rating) => {
    try {
      await API.post(
        `/ratings/${storeId}`,
        { rating },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setStores((prev) =>
        prev.map((s) => (s.id === storeId ? { ...s, userRating: rating } : s))
      );
    } catch (err) {
      console.error("Rating failed", err);
    }
  };

  // Clear stores when user logs out
  useEffect(() => {
    if (!user) {
      setStores([]);
      setError("");
      setLoading(false);
      return;
    }
    fetchStores();
  }, [user, search]);

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className="p-4">
      <div className="mb-4 flex gap-2 flex-wrap">
        <input
          type="text"
          placeholder="Search by name"
          value={search.name}
          onChange={(e) => setSearch({ ...search, name: e.target.value })}
          className="input input-bordered"
        />
        <input
          type="text"
          placeholder="Search by address"
          value={search.address}
          onChange={(e) => setSearch({ ...search, address: e.target.value })}
          className="input input-bordered"
        />
        <button onClick={fetchStores} className="btn btn-primary">
          Search
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {stores.map((store) => (
          <StoreCard key={store.id} store={store} onRate={user ? handleRate : null} />
        ))}
      </div>
    </div>
  );
}
