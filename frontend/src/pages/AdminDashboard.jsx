import { useEffect, useState } from "react";
import API from "../utils/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({
    name: "",
    email: "",
    address: "",
    role: "",
  });

  // Fetch dashboard data
  const fetchDashboard = async () => {
  setLoading(true);
  try {
    const token = localStorage.getItem("token"); // get token
    const statsRes = await API.get("/dashboard/admin", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setStats({
      totalUsers: statsRes.data.total_users,
      totalStores: statsRes.data.total_stores,
      totalRatings: statsRes.data.total_ratings,
    });

    const usersRes = await API.get("/users", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setUsers(usersRes.data);

    const storesRes = await API.get("/stores", {
      headers: { Authorization: `Bearer ${token}` }, // add token here
    });
    setStores(storesRes.data);

  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};


  const handleFilterChange = (e) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };

  const filteredUsers = users.filter(
    (u) =>
      (u.name || "").toLowerCase().includes(filter.name.toLowerCase()) &&
      (u.email || "").toLowerCase().includes(filter.email.toLowerCase()) &&
      (u.address || "").toLowerCase().includes(filter.address.toLowerCase()) &&
      (u.role || "").toLowerCase().includes(filter.role.toLowerCase())
  );

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="card bg-primary text-primary-content p-4">
          <h2 className="text-lg font-semibold">Total Users</h2>
          <p className="text-2xl">{stats.totalUsers}</p>
        </div>
        <div className="card bg-secondary text-secondary-content p-4">
          <h2 className="text-lg font-semibold">Total Stores</h2>
          <p className="text-2xl">{stats.totalStores}</p>
        </div>
        <div className="card bg-accent text-accent-content p-4">
          <h2 className="text-lg font-semibold">Total Ratings</h2>
          <p className="text-2xl">{stats.totalRatings}</p>
        </div>
      </div>

      {/* Add New User */}
      <div className="mb-6 p-4 border rounded">
        <h2 className="text-lg font-semibold mb-2">Add New User</h2>
        <form
          className="flex flex-col gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.target;
            try {
              await API.post("/users", {
                name: form.name.value,
                email: form.email.value,
                password: form.password.value,
                address: form.address.value,
                role: form.role.value,
              });
              form.reset();
              fetchDashboard();
            } catch (err) {
              console.error(err);
            }
          }}
        >
          <input type="text" name="name" placeholder="Name" className="input input-bordered" required />
          <input type="email" name="email" placeholder="Email" className="input input-bordered" required />
          <input type="text" name="address" placeholder="Address" className="input input-bordered" />
          <input type="password" name="password" placeholder="Password" className="input input-bordered" required />
          <select name="role" className="select select-bordered" required>
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
            <option value="STORE_OWNER">STORE_OWNER</option>
          </select>
          <button type="submit" className="btn btn-primary mt-2">Add User</button>
        </form>
      </div>

      {/* Filters */}
      <div className="mb-4 flex gap-2 flex-wrap">
        <input
          type="text"
          name="name"
          placeholder="Filter by name"
          value={filter.name}
          onChange={handleFilterChange}
          className="input input-bordered"
        />
        <input
          type="text"
          name="email"
          placeholder="Filter by email"
          value={filter.email}
          onChange={handleFilterChange}
          className="input input-bordered"
        />
        <input
          type="text"
          name="address"
          placeholder="Filter by address"
          value={filter.address}
          onChange={handleFilterChange}
          className="input input-bordered"
        />
        <input
          type="text"
          name="role"
          placeholder="Filter by role"
          value={filter.role}
          onChange={handleFilterChange}
          className="input input-bordered"
        />
      </div>

      {/* Users Table */}
      <div className="overflow-x-auto mb-8">
        <table className="table table-zebra w-full">
  <thead>
    <tr>
      <th>Name</th>
      <th>Email</th>
      <th>Store Name</th>
      <th>Owner Rating</th>
      <th>Other Info</th>
    </tr>
  </thead>
  <tbody>
    {users.map((u) => (
      <tr key={u.id}>
        <td>{u.name}</td>
        <td>{u.email}</td>
        <td>{u.store_name}</td>
        <td>
          {/* Safe handling of null/undefined ratings */}
          {Number(u.owner_rating ?? 0).toFixed(1)}
        </td>
        <td>{u.other_info}</td>
      </tr>
    ))}
  </tbody>
</table>

      </div>

      {/* Stores Table */}
      <h2 className="text-xl font-bold mb-4">Stores</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {stores.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.address}</td>
                <td>
  {typeof s.averageRating === "number" 
    ? s.averageRating.toFixed(1) 
    : "N/A"}
</td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
