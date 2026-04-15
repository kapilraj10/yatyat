import { NextFunction, Request, Response } from "express";
import ErrorHandler from "../utils/ErrorHandler";

type ValidateMode = "create" | "update";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateUserPayload = (mode: ValidateMode) => {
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
