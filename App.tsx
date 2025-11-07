
import React, { useState, useCallback } from 'react';
import { generateHuggingImage } from './services/geminiService';
import type { UploadedImage } from './types';
import { ImageUploader } from './components/ImageUploader';
import { LoadingSpinner, PersonIcon, ChildIcon, SparklesIcon, ResetIcon } from './components/icons';

const App: React.FC = () => {
  const [oldPhoto, setOldPhoto] = useState<UploadedImage | null>(null);
  const [newPhoto, setNewPhoto] = useState<UploadedImage | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (
    file: File,
    setter: React.Dispatch<React.SetStateAction<UploadedImage | null>>
  ) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      setter({
        base64: base64Data,
        mimeType: file.type,
        previewUrl: URL.createObjectURL(file),
      });
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = useCallback(async () => {
    if (!oldPhoto || !newPhoto) {
      setError('يرجى تحميل الصورتين للمتابعة.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const result = await generateHuggingImage(
        oldPhoto.base64,
        oldPhoto.mimeType,
        newPhoto.base64,
        newPhoto.mimeType
      );
      setGeneratedImage(result);
    } catch (e) {
      console.error(e);
      setError('حدث خطأ غير متوقع أثناء إنشاء الصورة. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  }, [oldPhoto, newPhoto]);

  const handleReset = () => {
    setOldPhoto(null);
    setNewPhoto(null);
    setGeneratedImage(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">عناق عبر الزمن</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            قم برفع صورة قديمة لك وصورة حديثة، ودع الذكاء الاصطناعي يجمعكم في صورة واحدة مؤثرة.
          </p>
        </header>

        {!generatedImage && !isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <ImageUploader
              title="صورتك القديمة (كطفل)"
              onImageUpload={(file) => handleImageUpload(file, setOldPhoto)}
              imagePreviewUrl={oldPhoto?.previewUrl}
              onClear={() => setOldPhoto(null)}
              icon={<ChildIcon />}
            />
            <ImageUploader
              title="صورتك الجديدة (كشخص بالغ)"
              onImageUpload={(file) => handleImageUpload(file, setNewPhoto)}
              imagePreviewUrl={newPhoto?.previewUrl}
              onClear={() => setNewPhoto(null)}
              icon={<PersonIcon />}
            />
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col items-center justify-center p-12 bg-white rounded-xl shadow-lg border border-gray-200">
            <LoadingSpinner />
            <p className="mt-4 text-xl font-semibold text-gray-700">جاري إنشاء الصورة...</p>
            <p className="text-gray-500">قد يستغرق هذا بعض الوقت، شكراً لصبرك.</p>
          </div>
        )}

        {generatedImage && !isLoading && (
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">النتيجة</h2>
            <div className="relative inline-block border-4 border-white rounded-xl shadow-2xl overflow-hidden">
               <img src={generatedImage} alt="Generated hug" className="max-w-full h-auto md:max-w-2xl rounded-lg" />
            </div>
          </div>
        )}

        {error && !isLoading && (
          <div className="text-center p-4 bg-red-100 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        <div className="mt-8 flex justify-center">
          {!isLoading && !generatedImage && (
            <button
              onClick={handleGenerate}
              disabled={!oldPhoto || !newPhoto || isLoading}
              className="flex items-center gap-3 bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-indigo-700 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:shadow-none"
            >
              <SparklesIcon />
              إنشاء الصورة
            </button>
          )}

          {(generatedImage || error) && !isLoading && (
            <button
              onClick={handleReset}
              className="flex items-center gap-3 bg-gray-700 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-gray-800 transition-all duration-300"
            >
              <ResetIcon />
              البدء من جديد
            </button>
          )}
        </div>
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>تم إنشاؤه بواسطة Gemini API</p>
      </footer>
    </div>
  );
};

export default App;
