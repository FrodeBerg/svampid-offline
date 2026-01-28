import { useNavigate } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { PageLayout } from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { useState, useRef, useEffect } from 'react';
import { Camera, CameraResultType } from '@capacitor/camera';
import { createImagePreview } from '@/services/analyzer';
import { ImageUpload } from '@/components/ImageUpload';

export default function HomePage() {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraReady, setCameraReady] = useState(false);

  // Start browser camera feed
  useEffect(() => {
    if (!videoRef.current) return;

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' }, // use back camera
          audio: false,
        });
        videoRef.current!.srcObject = stream;
        videoRef.current!.play();
        setCameraReady(true);
      } catch (err) {
        console.error('Camera not available', err);
        setCameraReady(false);
      }
    };

    startCamera();

    return () => {
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream)
          .getTracks()
          .forEach((track) => track.stop());
      }
    };
  }, []);

  const handleTakePhoto = async () => {
    let file: File | null = null;

    try {
      // Use Capacitor Camera on mobile
      const photo = await Camera.getPhoto({
        quality: 90,
        resultType: CameraResultType.Uri,
      });

      // Convert URI to File object for your analysis pipeline
      const response = await fetch(photo.webPath!);
      const blob = await response.blob();
      file = new File([blob], 'capture.jpg', { type: blob.type });

    } catch (err) {
      console.warn('Capacitor camera failed, fallback to browser capture');
      // fallback to browser capture from <video>
      if (videoRef.current) {
        const canvas = document.createElement('canvas');
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(videoRef.current, 0, 0);
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((b) => resolve(b), 'image/jpeg', 0.9)
        );
        if (blob) {
          file = new File([blob], 'capture.jpg', { type: 'image/jpeg' });
        }
      }
    }

    if (file) {
      // navigate to your identify route with the file
      navigate('/identify', { state: { image: file } });
    }
  };

  return (
    <PageLayout className="relative flex-1 overflow-hidden">
      {/* Fullscreen camera feed */}
      <video
        ref={videoRef}
        className="absolute top-0 left-0 w-full h-full object-cover"
        muted
        playsInline
      />

      {/* Overlay controls */}
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-12">
        <div className="flex flex-row items-center justify-center gap-8">
          {/* Upload button */}
          <ImageUpload
            onImageSelect={(file) =>
              navigate('/identify', { state: { image: file } })
            }
          />

          {/* Capture button */}
          <button
            onClick={handleTakePhoto}
            className="h-20 w-20 rounded-full border-4 border-white bg-white shadow-lg active:scale-95 transition"
            aria-label="Take photo"
          />

          {/* Library button */}
          <Button
            variant="secondary"
            size="icon"
            className="h-14 w-14 rounded-full"
            onClick={() => navigate('/library')}
          >
            <BookOpen className="h-7 w-7" />
          </Button>
        </div>
      </div>
    </PageLayout>
  );
}
