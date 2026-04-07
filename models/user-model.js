const pool = require("../utilities/database-connection");

class UserModel {
  static insertUser = async (name, email, password) => {
    const [result] = await pool.query(
      "insert into users (name, email, password) values (?, ?, ?)",
      [name, email, password],
    );
    return result;
  };
  static getUserByEmail = async (email) => {
    const [result] = await pool.query("select * from users where Email = ?", [
      email,
    ]);
    return result[0];
  };
}

module.exports = UserModel;
