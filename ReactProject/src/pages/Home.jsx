import { Card } from "flowbite-react";
import { useContext, useEffect, useState } from "react";
import { courseContext } from "../context/CourseProvider";
export const Home = () => {
  const { getCourses } = useContext(courseContext);
  const [courses, setCourses] = useState([]);
  useEffect(() => {
    fetchCourse();
  }, []);
  const fetchCourse = async () => {
    const result = await getCourses();
    setCourses(result);
  };
  return (
    <>
      <h1 className="text-blue-600 text-2xl text-center m-8">
        List of the available courses
      </h1>
      <div className="grid grid-cols-5 ">
        {courses?.map((course) => {
          return (
            <Card
              className="bg-gray-300 dark:bg-gray-300 w-55 h-34 m-4 text-center hover:dark:bg-gray-400"
              key={course.id}
            >
              <h3 className="text-3xl font-bold ">{course?.name}</h3>
              <p>free courses for you</p>
            </Card>
          );
        })}
      </div>
    </>
  );
};
