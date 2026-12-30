import { type Request, type Response } from "express";
import { users, addUser, findUserEmail } from "./userArray.ts";
import bcrypt from "bcrypt";

export const registerUser = async (
  req: Request<{}, {}, { email: string; password: string }>,
  res: Response,
) => {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    return res.status(400).send({ message: "Email and password are required" });
  }

  const existingUser = findUserEmail(email);
  if (existingUser) {
    return res.status(409).send({ message: "User email already exists" });
  }

  try {
    const saltRounds = 10;
    const hashPassword = await bcrypt.hash(password, saltRounds);
    if (findUserEmail(email)) {
      return res.status(409).send({ message: "User email already exists" });
    }
    addUser({ email, password: hashPassword });

    res.status(201).send({ message: "User registered" });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: "Error registering user" });
  }
};
