import { Button, Card } from "flowbite-react";
import { useContext } from "react";
import { courseContext } from "../context/CourseProvider";
const CardDashboard = ({ id, name }) => {
  const { setIsEdit, setEditId, deleteCourse } = useContext(courseContext);
  const edite = (id) => {
    setIsEdit(true);
    setEditId(id);
  };
  return (
    <Card className="bg-gray-300 dark:bg-gray-300 w-60 h-30 m-4 text-center hover:dark:bg-gray-400 flex flex-col">
      <h1 className="text-xl font-bold">{name}</h1>
      <div className="flex items-center justify-center gap-2">
        <Button
          className="bg-green-600 hover:bg-green-700 "
          onClick={() => edite(id)}
        >
          Edit
        </Button>
        <Button
          className="bg-red-600 hover:bg-red-700 "
          onClick={() => deleteCourse(id)}
        >
          Delete
        </Button>
      </div>
    </Card>
  );
};

export default CardDashboard;
