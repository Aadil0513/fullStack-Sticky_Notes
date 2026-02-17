import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(token, process.env.SECRET_KEY);

    if (!decoded.id) return res.status(401).json({ message: "Invalid token" });

    req.user = decoded; // ✅ attach user
    next();
  } catch (err) {
    res.status(401).json({ message: err.message || "UnAuth user!" });
  }
};











// import jwt from "jsonwebtoken";

// export const authMiddleware = (req, res, next) => {
//   try {
//     const token = req.headers["authorization"].split(" ")[1];
//     const isVerify = jwt.verify(token, process.env.SECRET_KEY);
//     console.log("isVerify", isVerify);
//     if (isVerify.id) {
//       req.userId = isVerify.id;
//       next();
//     } else {
//       res.status(401).json({
//         message: "UnAuth user!",
//       });
//     }
//   } catch (error) {
//     res.status(401).json({
//       message: error.message || "UnAuth user!",
//     });
//   }
// };