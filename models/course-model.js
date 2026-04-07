const pool = require("../utilities/database-connection");

class CourseModel {
  static getCourse = async (id) => {
    const [result] = await pool.query("select * from settings where id = ?", [
      id,
    ]);
    return result;
  };
}
module.exports = CourseModel;
