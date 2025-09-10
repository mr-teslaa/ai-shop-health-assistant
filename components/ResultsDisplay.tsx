
import React, { useState } from 'react';
import { ScanResult, BadgeColor, ParsedIngredient, IngredientCategory } from '../types';
import { Icon } from './Icon';

interface ResultsDisplayProps {
  result: ScanResult;
  onReset: () => void;
}

const badgeStyles: Record<BadgeColor, { bg: string; text: string; ring: string; icon: React.ReactNode }> = {
  green: { bg: 'bg-green-100', text: 'text-green-800', ring: 'ring-green-300', icon: <Icon name="checkCircle" className="w-5 h-5" /> },
  yellow: { bg: 'bg-yellow-100', text: 'text-yellow-800', ring: 'ring-yellow-300', icon: <Icon name="warning" className="w-5 h-5" /> },
  red: { bg: 'bg-red-100', text: 'text-red-800', ring: 'ring-red-300', icon: <Icon name="danger" className="w-5 h-5" /> },
};

const ingredientCategoryStyles: Record<IngredientCategory, { color: string, icon: React.ReactNode }> = {
    allergen: { color: 'bg-red-500', icon: <Icon name="danger" className="w-3 h-3 text-white" /> },
    additive: { color: 'bg-yellow-500', icon: <Icon name="beaker" className="w-3 h-3 text-white" /> },
    sweetener: { color: 'bg-purple-500', icon: <Icon name="cube" className="w-3 h-3 text-white" /> },
    preservative: { color: 'bg-blue-500', icon: <Icon name="shield" className="w-3 h-3 text-white" /> },
    filler: { color: 'bg-gray-400', icon: <Icon name="dots" className="w-3 h-3 text-white" /> },
    spice: { color: 'bg-orange-500', icon: <Icon name="fire" className="w-3 h-3 text-white" /> },
    ingredient: { color: 'bg-green-500', icon: <Icon name="leaf" className="w-3 h-3 text-white" /> },
    unknown: { color: 'bg-slate-500', icon: <Icon name="question" className="w-3 h-3 text-white" /> },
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

const IngredientItem: React.FC<{ ingredient: ParsedIngredient }> = ({ ingredient }) => {
    const style = ingredientCategoryStyles[ingredient.category] || ingredientCategoryStyles.unknown;
    return (
        <li className="flex items-center justify-between py-2 border-b border-slate-200 last:border-b-0">
            <div className="flex items-center gap-3">
                <span className={`flex h-5 w-5 items-center justify-center rounded-full ${style.color}`}>
                    {style.icon}
                </span>
                <span className="text-brand-text-primary capitalize">{ingredient.original}</span>
            </div>
            <span className="text-sm text-brand-text-secondary capitalize">{ingredient.category}</span>
        </li>
    );
};

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result, onReset }) => {
  const [ingredientsVisible, setIngredientsVisible] = useState(true);
  const { badge, human_summary, product, risk_score, flags, parsed_ingredients, suggestions, confidence_low } = result;
  const style = badgeStyles[badge];
  
  const allFlags = [
    ...flags.allergens.map(a => ({ type: 'allergen', text: a } as const)),
    ...(flags.high_sugar ? [{ type: 'sugar', text: 'High Sugar' } as const] : []),
    ...(flags.high_salt ? [{ type: 'salt', text: 'High Salt' } as const] : []),
    ...flags.additives_present.map(a => ({ type: 'additive', text: a } as const)),
  ];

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
        <button onClick={() => setIngredientsVisible(!ingredientsVisible)} className="w-full flex justify-between items-center text-left text-lg font-semibold text-brand-text-primary mb-2">
            Ingredient Analysis
            <Icon name={ingredientsVisible ? 'chevron-up' : 'chevron-down'} className="w-5 h-5"/>
        </button>
        {ingredientsVisible && (
            <div className="border border-slate-200 rounded-lg p-4 max-h-72 overflow-y-auto">
                <ul>
                    {parsed_ingredients.map((ing, index) => (
                        <IngredientItem key={index} ingredient={ing} />
                    ))}
                </ul>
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


      <div className="text-center pt-4">
        <button
          onClick={onReset}
          className="bg-slate-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-slate-700 transition-colors duration-300"
        >
          Scan Another Product
        </button>
      </div>
    </div>
  );
};

export default ResultsDisplay;
