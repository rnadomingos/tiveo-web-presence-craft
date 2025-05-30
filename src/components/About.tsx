
import React from 'react';
import { Target, Eye, Heart } from 'lucide-react';

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Sobre a TIVEO</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Há mais de uma década transformando o panorama tecnológico brasileiro 
            com soluções inovadoras e personalizadas.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900">
              Construindo o Futuro Digital
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              A TIVEO Tecnologia nasceu da visão de democratizar o acesso à tecnologia 
              de ponta. Desde nossa fundação, temos nos dedicado a desenvolver soluções 
              que não apenas atendem às necessidades atuais, mas antecipam as demandas 
              futuras do mercado.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nossa equipe multidisciplinar combina expertise técnica com visão 
              estratégica, garantindo que cada projeto seja uma oportunidade de 
              crescimento e inovação para nossos clientes.
            </p>
            <div className="pt-4">
              <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                Conheça Nossa História →
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&h=600"
              alt="Equipe TIVEO"
              className="rounded-2xl shadow-xl"
            />
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-blue-50 rounded-2xl">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="h-8 w-8 text-white" />
            </div>
            <h4 className="text-2xl font-bold text-gray-900 mb-4">Missão</h4>
            <p className="text-gray-600">
              Desenvolver soluções tecnológicas inovadoras que transformem 
              negócios e impactem positivamente a sociedade.
            </p>
          </div>

          <div className="text-center p-8 bg-indigo-50 rounded-2xl">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Eye className="h-8 w-8 text-white" />
            </div>
            <h4 className="text-2xl font-bold text-gray-900 mb-4">Visão</h4>
            <p className="text-gray-600">
              Ser referência em inovação tecnológica, reconhecida pela 
              excelência e impacto transformador de nossas soluções.
            </p>
          </div>

          <div className="text-center p-8 bg-purple-50 rounded-2xl">
            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h4 className="text-2xl font-bold text-gray-900 mb-4">Valores</h4>
            <p className="text-gray-600">
              Inovação, transparência, excelência técnica e compromisso 
              com o sucesso de nossos clientes e parceiros.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
