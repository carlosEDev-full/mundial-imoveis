import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Maximize2, Grid3X3 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PropertyGallery({ images = [] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showGrid, setShowGrid] = useState(false);

  const defaultImages = [
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200',
    'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200',
    'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200',
    'https://images.unsplash.com/photo-1560185008-a33f5c7b1844?w=1200',
  ];

  const galleryImages = images && images.length > 0 ? images : defaultImages;

  const nextImage = () => {
    setSelectedIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setSelectedIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <>
      {/* Galeria Principal - Estilo Mosaico */}
      <div className="relative">
        {/* Layout Desktop */}
        <div className="hidden md:grid md:grid-cols-4 md:grid-rows-2 gap-2 h-[500px] rounded-2xl overflow-hidden shadow-md">
          {/* Imagem Principal */}
          <div
            className="col-span-2 row-span-2 relative cursor-pointer group"
            onClick={() => {
              setSelectedIndex(0);
              setIsFullscreen(true);
            }}
          >
            <img
              src={galleryImages[0]}
              alt="Foto principal do imóvel"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
          </div>

          {/* Imagens Secundárias */}
          {galleryImages.slice(1, 5).map((img, index) => (
            <div
              key={index}
              className="relative cursor-pointer group"
              onClick={() => {
                setSelectedIndex(index + 1);
                setIsFullscreen(true);
              }}
            >
              <img
                src={img}
                alt={`Foto ${index + 2} do imóvel`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
            </div>
          ))}

          {/* Botão Ver Todas as Fotos */}
          <Button
            onClick={() => setShowGrid(true)}
            className="absolute bottom-4 right-4 bg-white/95 hover:bg-white text-[#1E3A5F] font-semibold gap-2 shadow-lg backdrop-blur"
          >
            <Grid3X3 className="w-4 h-4" />
            Ver todas as {galleryImages.length} fotos
          </Button>
        </div>

        {/* Layout Mobile (Carrossel simples) */}
        <div className="md:hidden relative h-[320px] rounded-xl overflow-hidden shadow">
          <img
            src={galleryImages[selectedIndex]}
            alt="Foto do imóvel"
            className="w-full h-full object-cover"
          />

          {/* Navegação Mobile */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-3">
            <button
              onClick={prevImage}
              aria-label="Foto anterior"
              className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg text-gray-800"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextImage}
              aria-label="Próxima foto"
              className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg text-gray-800"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Contador de Fotos */}
          <div className="absolute bottom-3 right-3 bg-black/70 text-white px-3 py-1 rounded-full text-xs font-medium">
            {selectedIndex + 1} / {galleryImages.length}
          </div>

          {/* Botão Tela Cheia */}
          <button
            onClick={() => setIsFullscreen(true)}
            aria-label="Abrir em tela cheia"
            className="absolute bottom-3 left-3 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-lg text-gray-800"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Modal Tela Cheia */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <button
              onClick={() => setIsFullscreen(false)}
              aria-label="Fechar galeria"
              className="absolute top-4 right-4 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={prevImage}
              aria-label="Foto anterior"
              className="absolute left-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.img
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              src={galleryImages[selectedIndex]}
              alt={`Foto ampliada ${selectedIndex + 1}`}
              className="max-w-[90vw] max-h-[82vh] object-contain rounded-lg shadow-2xl"
            />

            <button
              onClick={nextImage}
              aria-label="Próxima foto"
              className="absolute right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Miniaturas de navegação */}
            <div className="absolute bottom-4 inset-x-0 flex justify-center gap-2 px-4 overflow-x-auto py-2">
              {galleryImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedIndex(index)}
                  className={`w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 transition-all ${
                    index === selectedIndex ? 'ring-2 ring-orange-500 scale-105 opacity-100' : 'opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal com Grade de Todas as Fotos */}
      <AnimatePresence>
        {showGrid && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white overflow-auto"
          >
            <div className="sticky top-0 bg-white border-b z-10 px-6 py-4 flex justify-between items-center shadow-sm">
              <h3 className="font-bold text-xl text-[#1E3A5F]">Todas as Fotos ({galleryImages.length})</h3>
              <button
                onClick={() => setShowGrid(false)}
                className="w-10 h-10 hover:bg-gray-100 rounded-full flex items-center justify-center transition-colors text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {galleryImages.map((img, index) => (
                <motion.img
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                  src={img}
                  alt={`Foto ${index + 1}`}
                  className="w-full h-80 object-cover rounded-xl cursor-pointer hover:opacity-95 transition-opacity shadow-sm"
                  onClick={() => {
                    setSelectedIndex(index);
                    setShowGrid(false);
                    setIsFullscreen(true);
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
