import React, { use, useContext, useEffect, useState } from "react";
import gif from "../assets/gif.gif";
import { Link } from "react-router";
import { CreateTodo } from "../component/CreateTodo";
import { Authcontext } from "../Context/Authprovider";
import { CheckOutlined } from "@ant-design/icons";

export const Home = () => {
  const {
    showCard,
    setShowCard,
    todo,
    EditTodo,
    DeleteTodo,
    setIsLogin,
    GetTodo,
  } = useContext(Authcontext);
  const [complete, setComplete] = useState([]);
  const [editPopUp, setEditPopUp] = useState(false);
  const [editId, setEditId] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    Password: "",
  });
  const clickHandler = (e) => {
    if (complete.includes(e)) {
      setComplete(complete.filter((ele) => ele !== e));
    } else {
      setComplete([...complete, e]);
    }
    console.log(complete);
  };
  useEffect(() => {
    GetTodo();
  }, []);

  const HandleDelete = async (id) => {
    await DeleteTodo(id);
    GetTodo();
  };

  const HandleEdit = (id) => {
    const todoToEdit = todo.find((t) => t.id === id);
    console.log(todoToEdit);
    if (todoToEdit) {
      setFormData({
        Todo: todoToEdit.Todo,
        Discription: todoToEdit.Discription,
      });
      setEditId(id); // store the id of the todo being edited
    }
  };

  const handlechange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const SaveData = () => {
    EditTodo(editId, formData); // assuming EditTodo accepts id and updated data
    setEditPopUp(false); // close the popup
    GetTodo(); // refresh todos
  };

  const handleLogout = () => {
    setIsLogin(false);
  };

  console.log(formData);
  return (
    <div className="flex  h-screen justify-center items-center">
      <div className="flex flex-col gap-70 justify-center items-center min-h-220 border-2 w-200 rounded-xl">
        {showCard ? <CreateTodo /> : ""}

        <div className="absolute flex  gap-2 z-10 top-30 ">
          <button
            className=" border-2 border-green-500   w-90 text-xl hover:text-white hover:bg-green-400  "
            onClick={() => {
              setShowCard(true);
            }}
          >
            {" "}
            Add Your Todo
          </button>
          <button
            className=" border-2 mr-3 w-20 text-xl hover:text-white hover:bg-gray-400  "
            onClick={handleLogout}
          >
            LogOut
          </button>
        </div>

        {todo.length == 0 ? (
          <div className="w-100 h-100">
            <img className="w-full " src={gif} alt="" />
          </div>
        ) : (
          <div className="  h-170 mt-35 flex flex-col gap-3  overflow-y-auto ">
            {todo.map(({ Discription, Todo, id }) => {
              return (
                <div key={id}>
                  <div className=" w-170 border-1 rounded-md flex justify-between items-center  p-2">
                    <button
                      className={`w-5 h-5 text-white border-1 border-green-400 cursor-pointer  ${
                        complete.includes(id) ? "bg-green-500" : ""
                      } rounded-full flex justify-center items-center font-semibold text-md`}
                      onClick={() => {
                        clickHandler(id);
                      }}
                    >
                      <CheckOutlined style={{ color: "white" }} />
                    </button>
                    <div
                      className={`w-[70%] ${
                        complete.includes(id) ? "text-green-400" : ""
                      }`}
                    >
                      <div className=" font-semibold">{Todo}</div>
                      <div className="text-sm">{Discription}</div>
                    </div>
                    <div className="w-[22%] flex gap-3">
                      <button
                        className=" border-2 border-green-500  h-8 rounded-sm px-3  text-md hover:text-white hover:bg-green-400  "
                        onClick={() => {
                          HandleEdit(id);
                          setEditPopUp(true);
                        }}
                      >
                        Edit{" "}
                      </button>
                      <button
                        className=" border-2 border-green-500 px-3 h-8 rounded-sm text-md hover:text-white hover:bg-green-400  "
                        onClick={() => {
                          HandleDelete(id);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  {editPopUp ? (
                    <div className="z-20 absolute right-180 top-20 bg-white flex flex-col border-2 w-120 p-5 rounded-xl justify-center items-center ">
                      <div
                        className=" absolute z-20 top-3 right-3 mt-[-5px]"
                        onClick={() => {
                          setEditPopUp(false);
                        }}
                      >
                        X
                      </div>{" "}
                      <form className="  flex flex-col items-center mb-5">
                        <div className="flex flex-col gap-2">
                          <div className="flex flex-col ">
                            <label
                              htmlFor="Todo"
                              className="text-gray-700 font-semibold"
                            >
                              To do
                            </label>
                            <input
                              className="outline-none border-0 px-1 py-1 rounded-sm bg-gray-300 w-70 "
                              placeholder="Enter your To do"
                              type="text"
                              name="Todo"
                              id="Todo"
                              onChange={(e) => {
                                handlechange(e, id);
                              }}
                            />
                          </div>
                          <div className="flex flex-col">
                            <label
                              htmlFor="Discription"
                              className="text-gray-700 font-semibold "
                            >
                              Discription
                            </label>
                            <input
                              className=" outline-none border-0 px-1 py-1 rounded-sm bg-gray-300 w-70 "
                              placeholder="Enter your Discription "
                              type="text"
                              name="Discription"
                              id="Discription"
                              onChange={(e) => {
                                handlechange(e);
                              }}
                            />
                          </div>
                        </div>
                      </form>
                      <div>
                        <button
                          className=" border-2 border-green-500 w-50 text-xl hover:text-white hover:bg-green-400 "
                          onClick={() => {
                            SaveData(id);
                          }}
                        >
                          {" "}
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

// import React from 'react'

// export const Home = () => {
//   return (
//     <div>Home</div>
//   )
// }
