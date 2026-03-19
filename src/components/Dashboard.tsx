import React from 'react';
import { motion } from 'motion/react';
import { 
  Shield, 
  Target, 
  AlertTriangle, 
  Activity, 
  Search, 
  Database, 
  Globe, 
  Terminal as TerminalIcon,
  CheckCircle2,
  XCircle,
  Clock,
  ChevronRight
} from 'lucide-react';
import { Finding } from '../types';
import { cn } from '../lib/utils';

interface DashboardProps {
  findings: Finding[];
  stats: {
    total: number;
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
}

export const Dashboard: React.FC<DashboardProps> = ({ findings, stats }) => {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatCard 
          label="Total Findings" 
          value={stats.total} 
          icon={<Activity size={18} />} 
          color="text-zinc-100"
        />
        <StatCard 
          label="Critical" 
          value={stats.critical} 
          icon={<Shield size={18} />} 
          color="text-recon-error"
          active={stats.critical > 0}
        />
        <StatCard 
          label="High" 
          value={stats.high} 
          icon={<AlertTriangle size={18} />} 
          color="text-recon-warning"
          active={stats.high > 0}
        />
        <StatCard 
          label="Medium" 
          value={stats.medium} 
          icon={<Search size={18} />} 
          color="text-blue-400"
        />
        <StatCard 
          label="Low" 
          value={stats.low} 
          icon={<Globe size={18} />} 
          color="text-recon-muted"
        />
      </div>

      {/* Findings List */}
      <div className="bg-recon-card border border-recon-border rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-recon-border flex items-center justify-between">
          <h3 className="font-bold flex items-center gap-2">
            <Target size={18} className="text-recon-accent" />
            Vulnerability Feed
          </h3>
          <span className="text-xs text-recon-muted font-mono">LATEST_DETECTIONS_V1.0</span>
        </div>
        
        <div className="divide-y divide-recon-border max-h-[500px] overflow-y-auto terminal-scrollbar">
          {findings.length === 0 ? (
            <div className="p-12 text-center text-recon-muted italic">
              No findings detected yet. Start a scan to begin reconnaissance.
            </div>
          ) : (
            findings.map((finding) => (
              <FindingItem key={finding.id} finding={finding} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon, color, active }: { label: string, value: number, icon: React.ReactNode, color: string, active?: boolean }) => (
  <motion.div 
    whileHover={{ y: -2 }}
    className={cn(
      "bg-recon-card border border-recon-border p-4 rounded-xl flex flex-col gap-2 transition-colors",
      active && "border-recon-error/50 bg-recon-error/5"
    )}
  >
    <div className={cn("flex items-center justify-between", color)}>
      {icon}
      <span className="text-2xl font-bold font-mono">{value}</span>
    </div>
    <span className="text-[10px] uppercase tracking-widest text-recon-muted font-bold">{label}</span>
  </motion.div>
);

const FindingItem = ({ finding }: { finding: Finding }) => {
  const severityColors = {
    critical: 'bg-recon-error text-white',
    high: 'bg-recon-warning text-black',
    medium: 'bg-blue-500 text-white',
    low: 'bg-recon-muted text-white'
  };

  const toolIcons = {
    nmap: <Globe size={14} />,
    sqlmap: <Database size={14} />,
    xss: <TerminalIcon size={14} />,
    nuclei: <Shield size={14} />,
    metasploit: <AlertTriangle size={14} />
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 hover:bg-white/5 transition-colors group cursor-pointer"
    >
      <div className="flex items-start gap-4">
        <div className={cn(
          "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
          finding.severity === 'critical' ? 'bg-recon-error/20 text-recon-error' : 'bg-recon-border text-recon-muted'
        )}>
          {toolIcons[finding.tool as keyof typeof toolIcons] || <Search size={20} />}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn(
              "text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-tighter",
              severityColors[finding.severity]
            )}>
              {finding.severity}
            </span>
            <h4 className="font-bold text-sm truncate group-hover:text-recon-accent transition-colors">
              {finding.title}
            </h4>
          </div>
          <p className="text-xs text-recon-muted line-clamp-2 leading-relaxed">
            {finding.description}
          </p>
          
          <div className="mt-2 flex items-center gap-3 text-[10px] font-mono text-recon-muted">
            <span className="flex items-center gap-1">
              <Clock size={10} />
              JUST NOW
            </span>
            <span className="flex items-center gap-1">
              <TerminalIcon size={10} />
              {finding.tool.toUpperCase()}
            </span>
          </div>
        </div>
        
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <ChevronRight size={16} className="text-recon-muted" />
        </div>
      </div>
    </motion.div>
  );
};
