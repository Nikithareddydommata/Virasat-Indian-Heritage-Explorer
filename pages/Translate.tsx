
import React, { useState, useRef } from 'react';
import { translateManuscript } from '../services/gemini';

const Translate: React.FC = () => {
  const [text, setText] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [translation, setTranslation] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setImage(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTranslate = async () => {
    if (!text && !image) return;
    setLoading(true);
    const result = await translateManuscript(text, image || undefined);
    setTranslation(result || "Could not translate at this time.");
    setLoading(false);
  };

  const clear = () => {
    setText('');
    setImage(null);
    setTranslation(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="pb-24 pt-4 px-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-stone-800 mb-2">Manuscript Translator</h1>
        <p className="text-stone-500 text-sm">Decipher ancient Brahmi, Sanskrit, or Tamil scripts.</p>
      </header>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-100 mb-6">
        <div className="mb-5">
          <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block mb-2">Pasted Script / Text</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all min-h-[100px]"
            placeholder="Type or paste manuscript text here..."
          />
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1">
             <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block mb-2">Upload Photo</label>
             <input 
              type="file" 
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageChange}
              className="hidden" 
             />
             <button 
              onClick={() => fileInputRef.current?.click()}
              className={`w-full flex items-center justify-center gap-2 border-2 border-dashed rounded-2xl py-6 transition-all ${image ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-stone-200 text-stone-400'}`}
             >
               <i className={`fa-solid ${image ? 'fa-image' : 'fa-camera'}`}></i>
               <span className="text-xs font-bold">{image ? 'Image Attached' : 'Take or Upload Photo'}</span>
             </button>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleTranslate}
            disabled={loading || (!text && !image)}
            className="flex-1 bg-stone-900 text-white font-bold py-4 rounded-2xl shadow-lg active:scale-95 transition-all disabled:bg-stone-300"
          >
            {loading ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : 'Translate'}
          </button>
          <button
            onClick={clear}
            className="w-14 h-14 bg-stone-100 flex items-center justify-center rounded-2xl text-stone-500 active:scale-95"
          >
            <i className="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>

      {translation && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="bg-orange-50 rounded-3xl p-6 border border-orange-100">
            <h3 className="font-bold text-orange-900 mb-4 flex items-center gap-2">
              <i className="fa-solid fa-feather-pointed"></i>
              Translation
            </h3>
            <div className="text-orange-900/80 text-sm leading-relaxed whitespace-pre-wrap">
              {translation}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Translate;
