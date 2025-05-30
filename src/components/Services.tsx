
import React from 'react';
import { Code, Smartphone, Cloud, Shield, Database, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Desenvolvimento Web",
      description: "Sistemas web modernos e responsivos usando as mais recentes tecnologias do mercado.",
      features: ["React & Next.js", "APIs RESTful", "Progressive Web Apps"]
    },
    {
      icon: Smartphone,
      title: "Aplicativos Mobile",
      description: "Apps nativos e híbridos para iOS e Android com foco na experiência do usuário.",
      features: ["React Native", "Flutter", "Design UI/UX"]
    },
    {
      icon: Cloud,
      title: "Soluções Cloud",
      description: "Migração e desenvolvimento de aplicações na nuvem com alta disponibilidade.",
      features: ["AWS & Azure", "Kubernetes", "Microserviços"]
    },
    {
      icon: Shield,
      title: "Segurança Digital",
      description: "Proteção de dados e sistemas com as melhores práticas de segurança.",
      features: ["Pentesting", "LGPD Compliance", "Monitoramento 24/7"]
    },
    {
      icon: Database,
      title: "Integração de Sistemas",
      description: "Conectamos seus sistemas legados com novas tecnologias de forma seamless.",
      features: ["APIs Integradas", "ETL Processes", "Data Migration"]
    },
    {
      icon: Zap,
      title: "Automação & IA",
      description: "Automatização de processos e implementação de soluções de inteligência artificial.",
      features: ["RPA", "Machine Learning", "ChatBots"]
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Nossos Serviços</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferecemos soluções tecnológicas completas para impulsionar 
            a transformação digital do seu negócio.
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
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-sm text-blue-600 flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="mt-6 pt-6 border-t border-gray-100">
                <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                  Saiba Mais →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-blue-600 rounded-3xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">Pronto para Transformar seu Negócio?</h3>
          <p className="text-xl mb-8 opacity-90">
            Entre em contato conosco e descubra como podemos ajudar sua empresa a alcançar o próximo nível.
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Solicitar Orçamento
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
