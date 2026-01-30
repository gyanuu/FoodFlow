import { supabase } from "@/integrations/supabase/client";

export async function getUploadSignature(folder?: string) {
  const { data, error } = await supabase.functions.invoke('cloudinary', {
    body: { action: 'get-signature', folder },
  });

  if (error) throw error;
  return data as {
    signature: string;
    timestamp: number;
    cloudName: string;
    apiKey: string;
    folder: string;
  };
}

export async function uploadImage(file: File, folder?: string) {
  const signature = await getUploadSignature(folder);
  
  const formData = new FormData();
  formData.append('file', file);
  formData.append('api_key', signature.apiKey);
  formData.append('timestamp', signature.timestamp.toString());
  formData.append('signature', signature.signature);
  formData.append('folder', signature.folder);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${signature.cloudName}/image/upload`,
    {
      method: 'POST',
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error('Failed to upload image');
  }

  return response.json();
}

export async function deleteImage(publicId: string) {
  const { data, error } = await supabase.functions.invoke('cloudinary', {
    body: { action: 'delete', publicId },
  });

  if (error) throw error;
  return data;
}

// Helper to get optimized Cloudinary URL
export function getCloudinaryUrl(publicId: string, options?: {
  width?: number;
  height?: number;
  crop?: 'fill' | 'fit' | 'scale';
  quality?: number;
}) {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  if (!cloudName) return publicId;

  const transforms = [];
  if (options?.width) transforms.push(`w_${options.width}`);
  if (options?.height) transforms.push(`h_${options.height}`);
  if (options?.crop) transforms.push(`c_${options.crop}`);
  if (options?.quality) transforms.push(`q_${options.quality}`);

  const transformString = transforms.length > 0 ? transforms.join(',') + '/' : '';
  
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transformString}${publicId}`;
}
