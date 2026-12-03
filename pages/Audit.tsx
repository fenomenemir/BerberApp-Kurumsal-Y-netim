import React, { useState } from 'react';
import { MOCK_LOGS } from '../services/mockData';
import { AlertTriangle, Info, CheckCircle, FileText, Activity, Server, Clock, MapPin, User } from 'lucide-react';
import { AuditLog } from '../types';

const SEVERITY_LABELS: Record<string, string> = {
  CRITICAL: 'KRİTİK',
  WARNING: 'UYARI',
  INFO: 'BİLGİ',
};

export const AuditPage: React.FC = () => {
  const [hoveredLog, setHoveredLog] = useState<AuditLog | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const handleMouseEnter = (e: React.MouseEvent, log: AuditLog) => {
    setHoveredLog(log);
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseLeave = () => {
    setHoveredLog(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Denetim Kayıtları</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Sistem güvenliği ve işlem geçmişi kayıtları.</p>
        </div>
        <button className="text-sm text-brand-600 font-medium hover:underline">CSV İndir</button>
      </div>

      {/* Hover Preview Tooltip */}
      {hoveredLog && (
        <div 
          className="fixed z-50 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 w-80 pointer-events-none transition-opacity duration-200 backdrop-blur-md bg-opacity-95 dark:bg-opacity-95 ring-1 ring-slate-900/5"
          style={{ 
            left: Math.min(cursorPos.x + 20, window.innerWidth - 340), // Prevent overflow right
            top: Math.min(cursorPos.y + 20, window.innerHeight - 250), // Prevent overflow bottom
          }}
        >
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
              <Activity size={16} className="text-brand-500" />
              İşlem Özeti
            </h3>
            <span className={`
              text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide border
              ${hoveredLog.severity === 'CRITICAL' ? 'bg-red-50 text-red-600 border-red-200 dark:bg-red-900/30 dark:border-red-900/50' : ''}
              ${hoveredLog.severity === 'WARNING' ? 'bg-orange-50 text-orange-600 border-orange-200 dark:bg-orange-900/30 dark:border-orange-900/50' : ''}
              ${hoveredLog.severity === 'INFO' ? 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-900/30 dark:border-blue-900/50' : ''}
            `}>
              {SEVERITY_LABELS[hoveredLog.severity] || hoveredLog.severity}
            </span>
          </div>
          
          <div className="space-y-2.5">
            <div className="p-2.5 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-100 dark:border-slate-700/50">
               <p className="text-[10px] uppercase text-slate-400 font-semibold mb-1">Eylem Türü</p>
               <p className="font-mono text-slate-700 dark:text-slate-200 font-medium text-sm break-all">{hoveredLog.action}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
               <div className="p-2 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-100 dark:border-slate-700/50">
                  <p className="text-[10px] uppercase text-slate-400 font-semibold mb-1 flex items-center gap-1"><Server size={10}/> Kaynak</p>
                  <p className="font-medium text-slate-700 dark:text-slate-300 text-xs truncate" title={hoveredLog.targetResource}>{hoveredLog.targetResource}</p>
               </div>
               <div className="p-2 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-100 dark:border-slate-700/50">
                  <p className="text-[10px] uppercase text-slate-400 font-semibold mb-1 flex items-center gap-1"><Clock size={10}/> Zaman</p>
                  <p className="font-medium text-slate-700 dark:text-slate-300 text-xs">{hoveredLog.timestamp.split(' ')[1]}</p>
               </div>
            </div>

            <div className="flex flex-col gap-1.5 mt-2 pt-2 border-t border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <MapPin size={12} className="text-slate-400" />
                <span className="font-mono">{hoveredLog.ipAddress}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <User size={12} className="text-slate-400" />
                <span>{hoveredLog.performedBy}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400">
            <thead className="bg-slate-50 dark:bg-slate-900/50 text-xs uppercase font-medium text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="px-6 py-4">Seviye</th>
                <th className="px-6 py-4">İşlem</th>
                <th className="px-6 py-4">Yapan</th>
                <th className="px-6 py-4">Kaynak</th>
                <th className="px-6 py-4">IP Adresi</th>
                <th className="px-6 py-4">Zaman</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {MOCK_LOGS.map((log) => (
                <tr 
                  key={log.id} 
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors cursor-help group"
                  onMouseEnter={(e) => handleMouseEnter(e, log)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {log.severity === 'CRITICAL' && <AlertTriangle size={16} className="text-red-500" />}
                      {log.severity === 'WARNING' && <Info size={16} className="text-orange-500" />}
                      {log.severity === 'INFO' && <CheckCircle size={16} className="text-blue-500" />}
                      <span className={`
                        text-xs font-bold
                        ${log.severity === 'CRITICAL' ? 'text-red-600' : ''}
                        ${log.severity === 'WARNING' ? 'text-orange-600' : ''}
                        ${log.severity === 'INFO' ? 'text-blue-600' : ''}
                      `}>
                        {SEVERITY_LABELS[log.severity] || log.severity}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white font-mono text-xs group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    {log.action}
                  </td>
                  <td className="px-6 py-4">
                    {log.performedBy}
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-xs font-mono">
                      {log.targetResource}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs font-mono text-slate-500">
                    {log.ipAddress}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs">
                    {log.timestamp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};