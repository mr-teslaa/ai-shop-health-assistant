
import React from 'react';

const LoadingSpinner: React.FC = () => {
    const messages = [
        "Analyzing ingredients...",
        "Checking for allergens...",
        "Consulting nutrition database...",
        "Calculating health score...",
        "Generating your report..."
    ];
    const [message, setMessage] = React.useState(messages[0]);

    React.useEffect(() => {
        let index = 0;
        const intervalId = setInterval(() => {
            index = (index + 1) % messages.length;
            setMessage(messages[index]);
        }, 2000);

        return () => clearInterval(intervalId);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="flex flex-col items-center justify-center p-10 space-y-4">
            <div className="w-16 h-16 border-4 border-t-4 border-slate-200 border-t-brand-blue rounded-full animate-spin"></div>
            <p className="text-brand-text-secondary text-lg font-medium transition-opacity duration-500">{message}</p>
        </div>
    );
};

export default LoadingSpinner;
