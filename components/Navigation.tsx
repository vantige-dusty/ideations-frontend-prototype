import React from 'react';

const Navigation: React.FC = () => {
  return (
    <nav className="w-[64px] flex-shrink-0 flex flex-col items-center py-4 bg-background-nav-light border-r border-border-light z-30 shadow-subtle">
      <div className="mb-6">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-accent/20 to-primary-accent/5 flex items-center justify-center text-primary-accent border border-primary-accent/20 shadow-sm cursor-pointer hover:bg-primary-accent/20 transition-all">
          <span className="material-symbols-outlined text-[22px] font-medium">token</span>
        </div>
      </div>
      
      <div className="flex flex-col gap-3 w-full px-3">
        <button className="w-full aspect-square rounded-lg flex items-center justify-center text-text-muted-light hover:text-text-dark hover:bg-black/5 transition-all group relative" title="Data Pipelines">
          <span className="material-symbols-outlined group-hover:scale-110 transition-transform text-[22px] font-normal">hub</span>
          <div className="absolute left-full ml-3 px-2 py-1 bg-text-dark text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 text-white shadow-md">Data Pipelines</div>
        </button>
        
        <button className="w-full aspect-square rounded-lg flex items-center justify-center text-text-muted-light hover:text-text-dark hover:bg-black/5 transition-all group relative" title="AI Augmentation Flows">
          <span className="material-symbols-outlined group-hover:scale-110 transition-transform text-[22px] font-normal">auto_mode</span>
          <div className="absolute left-full ml-3 px-2 py-1 bg-text-dark text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 text-white shadow-md">AI Automation</div>
        </button>
        
        <button className="w-full aspect-square rounded-lg flex items-center justify-center bg-primary-accent/10 text-primary-accent border border-primary-accent/20 shadow-inner group relative" title="Analysis IDE">
          <span className="material-symbols-outlined text-[22px] font-medium">analytics</span>
          <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-primary-accent rounded-r-full"></div>
        </button>
        
        <button className="w-full aspect-square rounded-lg flex items-center justify-center text-text-muted-light hover:text-text-dark hover:bg-black/5 transition-all group relative" title="Knowledge Graph">
          <span className="material-symbols-outlined group-hover:scale-110 transition-transform text-[22px] font-normal">account_tree</span>
          <div className="absolute left-full ml-3 px-2 py-1 bg-text-dark text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 text-white shadow-md">Knowledge Graph</div>
        </button>
      </div>
      
      <div className="flex-1"></div>
      
      <div className="flex flex-col gap-4 w-full px-3 mb-2 items-center">
        <button className="w-full aspect-square rounded-lg flex items-center justify-center text-text-muted-light hover:text-text-dark hover:bg-black/5 transition-colors" title="Settings">
          <span className="material-symbols-outlined text-[20px] font-normal">settings</span>
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 border border-white/20 cursor-pointer shadow-subtle hover:ring-2 ring-primary-accent/50 transition-all"></div>
      </div>
    </nav>
  );
};

export default Navigation;