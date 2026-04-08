const pool = require("../utitlities/database-connection");
class UserModel {
  static register = async (name, email, password) => {
    const result = await pool.query(
      "insert into users (name, email, password) values (?, ?, ?)",
      [name, email, password],
    );
    return result;
  };

  static getUserByEmail = async (email) => {
    const [result] = await pool.query("select * from users where email = ?", [
      email,
    ]);
    return result[0];
  };
}
module.exports = UserModel;
