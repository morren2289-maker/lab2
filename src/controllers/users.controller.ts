import {
  Request,
  Response,
  NextFunction
} from "express";

import * as usersService
from "../services/users.service";

export async function getAll(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const search =
      req.query.search as string;

    const users =
      await usersService.getAllUsers(
        search
      );

    return res.status(200).json({
      items: users
    });
  } catch (err) {
    next(err);
  }
}

export async function getById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user =
      await usersService.getUserById(
        Number(req.params.id)
      );

    return res.status(200).json({
      data: user
    });
  } catch (err) {
    next(err);
  }
}

export async function create(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user =
      await usersService.createUser(
        req.body
      );

    return res
      .status(201)
      .json({
        data: user
      });
  } catch (err) {
    next(err);
  }
}

export async function update(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const updatedUser =
      await usersService.update(
        Number(req.params.id),
        req.body
      );

    return res.status(200).json({
      data: updatedUser
    });
  } catch (err) {
    next(err);
  }
}

export async function remove(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    await usersService.remove(
      Number(req.params.id)
    );

    return res
      .status(204)
      .send();
  } catch (err) {
    next(err);
  }
}
