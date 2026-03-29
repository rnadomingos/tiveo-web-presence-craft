
import React from 'react';

const About = () => {
  return (
    <section id="sobre" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Sobre a <span className="text-blue-600 font-bold">TI</span>VEO</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A Tiveo nasceu com a missão de focar principalmente em pequenas e médias empresas, 
            oferecendo soluções de TI personalizadas que impulsionam a eficiência e a inovação.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900">
              Nossa Abordagem
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nossa abordagem é moldada pelo conhecimento e experiência prática em Gestão Estratégica, 
            Tática e Operacional de TI, adquiridos ao longo de mais de 25 anos de projetos em grandes empresas.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nossa equipe multidisciplinar combina expertise técnica com visão 
              estratégica, garantindo que cada projeto seja uma oportunidade de 
              crescimento e inovação para nossos clientes.
            </p>
            <div className="pt-4">
              <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors" onClick={() => document.querySelector('#valores')?.scrollIntoView({ behavior: 'smooth' })}>
                Por que escolher a TIVEO Tecnologia →
              </button>
            </div>
          </div>
          {/* Image */}
          <div className="relative">
            <img
              src="src/assets/sup_it.png"
              //src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&h=600"
              alt="Equipe TIVEO"
              className="rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
