import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

/* Import immagini attestati */
import pdf1 from '../assets/certifications/pdf1_page1.webp';
import pdf2 from '../assets/certifications/pdf2_page1.webp';
import pdf3 from '../assets/certifications/pdf3_page1.webp';
import pdf4 from '../assets/certifications/pdf4_page1.webp';
import pdf5 from '../assets/certifications/pdf5_page1.webp';
import pdf6 from '../assets/certifications/pdf6_page1.webp';
import pdf7 from '../assets/certifications/pdf7_page1.webp';
import pdf8 from '../assets/certifications/pdf8_page1.webp';
import pdf9 from '../assets/certifications/pdf9_page1.webp';
import pdf10 from '../assets/certifications/pdf10_page1.webp';

import pdf11 from '../assets/certifications/pdf11_page1.webp';
import pdf12 from '../assets/certifications/pdf12_page1.webp';
import pdf13 from '../assets/certifications/pdf13_page1.webp';
import pdf14 from '../assets/certifications/pdf14_page1.webp';
import pdf15 from '../assets/certifications/pdf15_page1.webp';
import pdf16 from '../assets/certifications/pdf16_page1.webp';
import pdf17 from '../assets/certifications/pdf17_page1.webp';
import pdf18 from '../assets/certifications/pdf18_page1.webp';
import pdf19 from '../assets/certifications/pdf19_page1.webp';
import pdf20 from '../assets/certifications/pdf20_page1.webp';

import pdf21 from '../assets/certifications/pdf21_page1.webp';
import pdf22 from '../assets/certifications/pdf22_page1.webp';
import pdf23 from '../assets/certifications/pdf23_page1.webp';
import pdf24 from '../assets/certifications/pdf24_page1.svg';

/* Nuovi certificati */
import apdf1 from '../assets/certifications/apdf1_page1.webp';
import apdf2 from '../assets/certifications/apdf2_page1.webp';
import apdf3 from '../assets/certifications/apdf3_page1.webp';
import apdf5 from '../assets/certifications/apdf5_page1.webp';
import apdf6 from '../assets/certifications/apdf6_page1.webp';
import apdf7 from '../assets/certifications/apdf7_page1.webp';
import apdf8 from '../assets/certifications/apdf8_page1.webp';
import apdf9 from '../assets/certifications/apdf9_page1.webp';
import apdf10 from '../assets/certifications/apdf10_page1.webp';
import apdf11 from '../assets/certifications/apdf11_page1.webp';
import apdf12 from '../assets/certifications/apdf12_page1.webp';
import apdf13 from '../assets/certifications/apdf13_page1.webp';
import apdf14 from '../assets/certifications/apdf14_page1.webp';
import apdf15 from '../assets/certifications/apdf15_page1.webp';
import apdf16 from '../assets/certifications/apdf16_page1.webp';
import apdf17 from '../assets/certifications/apdf17_page1.webp';
import apdf18 from '../assets/certifications/apdf18_page1.webp';
import apdf19 from '../assets/certifications/apdf19_page1.webp';
import apdf20 from '../assets/certifications/apdf20_page1.webp';
import apdf21 from '../assets/certifications/apdf21_page1.webp';

/* Array SOLO IMMAGINI */
const certifications = [
  // 2026
  apdf21, pdf24, apdf11,
  // 2025
  apdf19, pdf6, pdf14,
  // 2024
  apdf1, pdf7, apdf10, apdf7, apdf8, apdf9, apdf15, pdf5,
  apdf16, apdf14, apdf13, apdf18, apdf6, apdf12, apdf17,
  // 2023
  pdf3, pdf8, pdf9,
  // 2022
  pdf10, pdf11,
  // 2021
  pdf12,
  // 2020
  pdf13, pdf16,
  // 2019
  pdf2, pdf1,
  // 2016
  apdf3, pdf4,
  // 2013
  apdf2,
  // 2011
  pdf15, apdf5, apdf20,
  // 2009
  pdf23, pdf18, pdf19, pdf20, pdf21, pdf22, pdf17
];

export default function Certifications() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="attestati" className="pt-20 pb-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Attestati Professionali</h2>
          <p className="text-gray-600">Galleria certificati</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((img, i) => (
            <Card
              key={i}
              className="cursor-pointer shadow-lg hover:shadow-xl"
              onClick={() => setSelectedImage(img)}
            >
              <CardContent className="p-0">
                <div className="relative bg-gray-200">
                  <img
                    src={img}
                    alt={`Certificato ${i + 1}`}
                    className="w-full h-auto object-contain"
                  />
                  <div className="absolute inset-0 bg-black/0 hover:bg-black/30 flex items-center justify-center transition">
                    <ZoomIn className="text-white opacity-0 hover:opacity-100" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>

          <img
            src={selectedImage}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
