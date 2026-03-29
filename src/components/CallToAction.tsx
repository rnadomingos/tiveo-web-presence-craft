
import React from 'react';

const CallToAction = ({ onContactClick }: { onContactClick?: () => void }) => {
  
  return (
    <section id="calltoaction" className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-4 lg:px-4">

        {/* CTA Section */}
        <div className="mt-16 text-center bg-blue-600 rounded-3xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">Pronto para Transformar seu Negócio?</h3>
          <p className="text-xl mb-8 opacity-90">
            Entre em contato conosco e descubra como podemos ajudar sua empresa a alcançar o próximo nível.
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors" onClick={onContactClick}>
            Solicitar Orçamento
          </button>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
