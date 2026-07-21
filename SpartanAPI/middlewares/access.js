import jwt from "jsonwebtoken";
import fs from "fs";
import controller from "../controllers/userController.js";
const checkAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Token required!" });
  }
  const token = authHeader.split(" ")[1];

  jwt.verify(token, controller.privatekey, (error, decoded) => {
    if (error) {
      return res.status(401).json({
        message: "You don't have access to this route",
      });
    } else {
      const { id } = decoded;
      const users = fs.readFileSync(usersPath, "utf-8");
      const parsedUsers = JSON.parse(users);
      const foundUser = parsedUsers.find((user) => {
        return user.id == id;
      });
      if (foundUser.role === "ADMIN") {
        next();
      } else {
        return res.status(401).json({
          message: "You don't have access to this route",
        });
      }
    }
  });
  console.log(token);

  next();
};

// if (newsAccess === false) {
//     return res.status(403).json({
//         message: "You don't have access to this route"
//     })
// }

// next()

export default {
  checkAuth,
};
