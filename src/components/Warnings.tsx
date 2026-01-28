import { AlertTriangle } from 'lucide-react';

export function Disclaimer() {
  return null;
}

export function PoisonWarning({ warning }: { warning: string }) {
  return (
    <div className="warning-banner">
      <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
      <p>{warning}</p>
    </div>
  );
}
