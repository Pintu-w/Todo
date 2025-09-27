import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { Authcontext } from "../Context/Authprovider";
import toast from "react-hot-toast";
import { Spin } from "antd";
// import { useAuthContext } from '../Context/Authprovider'

export const Login = () => {
  const { Login, loading, formData, setFormData, GetTodo } =
    useContext(Authcontext);

  const handlechange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const clickhandler = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.password) {
      toast.error("Please enter all details");
    } else {
      Login();
      GetTodo();
    }

    // getStudents()
  };

  return (
    <div className="w-full h-screen flex justify-center items-center ">
      <div className="w-130 h-90 border-2 border-green-500 mb-70 flex flex-col justify-between items-center py-8">
        <h1 className="text-4xl font-semibold">Log in</h1>
        <form className="flex flex-col items-center mb-5">
          <div className="flex flex-col gap-2">
            <div className="flex flex-col ">
              <label htmlFor="User" className="text-gray-700">
                User name
              </label>
              <input
                className="outline-none border-0 px-1 py-1 rounded-sm bg-gray-300 w-70 "
                placeholder="Enter your user name "
                type="text"
                name="username"
                id="User"
                onChange={handlechange}
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="Password" className="text-gray-700 ">
                Password
              </label>
              <input
                className="outline-none border-0 px-1 py-1 rounded-sm bg-gray-300 w-70 "
                placeholder="Enter your password "
                type="text"
                name="password"
                id="Password"
                onChange={handlechange}
              />
            </div>
          </div>
        </form>
        <div>
          <Link to="/home">
            {" "}
            <button
              className="border-2 border-green-500 w-50 text-xl hover:text-white hover:bg-green-400 "
              onClick={clickhandler}
            >
              {loading ? <Spin /> : "Enter"}
            </button>
          </Link>
          <p className="text-sm text-center text-gray-400 mt-1">
            Don't have account ?{" "}
            <Link to="/register" className="hover:border-b-1  text-blue-600">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
