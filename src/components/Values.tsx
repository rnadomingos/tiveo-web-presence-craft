
import React from 'react';
import { Lightbulb, Users, Award, Clock } from 'lucide-react';

const Values = () => {
  const differentials = [
    {
      icon: Lightbulb,
      title: "Inovação Constante",
      description: "Sempre em busca das tecnologias mais avançadas e metodologias ágeis para entregar o melhor resultado."
    },
    {
      icon: Users,
      title: "Foco no Cliente",
      description: "Cada projeto é único e desenvolvido sob medida para atender às necessidades específicas de cada cliente."
    },
    {
      icon: Award,
      title: "Qualidade Garantida",
      description: "Rigorosos processos de qualidade e testes asseguram a excelência em todas as entregas."
    },
    {
      icon: Clock,
      title: "Agilidade na Entrega",
      description: "Metodologias ágeis e equipe experiente garantem prazos cumpridos sem comprometer a qualidade."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Nossos Diferenciais</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            O que nos torna únicos no mercado de tecnologia e por que 
            grandes empresas confiam em nossas soluções.
          </p>
        </div>

        {/* Differentials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {differentials.map((item, index) => (
            <div key={index} className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-blue-600 group-hover:to-indigo-600 transition-all duration-300">
                <item.icon className="h-10 w-10 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-gray-50 rounded-3xl p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Nosso Processo</h3>
            <p className="text-xl text-gray-600">
              Uma metodologia comprovada para garantir o sucesso do seu projeto
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Análise", description: "Entendemos profundamente suas necessidades e objetivos" },
              { step: "02", title: "Planejamento", description: "Criamos uma estratégia detalhada e cronograma realista" },
              { step: "03", title: "Desenvolvimento", description: "Codificamos com qualidade usando as melhores práticas" },
              { step: "04", title: "Entrega", description: "Deploy, testes finais e suporte contínuo" }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {phase.step}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{phase.title}</h4>
                <p className="text-gray-600">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;
