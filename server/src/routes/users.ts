import { Router } from "express";
import {
  createUser,
  deleteUser,
  getUserById,
  getUsers,
  updateUser,
} from "../controllers/user";
import { NextFunction, Request, Response } from "express";
import ErrorHandler from "../utils/ErrorHandler";

const usersRouter = Router();

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateUserPayload = (mode: "create" | "update") => {
  return (req: Request, _res: Response, next: NextFunction) => {
    const { name, email, role } = req.body as {
      name?: unknown;
      email?: unknown;
      role?: unknown;
    };

    if (mode === "create") {
      if (typeof name !== "string" || !name.trim()) {
        return next(new ErrorHandler("Name is required", 400));
      }

      if (typeof email !== "string" || !emailRegex.test(email.trim())) {
        return next(new ErrorHandler("A valid email is required", 400));
      }
    }

    if (mode === "update") {
      if (name !== undefined && (typeof name !== "string" || !name.trim())) {
        return next(new ErrorHandler("Name must be a non-empty string", 400));
      }

      if (
        email !== undefined &&
        (typeof email !== "string" || !emailRegex.test(email.trim()))
      ) {
        return next(new ErrorHandler("Email must be valid", 400));
      }
    }

    if (role !== undefined && role !== "user" && role !== "admin") {
      return next(
        new ErrorHandler("Role must be either 'user' or 'admin'", 400),
      );
    }

    next();
  };
};

usersRouter.get("/", getUsers);
usersRouter.get("/:id", getUserById);
usersRouter.post("/", validateUserPayload("create"), createUser);
usersRouter.put("/:id", validateUserPayload("update"), updateUser);
usersRouter.delete("/:id", deleteUser);

export default usersRouter;
