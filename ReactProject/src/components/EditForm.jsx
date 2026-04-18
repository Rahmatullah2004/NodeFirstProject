import { Button } from "flowbite-react";
import React, { useContext, useState } from "react";
import { courseContext } from "../context/CourseProvider";

const EditForm = () => {
  const [newEdite, setNewEdite] = useState("");
  const { editCourse, isEdit, setIsEdit, editId } = useContext(courseContext);

  const editFunction = async (editId) => {
    await editCourse(editId, newEdite);
    setIsEdit(false);
  };

  return (
    <div
      className={`absolute w-full h-screen bg-black opacity-80  ${!isEdit && "hidden"}`}
    >
      <button
        className="absolute top-4 py-0  right-56 px-2 text-2xl text-black"
        onClick={() => setIsEdit(false)}
      >
        X
      </button>
      <form
        action=""
        className="w-1/2 m-auto flex flex-col gap-5 text-center bg-gray-100  p-6 h-100 mt-4 rounded-lg shadow-md "
      >
        <input
          type="text"
          className="bg-gray-300 border-gray-400 px-3 py-3 rounded-lg w-3/4 m-auto mt-30 placeholder:text-gray-700"
          onChange={(e) => setNewEdite(e.target.value)}
          placeholder="Add new course..."
        />
        <Button
          className="bg-green-600 hover:bg-green-700 w-1/2 m-auto mb-20 "
          onClick={() => editFunction(editId, newEdite)}
        >
          Save
        </Button>
      </form>
    </div>
  );
};

export default EditForm;
