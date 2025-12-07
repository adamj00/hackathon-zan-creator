import React from 'react';
import { FileText, ChevronRight } from 'lucide-react';

const Header = ({ onNavigateToList, showListLink = false, breadcrumbs = null, title = "Zawiadomienie o wypadku" }) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          {breadcrumbs && (
            <div className="flex items-center gap-1 text-xs text-slate-500">
              {breadcrumbs.map((crumb, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <ChevronRight size={12} className="text-slate-400" />}
                  {crumb.href ? (
                    <button
                      onClick={crumb.onClick}
                      className="hover:text-blue-600 transition-colors"
                    >
                      {crumb.label}
                    </button>
                  ) : (
                    <span className="font-medium text-slate-700">{crumb.label}</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
          
          
        </div>
      </div>
    </header>
  );
};

export default Header;
