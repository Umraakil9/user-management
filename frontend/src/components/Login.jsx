import React, { useState } from "react";

const UserForm = () => {
  const [formData, setFormData] = useState({
    userId: "",
    name: "",
    contact: "",
    email: "",
    address: "",
    company: "",
    designation: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User Data:", formData);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4">
      
      <div className="w-full max-w-2xl backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-10 text-white">
        
        <h1 className="text-4xl font-bold text-center mb-8 tracking-wide">
          User Registration ✨
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {Object.keys(formData).map((field) => (
            <div key={field} className="flex flex-col">
              <label className="text-sm mb-2 capitalize">
                {field.replace(/([A-Z])/g, " $1")}
              </label>
              <input
                type={field === "email" ? "email" : "text"}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                required
                className="p-3 rounded-lg bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white transition-all"
                placeholder={`Enter ${field}`}
              />
            </div>
          ))}

          <button
            type="submit"
            className="col-span-1 md:col-span-2 mt-4 bg-white text-purple-600 font-bold py-3 rounded-xl shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300"
          >
            Submit User
          </button>

        </form>
      </div>
    </div>
  );
};

export default UserForm;