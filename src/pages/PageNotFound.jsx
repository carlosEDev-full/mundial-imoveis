import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PageNotFound() {
  const location = useLocation();
  const pageName = location.pathname.substring(1);

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-md w-full text-center space-y-6 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="space-y-2">
          <h1 className="text-7xl font-extrabold text-orange-500">404</h1>
          <div className="h-1 w-16 bg-orange-400 mx-auto rounded-full" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-800">
            Página Não Encontrada
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            O endereço <span className="font-semibold text-slate-800">"/{pageName}"</span> não existe ou foi movido temporariamente.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/">
            <Button className="w-full bg-[#1E3A5F] hover:bg-[#2a4d73] text-white gap-2 font-semibold">
              <Home className="w-4 h-4" />
              Voltar ao Início
            </Button>
          </Link>
          <Button
            variant="outline"
            onClick={() => window.history.back()}
            className="w-full border-slate-200 text-slate-700 gap-2 font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            Página Anterior
          </Button>
        </div>
      </div>
    </div>
  );
}
