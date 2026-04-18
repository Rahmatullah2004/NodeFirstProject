import React, { useContext, useEffect, useState } from "react";
import CardDashboard from "../components/CardDashboard";
import { Button } from "flowbite-react";
import { courseContext } from "../context/CourseProvider";
import { useNavigate } from "react-router-dom";
import EditForm from "../components/EditForm";

const Dashboard = () => {
  const navigate = useNavigate();
  const { getCourses, insertCourse, isEdit } = useContext(courseContext);
  const [newCourse, setNewCourse] = useState("");
  const [courses, setCourses] = useState([]);

  const fetchCourse = async () => {
    const result = await getCourses();
    setCourses(result);
  };

  const insert = () => {
    insertCourse(newCourse);
    setNewCourse("");
  };

  const logout = () => {
    localStorage.removeItem("YourToken");
    navigate("/");
  };

  useEffect(() => {
    fetchCourse();
  }, [courses]);

  return (
    <>
      <EditForm />
      <div className={`grid grid-cols-3 ${isEdit && "hidden"} `}>
        <div>
          <form
            action=""
            className="w-full m-auto flex flex-col gap-5 text-center bg-gray-100  p-6 mt-4 rounded-lg shadow-md"
          >
            <input
              type="text"
              className="bg-gray-300 border-gray-400 px-3 py-3 rounded-lg w-3/4 m-auto mt-12 placeholder:text-gray-700"
              onChange={(e) => setNewCourse(e.target.value)}
              value={newCourse}
              placeholder="Add new course..."
            />
            <Button
              className="bg-green-600 hover:bg-green-700 w-1/2 m-auto mb-26 mt-4 "
              onClick={insert}
            >
              Save
            </Button>
          </form>
          <Button
            className="bg-blue-600 hover:bg-blue-700 w-1/2 m-auto mt-28 text-xl font-bold"
            onClick={logout}
          >
            Logout
          </Button>
        </div>
        <div className="grid grid-cols-3 col-span-2 ">
          {courses.map((course) => {
            return (
              <CardDashboard
                key={course.id}
                id={course.id}
                name={course.name}
              />
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
