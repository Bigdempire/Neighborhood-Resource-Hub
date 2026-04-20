import React from 'react';
import { useAppContext } from '../context/AppContext';
import { AlertTriangle, AlertCircle, CheckCircle, X } from 'lucide-react';

export const EmergencyAlertBanner: React.FC = () => {
  const { alerts, dismissAlert } = useAppContext();

  const activeAlerts = alerts.filter(a => a.active);

  if (activeAlerts.length === 0) return null;

  return (
    <div className="bg-red-50 border-b border-red-200">
      <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 space-y-2">
        {activeAlerts.map(alert => {
          const isHigh = alert.severity === 'high';
          const isMedium = alert.severity === 'medium';

          return (
            <div
              key={alert.id}
              className={`flex items-start md:items-center justify-between p-3 rounded-lg border ${
                isHigh
                  ? 'bg-red-100 border-red-300 text-red-900'
                  : isMedium
                  ? 'bg-amber-100 border-amber-300 text-amber-900'
                  : 'bg-blue-100 border-blue-300 text-blue-900'
              }`}
            >
              <div className="flex items-start md:items-center space-x-3">
                {isHigh ? (
                  <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5 md:mt-0" />
                ) : isMedium ? (
                  <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5 md:mt-0" />
                ) : (
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5 md:mt-0" />
                )}
                <div>
                  <h4 className="font-bold text-sm md:inline-block md:mr-2">
                    {alert.title}
                  </h4>
                  <p className="text-xs md:inline text-opacity-90">{alert.message}</p>
                </div>
              </div>
              <button
                onClick={() => dismissAlert(alert.id)}
                className="ml-4 p-1 rounded-md hover:bg-black/5 flex-shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
