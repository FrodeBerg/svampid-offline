import { AlertTriangle } from 'lucide-react';

export function Disclaimer() {
  return (
    <div className="disclaimer">
      <p>
        ⚠️ Detta är en offline-demo. Identifieringen är endast vägledande och bör inte användas som enda grund för att avgöra om en svamp är ätlig.
      </p>
    </div>
  );
}

export function PoisonWarning({ warning }: { warning: string }) {
  return (
    <div className="warning-banner">
      <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
      <p>{warning}</p>
    </div>
  );
}
