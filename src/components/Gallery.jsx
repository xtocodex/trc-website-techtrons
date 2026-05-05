import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ArrowLeft, Calendar, Filter, X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryImages } from "../data/mock";
import { useNavigate, useLocation } from "react-router-dom";

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);
  const [filteredImages, setFilteredImages] = useState(galleryImages);
  const [isLoaded, setIsLoaded] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setIsLoaded(true);

    if (location.state?.highlightAchievement) {
      console.log("Highlighting achievement:", location.state.highlightAchievement);
    }
  }, [location]);

  useEffect(() => {
    if (selectedCategory === "All") {
      setFilteredImages(galleryImages);
    } else {
      setFilteredImages(galleryImages.filter((img) => img.category === selectedCategory));
    }
  }, [selectedCategory]);

  const categories = ["All", ...new Set(galleryImages.map((img) => img.category))];

  const getCategoryColor = (category) => {
    switch (category) {
      case "Competition": return "bg-orange-400/20 text-orange-400 border-orange-400/30";
      case "Workshop": return "bg-green-400/20 text-green-400 border-green-400/30";
      case "Ceremony": return "bg-purple-400/20 text-purple-400 border-purple-400/30";
      case "Achievement": return "bg-yellow-400/20 text-yellow-400 border-yellow-400/30";
      case "Team": return "bg-blue-400/20 text-blue-400 border-blue-400/30";
      case "Project": return "bg-pink-400/20 text-pink-400 border-pink-400/30";
      case "Showcase": return "bg-teal-400/20 text-teal-400 border-teal-400/30";
      case "Innovation": return "bg-indigo-400/20 text-indigo-400 border-indigo-400/30";
      case "Expo": return "bg-rose-400/20 text-rose-400 border-rose-400/30";
      default: return "bg-gray-400/20 text-gray-400 border-gray-400/30";
    }
  };

  const openLightbox = (image) => setSelectedImage(image);
  const closeLightbox = () => setSelectedImage(null);

  const navigateImage = (direction) => {
    const currentIndex = filteredImages.findIndex((img) => img.id === selectedImage.id);
    let newIndex = direction === "next"
      ? (currentIndex + 1) % filteredImages.length
      : currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;

    setSelectedImage(filteredImages[newIndex]);
  };

  return (
    <div className={`min-h-screen bg-black text-white transition-opacity duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
      {/* Header */}
      <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
              onClick={() => navigate("/")}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Event Gallery
              </h1>
              <p className="text-sm text-gray-400">Moments of Innovation & Excellence</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Filter Section */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            <Filter className="w-5 h-5 text-cyan-400" />
            <span className="text-lg font-semibold text-white">Filter by Category:</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                className={`transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                    : "border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => openLightbox(image)}
            >
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-500 hover:transform hover:scale-105">
                <div className="relative h-64 overflow-hidden">
                  {/* ✅ FIXED IMAGE PATH */}
                  <img
                    src={image.image}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="absolute top-3 left-3">
                    <Badge className={getCategoryColor(image.category)}>
                      {image.category}
                    </Badge>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300 line-clamp-2">
                    {image.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                    {image.description}
                  </p>
                  <div className="flex items-center text-gray-500 text-xs">
                    <Calendar className="w-3 h-3 mr-1" />
                    {image.date}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-white mb-2">No images found</h3>
            <p className="text-gray-400">Try selecting a different category filter.</p>
          </div>
        )}
      </main>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <div className="relative max-w-5xl max-h-full w-full h-full flex items-center justify-center">
            <button
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors duration-300"
              onClick={closeLightbox}
            >
              <X className="w-6 h-6" />
            </button>

            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors duration-300"
              onClick={() => navigateImage("prev")}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors duration-300"
              onClick={() => navigateImage("next")}
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="relative max-w-full max-h-full">
              {/* ✅ FIXED LIGHTBOX IMAGE PATH */}
              <img
                src={process.env.PUBLIC_URL + "/images/" + selectedImage.image}
                alt={selectedImage.title}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
