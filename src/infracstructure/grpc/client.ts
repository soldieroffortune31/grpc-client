import path from "path";
import * as grpc from "@grpc/grpc-js";
import { loadProto } from "./loader";
import { grpcConfig } from "../../config/grpc.config";

const PROTO_PATH = path.resolve(__dirname, "./proto/user.proto");

const proto: any = loadProto(PROTO_PATH);

// sesuaikan dengan package di proto
const userPackage = proto.user;

export const userClient = new userPackage.UserService(
  grpcConfig.userServiceUrl,
  grpc.credentials.createInsecure()
);