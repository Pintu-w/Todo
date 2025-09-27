import React, { useId, useState } from "react";
import { useContext } from "react";
import { Authcontext } from "../Context/Authprovider";

export const CreateTodo = () => {
  const { setShowCard, AddTodo, GetTodo } = useContext(Authcontext);
  const [discriptionError, setDiscriptionError] = useState(true);
  const [todoError, setTodoError] = useState(true);
  const [todoData, setTodoData] = useState({
    Todo: "",
    Discription: "",
    id: crypto.randomUUID(),
  });

  const handleChange = (e) => {
    setTodoData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    if (!todoData.Todo && !todoData.Discription) {
      setTodoError(false);
      setDiscriptionError(false);
    } else {
      setTodoData((prev) => [...prev, todoData]);

      AddTodo(todoData);
      GetTodo();
      setShowCard(false);
    }
  };

  return (
    <div className="z-20 absolute top-20 bg-white flex flex-col border-2 w-120 p-5 rounded-xl justify-center items-center ">
      <div
        className=" absolute z-20 top-3 right-3 mt-[-5px]"
        onClick={() => {
          setShowCard(false);
        }}
      >
        X
      </div>{" "}
      <form className="  flex flex-col items-center mb-5">
        <div className="flex flex-col gap-2">
          <div className="flex flex-col ">
            <label htmlFor="To do" className="text-gray-700 font-semibold">
              To do
            </label>
            <p
              className={`text-red-700 text-xs  ${
                todoError ? "hidden" : "block"
              }`}
            >
              Add todo
            </p>
            <input
              className="outline-none border-0 px-1 py-1 rounded-sm bg-gray-300 w-70 "
              placeholder="Enter your To do"
              type="text"
              name="Todo"
              id="To do"
              onChange={(e) => {
                handleChange(e);
                setTodoError(true);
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
            <p
              className={`text-red-700 text-xs  ${
                discriptionError ? "hidden" : "block"
              }`}
            >
              Add discription
            </p>
            <input
              className=" outline-none border-0 px-1 py-1 rounded-sm bg-gray-300 w-70 "
              placeholder="Enter your Discription "
              type="text"
              name="Discription"
              id="Discription"
              onChange={(e) => {
                handleChange(e);
                setDiscriptionError(true);
              }}
            />
          </div>
        </div>
      </form>
      <div>
        <button
          className=" border-2 border-green-500 w-50 text-xl hover:text-white hover:bg-green-400 "
          onClick={handleSubmit}
        >
          {" "}
          Add
        </button>
      </div>
    </div>
  );
};
