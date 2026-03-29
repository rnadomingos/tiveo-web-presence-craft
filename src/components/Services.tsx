
import React from 'react';
import { Shield, Zap, Activity, Handshake, Target, Wrench  } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Handshake,
      title: "CIO on Demand",
      description: "Suporte especializado para alinhar a tecnologia aos objetivos da sua empresa.",
      //features: ["React & Next.js", "APIs RESTful", "Progressive Web Apps"]
    },
    {
      icon: Target,
      title: "Planejamento Estratégico",
      description: "Desenvolvemos planos de TI alinhados às metas da empresa para potencializar resultados",
      //features: ["AWS & Azure", "Kubernetes", "Microserviços"]
    },
    {
      icon: Activity,
      title: "Monitoramento",
      description: "Monitoramento 24/7 para garantir que não haja interrupções e que os sistemas estejam sempre otimizados.",
      //features: ["APIs Integradas", "ETL Processes", "Data Migration"]
    },
    {
      icon: Shield,
      title: "Infraestrutura e Segurança",
      description: "Automatização de processos e implementação de soluções de inteligência artificial.",
      //features: ["RPA", "Machine Learning", "ChatBots"]
    },
    {
      icon: Wrench,
      title: "Suporte Técnico Operacional",
      description: "Atendimento diário eficiente para manter sua infraestrutura em pleno funcionamento",
      //features: ["React Native", "Flutter", "Design UI/UX"]
    },
    {
      icon: Zap,
      title: "Suporte Técnico Contínuo",
      description: "Garantimos assistência rápida e eficiente para manter a operação sempre ativa.",
      //features: ["Pentesting", "LGPD Compliance", "Monitoramento 24/7"]
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Nossos Serviços</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferecemos soluções completas desde o planejamento estratégico 
            até o suporte técnico diário, adaptadas à realidade do seu negócio.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <service.icon className="h-8 w-8 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              
              {/* <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-sm text-blue-600 flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul> */}
              
              {/* <div className="mt-6 pt-6 border-t border-gray-100">
                <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                  Saiba Mais →
                </button>
              </div> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
