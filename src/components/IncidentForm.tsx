import React, { useState } from 'react';
import { Flame, Droplets, Cloud, Car, AlertTriangle, Camera, MapPin, User, Shield, X, Loader2, Skull } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const incidentTypes = [
  { id: 'fire',    name: 'fire',    icon: Flame,    bg: 'bg-red-500' },
  { id: 'flood',   name: 'flood',   icon: Droplets, bg: 'bg-blue-500' },
  { id: 'traffic', name: 'traffic', icon: Car,      bg: 'bg-purple-500' },
  { id: 'weather', name: 'weather', icon: Cloud,    bg: 'bg-blue-400' },
  { id: 'other',   name: 'other',   icon: Skull,    bg: 'bg-yellow-400' },
];

const severityLevels = [
  { id: 'info',      name: 'fyi',       bg: 'bg-blue-400' },
  { id: 'warning',   name: 'yikes',     bg: 'bg-yellow-400' },
  { id: 'emergency', name: 'code red',  bg: 'bg-red-500' },
];

interface IncidentFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const IncidentForm = ({ isOpen, onClose }: IncidentFormProps) => {
  const [incidentType, setIncidentType] = useState('');
  const [severity, setSeverity] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!incidentType || !severity || !title || !description) {
      toast.error('yo, fill out the required stuff first');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      toast.success('alert dropped successfully!');
      setIsLoading(false);
      resetForm();
      onClose();
    }, 1500);
  };

  const resetForm = () => {
    setIncidentType(''); setSeverity(''); setIsAnonymous(false);
    setTitle(''); setDescription(''); setLocation(''); setPreview(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fade-in lowercase">
      <div
        className="max-w-lg w-full bg-white comic-panel-lg overflow-hidden animate-scale-in max-h-[90vh] flex flex-col"
        role="dialog"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b-4 border-black bg-yellow-400 halftone-sm">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 border-2 border-black bg-white flex items-center justify-center transform -rotate-6 shadow-[2px_2px_0_rgba(10,10,10,1)]">
              <AlertTriangle className="h-6 w-6 text-black" strokeWidth={3} />
            </div>
            <h2 className="text-3xl font-black text-black uppercase ink-shadow-white" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>spill tea</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 border-2 border-black bg-white hover:bg-red-500 hover:text-white transition-colors shadow-[2px_2px_0_rgba(10,10,10,1)]"
          >
            <X className="h-5 w-5" strokeWidth={3} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6 bg-paper">
          {/* Incident Type */}
          <div>
            <label className="block text-xl font-black text-black uppercase mb-3" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
              what's the vibe? <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-5 gap-3">
              {incidentTypes.map(({ id, name, icon: Icon, bg }) => {
                const active = incidentType === id;
                return (
                  <button
                    key={id}
                    type="button"
                    className={cn(
                      'flex flex-col items-center gap-2 p-3 border-2 border-black transition-all duration-200',
                      active ? `${bg} text-white shadow-[inset_0_4px_0_rgba(0,0,0,0.2)] transform translate-y-1` : `bg-white hover:bg-gray-100 shadow-[2px_2px_0_rgba(10,10,10,1)] hover:-translate-y-1`
                    )}
                    onClick={() => setIncidentType(id)}
                  >
                    <Icon className="h-6 w-6" strokeWidth={2.5} />
                    <span className="text-sm font-bold uppercase" style={{ fontFamily: "'Bangers', cursive" }}>{name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Severity */}
          <div>
            <label className="block text-xl font-black text-black uppercase mb-3" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
              how bad is it? <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              {severityLevels.map(({ id, name, bg }) => (
                <button
                  key={id}
                  type="button"
                  className={cn(
                    'py-3 px-3 border-2 border-black text-lg font-black uppercase transition-all duration-200',
                    severity === id ? `${bg} text-white shadow-[inset_0_4px_0_rgba(0,0,0,0.2)] transform translate-y-1` : `bg-white hover:bg-gray-100 shadow-[2px_2px_0_rgba(10,10,10,1)] hover:-translate-y-1`
                  )}
                  style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}
                  onClick={() => setSeverity(id)}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div>
            <label htmlFor="inc-title" className="block text-xl font-black text-black uppercase mb-3" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
              headline <span className="text-red-500">*</span>
            </label>
            <input
              id="inc-title"
              type="text"
              className="w-full px-4 py-3 border-4 border-black text-lg font-bold focus:outline-none focus:border-red-500 transition-colors bg-white shadow-[4px_4px_0_rgba(10,10,10,1)]"
              placeholder="e.g., street acting like a river rn"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="inc-desc" className="block text-xl font-black text-black uppercase mb-3" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
              the details <span className="text-red-500">*</span>
            </label>
            <textarea
              id="inc-desc"
              rows={3}
              className="w-full px-4 py-3 border-4 border-black text-lg font-bold focus:outline-none focus:border-red-500 transition-colors bg-white shadow-[4px_4px_0_rgba(10,10,10,1)] resize-none"
              placeholder="spill everything..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
            />
          </div>

          {/* Location */}
          <div>
            <label htmlFor="inc-location" className="block text-xl font-black text-black uppercase mb-3" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>wya (location)</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-black pointer-events-none" strokeWidth={3} />
              <input
                id="inc-location"
                type="text"
                className="w-full pl-12 pr-24 py-3 border-4 border-black text-lg font-bold focus:outline-none focus:border-red-500 transition-colors bg-white shadow-[4px_4px_0_rgba(10,10,10,1)]"
                placeholder="where is this going down?"
                value={location}
                onChange={e => setLocation(e.target.value)}
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 font-bold uppercase text-white bg-black px-3 py-1.5 border-2 border-black hover:-translate-y-0.5 hover:shadow-[2px_2px_0_#FFD60A] transition-all"
                style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}
              >
                use gps
              </button>
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-xl font-black text-black uppercase mb-3" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>drop a pic</label>
            <div className="relative border-4 border-dashed border-black bg-white p-6 text-center hover:bg-yellow-50 transition-colors cursor-pointer">
              {preview ? (
                <div className="relative">
                  <img src={preview} alt="Preview" className="max-h-40 mx-auto border-2 border-black shadow-[4px_4px_0_rgba(10,10,10,1)] object-cover" />
                  <button
                    type="button"
                    onClick={(e) => { e.preventDefault(); setPreview(null); }}
                    className="absolute -top-3 -right-3 h-8 w-8 bg-red-500 border-2 border-black text-white hover:bg-white hover:text-black rounded-full shadow-[2px_2px_0_rgba(10,10,10,1)] flex items-center justify-center transition-colors z-10"
                  >
                    <X className="h-5 w-5" strokeWidth={3} />
                  </button>
                </div>
              ) : (
                <>
                  <Camera className="h-10 w-10 mx-auto text-black mb-3" strokeWidth={2} />
                  <p className="text-lg font-bold text-black mb-1">drag it or click it</p>
                  <p className="text-sm font-bold text-gray-500 uppercase">max 10mb</p>
                </>
              )}
              {!preview && (
                <input
                  type="file" accept="image/*"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={handleImageChange}
                />
              )}
            </div>
          </div>

          {/* Anonymous Toggle */}
          <label className="flex items-center gap-4 cursor-pointer select-none p-4 border-4 border-black bg-white shadow-[4px_4px_0_rgba(10,10,10,1)] hover:-translate-y-1 transition-transform">
            <div className="relative">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={isAnonymous}
                onChange={e => setIsAnonymous(e.target.checked)}
              />
              <div className="w-14 h-8 bg-white border-4 border-black peer-checked:bg-purple-500 transition-colors" />
              <div className="absolute top-1 left-1 w-6 h-6 bg-black transition-transform peer-checked:translate-x-6" />
            </div>
            <div>
              <p className="text-xl font-black text-black uppercase flex items-center gap-2" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
                {isAnonymous ? <Shield className="h-5 w-5 text-purple-500" strokeWidth={3} /> : <User className="h-5 w-5 text-black" strokeWidth={3} />}
                ghost mode
              </p>
              <p className="text-sm font-bold text-gray-600">nobody will know it's you.</p>
            </div>
          </label>
        </form>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-4 px-6 py-5 border-t-4 border-black bg-white halftone-sm">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="px-6 py-2.5 border-4 border-black font-black uppercase text-xl bg-white hover:bg-gray-100 shadow-[4px_4px_0_rgba(10,10,10,1)] transition-transform hover:-translate-y-1"
            style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}
          >
            nah
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-2.5 border-4 border-black font-black uppercase text-xl bg-red-500 text-white shadow-[4px_4px_0_rgba(10,10,10,1)] transition-transform hover:-translate-y-1 flex items-center"
            style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}
            onClick={handleSubmit}
          >
            {isLoading ? (
              <><Loader2 className="animate-spin h-6 w-6 mr-2" /> dropping...</>
            ) : (
              'drop it'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default IncidentForm;
