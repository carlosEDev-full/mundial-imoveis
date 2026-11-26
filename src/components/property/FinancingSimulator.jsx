import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calculator, DollarSign, Calendar, Percent, TrendingUp } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';

export default function FinancingSimulator({ propertyPrice = 500000 }) {
  const [values, setValues] = useState({
    propertyValue: propertyPrice,
    downPayment: propertyPrice * 0.2,
    years: 30,
    interestRate: 10.5,
  });

  const [result, setResult] = useState({
    monthlyPayment: 0,
    totalPayment: 0,
    totalInterest: 0,
  });

  useEffect(() => {
    setValues(prev => ({
      ...prev,
      propertyValue: propertyPrice,
      downPayment: propertyPrice * 0.2
    }));
  }, [propertyPrice]);

  useEffect(() => {
    calculateFinancing();
  }, [values]);

  const calculateFinancing = () => {
    const principal = values.propertyValue - values.downPayment;
    const monthlyRate = values.interestRate / 100 / 12;
    const numberOfPayments = values.years * 12;

    if (principal <= 0 || monthlyRate <= 0 || numberOfPayments <= 0) {
      setResult({ monthlyPayment: 0, totalPayment: 0, totalInterest: 0 });
      return;
    }

    const monthlyPayment =
      principal *
      (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    const totalPayment = monthlyPayment * numberOfPayments;
    const totalInterest = totalPayment - principal;

    setResult({
      monthlyPayment,
      totalPayment,
      totalInterest,
    });
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value || 0);
  };

  const downPaymentPercentage = values.propertyValue > 0
    ? Math.round((values.downPayment / values.propertyValue) * 100)
    : 20;

  return (
    <Card className="p-6 bg-gradient-to-br from-[#1E3A5F] to-[#2a4d73] text-white shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center shadow-md">
          <Calculator className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold">Simulador de Financiamento</h3>
          <p className="text-gray-300 text-sm">Calcule uma estimativa da parcela mensal</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Valor do Imóvel */}
        <div>
          <label className="text-sm text-gray-300 mb-2 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-orange-400" />
            Valor do Imóvel
          </label>
          <Input
            type="number"
            value={values.propertyValue}
            onChange={(e) => {
              const val = Number(e.target.value);
              setValues({ 
                ...values, 
                propertyValue: val, 
                downPayment: Math.min(values.downPayment, val * 0.9) 
              });
            }}
            className="bg-white/10 border-white/20 text-white h-12 text-lg focus:border-orange-400"
          />
        </div>

        {/* Entrada */}
        <div>
          <label className="text-sm text-gray-300 mb-2 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-orange-400" />
              Entrada ({downPaymentPercentage}%)
            </span>
            <span className="text-orange-400 font-semibold">
              {formatCurrency(values.downPayment)}
            </span>
          </label>
          <Slider
            value={[values.downPayment]}
            onValueChange={([val]) => setValues({ ...values, downPayment: val })}
            min={values.propertyValue * 0.1}
            max={values.propertyValue * 0.9}
            step={10000}
            className="mt-2"
          />
        </div>

        {/* Prazo */}
        <div>
          <label className="text-sm text-gray-300 mb-2 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-orange-400" />
              Prazo de Pagamento
            </span>
            <span className="text-orange-400 font-semibold">{values.years} anos ({values.years * 12} meses)</span>
          </label>
          <Slider
            value={[values.years]}
            onValueChange={([val]) => setValues({ ...values, years: val })}
            min={5}
            max={35}
            step={1}
            className="mt-2"
          />
        </div>

        {/* Taxa de Juros */}
        <div>
          <label className="text-sm text-gray-300 mb-2 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Percent className="w-4 h-4 text-orange-400" />
              Taxa de Juros Estimada (a.a.)
            </span>
            <span className="text-orange-400 font-semibold">{values.interestRate}%</span>
          </label>
          <Slider
            value={[values.interestRate]}
            onValueChange={([val]) => setValues({ ...values, interestRate: val })}
            min={6}
            max={15}
            step={0.1}
            className="mt-2"
          />
        </div>
      </div>

      {/* Resultados */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 pt-6 border-t border-white/20"
      >
        <div className="bg-orange-500 rounded-xl p-6 text-center mb-4 shadow-lg shadow-orange-500/30">
          <p className="text-white/80 text-sm mb-1 font-medium">Parcela Estimada Inicial</p>
          <p className="text-3xl font-extrabold">{formatCurrency(result.monthlyPayment)}</p>
          <p className="text-white/80 text-xs mt-1">/mês (Tabela Price)</p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-white/10 rounded-lg p-4">
            <p className="text-gray-300 text-xs mb-1">Total Financiado</p>
            <p className="font-semibold text-lg">
              {formatCurrency(values.propertyValue - values.downPayment)}
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <p className="text-gray-300 text-xs mb-1">Total com Juros</p>
            <p className="font-semibold text-lg">{formatCurrency(result.totalPayment)}</p>
          </div>
        </div>

        <p className="text-center text-xs text-gray-300 mt-4 leading-relaxed">
          * Simulação meramente aproximada. Valores sujeitos à aprovação cadastral e regras da instituição financeira parceira.
        </p>
      </motion.div>
    </Card>
  );
}
