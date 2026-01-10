import React from 'react';
import Navigation from './components/Navigation';
import MissionControl from './components/MissionControl';
import Editor from './components/Editor';
import CommandCenter from './components/CommandCenter';

const App: React.FC = () => {
  return (
    <div className="flex flex-1 h-full w-full overflow-hidden border-t border-border-light shadow-panel-shadow">
      <Navigation />
      <MissionControl />
      <CommandCenter />
      <Editor />
    </div>
  );
};

export default App;