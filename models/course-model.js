const pool = require("../utitlities/database-connection");

class CourseModel {
  static getCourse = async (id) => {
    const [result] = await pool.query("select * from courses where id = ?", [
      id,
    ]);
    return result[0];
  };

  static getCourses = async () => {
    const [result] = await pool.query("select * from courses");
    return result;
  };

  static insertCourse = async (name) => {
    const [result] = await pool.query("insert into courses (name) values (?)", [
      name,
    ]);
    return result;
  };

  static updateCourse = async (name, id) => {
    await pool.query("update courses set name = ? where id = ?", [name, id]);
    return this.getCourse(id);
  };

  static deleteCourse = async (id) => {
    const result = await this.getCourse(id);
    await pool.query("delete from courses where id = ?", [id]);
    return result;
  };
}
module.exports = CourseModel;
