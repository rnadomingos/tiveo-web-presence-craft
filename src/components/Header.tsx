
import React from 'react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import tiveoLogo from '@/assets/tiveo-logo.png';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHelpdeskOpen, setIsHelpdeskOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img src={tiveoLogo} alt="TIVEO Tecnologia" className="h-10" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button className="text-gray-700 hover:text-blue-600 transition-colors" onClick={() => document.querySelector('#inicio')?.scrollIntoView({ behavior: 'smooth' })}>Início</button>
            <button className="text-gray-700 hover:text-blue-600 transition-colors" onClick={() => document.querySelector('#sobre')?.scrollIntoView({ behavior: 'smooth' })}>Sobre</button>
            <button className="text-gray-700 hover:text-blue-600 transition-colors" onClick={() => document.querySelector('#servicos')?.scrollIntoView({ behavior: 'smooth' })}>Serviços</button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="text-gray-700 hover:text-blue-600 transition-colors">Helpdesk</button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <a href="http://tiveo.tomticket.com/">Chamados</a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/nova-conta">Cadastre-se</  a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <button className="text-gray-700 hover:text-blue-600 transition-colors" onClick={() => document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })}>Contato</button>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors" onClick={() => document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })}>
              Fale Conosco
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              <button className="block px-3 py-2 text-gray-700 hover:text-blue-600" onClick={() => document.querySelector('#inicio')?.scrollIntoView({ behavior: 'smooth' })}>
                Início
              </button>
              <button className="block px-3 py-2 text-gray-700 hover:text-blue-600" onClick={() => document.querySelector('#sobre')?.scrollIntoView({ behavior: 'smooth' })}>
                Sobre
              </button>
              <button className="block px-3 py-2 text-gray-700 hover:text-blue-600" onClick={() => document.querySelector('#servicos')?.scrollIntoView({ behavior: 'smooth' })}>
                Serviços
              </button>
              <button onClick={() => setIsHelpdeskOpen(!isHelpdeskOpen)} className="block px-3 py-2 text-gray-700 hover:text-blue-600 text-left">
                Helpdesk
              </button>
              {isHelpdeskOpen && (
                <div className="pl-6">
                  <a href="http://tiveo.tomticket.com/" className="block px-3 py-2 text-gray-600 hover:text-blue-600">Acessar Helpdesk</a>
                  <a href="/nova-conta" className="block px-3 py-2 text-gray-600 hover:text-blue-600">Cadastre-se</a>
                </div>
              )}
              <button className="block px-3 py-2 text-gray-700 hover:text-blue-600" onClick={() => document.querySelector('#calltoaction')?.scrollIntoView({ behavior: 'smooth' })}>
                Contato
              </button>
              <a href='#calltoaction' className="w-full text-left bg-blue-600 text-white px-3 py-2 rounded-lg mt-2" onClick={() => document.querySelector('#calltoaction')?.scrollIntoView({ behavior: 'smooth' })}>
                Fale Conosco
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
