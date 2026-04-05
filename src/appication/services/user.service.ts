import { userClient } from "../../infracstructure/grpc/client";

export class UserService {
  
  static getUser(id: string): Promise<any> {
    return new Promise((resolve, reject) => {
      userClient.GetUser({ id }, (err: any, response: any) => {
        if (err) {
          return reject(err);
        }
        resolve(response);
      });
    });
  }

  static createUser(data: { name: string }): Promise<any> {
    return new Promise((resolve, reject) => {
      userClient.CreateUser(data, (err: any, response: any) => {
        console.log('data', data)
        if (err) {
          return reject(err);
        }
        resolve(response);
      });
    });
  }
}