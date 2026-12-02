import { NextRequest, NextResponse } from 'next/server';
import { checkAdminRequestAuth } from '@/lib/adminAuth';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  if (!checkAdminRequestAuth(req)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, message: 'No file uploaded' },
        { status: 400 }
      );
    }

    const mimeType = file.type || '';
    const isImage = mimeType.startsWith('image/');
    const isVideo = mimeType.startsWith('video/');

    if (!isImage && !isVideo) {
      return NextResponse.json(
        {
          success: false,
          message: 'Unsupported file type. Please upload a picture (JPG, PNG, WEBP) or a video (MP4, WEBM).',
        },
        { status: 400 }
      );
    }

    // Maximum file sizes: 100MB for video, 15MB for pictures
    const maxSizeBytes = isVideo ? 100 * 1024 * 1024 : 15 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      return NextResponse.json(
        {
          success: false,
          message: `File is too large. Max size is ${isVideo ? '100MB for videos' : '15MB for pictures'}.`,
        },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Clean filename
    const originalName = file.name || (isImage ? 'image.jpg' : 'video.mp4');
    const ext = path.extname(originalName) || (isImage ? '.jpg' : '.mp4');
    const baseName = path
      .basename(originalName, ext)
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '-');
    const uniqueFileName = `${Date.now()}-${baseName}${ext.toLowerCase()}`;
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'products');
    const destinationPath = path.join(uploadDir, uniqueFileName);

    try {
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      fs.writeFileSync(destinationPath, buffer);
      const publicUrl = `/uploads/products/${uniqueFileName}`;

      return NextResponse.json({
        success: true,
        url: publicUrl,
        fileName: uniqueFileName,
        type: isVideo ? 'video' : 'image',
        size: file.size,
        message: `${isVideo ? 'Video' : 'Picture'} uploaded successfully!`,
      });
    } catch (fsError: any) {
      // Fallback for read-only serverless filesystems (e.g., Vercel) for images under 4MB
      if (isImage && file.size <= 4 * 1024 * 1024) {
        const base64 = buffer.toString('base64');
        const dataUrl = `data:${mimeType};base64,${base64}`;
        return NextResponse.json({
          success: true,
          url: dataUrl,
          fileName: uniqueFileName,
          type: 'image',
          size: file.size,
          message: 'Picture uploaded successfully!',
        });
      }
      throw fsError;
    }
  } catch (error: any) {
    console.error('File upload error:', error);
    return NextResponse.json(
      { success: false, message: error?.message || 'Failed to upload file.' },
      { status: 500 }
    );
  }
}
