import React, { useContext, useState } from "react";
import { Link } from "react-router";
import { Authcontext } from "../Context/Authprovider";
import axios from "axios";
import toast from "react-hot-toast";

export const Register = () => {
  const { Register } = useContext(Authcontext);

  // const[password,setPassword]= useState()
  const [formData, setFormData] = useState({
    username: "",
    Password: "",
  });

  const handlechange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.Password) {
      toast.error("Please enter all details");
    } else {
      Register(formData);
    }
  };

  
  return (
    <div className="w-full h-screen flex justify-center items-center ">
      <div className="w-130 h-90 border-2 border-green-500 mb-70 flex flex-col justify-between items-center py-8">
        <h1 className="text-4xl font-semibold">Register</h1>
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
                name="Password"
                id="Password"
                onChange={handlechange}
              />
            </div>
          </div>
        </form>
        <div>
          <Link to="/">
            {" "}
            <button
              className=" border-2 border-green-500 w-50 text-xl hover:text-white hover:bg-green-400 "
              onClick={handleSubmit}
            >
              {" "}
              Enter
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};
