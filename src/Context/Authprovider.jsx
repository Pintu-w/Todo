import axios from "axios";
import React, { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";
import { Navigate, useNavigate } from "react-router";

export const Authcontext = createContext();
// const baseURL = 'https://todo-backend-ht4t.onrender.com'
const baseURL = "http://localhost:8000";

export const Authprovider = ({ children }) => {
  const navigate = useNavigate();
  // const [checkRegistered,setCheckRegistered] = useState()
  const [showCard, setShowCard] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [todo, setTodo] = useState([]);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  console.log(todo);
  const AddTodo = async (todoData) => {
    const res = await axios.post(`${baseURL}/todo`, todoData, {
      headers: {
        "Content-Type": "aplication/json",
      },
    });
    await GetTodo();
  };

  const GetTodo = async () => {
    const res = await axios.get(`${baseURL}/todo`);

    const data = res.data;
    console.log(data);
    setTodo(data);
  };

  const Register = async (formdata) => {
    const res = await axios.post(`${baseURL}/register`, formdata, {
      headers: {
        "Content-Type": "aplication/json",
      },
    });
    if (res) {
      toast.success("User registered ");
      navigate("/");
    }
  };

  const Login = async () => {
    try {
      const res = await axios.get(`${baseURL}/register`);
      const data = res.data;

      console.log(data);

      // Find user that matches username & password
      const user = data.find(
        (val) =>
          val.username === formData.username &&
          val.Password === formData.password
      );

      if (user) {
        setLoading(true);
        toast.success("Login successful");
        setIsLogin(true);
        navigate("/home");
      } else {
        toast.error("Invalid username or password");
      }
    } catch (error) {
      console.error("Login failed", error);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const DeleteTodo = async (id) => {
    const res = await axios.delete(`${baseURL}/todo/${id}`);
    setTodo((prev) => prev.filter((t) => t.id !== id));
    await GetTodo();
  };

  const EditTodo = async (id, payload) => {
    const res = await axios.patch(`${baseURL}/todo/${id}`, payload);

    if (res) {
      await GetTodo();
    }
  };

  return (
    <Authcontext.Provider
      value={{
        EditTodo,
        Register,
        GetTodo,
        Login,
        setIsLogin,
        isLogin,
        loading,
        setShowCard,
        showCard,
        AddTodo,
        setTodo,
        todo,
        formData,
        setFormData,
        DeleteTodo,
      }}
    >
      {children}
    </Authcontext.Provider>
  );
};

// export const useAuthContext = ()=>{ useContext(Authcontext)}
