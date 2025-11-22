import { AlertTriangle, Droplets, Wind, Bug } from 'lucide-react';

function AdvisoryAlerts({ alerts }) {
  if (!alerts || alerts.length === 0) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'warning':
      case 'drought':
        return <AlertTriangle className="w-5 h-5" />;
      case 'disease':
        return <Bug className="w-5 h-5" />;
      case 'wind':
        return <Wind className="w-5 h-5" />;
      default:
        return <AlertTriangle className="w-5 h-5" />;
    }
  };

  const getColorClasses = (type, priority) => {
    if (priority === 'high') {
      if (type === 'drought') return 'bg-red-50 border-red-200 text-red-800';
      if (type === 'warning') return 'bg-orange-50 border-orange-200 text-orange-800';
      return 'bg-yellow-50 border-yellow-200 text-yellow-800';
    }
    return 'bg-blue-50 border-blue-200 text-blue-800';
  };

  return (
    <div className="mb-4 space-y-2">
      {alerts.map((alert, idx) => (
        <div
          key={idx}
          className={`rounded-lg border-2 p-3 flex gap-3 ${getColorClasses(alert.type, alert.priority)}`}
        >
          <div className="flex-shrink-0 mt-0.5">
            {getIcon(alert.type)}
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-sm mb-1">{alert.title}</h3>
            <p className="text-xs leading-relaxed">{alert.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AdvisoryAlerts;

