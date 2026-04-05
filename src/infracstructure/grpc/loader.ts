import * as protoLoader from "@grpc/proto-loader";
import * as grpc from "@grpc/grpc-js";

export const loadProto = (path: string) => {
  const packageDef = protoLoader.loadSync(path, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
  });

  return grpc.loadPackageDefinition(packageDef);
};