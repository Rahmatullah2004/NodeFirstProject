import { createContext, useState } from "react";

export const courseContext = createContext();

const CourseProvider = ({ children }) => {
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState();

  const getCourses = async () => {
    try {
      const res = await fetch("http://localhost:3500/api/courses");
      const data = await res.json();
      return data;
    } catch (error) {
      console.log(error);
    }
  };
  const getCourse = async (id) => {
    try {
      const res = await fetch(`http://localhost:3500/api/courses/${id}`);
      const data = await res.json();
      return data;
    } catch (error) {
      console.log(error);
    }
  };
  const deleteCourse = async (id) => {
    try {
      const res = await fetch(`http://localhost:3500/api/courses/${id}`, {
        method: "delete",
      });
      const data = await res.json();
      return data;
    } catch (error) {
      console.log(error);
    }
  };

  const insertCourse = async (name) => {
    try {
      const res = await fetch("http://localhost:3500/api/courses", {
        method: "post",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name,
        }),
      });
      const data = await res.json();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  const login = async (email, password) => {
    try {
      console.log("start");
      const res = await fetch("http://127.0.0.1:3500/api/users/login", {
        method: "post",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      const token = res.headers.get("authorization");
      localStorage.setItem("YourToken", token);
      return data;
    } catch (error) {
      console.log(error);
    }
  };

  const editCourse = async (id, name) => {
    try {
      const res = await fetch(`http://127.0.0.1:3500/api/courses/${id}`, {
        method: "put",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, name }),
      });
      const data = await res.json();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <courseContext.Provider
      value={{
        getCourses,
        getCourse,
        insertCourse,
        deleteCourse,
        login,
        editCourse,
        isEdit,
        setIsEdit,
        editId,
        setEditId,
      }}
    >
      {children}
    </courseContext.Provider>
  );
};
export default CourseProvider;
