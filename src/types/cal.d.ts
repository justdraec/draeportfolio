interface CalFunction {
  (action: string, ...args: any[]): void;
  q?: any[];
  loaded?: boolean;
}

declare global {
  interface Window {
    Cal: CalFunction;
  }
}

export {};
