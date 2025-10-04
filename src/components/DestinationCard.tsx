import React from 'react';
import { Star, MapPin, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Destination } from '../data/destinations';
import { useApp } from '../context/AppContext';

interface DestinationCardProps {
  destination: Destination;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  const { favorites, toggleFavorite } = useApp();
  const isFavorite = favorites.includes(destination.id);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
      <div className="relative">
        <div className="aspect-video overflow-hidden">
          <img
            src={destination.images[0]}
            alt={destination.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <button
          onClick={() => toggleFavorite(destination.id)}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-colors duration-200 ${
            isFavorite
              ? 'bg-red-500 text-white'
              : 'bg-white/70 text-gray-700 hover:bg-white hover:text-red-500'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-medium text-white backdrop-blur-sm ${
            destination.category === 'beach' ? 'bg-blue-500/80' :
            destination.category === 'city' ? 'bg-purple-500/80' :
            destination.category === 'mountain' ? 'bg-green-500/80' :
            destination.category === 'cultural' ? 'bg-orange-500/80' :
            'bg-red-500/80'
          }`}>
            {destination.category.charAt(0).toUpperCase() + destination.category.slice(1)}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
            {destination.name}
          </h3>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-700">{destination.rating}</span>
            <span className="text-sm text-gray-500">({destination.reviewCount})</span>
          </div>
        </div>

        <div className="flex items-center text-gray-600 mb-3">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{destination.country}</span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {destination.shortDescription}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-gray-900">
              ${destination.price}
            </span>
            <span className="text-xs text-gray-500">per person</span>
          </div>

          <Link
            to={`/destination/${destination.id}`}
            className="bg-gradient-to-r from-blue-500 to-teal-500 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Explore
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;