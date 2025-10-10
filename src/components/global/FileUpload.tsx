import instance from '@/axios/axios';
import { useUploadImageMutation } from '@/store/apis/uploadApi';
import { ChangeEvent, useState } from 'react';

interface UploadResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: { fileUrl: string; fileKey: string } | null;
}

const FileUpload = () => {
  const [message, setMessage] = useState<string>('');
  const [uploadImage] = useUploadImageMutation();

  const handleFileUpload = async (
    event: ChangeEvent<HTMLInputElement>,
    endpoint: string,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    console.log({ file });

    const formData = new FormData();
    formData.append('file', file);
    formData.append('path', file.name || '');

    try {
      const res = await instance.post(`/upload/upload-image`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const data = res.data;

      if (!data.success) {
        setMessage(data.message);
      } else {
        setMessage(`File uploaded: ${data.data?.fileUrl}`);
      }
    } catch (error) {
      setMessage('Error uploading file');
    }
  };

  return (
    <div>
      <div>
        <h3>Upload Image</h3>
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png"
          onChange={(e) => handleFileUpload(e, '/upload-image')}
        />
      </div>
      <div>
        <h3>Upload Document</h3>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => handleFileUpload(e, '/upload-document')}
        />
      </div>
      {message && <p>{message}</p>}
    </div>
  );
};

export default FileUpload;
