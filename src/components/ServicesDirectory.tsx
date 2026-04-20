import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Search, Phone, MapPin, Watch, Navigation, Star, HeartPulse, Building2, ShieldCheck, HelpCircle } from 'lucide-react';

export const ServicesDirectory: React.FC = () => {
  const { services } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');

  const categories = ['All', 'Hospital', 'Police', 'Fire', 'Government'];

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          service.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'All' || service.type === selectedType;
    return matchesSearch && matchesType;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'Hospital': return <HeartPulse className="h-6 w-6 text-rose-500" />;
      case 'Police': return <ShieldCheck className="h-6 w-6 text-blue-600" />;
      case 'Fire': return <Building2 className="h-6 w-6 text-orange-500" />;
      case 'Government': return <HelpCircle className="h-6 w-6 text-teal-600" />;
      default: return <Building2 className="h-6 w-6 text-emerald-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Community Services Directory</h2>
        <p className="text-sm text-gray-500">Quickly find and reach out to vital facilities nearby.</p>
      </div>

      {/* Filter Options & Search */}
      <div className="flex flex-col md:flex-row gap-4 justify-between">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by center title or road location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 text-sm border border-gray-200 p-3 rounded-xl focus:border-emerald-500"
          />
        </div>

        {/* Category filters */}
        <div className="flex space-x-1 overflow-x-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedType(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition ${
                selectedType === cat
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredServices.map((service) => (
          <div key={service.id} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              {/* Profile */}
              <div className="flex items-start space-x-4">
                <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 flex-shrink-0">
                  {getIcon(service.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{service.type}</span>
                    {service.rating && (
                      <span className="flex items-center text-xs font-semibold text-amber-600 gap-1">
                        <Star className="h-3 w-3 fill-current text-amber-500" /> {service.rating}
                      </span>
                    )}
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 leading-tight mt-1">{service.name}</h4>
                  <p className="text-xs text-gray-500 flex items-center mt-2 font-medium">
                    <MapPin className="h-3.5 w-3.5 text-gray-400 mr-1" /> {service.address}
                  </p>
                </div>
              </div>

              {/* Work timings */}
              <div className="border-t border-gray-50 pt-3 flex items-center justify-between text-xs text-gray-600">
                <span className="flex items-center font-medium gap-1">
                  <Watch className="h-3.5 w-3.5 text-emerald-500" /> Hours: {service.hours}
                </span>
                <span className={`font-bold px-2 py-0.5 rounded ${service.isOpen ? 'text-emerald-700 bg-emerald-50' : 'text-gray-400 bg-gray-100'}`}>
                  {service.isOpen ? 'Open' : 'Closed'}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-50">
              <a
                href={`tel:${service.contact}`}
                className="flex items-center justify-center gap-2 text-xs font-bold text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 py-2.5 rounded-lg transition"
              >
                <Phone className="h-4 w-4 text-emerald-600" /> Call Direct
              </a>
              <button
                onClick={() => alert(`Directions loaded: ${service.directions}`)}
                className="flex items-center justify-center gap-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 py-2.5 rounded-lg transition shadow-sm"
              >
                <Navigation className="h-4 w-4" /> Navigate Route
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ServicesDirectory;
