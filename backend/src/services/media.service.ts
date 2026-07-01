import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { v4 as uuidv4 } from 'uuid';
import { Media } from '../models';
import path from 'path';

export class MediaService {
  private s3Client: S3Client;
  private bucket: string;

  constructor() {
    this.s3Client = new S3Client({
      region: process.env.AWS_REGION || 'us-east-1',
      endpoint: process.env.S3_ENDPOINT, // e.g. http://localhost:9000 for MinIO
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || 'minioadmin',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || 'minioadmin',
      },
      forcePathStyle: true, // Required for MinIO
    });
    this.bucket = process.env.S3_BUCKET || 'cms-media';
  }

  public async uploadFile(file: Express.Multer.File, tenantId: string, folder: string = '/'): Promise<Media> {
    const fileId = uuidv4();
    const extension = path.extname(file.originalname);
    const key = `tenants/${tenantId}${folder}${fileId}${extension}`;

    await this.s3Client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
        ACL: 'public-read',
      })
    );

    const publicUrl = process.env.S3_PUBLIC_URL 
      ? `${process.env.S3_PUBLIC_URL}/${this.bucket}/${key}`
      : `http://localhost:9000/${this.bucket}/${key}`;

    const mediaRecord = await Media.create({
      tenantId,
      filename: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
      url: publicUrl,
      folder
    });

    return mediaRecord;
  }
}
