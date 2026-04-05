import { Request, Response } from "express";
import { UserService } from "../../appication/services/user.service";

export class UserController {
  
  static async getUser(req: Request, res: Response) {
    try {
      const result = await UserService.getUser(req.params.id as string);
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: error });
    }
  }

  static async createUser(req: Request, res: Response) {
    try {
      console.log(req.body)
      const result = await UserService.createUser(req.body);
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: error });
    }
  }
}