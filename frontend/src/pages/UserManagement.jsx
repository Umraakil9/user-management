import React, { useState } from "react";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    id: "",
    email: "",
    company: "",
    designation: "",
    address: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [searchId, setSearchId] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setUsers(
        users.map((user) =>
          user.id === editingId ? formData : user
        )
      );
      setEditingId(null);
    } else {
      setUsers([...users, formData]);
    }

    setFormData({
      name: "",
      id: "",
      email: "",
      company: "",
      designation: "",
      address: "",
    });
  };

  const handleEdit = (user) => {
    setFormData(user);
    setEditingId(user.id);
  };

  const handleDelete = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const filteredUsers = searchId
    ? users.filter((user) => user.id.includes(searchId))
    : users;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-800">
            User Management
          </h1>
          <p className="text-sm text-gray-500">
            Simple user administration
          </p>
        </div>

        {/* Search */}
        <div className="bg-white p-4 rounded-lg border mb-6">
          <input
            type="text"
            placeholder="Search by User ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
          />
        </div>

        {/* Form */}
        <div className="bg-white p-6 rounded-lg border mb-8">
          <h2 className="text-lg font-medium text-gray-700 mb-4">
            {editingId ? "Edit User" : "Add User"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              className="border rounded-md px-3 py-2 text-sm"
              required
            />

            <input
              name="id"
              value={formData.id}
              onChange={handleChange}
              placeholder="User ID"
              className="border rounded-md px-3 py-2 text-sm"
              required
            />

            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="border rounded-md px-3 py-2 text-sm"
              required
            />

            <input
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Company"
              className="border rounded-md px-3 py-2 text-sm"
            />

            <input
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              placeholder="Designation"
              className="border rounded-md px-3 py-2 text-sm"
            />

            <input
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Address"
              className="border rounded-md px-3 py-2 text-sm"
            />

            <button
              type="submit"
              className="col-span-1 md:col-span-2 bg-gray-800 text-white py-2 rounded-md text-sm hover:bg-gray-700"
            >
              {editingId ? "Update User" : "Add User"}
            </button>
          </form>
        </div>

        {/* User List */}
        <div className="bg-white p-6 rounded-lg border">
          <h2 className="text-lg font-medium text-gray-700 mb-4">
            User List
          </h2>

          {filteredUsers.length === 0 ? (
            <p className="text-sm text-gray-500">No users found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b">
                    <th className="py-2">Name</th>
                    <th>User ID</th>
                    <th>Email</th>
                    <th>Company</th>
                    <th>Designation</th>
                    <th>Address</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user, index) => (
                    <tr key={index} className="border-b">
                      <td className="py-2">{user.name}</td>
                      <td>{user.id}</td>
                      <td>{user.email}</td>
                      <td>{user.company}</td>
                      <td>{user.designation}</td>
                      <td>{user.address}</td>
                      <td className="flex gap-2 py-2">
                        <button
                          onClick={() => handleEdit(user)}
                          className="text-blue-600 hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}