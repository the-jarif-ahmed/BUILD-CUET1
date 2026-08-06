import React, { useState } from 'react';
import { Key, Check, Eye, EyeOff } from 'lucide-react';

export default function GroqKeyInput({ savedKey, onSave }) {
  const [isEditing, setIsEditing] = useState(!savedKey);
  const [inputValue, setInputValue] = useState(savedKey || '');
  const [showKey, setShowKey] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSave(inputValue.trim());
      setIsEditing(false);
    }
  };

  if (!isEditing && savedKey) {
    return (
      <div className="flex items-center gap-3 bg-slate-900/50 border border-white/10 px-4 py-2 rounded-full text-sm">
        <div className="flex items-center gap-2 text-emerald-400">
          <Check className="w-4 h-4" />
          <span>API Key Active</span>
        </div>
        <button 
          onClick={() => setIsEditing(true)}
          className="text-slate-400 hover:text-white transition-colors ml-2 text-xs underline underline-offset-2"
        >
          Change
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="flex items-center gap-2">
      <div className="relative flex items-center">
        <Key className="w-4 h-4 text-slate-400 absolute left-3" />
        <input
          type={showKey ? "text" : "password"}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="gsk_..."
          className="bg-slate-950 border border-slate-800 rounded-lg py-2 pl-9 pr-10 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all w-64 text-slate-200 placeholder:text-slate-600"
        />
        <button
          type="button"
          onClick={() => setShowKey(!showKey)}
          className="absolute right-3 text-slate-400 hover:text-slate-200 transition-colors"
        >
          {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      <button
        type="submit"
        disabled={!inputValue.trim()}
        className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 disabled:hover:bg-indigo-500 text-white text-sm rounded-lg transition-colors font-medium"
      >
        Save Key
      </button>
    </form>
  );
}
