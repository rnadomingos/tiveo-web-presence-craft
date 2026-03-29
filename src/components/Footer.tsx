
import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contato" className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-3xl font-bold text-white mb-2">TIVEO</h3>
              <p className="text-gray-300">Tecnologia</p>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              Seu parceiro em TI sob medida para pequenas e médias empresas, 
              reforçando produtividade e reduzindo custos.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a href="https://www.linkedin.com/company/tiveotecnologia" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/tiveotecnologia" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              {/* <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </a> */}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              <li><button className="text-gray-300 hover:text-white transition-colors" onClick={() => document.querySelector('#inicio')?.scrollIntoView({ behavior: 'smooth' })}>Início</button></li>
              <li><button className="text-gray-300 hover:text-white transition-colors" onClick={() => document.querySelector('#sobre')?.scrollIntoView({ behavior: 'smooth' })}>Sobre Nós</button></li>
              <li><button className="text-gray-300 hover:text-white transition-colors" onClick={() => document.querySelector('#servicos')?.scrollIntoView({ behavior: 'smooth' })}>Serviços</button></li>
              <li><button className="text-gray-300 hover:text-white transition-colors" onClick={() => document.querySelector('#valores')?.scrollIntoView({ behavior: 'smooth' })}>Por que Escolher a TIVEO</button></li>
              {/* <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Portfólio</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Blog</a></li> */}
              <li><a href="https://tiveotecnologialtda.pandape.infojobs.com.br" className="text-gray-300 hover:text-white transition-colors">Carreiras</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contato</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-blue-400 mt-1" />
                <div>
                  <p className="text-gray-300"><a href="mailto:contato@tiveo.com.br" className="hover:text-white">contato@tiveo.com.br</a></p>
                  <p className="text-gray-300"><a href="mailto:comercial@tiveo.com.br" className="hover:text-white">comercial@tiveo.com.br</a></p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-blue-400 mt-1" />
                <div>
                  <p className="text-gray-300"><a href="tel:+11998004000" className="hover:text-white">+55 (11) 99800-4000</a></p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <a href='https://maps.app.goo.gl/PmgMVYUu3E9pTnYz9'>
                <MapPin className="h-5 w-5 text-blue-400 mt-1" /></a>
                <div>
                  <p className="text-gray-300">São Paulo, SP</p>
                  <p className="text-gray-300">Brasil</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 TIVEO Tecnologia. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                LGPD
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
