import React from 'react';
import { Check, Clock } from 'lucide-react';
import { ORDER_STAGES } from '../../config/shopConfig';

export default function OrderTrackerTimeline({ currentStatus }) {
  const currentIdx = ORDER_STAGES.findIndex((s) => s.key === currentStatus);
  const activeIndex = currentIdx === -1 ? 0 : currentIdx;

  return (
    <div className="space-y-4">
      {ORDER_STAGES.map((stage, index) => {
        const isCompleted = index <= activeIndex;
        const isCurrent = index === activeIndex;

        return (
          <div key={stage.id} className="flex items-start gap-3.5 relative">
            {/* Vertical Connector */}
            {index < ORDER_STAGES.length - 1 && (
              <div
                className={`absolute left-4 top-8 w-0.5 h-8 ${
                  index < activeIndex ? 'bg-[#2563EB]' : 'bg-white/15'
                }`}
              />
            )}

            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                isCompleted
                  ? 'bg-[#2563EB] border-[#5B8CFF] text-white shadow-md blue-glow'
                  : 'glass-panel opacity-50'
              }`}
            >
              {isCompleted ? <Check className="w-4 h-4" /> : <Clock className="w-3.5 h-3.5" />}
            </div>

            <div className="pt-0.5">
              <div className="flex items-center gap-2">
                <h4 className={`text-sm font-bold ${isCurrent ? 'text-[#5B8CFF]' : ''}`}>
                  {stage.label}
                </h4>
                {isCurrent && (
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-[#2563EB]/25 text-[#5B8CFF]">
                    Current Stage
                  </span>
                )}
              </div>
              <p className="text-xs opacity-70 mt-0.5">{stage.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
