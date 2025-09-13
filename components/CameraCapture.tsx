import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Icon } from './Icon';
import { dataURLtoFile } from '../utils/fileUtils';

interface CameraCaptureProps {
  onImageUpload: (file: File) => void;
  onScan: () => void;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onImageUpload, onScan }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startCamera = useCallback(async () => {
    try {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      const newStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "environment" } 
      });
      setStream(newStream);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
        videoRef.current.play();
      }
      setError(null);
      setCapturedImage(null);
    } catch (err) {
      console.error("Error accessing camera:", err);
      setError("Could not access camera. Please check permissions and try again.");
    }
  }, [stream]);

  useEffect(() => {
    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current && stream) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);
        stream.getTracks().forEach(track => track.stop());
      }
    }
  };

  const handleRetake = () => {
    startCamera();
  };

  const handleAnalyze = () => {
    if (capturedImage) {
      const file = dataURLtoFile(capturedImage, `capture-${Date.now()}.jpg`);
      if (file) {
        onImageUpload(file);
        onScan();
      } else {
        setError("Could not process captured image.");
      }
    }
  };

  if (error) {
    return (
      <div className="text-center p-4 bg-red-50 text-red-700 rounded-lg">
        <p>{error}</p>
        <button onClick={startCamera} className="mt-4 bg-brand-blue text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600">
            Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <div className="w-full h-64 bg-slate-900 rounded-lg overflow-hidden flex items-center justify-center relative">
        <video
          ref={videoRef}
          className={`w-full h-full object-cover ${capturedImage ? 'hidden' : 'block'}`}
          playsInline
        />
        <canvas ref={canvasRef} className="hidden" />
        {capturedImage && (
          <img src={capturedImage} alt="Captured preview" className="w-full h-full object-contain" />
        )}
        {!stream && !capturedImage && (
             <div className="text-center text-slate-400">
                <p>Starting camera...</p>
            </div>
        )}
      </div>

      {capturedImage ? (
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
            <button
                onClick={handleRetake}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-slate-700 transition-colors"
            >
                Retake
            </button>
            <button
                onClick={handleAnalyze}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-green text-white font-bold py-3 px-8 rounded-lg text-lg shadow-md hover:bg-green-600 transition-all duration-300 transform hover:scale-105"
            >
                <Icon name="scan" className="w-6 h-6" />
                Analyze Ingredients
            </button>
        </div>
      ) : (
        <button
          onClick={handleCapture}
          disabled={!stream}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-blue text-white font-bold py-3 px-8 rounded-lg text-lg shadow-md hover:bg-blue-600 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          <Icon name="camera" className="w-6 h-6" />
          Capture Picture
        </button>
      )}
    </div>
  );
};

export default CameraCapture;
