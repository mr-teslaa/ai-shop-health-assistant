import React, { useState, useCallback } from 'react';
import ImageUploader from './components/ImageUploader';
import ResultsDisplay from './components/ResultsDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import CameraCapture from './components/CameraCapture';
import RealtimeAnalysis from './components/RealtimeAnalysis';
import { analyzeProductImage } from './services/geminiService';
import { ScanResult } from './types';
import { fileToBase64 } from './utils/fileUtils';
import { Icon } from './components/Icon';

type ActiveTab = 'upload' | 'camera' | 'realtime';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('upload');

  const handleImageUpload = (file: File) => {
    setImageFile(file);
    setScanResult(null);
    setError(null);
  };

  const handleScanRequest = useCallback(async () => {
    if (!imageFile) return;

    setIsLoading(true);
    setError(null);
    setScanResult(null);

    try {
      const base64Image = await fileToBase64(imageFile);
      const result = await analyzeProductImage(base64Image, imageFile.type);
      setScanResult(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during analysis.');
    } finally {
      setIsLoading(false);
    }
  }, [imageFile]);

  const handleReset = () => {
    setImageFile(null);
    setScanResult(null);
    setError(null);
    setIsLoading(false);
    setActiveTab('upload');
  };

  const TabButton: React.FC<{ tabName: ActiveTab; label: string; icon: React.ReactNode }> = ({ tabName, label, icon }) => (
    <button
      onClick={() => {
        if (activeTab !== tabName) {
          setImageFile(null);
          setScanResult(null);
          setError(null);
          setIsLoading(false);
          setActiveTab(tabName);
        }
      }}
      className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium rounded-t-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 ${
        activeTab === tabName
          ? 'bg-brand-surface text-brand-blue border-b-2 border-brand-blue'
          : 'text-brand-text-secondary hover:bg-slate-100'
      }`}
      aria-current={activeTab === tabName ? 'page' : undefined}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-brand-text-primary flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <header className="w-full max-w-4xl text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Icon name="health" className="w-10 h-10 text-brand-green" />
          <h1 className="text-4xl font-bold text-slate-800">ShopHealth Assistant</h1>
        </div>
        <p className="text-lg text-brand-text-secondary">
          Your AI-powered guide to understanding product ingredients.
        </p>
      </header>

      <main className="w-full max-w-4xl bg-brand-surface rounded-2xl shadow-lg p-6 md:p-8">
        {!scanResult && !isLoading && (
          <div>
            <div className="flex border-b border-slate-200 mb-6">
                <TabButton tabName="upload" label="Upload Image" icon={<Icon name="upload" className="w-5 h-5" />} />
                <TabButton tabName="camera" label="Take Picture" icon={<Icon name="camera" className="w-5 h-5" />} />
                <TabButton tabName="realtime" label="Realtime Scan" icon={<Icon name="scan" className="w-5 h-5" />} />
            </div>
            {activeTab === 'upload' && (
              <ImageUploader 
                onImageUpload={handleImageUpload} 
                onScan={handleScanRequest} 
                imageFile={imageFile}
              />
            )}
            {activeTab === 'camera' && (
              <CameraCapture
                onImageUpload={handleImageUpload}
                onScan={handleScanRequest}
              />
            )}
             {activeTab === 'realtime' && (
              <RealtimeAnalysis />
            )}
          </div>
        )}
        
        {isLoading && <LoadingSpinner />}

        {error && (
          <div className="text-center">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative" role="alert">
              <strong className="font-bold">Analysis Failed: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
            <button
              onClick={handleReset}
              className="mt-6 bg-brand-blue text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-600 transition-colors duration-300"
            >
              Try Again
            </button>
          </div>
        )}

        {scanResult && (
           <ResultsDisplay result={scanResult} onReset={handleReset} />
        )}
      </main>
      
      <footer className="w-full max-w-4xl text-center mt-8 text-sm text-slate-500">
        <p>&copy; 2024 ShopHealth Assistant. AI-powered analysis for smarter shopping.</p>
      </footer>
    </div>
  );
};

export default App;