import {
  S3Client,
  HeadBucketCommand,
  GetObjectCommand,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

let client: S3Client | undefined;
function storage() {
  return (client ??= new S3Client({
    region: "us-east-1",
    endpoint: process.env.S3_ENDPOINT,
    forcePathStyle: true,
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY!,
      secretAccessKey: process.env.S3_SECRET_KEY!,
    },
  }));
}
const bucket = () => process.env.S3_BUCKET!;

export function checkBucket() {
  return storage().send(new HeadBucketCommand({ Bucket: bucket() }), {
    abortSignal: AbortSignal.timeout(4500),
  });
}
export function saveObject(key: string, data: Buffer) {
  return storage().send(
    new PutObjectCommand({
      Bucket: bucket(),
      Key: key,
      Body: data,
      ContentType: "application/octet-stream",
    }),
  );
}
export function deleteObject(key: string) {
  return storage().send(
    new DeleteObjectCommand({ Bucket: bucket(), Key: key }),
  );
}
export function readObject(key: string) {
  return storage().send(new GetObjectCommand({ Bucket: bucket(), Key: key }));
}
