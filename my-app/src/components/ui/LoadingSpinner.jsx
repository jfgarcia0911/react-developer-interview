// components/LoadingSpinner.jsx
import { Loader } from 'lucide-react';

export default function LoadingSpinner({className = " "}) {
  return (
    <div className={`flex justify-center items-center p-10   ${className} `}>
      <Loader className="animate-spin  w-8 h-8 " />
    </div>
  );
}