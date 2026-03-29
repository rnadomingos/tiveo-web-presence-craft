
import React from 'react';
import { Users, Award, Clock, Rocket } from 'lucide-react';
import { Target, Eye, Heart } from 'lucide-react';

const Values = () => {
  const differentials = [
    {
      icon: Users,
      title: "Atendimento Personalizado",
      description: "Cada projeto é único, por isso entregamos serviços adaptados às necessidades específicas do seu negócio."
    },
    {
      icon: Rocket,
      title: "Equipe Especializada",
      description: "Profissionais experientes que garantem suporte técnico e estratégico de alto nível."
    },
    {
      icon: Award,
      title: "Flexibilidade Garantida",
      description: "Rigorosos processos de qualidade e testes asseguram a excelência em todas as entregas."
    },
    {
      icon: Clock,
      title: "Foco em resultados",
      description: "Priorizamos soluções que aumentem a produtividade e reduzam custos, fortalecendo o crescimento da empresa."
    }
  ];

  return (
    <section id="valores" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Por que escolher a TIVEO Tecnologia</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferecemos expertise e dedicação para entregar soluções que realmente impactam o desempenho da sua empresa, 
            com eficiência e qualidade.
          </p>
        </div>
        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="text-center p-8 bg-blue-50 rounded-2xl">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="h-8 w-8 text-white" />
            </div>
            <h4 className="text-2xl font-bold text-gray-900 mb-4">Missão</h4>
            <p className="text-gray-600">
              Proporcionar soluções de TI sob medida que impulsionem o crescimento 
              e a eficiência de pequenas e médias empresas, 
              sempre com flexibilidade e atendimento de excelência.
            </p>
          </div>

          <div className="text-center p-8 bg-indigo-50 rounded-2xl">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Eye className="h-8 w-8 text-white" />
            </div>
            <h4 className="text-2xl font-bold text-gray-900 mb-4">Visão</h4>
            <p className="text-gray-600">
              Ser referência em inovação tecnológica, reconhecida pela 
              excelência e impacto transformador de nossas soluções e serviços.
            </p>
          </div>

          <div className="text-center p-8 bg-purple-50 rounded-2xl">
            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h4 className="text-2xl font-bold text-gray-900 mb-4">Valores</h4>
            <p className="text-gray-600">
              Ser referência em serviços de TI personalizados, 
              reconhecidos pela capacidade de transformar tecnologia em ferramenta 
              fundamental para o sucesso do cliente.
            </p>
          </div>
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
        {/* CTA Section */}
        {/* <div className="mt-16 text-center bg-blue-600 rounded-3xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">Pronto para Transformar seu Negócio?</h3>
          <p className="text-xl mb-8 opacity-90">
            Entre em contato conosco e descubra como podemos ajudar sua empresa a alcançar o próximo nível.
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Solicitar Orçamento
          </button>
        </div> */}
        {/* Process Section */}
        {/* <div className="bg-gray-50 rounded-3xl p-12">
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
        </div> */}
      </div>
    </section>
  );
};

export default Values;
