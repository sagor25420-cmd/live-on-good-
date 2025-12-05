
import React, { useState } from 'react';
import { analyzeImage } from '../services/geminiService';
import { openAd } from '../services/adService';

const ImageAnalyzer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [promptText, setPromptText] = useState<string>('Describe this image in detail.');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setResult('');
    }
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
        const base64Data = result.split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setResult('');

    try {
      const base64Data = await convertToBase64(selectedFile);
      const analysis = await analyzeImage(base64Data, selectedFile.type, promptText);
      setResult(analysis);
      // Trigger Ad on successful analysis
      openAd();
    } catch (error) {
      setResult("Error analyzing image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 pb-24 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-indigo-800 flex items-center">
         <span className="bg-indigo-100 p-2 rounded-lg mr-2 text-xl">📸</span> Gemini Image AI
      </h2>
      <div className="bg-white rounded-xl shadow-md p-6 space-y-6 border border-gray-100">
        
        {/* Upload Section */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-gray-700">ছবি আপলোড করুন (Upload Image)</label>
          <div className="flex items-center justify-center w-full">
            <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-indigo-200 border-dashed rounded-xl cursor-pointer bg-indigo-50/50 hover:bg-indigo-50 transition-colors">
              <div className="flex flex-col items-center justify-center pt-5 pb-6 text-indigo-500">
                <svg className="w-10 h-10 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                <p className="mb-2 text-sm text-indigo-600"><span className="font-semibold">ছবি সিলেক্ট করতে ক্লিক করুন</span></p>
                <p className="text-xs text-indigo-400">PNG, JPG or JPEG</p>
              </div>
              <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
            </label>
          </div>
        </div>

        {/* Preview */}
        {previewUrl && (
          <div className="relative rounded-lg overflow-hidden border border-gray-200 shadow-sm">
            <img src={previewUrl} alt="Preview" className="w-full h-auto object-cover max-h-64" />
          </div>
        )}

        {/* Prompt Input */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">AI কে প্রশ্ন করুন (English)</label>
          <input 
            type="text" 
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:bg-white transition-all"
            placeholder="What is in this image?"
          />
        </div>

        {/* Analyze Button */}
        <button
          onClick={handleAnalyze}
          disabled={!selectedFile || loading}
          className={`w-full py-4 px-4 rounded-xl text-white font-bold shadow-md transition-all ${
            !selectedFile || loading 
              ? 'bg-gray-300 cursor-not-allowed' 
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:scale-95 hover:shadow-lg'
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              বিশ্লেষণ করা হচ্ছে...
            </span>
          ) : (
            'AI দিয়ে বিশ্লেষণ করুন'
          )}
        </button>

        {/* Result Area */}
        {result && (
          <div className="bg-indigo-50/50 rounded-xl p-5 border border-indigo-100 mt-4 animate-fade-in">
            <h3 className="text-xs font-bold text-indigo-500 uppercase tracking-wide mb-3 flex items-center">
              <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></span> Result
            </h3>
            <p className="text-gray-800 whitespace-pre-wrap leading-relaxed text-sm">{result}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageAnalyzer;