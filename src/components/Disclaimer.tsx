import { AlertTriangle } from 'lucide-react';

export default function Disclaimer() {
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
      <div className="flex items-start">
        <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
        <div>
          <h3 className="text-sm font-medium text-yellow-800">Research & Educational Use Only</h3>
          <p className="text-sm text-yellow-700 mt-1">
            This tool is for research and educational purposes only. Not intended for diagnosis or treatment decisions.
            Always consult with qualified healthcare professionals for medical advice.
          </p>
        </div>
      </div>
    </div>
  );
}
