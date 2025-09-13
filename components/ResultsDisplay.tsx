import React, { useMemo } from 'react';
import { ScanResult, BadgeColor, ParsedIngredient } from '../types';
import { Icon } from './Icon';

interface ResultsDisplayProps {
  result: ScanResult;
  onReset: () => void;
  showResetButton?: boolean;
}

const badgeStyles: Record<BadgeColor, { bg: string; text: string; ring: string; icon: React.ReactNode }> = {
  green: { bg: 'bg-green-100', text: 'text-green-800', ring: 'ring-green-300', icon: <Icon name="checkCircle" className="w-5 h-5" /> },
  yellow: { bg: 'bg-yellow-100', text: 'text-yellow-800', ring: 'ring-yellow-300', icon: <Icon name="warning" className="w-5 h-5" /> },
  red: { bg: 'bg-red-100', text: 'text-red-800', ring: 'ring-red-300', icon: <Icon name="danger" className="w-5 h-5" /> },
};

const FlagPill: React.FC<{ text: string; icon: React.ReactNode; color: 'red' | 'yellow' }> = ({ text, icon, color }) => {
    const colorClasses = color === 'red' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800';
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${colorClasses}`}>
            {icon}
            {text}
        </span>
    );
};

const StatsCard: React.FC<{ 
    icon: React.ReactNode; 
    label: string; 
    value: number; 
    colorClass: string; 
    ingredients: ParsedIngredient[];
}> = ({ icon, label, value, colorClass, ingredients }) => (
    <div className="bg-slate-50 p-4 rounded-xl flex flex-col ring-1 ring-slate-200 transition-transform hover:scale-105 w-full">
        {/* Header: Icon and Stats */}
        <div className="flex items-start gap-3 w-full">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                {icon}
            </div>
            <div className="text-left">
                <p className="text-2xl font-bold text-brand-text-primary">{value}</p>
                <p className="text-sm text-brand-text-secondary -mt-1">{label}</p>
            </div>
        </div>

        {/* Ingredient List */}
        {ingredients.length > 0 && (
            <div className="w-full border-t border-slate-200 pt-2 mt-3 text-left max-h-40 overflow-y-auto">
                <ul className="text-xs text-slate-600 space-y-1">
                    {ingredients.map((ing, index) => (
                        <li key={index} className="flex justify-between items-center" title={`${ing.original}: ${ing.category}`}>
                            <span className="font-medium truncate pr-2">{ing.original}</span>
                            <span className="capitalize text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded-full text-[10px] flex-shrink-0">{ing.category}</span>
                        </li>
                    ))}
                </ul>
            </div>
        )}
    </div>
);


const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result, onReset, showResetButton = true }) => {
  const { badge, human_summary, product, risk_score, flags, parsed_ingredients, suggestions, confidence_low } = result;
  const style = badgeStyles[badge];
  
  const allFlags = [
    ...flags.allergens.map(a => ({ type: 'allergen', text: a } as const)),
    ...(flags.high_sugar ? [{ type: 'sugar', text: 'High Sugar' } as const] : []),
    ...(flags.high_salt ? [{ type: 'salt', text: 'High Salt' } as const] : []),
    ...flags.additives_present.map(a => ({ type: 'additive', text: a } as const)),
  ];

  const stats = useMemo(() => {
    const counts = {
        total: parsed_ingredients.length,
        allergens: 0,
        additives: 0,
        sweeteners: 0,
        preservatives: 0,
        addedSugars: 0,
    };

    parsed_ingredients.forEach(ing => {
        if (ing.category === 'allergen') counts.allergens++;
        if (ing.category === 'additive') counts.additives++;
        if (ing.category === 'sweetener') counts.sweeteners++;
        if (ing.category === 'preservative') counts.preservatives++;
        if (ing.is_added_sugar) counts.addedSugars++;
    });
    return counts;
  }, [parsed_ingredients]);

  const statCards = useMemo(() => [
    { id: 'total', label: 'Total Ingredients', value: stats.total, icon: <Icon name="hash" className="w-5 h-5 text-slate-800" />, colorClass: 'bg-slate-200', ingredients: parsed_ingredients },
    { id: 'allergens', label: 'Allergens', value: stats.allergens, icon: <Icon name="danger" className="w-5 h-5 text-red-800" />, colorClass: 'bg-red-200', ingredients: parsed_ingredients.filter(i => i.category === 'allergen') },
    { id: 'additives', label: 'Additives', value: stats.additives, icon: <Icon name="beaker" className="w-5 h-5 text-yellow-800" />, colorClass: 'bg-yellow-200', ingredients: parsed_ingredients.filter(i => i.category === 'additive') },
    { id: 'sweeteners', label: 'Sweeteners', value: stats.sweeteners, icon: <Icon name="cube" className="w-5 h-5 text-purple-800" />, colorClass: 'bg-purple-200', ingredients: parsed_ingredients.filter(i => i.category === 'sweetener') },
    { id: 'preservatives', label: 'Preservatives', value: stats.preservatives, icon: <Icon name="shield" className="w-5 h-5 text-blue-800" />, colorClass: 'bg-blue-200', ingredients: parsed_ingredients.filter(i => i.category === 'preservative') },
    { id: 'addedSugars', label: 'Added Sugars', value: stats.addedSugars, icon: <Icon name="cube" className="w-5 h-5 text-pink-800" />, colorClass: 'bg-pink-200', ingredients: parsed_ingredients.filter(i => i.is_added_sugar) },
  ].filter(card => card.value > 0 || card.id === 'total'), [stats, parsed_ingredients]);


  return (
    <div className="animate-fade-in space-y-6">
      {confidence_low && (
          <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-r-lg" role="alert">
              <p className="font-bold">Low Confidence</p>
              <p>The analysis might be inaccurate. For better results, try the following: {suggestions.join(', ')}</p>
          </div>
      )}

      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">{product.name || 'Product Analysis'}</h2>
        <p className="text-md text-brand-text-secondary">{product.brand || 'Unknown Brand'}</p>
      </div>

      <div className={`p-5 rounded-lg flex flex-col sm:flex-row items-center gap-4 ${style.bg} ring-2 ${style.ring}`}>
        <div className={`flex-shrink-0 w-24 h-24 rounded-full flex flex-col items-center justify-center text-white text-center shadow-lg ${badge === 'green' ? 'bg-green-500' : badge === 'yellow' ? 'bg-yellow-500' : 'bg-red-500'}`}>
          <span className="text-3xl font-bold">{Math.round(risk_score)}</span>
          <span className="text-xs uppercase">Risk Score</span>
        </div>
        <p className={`text-lg font-medium ${style.text}`}>{human_summary}</p>
      </div>
      
      {allFlags.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3 text-brand-text-primary">Key Findings</h3>
          <div className="flex flex-wrap gap-2">
            {allFlags.map((flag, index) => (
               <FlagPill 
                key={index} 
                text={flag.text} 
                color={flag.type === 'allergen' ? 'red' : 'yellow'}
                icon={flag.type === 'allergen' ? <Icon name="danger" className="w-4 h-4" /> : <Icon name="warning" className="w-4 h-4" />} />
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="w-full text-left text-lg font-semibold text-brand-text-primary mb-3">
            Ingredient Breakdown
        </h3>
        {parsed_ingredients.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {statCards.map(card => (
                    <StatsCard key={card.id} label={card.label} value={card.value} icon={card.icon} colorClass={card.colorClass} ingredients={card.ingredients} />
                ))}
            </div>
        ) : (
            <div className="text-center p-4 bg-slate-50 rounded-lg text-brand-text-secondary">
                <p>No ingredient details were parsed from the image.</p>
            </div>
        )}
      </div>

      {suggestions.length > 0 && !confidence_low && (
        <div>
          <h3 className="text-lg font-semibold mb-2 text-brand-text-primary">Suggestions</h3>
          <div className="bg-blue-50 border-l-4 border-blue-400 text-blue-800 p-4 rounded-r-lg">
            <ul className="list-disc list-inside space-y-1">
              {suggestions.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
        </div>
      )}

      {showResetButton && (
        <div className="text-center pt-4">
            <button
            onClick={onReset}
            className="bg-slate-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-slate-700 transition-colors duration-300"
            >
            Scan Another Product
            </button>
        </div>
      )}
    </div>
  );
};

export default ResultsDisplay;