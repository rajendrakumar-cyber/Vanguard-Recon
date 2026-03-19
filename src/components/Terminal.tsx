import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal as TerminalIcon, ChevronRight } from 'lucide-react';

interface TerminalProps {
  logs: string[];
  isScanning: boolean;
}

export const Terminal: React.FC<TerminalProps> = ({ logs, isScanning }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="flex flex-col h-full bg-black border border-recon-border rounded-lg overflow-hidden font-mono text-sm shadow-2xl">
      <div className="flex items-center justify-between px-4 py-2 bg-recon-card border-bottom border-recon-border">
        <div className="flex items-center gap-2">
          <TerminalIcon size={14} className="text-recon-accent" />
          <span className="text-xs font-bold uppercase tracking-wider text-recon-muted">Live Console Output</span>
        </div>
        {isScanning && (
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-recon-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-recon-accent"></span>
            </span>
            <span className="text-[10px] text-recon-accent animate-pulse">SCANNING...</span>
          </div>
        )}
      </div>
      
      <div 
        ref={scrollRef}
        className="flex-1 p-4 overflow-y-auto terminal-scrollbar space-y-1 selection:bg-recon-accent selection:text-white"
      >
        <AnimatePresence initial={false}>
          {logs.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex gap-2"
            >
              <span className="text-recon-muted shrink-0 select-none">
                <ChevronRight size={14} className="inline" />
              </span>
              <span className={log.startsWith('[!]') ? 'text-recon-error' : log.startsWith('[*]') ? 'text-recon-accent' : 'text-zinc-300'}>
                {log}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        {isScanning && (
          <div className="flex gap-2 items-center">
            <span className="text-recon-muted shrink-0 select-none">
              <ChevronRight size={14} className="inline" />
            </span>
            <span className="w-2 h-4 bg-recon-accent animate-pulse" />
          </div>
        )}
      </div>
    </div>
  );
};
