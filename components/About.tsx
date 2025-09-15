import React from 'react';
import { ABOUT_ME_TEXT, AUTHOR_IMAGE } from '../constants';

// 1. MODIFICAR ESTE COMPONENTE
// Cambiamos 'inline-block' por 'inline-flex' y añadimos 'items-center' y 'gap-2'
const ContactPill: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer" 
      // 👇 Clases modificadas aquí
      className="bg-orange-600 text-white font-bold text-sm px-4 py-2 rounded-full hover:bg-orange-700 transition-colors duration-300 inline-flex items-center gap-2"
    >
        {children}
    </a>
);


const About: React.FC = () => {
  return (
    <section className="p-6 md:p-8 card-border rounded-lg">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="w-48 h-48 md:w-full md:h-full mx-auto">
          <img 
            src={AUTHOR_IMAGE}
            alt="Frangelys Fuguet"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
        <div className="md:col-span-2">
          <h2 className="font-anton text-7xl md:text-8xl text-gray-100 uppercase">
            Hola!
            <span className="text-orange-600">!</span>
          </h2>
          <p className="mt-4 text-gray-300 leading-relaxed text-justify">
            {ABOUT_ME_TEXT}
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <ContactPill href="mailto:frangelysfuguet2013@gmail.com">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-7 h-7 fill-current"><path d="M112 128C85.5 128 64 149.5 64 176C64 191.1 71.1 205.3 83.2 214.4L291.2 370.4C308.3 383.2 331.7 383.2 348.8 370.4L556.8 214.4C568.9 205.3 576 191.1 576 176C576 149.5 554.5 128 528 128L112 128zM64 260L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 260L377.6 408.8C343.5 434.4 296.5 434.4 262.4 408.8L64 260z"/></svg>
              <span>frangelysfuguet2013@gmail.com</span>
              </ContactPill>
            
            <ContactPill href="https://www.instagram.com/v95_sweet?utm_source=ig_web_button_share_sheet&igsh=aWZwMHk0M2gyNnds">
              
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 640 640"
                className="w-7 h-7 fill-current">

                <path d="M320.3 205C256.8 204.8 205.2 256.2 205 319.7C204.8 383.2 256.2 434.8 319.7 435C383.2 435.2 434.8 383.8 435 320.3C435.2 256.8 383.8 205.2 320.3 205zM319.7 245.4C360.9 245.2 394.4 278.5 394.6 319.7C394.8 360.9 361.5 394.4 320.3 394.6C279.1 394.8 245.6 361.5 245.4 320.3C245.2 279.1 278.5 245.6 319.7 245.4zM413.1 200.3C413.1 185.5 425.1 173.5 439.9 173.5C454.7 173.5 466.7 185.5 466.7 200.3C466.7 215.1 454.7 227.1 439.9 227.1C425.1 227.1 413.1 215.1 413.1 200.3zM542.8 227.5C541.1 191.6 532.9 159.8 506.6 133.6C480.4 107.4 448.6 99.2 412.7 97.4C375.7 95.3 264.8 95.3 227.8 97.4C192 99.1 160.2 107.3 133.9 133.5C107.6 159.7 99.5 191.5 97.7 227.4C95.6 264.4 95.6 375.3 97.7 412.3C99.4 448.2 107.6 480 133.9 506.2C160.2 532.4 191.9 540.6 227.8 542.4C264.8 544.5 375.7 544.5 412.7 542.4C448.6 540.7 480.4 532.5 506.6 506.2C532.8 480 541 448.2 542.8 412.3C544.9 375.3 544.9 264.5 542.8 227.5zM495 452C487.2 471.6 472.1 486.7 452.4 494.6C422.9 506.3 352.9 503.6 320.3 503.6C287.7 503.6 217.6 506.2 188.2 494.6C168.6 486.8 153.5 471.7 145.6 452C133.9 422.5 136.6 352.5 136.6 319.9C136.6 287.3 134 217.2 145.6 187.8C153.4 168.2 168.5 153.1 188.2 145.2C217.7 133.5 287.7 136.2 320.3 136.2C352.9 136.2 423 133.6 452.4 145.2C472 153 487.1 168.1 495 187.8C506.7 217.3 504 287.3 504 319.9C504 352.5 506.7 422.6 495 452z"/>
                
              </svg>
              
              <span>@v95_sweet</span>
            </ContactPill>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;