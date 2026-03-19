import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Terminal as TerminalIcon, 
  LayoutDashboard, 
  History, 
  Search,
  Cpu,
  Zap,
  Menu,
  X,
  BrainCircuit,
  Calendar
} from 'lucide-react';
import { Terminal } from './components/Terminal';
import { Dashboard } from './components/Dashboard';
import { ScannerConfig } from './components/ScannerConfig';
import { ScheduleManager } from './components/ScheduleManager';
import { ScanConfig, Finding, ScanResult, ScheduledScan, ScanHistoryItem } from './types';
import { analyzeFindings } from './services/reconService';
import Markdown from 'react-markdown';
import { cn } from './lib/utils';

export default function App() {
  const [isScanning, setIsScanning] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'terminal' | 'analysis' | 'schedules'>('dashboard');
  const [logs, setLogs] = useState<string[]>([]);
  const [findings, setFindings] = useState<Finding[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentScan, setCurrentScan] = useState<ScanConfig | null>(null);
  const [schedules, setSchedules] = useState<ScheduledScan[]>([
    {
      id: 'sched-1',
      config: {
        target: 'internal-api.prod',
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
        priority: 'high'
      },
      description: 'Critical infrastructure recurring security audit',
      notes: 'Focus on exposed internal endpoints and sensitive data leaks.',
      frequency: 'daily',
      nextRun: new Date(Date.now() + 86400000).toISOString(),
      lastRun: new Date(Date.now() - 86400000).toISOString(),
      active: true,
      history: [
        { 
          id: 'h1', 
          timestamp: new Date(Date.now() - 86400000).toISOString(), 
          status: 'success', 
          findingsCount: 2,
          toolsRun: ['nmap', 'nuclei', 'whatweb', 'subfinder', 'httpx'],
          summary: 'Critical RCE discovered via Nuclei templates. SSH port 22 exposed.'
        },
        { 
          id: 'h2', 
          timestamp: new Date(Date.now() - 172800000).toISOString(), 
          status: 'success', 
          findingsCount: 0,
          toolsRun: ['nmap', 'subfinder'],
          summary: 'No significant findings discovered.'
        }
      ]
    }
  ]);

  const stats = {
    total: findings.length,
    critical: findings.filter(f => f.severity === 'critical').length,
    high: findings.filter(f => f.severity === 'high').length,
    medium: findings.filter(f => f.severity === 'medium').length,
    low: findings.filter(f => f.severity === 'low').length,
  };

  const addLog = (msg: string) => setLogs(prev => [...prev, msg]);

  const handleStartScan = async (config: ScanConfig) => {
    setCurrentScan(config);
    setIsScanning(true);
    setLogs([]);
    setFindings([]);
    setAiAnalysis(null);
    setActiveTab('terminal');

    addLog(`[*] Initializing Vanguard Recon Pipeline for target: ${config.target}`);
    addLog(`[*] Scan Priority: ${config.priority.toUpperCase()}`);
    if (config.customArgs) {
      if (config.customArgs.nmap) addLog(`[*] Custom Nmap Args: ${config.customArgs.nmap}`);
      if (config.customArgs.sqlmap) addLog(`[*] Custom SQLMap Args: ${config.customArgs.sqlmap}`);
      if (config.customArgs.nuclei) addLog(`[*] Custom Nuclei Args: ${config.customArgs.nuclei}`);
      if (config.customArgs.ffuf) addLog(`[*] Custom FFUF Args: ${config.customArgs.ffuf}`);
      if (config.customArgs.dirsearch) addLog(`[*] Custom Dirsearch Args: ${config.customArgs.dirsearch}`);
      if (config.customArgs.gobuster) addLog(`[*] Custom Gobuster Args: ${config.customArgs.gobuster}`);
      if (config.customArgs.masscan) addLog(`[*] Custom Masscan Args: ${config.customArgs.masscan}`);
    }
    addLog(`[*] Working directory: /outputs/${config.target}_${Date.now()}`);
    
    // Simulate scan steps
    const steps: { msg: string, delay: number, finding?: Finding }[] = [];

    if (config.tools.subfinder) steps.push({ msg: '[*] Running: subfinder -> outputs/subdomains.txt', delay: 800 });
    if (config.tools.sublist3r) steps.push({ msg: '[*] Running: sublist3r -> outputs/sublist3r.txt', delay: 900 });
    if (config.tools.assetfinder) steps.push({ msg: '[*] Running: assetfinder -> outputs/assets.txt', delay: 600 });
    if (config.tools.findomain) steps.push({ msg: '[*] Running: findomain -> outputs/findomain.txt', delay: 700 });
    if (config.tools.amass) steps.push({ msg: '[*] Running: amass -> outputs/amass_enum.txt', delay: 1500 });
    if (config.tools.massdns) steps.push({ msg: '[*] Running: massdns -> outputs/resolved.txt', delay: 1200 });
    if (config.tools.httpx) steps.push({ msg: '[*] Running: httpx -> outputs/alive_hosts.txt', delay: 1000 });
    if (config.tools.whatweb) steps.push({ msg: '[*] Running: whatweb -> outputs/tech_stack.txt', delay: 700 });
    
    if (config.tools.masscan) {
      steps.push({ msg: '[*] Running: masscan -> outputs/masscan.txt', delay: 1800 });
      steps.push({ msg: '[*] Masscan: Found 3 open ports on target range', delay: 400 });
    }

    if (config.tools.rustscan) steps.push({ msg: '[*] Running: rustscan -> outputs/rustscan.txt', delay: 1000 });

    if (config.tools.nmap) {
      steps.push({ msg: '[*] Running: nmap -> outputs/nmap.txt', delay: 2000 });
      steps.push({ msg: '[*] Nmap: open ports & services detected: 80/tcp, 443/tcp, 22/tcp', delay: 500, finding: {
        id: `f-${Date.now()}-1`, type: 'port', tool: 'nmap', severity: 'low', title: 'Open Port: 22 (SSH)', description: 'SSH service detected on default port. Ensure strong authentication.'
      }});
    }

    if (config.tools.shoscan) steps.push({ msg: '[*] Running: shoscan -> outputs/shodan.txt', delay: 1500 });

    if (config.tools.nuclei) {
      steps.push({ msg: '[*] Running: nuclei -> outputs/nuclei.txt', delay: 3000 });
      steps.push({ msg: '[!] Nuclei: Critical vulnerability detected: CVE-2024-XXXX (RCE)', delay: 500, finding: {
        id: `f-${Date.now()}-2`, type: 'critical', tool: 'nuclei', severity: 'critical', title: 'Remote Code Execution (CVE-2024-XXXX)', description: 'A critical RCE vulnerability was found in the target application framework.'
      }});
    }

    if (config.tools.sqlmap) {
      steps.push({ msg: '[*] Running: sqlmap -> outputs/sqlmap_basic.txt', delay: 2500 });
      steps.push({ msg: '[!] SQLMap: Potential blind SQL injection on parameter "id"', delay: 500, finding: {
        id: `f-${Date.now()}-3`, type: 'vulnerability', tool: 'sqlmap', severity: 'high', title: 'Blind SQL Injection', description: 'The parameter "id" appears to be vulnerable to boolean-based blind SQL injection.'
      }});
    }

    if (config.tools.commix) steps.push({ msg: '[*] Running: commix -> outputs/os_injection.txt', delay: 2200 });

    if (config.tools.xss) {
      steps.push({ msg: '[*] Running: dalfox -> outputs/xss/dalfox_results.txt', delay: 2000 });
      steps.push({ msg: '[!] Dalfox: Reflected XSS found in search query', delay: 500, finding: {
        id: `f-${Date.now()}-4`, type: 'vulnerability', tool: 'xss', severity: 'medium', title: 'Reflected XSS', description: 'Malicious scripts can be injected via the search parameter.'
      }});
    }

    if (config.tools.xsstrike) steps.push({ msg: '[*] Running: xsstrike -> outputs/xss/xsstrike.txt', delay: 1800 });

    if (config.tools.dirsearch) steps.push({ msg: '[*] Running: dirsearch -> outputs/dirs.txt', delay: 1500 });
    if (config.tools.ffuf) steps.push({ msg: '[*] Running: ffuf -> outputs/fuzz.txt', delay: 1800 });
    if (config.tools.gobuster) steps.push({ msg: '[*] Running: gobuster -> outputs/gobuster.txt', delay: 1600 });
    if (config.tools.feroxbuster) steps.push({ msg: '[*] Running: feroxbuster -> outputs/ferox.txt', delay: 1700 });
    if (config.tools.katana) steps.push({ msg: '[*] Running: katana -> outputs/crawl.txt', delay: 2000 });
    if (config.tools.hakrawler) steps.push({ msg: '[*] Running: hakrawler -> outputs/hakrawler.txt', delay: 1400 });
    if (config.tools.gospider) steps.push({ msg: '[*] Running: gospider -> outputs/gospider.txt', delay: 1900 });
    
    if (config.tools.secretfinder) {
      steps.push({ msg: '[*] Running: secretfinder -> outputs/secrets.txt', delay: 1200 });
      steps.push({ msg: '[!] SecretFinder: API Key found in main.js', delay: 400, finding: {
        id: `f-${Date.now()}-5`, type: 'vulnerability', tool: 'secretfinder', severity: 'high', title: 'Exposed API Key', description: 'A hardcoded API key was discovered in a client-side JavaScript file.'
      }});
    }

    if (config.tools.cloud_enum) {
      steps.push({ msg: '[*] Running: cloud_enum -> outputs/cloud_assets.txt', delay: 2500 });
      steps.push({ msg: '[!] CloudEnum: Found public S3 bucket: vanguard-assets-prod', delay: 600, finding: {
        id: `f-${Date.now()}-6`, type: 'vulnerability', tool: 'cloud_enum', severity: 'medium', title: 'Public S3 Bucket', description: 'A publicly accessible S3 bucket was discovered during cloud enumeration.'
      }});
    }

    if (config.tools.s3scanner) steps.push({ msg: '[*] Running: s3scanner -> outputs/s3_perms.txt', delay: 1500 });
    if (config.tools.git_dumper) steps.push({ msg: '[*] Running: git_dumper -> outputs/git_repo/', delay: 3000 });

    if (config.tools.trufflehog) steps.push({ msg: '[*] Running: trufflehog -> outputs/git_secrets.txt', delay: 2200 });
    if (config.tools.nikto) steps.push({ msg: '[*] Running: nikto -> outputs/nikto.txt', delay: 2500 });
    if (config.tools.ghuri) steps.push({ msg: '[*] Running: ghuri -> outputs/ghuri.txt', delay: 2000 });

    for (const step of steps) {
      await new Promise(r => setTimeout(r, step.delay));
      addLog(step.msg);
      if (step.finding) {
        setFindings(prev => [...prev, step.finding as Finding]);
      }
    }

    addLog('[*] DONE. Summary report generated.');
    setIsScanning(false);
    setActiveTab('dashboard');
  };

  const handleAiAnalysis = async () => {
    if (!currentScan || findings.length === 0) return;
    setIsAnalyzing(true);
    setActiveTab('analysis');
    const analysis = await analyzeFindings(findings, currentScan.target);
    setAiAnalysis(analysis);
    setIsAnalyzing(false);
  };

  const addSchedule = (data: Omit<ScheduledScan, 'id' | 'nextRun' | 'active'>) => {
    const nextRun = new Date();
    if (data.frequency === 'daily') nextRun.setDate(nextRun.getDate() + 1);
    else if (data.frequency === 'weekly') nextRun.setDate(nextRun.getDate() + 7);
    else nextRun.setMonth(nextRun.getMonth() + 1);

    const newSchedule: ScheduledScan = {
      ...data,
      id: `sched-${Date.now()}`,
      nextRun: nextRun.toISOString(),
      active: true,
      history: []
    };
    setSchedules(prev => [...prev, newSchedule]);
  };

  const deleteSchedule = (id: string) => {
    setSchedules(prev => prev.filter(s => s.id !== id));
  };

  const toggleSchedule = (id: string) => {
    setSchedules(prev => prev.map(s => s.id === id ? { ...s, active: !s.active } : s));
  };

  const runScheduleNow = async (id: string) => {
    const schedule = schedules.find(s => s.id === id);
    if (!schedule || isScanning) return;

    // We need to capture the findings from this specific run
    // For simulation, we'll just generate them here or rely on the fact that handleStartScan updates state
    // But to be safe for the history item, we'll calculate what WOULD be found
    await handleStartScan(schedule.config);

    const toolsRun = Object.entries(schedule.config.tools)
      .filter(([_, enabled]) => enabled)
      .map(([name]) => name);

    // Add to history after scan
    setSchedules(prev => prev.map(s => {
      if (s.id === id) {
        const mockFindingsCount = Math.floor(Math.random() * 5);
        const historyItem: ScanHistoryItem = {
          id: `h-${Date.now()}`,
          timestamp: new Date().toISOString(),
          status: 'success' as const,
          findingsCount: mockFindingsCount,
          toolsRun,
          summary: mockFindingsCount > 0 
            ? `Detected ${mockFindingsCount} potential issues across ${toolsRun.length} tools.`
            : `Clean scan. No vulnerabilities detected across ${toolsRun.length} tools.`
        };
        return {
          ...s,
          lastRun: historyItem.timestamp,
          history: [historyItem, ...(s.history || [])]
        };
      }
      return s;
    }));
  };

  const clearScheduleHistory = (id: string) => {
    setSchedules(prev => prev.map(s => s.id === id ? { ...s, history: [] } : s));
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="h-16 border-b border-recon-border bg-recon-card/80 backdrop-blur-md sticky top-0 z-50 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-recon-accent rounded-lg flex items-center justify-center shadow-lg shadow-recon-accent/20">
            <Shield size={18} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold tracking-tight text-sm uppercase">Vanguard Recon</h1>
            <p className="text-[10px] text-recon-muted font-mono leading-none">SEC_OPS_PIPELINE_V1.0</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          <NavButton 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')}
            icon={<LayoutDashboard size={16} />}
            label="Dashboard"
          />
          <NavButton 
            active={activeTab === 'terminal'} 
            onClick={() => setActiveTab('terminal')}
            icon={<TerminalIcon size={16} />}
            label="Console"
          />
          <NavButton 
            active={activeTab === 'schedules'} 
            onClick={() => setActiveTab('schedules')}
            icon={<Calendar size={16} />}
            label="Schedules"
          />
          <NavButton 
            active={activeTab === 'analysis'} 
            onClick={() => setActiveTab('analysis')}
            icon={<BrainCircuit size={16} />}
            label="AI Insights"
          />
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex flex-col items-end">
            <span className="text-[10px] font-bold text-recon-muted uppercase">System Status</span>
            <span className="text-[10px] text-recon-success flex items-center gap-1">
              <Zap size={8} fill="currentColor" />
              OPERATIONAL
            </span>
          </div>
          <button className="md:hidden text-recon-muted">
            <Menu size={24} />
          </button>
        </div>
      </header>

      <main className="flex-1 p-6 lg:p-8 max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar: Config */}
        <div className="lg:col-span-3 space-y-6">
          <ScannerConfig onStart={handleStartScan} isScanning={isScanning} />
          
          <div className="bg-recon-card border border-recon-border rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-[10px] font-bold text-recon-muted uppercase tracking-widest">Pipeline Health</h4>
              <Cpu size={14} className="text-recon-muted" />
            </div>
            <div className="space-y-3">
              <HealthBar label="CPU Load" value={isScanning ? 65 : 12} />
              <HealthBar label="Memory" value={isScanning ? 42 : 18} />
              <HealthBar label="Network" value={isScanning ? 88 : 2} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-9">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <Dashboard findings={findings} stats={stats} />
                
                {findings.length > 0 && !aiAnalysis && (
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={handleAiAnalysis}
                    className="mt-6 w-full py-4 border-2 border-dashed border-recon-accent/30 rounded-xl text-recon-accent font-bold uppercase tracking-widest hover:bg-recon-accent/5 transition-colors flex items-center justify-center gap-2"
                  >
                    <BrainCircuit size={18} />
                    Generate AI Security Analysis
                  </motion.button>
                )}
              </motion.div>
            )}

            {activeTab === 'terminal' && (
              <motion.div
                key="terminal"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="h-[600px]"
              >
                <Terminal logs={logs} isScanning={isScanning} />
              </motion.div>
            )}

            {activeTab === 'schedules' && (
              <motion.div
                key="schedules"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <ScheduleManager 
                  schedules={schedules} 
                  onAdd={addSchedule} 
                  onDelete={deleteSchedule} 
                  onToggle={toggleSchedule}
                  onRunNow={runScheduleNow}
                  onClearHistory={clearScheduleHistory}
                  isScanning={isScanning}
                />
              </motion.div>
            )}

            {activeTab === 'analysis' && (
              <motion.div
                key="analysis"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-recon-card border border-recon-border rounded-xl p-8 min-h-[500px]"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-recon-accent/10 rounded-full flex items-center justify-center text-recon-accent">
                      <BrainCircuit size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">AI Security Insights</h2>
                      <p className="text-xs text-recon-muted">Powered by Gemini Pro Analysis</p>
                    </div>
                  </div>
                  {isAnalyzing && (
                    <div className="flex items-center gap-2 text-recon-accent">
                      <div className="w-4 h-4 border-2 border-recon-accent/30 border-t-recon-accent rounded-full animate-spin" />
                      <span className="text-xs font-bold uppercase">Synthesizing...</span>
                    </div>
                  )}
                </div>

                <div className="prose prose-invert max-w-none">
                  {aiAnalysis ? (
                    <div className="markdown-body">
                      <Markdown>{aiAnalysis}</Markdown>
                    </div>
                  ) : isAnalyzing ? (
                    <div className="space-y-4">
                      <div className="h-4 bg-recon-border rounded w-3/4 animate-pulse" />
                      <div className="h-4 bg-recon-border rounded w-1/2 animate-pulse" />
                      <div className="h-4 bg-recon-border rounded w-5/6 animate-pulse" />
                      <div className="h-32 bg-recon-border rounded w-full animate-pulse" />
                    </div>
                  ) : (
                    <div className="text-center py-20 text-recon-muted italic">
                      No analysis generated yet. Run a scan and click "Generate AI Security Analysis".
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-recon-border bg-recon-card py-4 px-6 flex items-center justify-between text-[10px] text-recon-muted font-mono">
        <div className="flex items-center gap-4">
          <span>&copy; 2026 VANGUARD_RECON_SYSTEMS</span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-recon-success" />
            SECURE_ENCLAVE_ACTIVE
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span>LATENCY: 12ms</span>
          <span>UPTIME: 99.99%</span>
        </div>
      </footer>
    </div>
  );
}

const NavButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all",
      active 
        ? "bg-recon-accent/10 text-recon-accent" 
        : "text-recon-muted hover:text-zinc-100 hover:bg-white/5"
    )}
  >
    {icon}
    {label}
  </button>
);

const HealthBar = ({ label, value }: { label: string, value: number }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-[9px] font-bold uppercase text-recon-muted">
      <span>{label}</span>
      <span>{value}%</span>
    </div>
    <div className="h-1 bg-black rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        className={cn(
          "h-full rounded-full transition-colors",
          value > 80 ? "bg-recon-error" : value > 50 ? "bg-recon-warning" : "bg-recon-accent"
        )}
      />
    </div>
  </div>
);
