import { useState, createContext, useContext } from 'react';

const TabsContext = createContext();

export function Tabs({ defaultValue, children, className = '', onValueChange }) {
  const [value, setValue] = useState(defaultValue);
  
  const handleValueChange = (newValue) => {
    setValue(newValue);
    onValueChange?.(newValue);
  };

  return (
    <TabsContext.Provider value={{ value, setValue: handleValueChange }}>
      <div className={className}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export function TabsList({ children, className = '' }) {
  return (
    <div className={`flex space-x-1 bg-bg rounded-lg p-1 ${className}`}>
      {children}
    </div>
  );
}

export function TabsTrigger({ value, children, className = '' }) {
  const { value: currentValue, setValue } = useContext(TabsContext);
  const isActive = currentValue === value;

  return (
    <button
      className={`
        px-4 py-2 text-sm font-medium rounded-md transition-colors
        ${isActive 
          ? 'bg-surface text-text-primary shadow-sm' 
          : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
        }
        ${className}
      `}
      onClick={() => setValue(value)}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children, className = '' }) {
  const { value: currentValue } = useContext(TabsContext);
  
  if (currentValue !== value) return null;

  return (
    <div className={`mt-6 ${className}`}>
      {children}
    </div>
  );
}