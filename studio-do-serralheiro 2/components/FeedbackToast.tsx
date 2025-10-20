// Fix: Implemented the FeedbackToast component for displaying notifications.
import React, { useEffect } from 'react';
import { ToastMessage } from '../types';
import { CheckCircleIcon, ExclamationTriangleIcon, XIcon } from './icons';

interface FeedbackToastProps {
  toast: ToastMessage;
  onClose: (id: number) => void;
}

const FeedbackToast: React.FC<FeedbackToastProps> = ({ toast, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, 5000);

    return () => {
      clearTimeout(timer);
    };
  }, [toast.id, onClose]);

  const isSuccess = toast.type === 'success';
  const bgColor = isSuccess ? 'bg-green-600' : 'bg-red-600';
  const Icon = isSuccess ? CheckCircleIcon : ExclamationTriangleIcon;

  return (
    <div className={`flex items-center text-white p-4 rounded-md shadow-lg ${bgColor} animate-fade-in-down`}>
      <div className="flex-shrink-0">
        <Icon className="h-6 w-6" />
      </div>
      <div className="ml-3">
        <p className="text-sm font-medium">{toast.message}</p>
      </div>
      <div className="ml-auto pl-3">
        <div className="-mx-1.5 -my-1.5">
          <button
            onClick={() => onClose(toast.id)}
            className="inline-flex rounded-md p-1.5 text-white/80 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
          >
            <span className="sr-only">Dismiss</span>
            <XIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackToast;
