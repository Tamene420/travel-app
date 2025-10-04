import React, { useState, useMemo } from 'react';
import DestinationCard from '../components/DestinationCard';
import SearchFilters, { FilterState } from '../components/SearchFilters';
import { useApp } from '../context/AppContext';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Map, Grid } from 'lucide-react';

// Fix for default marker icons in react-leaflet
const defaultIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const Destinations: React.FC = () => {
  const { destinations } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 5000],
    rating: 0,
    category: 'all',
    country: 'all'
  });
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  const filteredDestinations = useMemo(() => {
    return destinations.filter(destination => {
      const matchesSearch = destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          destination.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          destination.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesPrice = destination.price >= filters.priceRange[0] && 
                          destination.price <= filters.priceRange[1];
      
      const matchesRating = destination.rating >= filters.rating;
      
      const matchesCategory = filters.category === 'all' || destination.category === filters.category;
      
      const matchesCountry = filters.country === 'all' || destination.country === filters.country;

      return matchesSearch && matchesPrice && matchesRating && matchesCategory && matchesCountry;
    });
  }, [destinations, searchQuery, filters]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Discover Amazing Destinations
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our curated collection of breathtaking destinations around the world.
            Find your perfect getaway and create memories that will last a lifetime.
          </p>
        </div>

        {/* Search and Filters */}
        <SearchFilters
          onSearch={setSearchQuery}
          onFilterChange={setFilters}
          searchQuery={searchQuery}
          filters={filters}
        />

        {/* View Toggle */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold">{filteredDestinations.length}</span> of {destinations.length} destinations
          </p>
          
          <div className="flex bg-white rounded-lg p-1 shadow-sm">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors duration-200 ${
                viewMode === 'grid'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Grid className="h-4 w-4" />
              <span>Grid</span>
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors duration-200 ${
                viewMode === 'map'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Map className="h-4 w-4" />
              <span>Map</span>
            </button>
          </div>
        </div>

        {/* Content */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map(destination => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden" style={{ height: '600px' }}>
            <MapContainer
              center={[20, 0]}
              zoom={2}
              style={{ height: '100%', width: '100%' }}
              className="rounded-xl"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {filteredDestinations.map(destination => (
                <Marker
                  key={destination.id}
                  position={destination.coordinates}
                  icon={defaultIcon}
                >
                  <Popup>
                    <div className="p-2 min-w-[200px]">
                      <img
                        src={destination.images[0]}
                        alt={destination.name}
                        className="w-full h-32 object-cover rounded mb-2"
                      />
                      <h3 className="font-bold text-lg mb-1">{destination.name}</h3>
                      <p className="text-gray-600 text-sm mb-2">{destination.country}</p>
                      <p className="text-sm mb-2">{destination.shortDescription}</p>
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-blue-600">${destination.price}</span>
                        <a
                          href={`/destination/${destination.id}`}
                          className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 transition-colors duration-200"
                        >
                          View Details
                        </a>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        )}

        {filteredDestinations.length === 0 && (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
                <Map className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No destinations found</h3>
              <p className="text-gray-600">
                Try adjusting your search criteria or filters to find more destinations.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Destinations;