import { Button } from "flowbite-react";
import React, { useContext, useState } from "react";
import { courseContext } from "../context/CourseProvider";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(courseContext);

  const getLogin = async (email, password) => {
    await login(email, password);
    navigate("/dashboard");
  };
  return (
    <div>
      <form
        action=""
        className="w-1/5 m-auto flex flex-col gap-5 text-center bg-gray-100  p-6 mt-4 rounded-lg shadow-md"
      >
        <h1 className="text-2xl font-bold text-gray-700">Login</h1>
        <input
          type="text"
          className="bg-gray-300 border-gray-400 px-3 py-1 rounded-lg w-full placeholder:text-gray-700"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
        <input
          type="password"
          className="bg-gray-300 border-gray-400 px-3 py-1 rounded-lg w-full placeholder:text-gray-700"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
        />
        <Button
          className="bg-blue-500 hover:bg-blue-600 mb-12 mt-4"
          onClick={() => getLogin(email, password)}
        >
          Login
        </Button>
      </form>
    </div>
  );
};

export default Login;
