import { useNavigate } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { PageLayout } from '@/components/PageLayout';
import { Button } from '@/components/ui/button';
import { useRef, useEffect } from 'react';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Capacitor } from '@capacitor/core';
import { ImageUpload } from '@/components/ImageUpload';

export default function HomePage() {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // Start browser camera feed
  useEffect(() => {
    if (Capacitor.isNativePlatform()) return;
    if (!videoRef.current) return;

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' }, // use back camera
          audio: false,
        });
        videoRef.current!.srcObject = stream;
        videoRef.current!.play();
      } catch (err) {
        console.error('Camera not available', err);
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

  // Start native camera preview (Android/iOS)
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    if (!previewRef.current) return;

    let stopped = false;

    const startPreview = async () => {
      try {
        const { CameraPreview } = await import('@capacitor-community/camera-preview');
        await CameraPreview.start({
          parent: previewRef.current!.id,
          className: 'camera-preview',
          toBack: false,
          position: 'rear',
          width: window.innerWidth,
          height: window.innerHeight,
        });
      } catch (err) {
        console.error('Native camera preview failed', err);
      }
    };

    startPreview();

    return () => {
      if (stopped) return;
      stopped = true;
      import('@capacitor-community/camera-preview')
        .then(({ CameraPreview }) => CameraPreview.stop())
        .catch(() => {});
    };
  }, []);

  const handleTakePhoto = async () => {
    let file: File | null = null;

    try {
      if (Capacitor.isNativePlatform()) {
        // Use native camera on mobile (no file picker)
        const photo = await Camera.getPhoto({
          quality: 90,
          resultType: CameraResultType.Uri,
          source: CameraSource.Camera,
        });

        const response = await fetch(photo.webPath!);
        const blob = await response.blob();
        file = new File([blob], 'capture.jpg', { type: blob.type });
      } else {
        // Web: capture directly from the live video feed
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
    } catch (err) {
      console.warn('Camera capture failed:', err);
    }

    if (file) {
      // navigate to your identify route with the file
      navigate('/identify', { state: { image: file } });
    }
  };

  return (
    <PageLayout className="relative flex-1 overflow-hidden">
      {/* Fullscreen camera feed */}
      {!Capacitor.isNativePlatform() && (
        <video
          ref={videoRef}
          className="absolute top-0 left-0 w-full h-full object-cover"
          muted
          playsInline
        />
      )}
      {Capacitor.isNativePlatform() && (
        <div
          ref={previewRef}
          className="absolute top-0 left-0 w-full h-full"
        />
      )}

      {/* Overlay controls */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="flex w-full items-start justify-center pt-10 px-6">
          <div className="bg-black/35 text-white text-sm font-medium px-4 py-2 rounded-full backdrop-blur-sm">
            Ta en bild på svampen
          </div>
        </div>
      </div>

      <div className="absolute inset-0 flex items-end justify-center pb-12 z-10 pointer-events-auto">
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
            className="h-20 w-20 rounded-full border-4 border-white bg-transparent shadow-lg active:scale-95 transition"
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
