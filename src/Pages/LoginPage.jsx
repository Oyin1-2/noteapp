import { useState } from "react";
import { userLogin } from "../services/apiAuth";
import { useNavigate } from "react-router";

function LoginPage() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault(); 
    console.log("Username:", username);
    console.log("Password:", password);

    try {
    const success = await userLogin({ username, password });
    
    if (success) {
      console.log("Successful login");
      localStorage.setItem('access_token', success.access);

      navigate("/");
    }
  } catch{
    throw new Error('Login failed. Please check your credentials and try again.');
  }

  }

  

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-80"
      >
        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="username"
          >
            Username
          </label>
          <input
            className="w-full p-2 border border-gray-300 rounded"
            type="text"
            id="username"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="password"
          >
            Password
          </label>
          <input
            className="w-full p-2 border border-gray-300 rounded"
            type="password"
            id="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-300 cursor-pointer"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
