import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  Plus, 
  Trash2, 
  Play, 
  Pause,
  Target,
  ChevronRight,
  AlertCircle,
  Sliders,
  ChevronDown,
  ChevronUp,
  History,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { ScheduledScan, ScanConfig } from '../types';
import { cn } from '../lib/utils';

interface ScheduleManagerProps {
  schedules: ScheduledScan[];
  onAdd: (schedule: Omit<ScheduledScan, 'id' | 'nextRun' | 'active'>) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onRunNow?: (id: string) => void;
  onClearHistory?: (id: string) => void;
  isScanning: boolean;
}

export const ScheduleManager: React.FC<ScheduleManagerProps> = ({ 
  schedules, 
  onAdd, 
  onDelete, 
  onToggle,
  onRunNow,
  onClearHistory,
  isScanning 
}) => {
  const [showAdd, setShowAdd] = useState(false);
  const [newTarget, setNewTarget] = useState('');
  const [description, setDescription] = useState('');
  const [notes, setNotes] = useState('');
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [priority, setPriority] = useState<ScanConfig['priority']>('medium');
  const [viewingHistory, setViewingHistory] = useState<string | null>(null);
  const [customArgs, setCustomArgs] = useState<NonNullable<ScanConfig['customArgs']>>({
    nmap: '',
    sqlmap: '',
    nuclei: ''
  });

  const handleAdd = () => {
    if (!newTarget) return;
    onAdd({
      config: {
        target: newTarget,
        tools: { 
          nmap: true, nuclei: true, sqlmap: false, xss: false, metasploit: false,
          subfinder: true, amass: false, httpx: true, dirsearch: false, ffuf: false,
          gau: false, waybackurls: false, katana: false, naabu: false, nikto: false,
          wpscan: false, whatweb: true, arjun: false, paramspider: false, secretfinder: false,
          subjack: false, trufflehog: false, gitleaks: false, dnsrecon: false, whois: false,
          masscan: false, rustscan: false, gobuster: false, feroxbuster: false, hakrawler: false,
          gospider: false, dalfox: false, kxss: false, xsstrike: false, commix: false,
          ghuri: false, shoscan: false, cloud_enum: false, s3scanner: false, bucket_finder: false,
          git_dumper: false, sublist3r: false, assetfinder: false, findomain: false, massdns: false
        },
        priority,
        customArgs: (customArgs.nmap || customArgs.sqlmap || customArgs.nuclei || customArgs.ffuf || customArgs.dirsearch || customArgs.gobuster || customArgs.masscan) ? customArgs : undefined
      },
      frequency,
      description: description || undefined,
      notes: notes || undefined
    });
    setNewTarget('');
    setDescription('');
    setNotes('');
    setShowAdd(false);
    setShowAdvanced(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar size={20} className="text-recon-accent" />
          <h2 className="text-lg font-bold uppercase tracking-tight text-white">Automated Schedules</h2>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="flex items-center gap-2 px-4 py-2 bg-recon-accent rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-blue-600 transition-colors"
        >
          <Plus size={14} />
          New Schedule
        </button>
      </div>

      <AnimatePresence>
        {showAdd && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-recon-card border border-recon-accent/30 rounded-xl p-6 overflow-hidden space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-recon-muted uppercase tracking-widest">Target</label>
                <input
                  type="text"
                  value={newTarget}
                  onChange={(e) => setNewTarget(e.target.value)}
                  placeholder="e.g. internal-api.prod"
                  className="w-full bg-black border border-recon-border rounded-lg px-4 py-2 font-mono text-sm focus:outline-none focus:border-recon-accent"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-recon-muted uppercase tracking-widest">Frequency</label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value as any)}
                  className="w-full bg-black border border-recon-border rounded-lg px-4 py-2 font-mono text-sm focus:outline-none focus:border-recon-accent"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-bold text-recon-muted uppercase tracking-widest">Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Weekly API security audit"
                  className="w-full bg-black border border-recon-border rounded-lg px-4 py-2 font-mono text-sm focus:outline-none focus:border-recon-accent"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-bold text-recon-muted uppercase tracking-widest">Notes</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Additional context or instructions..."
                  className="w-full bg-black border border-recon-border rounded-lg px-4 py-2 font-mono text-sm focus:outline-none focus:border-recon-accent min-h-[80px]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-recon-muted uppercase tracking-widest">Scan Priority</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['low', 'medium', 'high', 'critical'] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={cn(
                        "py-2 rounded text-[10px] font-bold uppercase tracking-tighter border transition-all",
                        priority === p 
                          ? "bg-recon-accent border-recon-accent text-white" 
                          : "border-recon-border text-recon-muted hover:border-recon-muted"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Advanced Options in Schedule Manager */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="flex items-center gap-2 text-[10px] font-bold text-recon-muted uppercase tracking-widest hover:text-recon-accent transition-colors"
              >
                <Sliders size={12} />
                Custom Tool Arguments
                {showAdvanced ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>

              {showAdvanced && (
                <div className="space-y-4 p-4 bg-black/40 border border-recon-border rounded-lg">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-recon-muted uppercase tracking-widest">Custom Tool Arguments</label>
                    <div className="space-y-2">
                      <div className="space-y-1">
                        <span className="text-[9px] text-recon-muted font-mono">NMAP_ARGS</span>
                        <input
                          type="text"
                          value={customArgs.nmap}
                          onChange={(e) => setCustomArgs(prev => ({ ...prev, nmap: e.target.value }))}
                          placeholder="-sC -sV"
                          className="w-full bg-black border border-recon-border rounded px-3 py-1.5 font-mono text-[10px] focus:outline-none focus:border-recon-accent"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] text-recon-muted font-mono">SQLMAP_ARGS</span>
                        <input
                          type="text"
                          value={customArgs.sqlmap}
                          onChange={(e) => setCustomArgs(prev => ({ ...prev, sqlmap: e.target.value }))}
                          placeholder="--level=3"
                          className="w-full bg-black border border-recon-border rounded px-3 py-1.5 font-mono text-[10px] focus:outline-none focus:border-recon-accent"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] text-recon-muted font-mono">NUCLEI_ARGS</span>
                        <input
                          type="text"
                          value={customArgs.nuclei}
                          onChange={(e) => setCustomArgs(prev => ({ ...prev, nuclei: e.target.value }))}
                          placeholder="-severity critical"
                          className="w-full bg-black border border-recon-border rounded px-3 py-1.5 font-mono text-[10px] focus:outline-none focus:border-recon-accent"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3">
              <button onClick={() => setShowAdd(false)} className="px-4 py-2 text-xs font-bold uppercase text-recon-muted">Cancel</button>
              <button onClick={handleAdd} className="px-6 py-2 bg-recon-accent rounded-lg text-xs font-bold uppercase tracking-wider">Create Task</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-4">
        {schedules.length === 0 ? (
          <div className="p-12 border-2 border-dashed border-recon-border rounded-xl text-center text-recon-muted italic">
            No recurring tasks configured. Automated scans help maintain persistent visibility.
          </div>
        ) : (
          schedules.map((schedule) => (
            <React.Fragment key={schedule.id}>
              <motion.div
                layout
                className={cn(
                  "bg-recon-card border border-recon-border p-4 rounded-xl flex items-center justify-between group transition-all",
                  !schedule.active && "opacity-60 grayscale"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    schedule.active ? "bg-recon-accent/10 text-recon-accent" : "bg-recon-border text-recon-muted"
                  )}>
                    <Clock size={20} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-white">{schedule.config.target}</h4>
                      <span className="text-[10px] px-1.5 py-0.5 bg-recon-border rounded font-mono text-recon-muted uppercase">
                        {schedule.frequency}
                      </span>
                      <span className={cn(
                        "text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-tighter",
                        schedule.config.priority === 'critical' ? 'bg-recon-error text-white' :
                        schedule.config.priority === 'high' ? 'bg-recon-warning text-black' :
                        'bg-recon-border text-recon-muted'
                      )}>
                        {schedule.config.priority}
                      </span>
                    </div>
                    {schedule.description && (
                      <p className="text-[11px] text-recon-muted mt-0.5">{schedule.description}</p>
                    )}
                    {schedule.notes && (
                      <div className="mt-1.5 p-2 bg-black/20 border border-recon-border/30 rounded text-[10px] text-recon-muted italic max-w-md">
                        {schedule.notes}
                      </div>
                    )}
                    <div className="flex items-center gap-3 mt-1.5 text-[10px] font-mono text-recon-muted">
                      <span className="flex items-center gap-1">
                        <Calendar size={10} />
                        NEXT: {new Date(schedule.nextRun).toLocaleDateString()}
                      </span>
                      {schedule.lastRun && (
                        <span className="flex items-center gap-1">
                          <CheckCircle2 size={10} className="text-recon-success" />
                          LAST: {new Date(schedule.lastRun).toLocaleDateString()}
                        </span>
                      )}
                      <button 
                        onClick={() => setViewingHistory(viewingHistory === schedule.id ? null : schedule.id)}
                        className="flex items-center gap-1 hover:text-recon-accent transition-colors"
                      >
                        <History size={10} />
                        VIEW HISTORY
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onRunNow?.(schedule.id)}
                    disabled={isScanning || !schedule.active}
                    className={cn(
                      "p-2 rounded-lg transition-colors",
                      isScanning || !schedule.active ? "text-recon-muted cursor-not-allowed" : "text-recon-accent hover:bg-recon-accent/10"
                    )}
                    title="Run Now"
                  >
                    <Play size={16} />
                  </button>
                  <button
                    onClick={() => onToggle(schedule.id)}
                    className={cn(
                      "p-2 rounded-lg transition-colors",
                      schedule.active ? "text-recon-warning hover:bg-recon-warning/10" : "text-recon-success hover:bg-recon-success/10"
                    )}
                    title={schedule.active ? "Pause Schedule" : "Resume Schedule"}
                  >
                    {schedule.active ? <Pause size={16} /> : <Play size={16} />}
                  </button>
                  <button
                    onClick={() => onDelete(schedule.id)}
                    className="p-2 text-recon-error hover:bg-recon-error/10 rounded-lg transition-colors"
                    title="Delete Schedule"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.div>
              
              <AnimatePresence>
                {viewingHistory === schedule.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-black/40 border-x border-b border-recon-border rounded-b-xl -mt-2 mb-2 p-4 overflow-hidden"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-recon-muted uppercase tracking-widest">Execution History</span>
                        <div className="flex items-center gap-3">
                          {schedule.history && schedule.history.length > 0 && (
                            <button 
                              onClick={() => onClearHistory?.(schedule.id)}
                              className="text-[10px] text-recon-error hover:text-red-400 uppercase"
                            >
                              Clear
                            </button>
                          )}
                          <button onClick={() => setViewingHistory(null)} className="text-[10px] text-recon-muted hover:text-white uppercase">Close</button>
                        </div>
                      </div>
                      
                      {!schedule.history || schedule.history.length === 0 ? (
                        <p className="text-[10px] text-recon-muted italic py-2">No execution history available for this task.</p>
                      ) : (
                        <div className="space-y-1">
                          {schedule.history.map((item) => (
                            <div key={item.id} className="flex flex-col py-2 px-3 bg-recon-card/50 rounded border border-recon-border/50 gap-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  {item.status === 'success' ? (
                                    <CheckCircle2 size={12} className="text-recon-success" />
                                  ) : (
                                    <XCircle size={12} className="text-recon-error" />
                                  )}
                                  <span className="text-[10px] font-mono text-white">
                                    {new Date(item.timestamp).toLocaleString()}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className={cn(
                                    "text-[9px] px-1.5 py-0.5 rounded font-bold uppercase",
                                    item.status === 'success' ? "bg-recon-success/10 text-recon-success" : "bg-recon-error/10 text-recon-error"
                                  )}>
                                    {item.status}
                                  </span>
                                  <span className="text-[9px] text-recon-muted font-mono">
                                    {item.findingsCount} FINDINGS
                                  </span>
                                </div>
                              </div>
                              
                              {item.toolsRun && item.toolsRun.length > 0 && (
                                <div className="flex flex-wrap gap-1">
                                  {item.toolsRun.slice(0, 6).map(tool => (
                                    <span key={tool} className="text-[8px] px-1 bg-recon-border/30 text-recon-muted rounded uppercase font-mono">
                                      {tool}
                                    </span>
                                  ))}
                                  {item.toolsRun.length > 6 && (
                                    <span className="text-[8px] px-1 text-recon-muted italic">
                                      +{item.toolsRun.length - 6} more
                                    </span>
                                  )}
                                </div>
                              )}
                              
                              {item.summary && (
                                <p className="text-[9px] text-recon-muted italic border-l border-recon-border/50 pl-2 py-0.5">
                                  {item.summary}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </React.Fragment>
          ))
        )}
      </div>

      <div className="bg-recon-accent/5 border border-recon-accent/20 rounded-xl p-4 flex gap-3">
        <AlertCircle size={18} className="text-recon-accent shrink-0" />
        <p className="text-xs text-recon-muted leading-relaxed">
          <strong className="text-recon-accent uppercase">Security Note:</strong> Recurring scans run automatically in the background using the Vanguard headless engine. Ensure you have persistent authorization for these targets.
        </p>
      </div>
    </div>
  );
};
