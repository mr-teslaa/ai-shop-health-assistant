import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Icon } from './Icon';
import { analyzeProductImage } from '../services/geminiService';
import { ScanResult } from '../types';
import ResultsDisplay from './ResultsDisplay';

type DrawerState = 'minimized' | 'half' | 'full';

const RealtimeAnalysis: React.FC = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    // Fix: Use `ReturnType<typeof setInterval>` for browser compatibility instead of `NodeJS.Timeout`.
    const analysisIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const touchStartY = useRef<number>(0);

    const [stream, setStream] = useState<MediaStream | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [scanResult, setScanResult] = useState<ScanResult | null>(null);
    const [drawerState, setDrawerState] = useState<DrawerState>('minimized');
    const [isTtsOn, setIsTtsOn] = useState<boolean>(false);
    const [lastSpokenSummary, setLastSpokenSummary] = useState<string>('');

    const startCamera = useCallback(async () => {
        try {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
            const newStream = await navigator.mediaDevices.getUserMedia({ 
                video: { facingMode: "environment", width: 1280, height: 720 } 
            });
            setStream(newStream);
            if (videoRef.current) {
                videoRef.current.srcObject = newStream;
            }
            setError(null);
        } catch (err) {
            console.error("Error accessing camera:", err);
            setError("Could not access camera. Please check permissions and try again.");
        }
    }, [stream]);
    
    const stopCamera = useCallback(() => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    }, [stream]);

    const runAnalysis = useCallback(async () => {
        if (isLoading || !videoRef.current || !canvasRef.current || videoRef.current.paused || videoRef.current.ended) {
            return;
        }

        setIsLoading(true);
        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext('2d');

        if (context) {
            context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
            const base64Image = canvas.toDataURL('image/jpeg').split(',')[1];
            try {
                const result = await analyzeProductImage(base64Image, 'image/jpeg');
                setScanResult(result);
            } catch (err) {
                console.error("Analysis failed", err);
                // Optionally set a transient error message
            }
        }
        setIsLoading(false);
    }, [isLoading]);

    useEffect(() => {
        startCamera();
        analysisIntervalRef.current = setInterval(runAnalysis, 3000);

        return () => {
            stopCamera();
            if (analysisIntervalRef.current) {
                clearInterval(analysisIntervalRef.current);
            }
            // Turn off any speech synthesis on component unmount
            if (window.speechSynthesis.speaking) {
                window.speechSynthesis.cancel();
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (isTtsOn && scanResult && scanResult.human_summary && scanResult.human_summary !== lastSpokenSummary) {
            if (window.speechSynthesis.speaking) {
                window.speechSynthesis.cancel();
            }
            const utterance = new SpeechSynthesisUtterance(scanResult.human_summary);
            window.speechSynthesis.speak(utterance);
            setLastSpokenSummary(scanResult.human_summary);
        }
    }, [isTtsOn, scanResult, lastSpokenSummary]);

    const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
        touchStartY.current = e.touches[0].clientY;
    };
    
    const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
        const touchEndY = e.changedTouches[0].clientY;
        const deltaY = touchStartY.current - touchEndY; // Positive delta = swipe up
    
        if (Math.abs(deltaY) < 50) return; // Not a significant swipe
    
        if (deltaY > 0) { // Swipe Up
            if (drawerState === 'minimized') setDrawerState('half');
            else if (drawerState === 'half') setDrawerState('full');
        } else { // Swipe Down
            if (drawerState === 'full') setDrawerState('half');
            else if (drawerState === 'half') setDrawerState('minimized');
        }
    };

    const toggleTts = () => {
        setIsTtsOn(prev => {
            if (!prev === false && window.speechSynthesis.speaking) {
                window.speechSynthesis.cancel();
            }
            return !prev;
        });
    }

    const getDrawerClass = () => {
        switch (drawerState) {
            case 'minimized': return 'translate-y-[calc(100%-60px)]';
            case 'half': return 'translate-y-[50%]';
            case 'full': return 'translate-y-0';
        }
    }
    
    if (error) {
        return <div className="text-center p-4 bg-red-50 text-red-700 rounded-lg">{error}</div>;
    }

    return (
        <div className="relative w-full h-[500px] bg-slate-900 rounded-lg overflow-hidden">
            <video ref={videoRef} className="w-full h-full object-cover" autoPlay playsInline muted />
            <canvas ref={canvasRef} className="hidden" />

            <button onClick={toggleTts} className={`absolute top-4 left-4 z-20 p-2 rounded-full transition-colors ${isTtsOn ? 'bg-brand-blue text-white' : 'bg-black/50 text-white'}`} aria-label={isTtsOn ? 'Disable audio feedback' : 'Enable audio feedback'}>
                <Icon name={isTtsOn ? 'speaker-on' : 'speaker-off'} className="w-6 h-6" />
            </button>

            {isLoading && (
                <div className="absolute top-4 right-4 z-20 w-6 h-6 border-2 border-t-2 border-slate-400 border-t-white rounded-full animate-spin"></div>
            )}
            
            <div 
                className={`absolute left-0 right-0 bottom-0 h-full bg-brand-surface rounded-t-2xl shadow-2xl z-10 flex flex-col transition-transform duration-300 ease-in-out ${getDrawerClass()}`}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                <div className="w-full h-[60px] flex-shrink-0 flex justify-center items-center cursor-grab" aria-label="Swipe to adjust view">
                    <div className="w-10 h-1.5 bg-slate-300 rounded-full" />
                </div>

                <button onClick={() => setDrawerState('minimized')} className="absolute top-4 right-4 z-30 p-2 text-slate-500 hover:bg-slate-100 rounded-full" aria-label="Minimize analysis">
                    <Icon name="x-close" className="w-6 h-6" />
                </button>
                
                <div className="flex-grow overflow-y-auto px-6 pb-6">
                    {scanResult ? (
                        <ResultsDisplay result={scanResult} onReset={() => {}} showResetButton={false} />
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-center text-brand-text-secondary">
                            <Icon name="scan" className="w-12 h-12 text-slate-400 mb-4" />
                            <h3 className="text-lg font-semibold">Scanning for Ingredients</h3>
                            <p>Point your camera at a product's ingredient list. Analysis will begin automatically.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RealtimeAnalysis;
