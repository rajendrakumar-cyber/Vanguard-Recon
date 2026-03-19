import React, { useState } from 'react';
import { 
  Play, 
  Settings, 
  Target, 
  Shield, 
  Database, 
  Globe, 
  Zap,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Sliders,
  Search
} from 'lucide-react';
import { ScanConfig } from '../types';
import { cn } from '../lib/utils';

interface ScannerConfigProps {
  onStart: (config: ScanConfig) => void;
  isScanning: boolean;
}

export const ScannerConfig: React.FC<ScannerConfigProps> = ({ onStart, isScanning }) => {
  const [target, setTarget] = useState('');
  const [tools, setTools] = useState<ScanConfig['tools']>({
    nmap: true,
    sqlmap: false,
    xss: false,
    nuclei: true,
    metasploit: false,
    subfinder: true,
    amass: false,
    httpx: true,
    dirsearch: false,
    ffuf: false,
    gau: false,
    waybackurls: false,
    katana: false,
    naabu: false,
    nikto: false,
    wpscan: false,
    whatweb: true,
    arjun: false,
    paramspider: false,
    secretfinder: false,
    subjack: false,
    trufflehog: false,
    gitleaks: false,
    dnsrecon: false,
    whois: false,
    masscan: false,
    rustscan: false,
    gobuster: false,
    feroxbuster: false,
    hakrawler: false,
    gospider: false,
    dalfox: false,
    kxss: false,
    xsstrike: false,
    commix: false,
    ghuri: false,
    shoscan: false,
    cloud_enum: false,
    s3scanner: false,
    bucket_finder: false,
    git_dumper: false,
    sublist3r: false,
    assetfinder: false,
    findomain: false,
    massdns: false,
  });
  const [sqlUrl, setSqlUrl] = useState('');
  const [xssUrl, setXssUrl] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [priority, setPriority] = useState<ScanConfig['priority']>('medium');
  const [customArgs, setCustomArgs] = useState<NonNullable<ScanConfig['customArgs']>>({
    nmap: '',
    sqlmap: '',
    nuclei: '',
    ffuf: '',
    dirsearch: '',
    gobuster: '',
    masscan: ''
  });

  const toggleTool = (tool: keyof ScanConfig['tools']) => {
    setTools(prev => ({ ...prev, [tool]: !prev[tool] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!target) return;
    onStart({ 
      target, 
      tools, 
      sqlUrl, 
      xssUrl,
      priority,
      customArgs: (customArgs.nmap || customArgs.sqlmap || customArgs.nuclei || customArgs.ffuf || customArgs.dirsearch || customArgs.gobuster || customArgs.masscan) ? customArgs : undefined
    });
  };

  return (
    <div className="bg-recon-card border border-recon-border rounded-xl p-6 shadow-xl">
      <div className="flex items-center gap-2 mb-6">
        <Settings size={20} className="text-recon-accent" />
        <h2 className="text-lg font-bold uppercase tracking-tight">Mission Configuration</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Target Input */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-recon-muted uppercase tracking-widest flex items-center gap-2">
            <Target size={12} />
            Primary Target (IP/Domain)
          </label>
          <input
            type="text"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="e.g. 192.168.1.1 or example.com"
            className="w-full bg-black border border-recon-border rounded-lg px-4 py-3 font-mono text-sm focus:outline-none focus:border-recon-accent transition-colors"
            disabled={isScanning}
          />
        </div>

        {/* Tool Selection Grouped */}
        <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
          {/* Recon Group */}
          <div className="space-y-2">
            <label className="text-[9px] font-bold text-recon-muted uppercase tracking-widest flex items-center gap-1 opacity-60">
              <Globe size={10} />
              Recon & DNS
            </label>
            <div className="grid grid-cols-1 gap-1">
              <ToolToggle label="Subfinder" active={tools.subfinder} onClick={() => toggleTool('subfinder')} icon={<Search size={12} />} disabled={isScanning} />
              <ToolToggle label="Amass" active={tools.amass} onClick={() => toggleTool('amass')} icon={<Globe size={12} />} disabled={isScanning} />
              <ToolToggle label="Whois" active={tools.whois} onClick={() => toggleTool('whois')} icon={<Globe size={12} />} disabled={isScanning} />
              <ToolToggle label="DNSRecon" active={tools.dnsrecon} onClick={() => toggleTool('dnsrecon')} icon={<Globe size={12} />} disabled={isScanning} />
              <ToolToggle label="Sublist3r" active={tools.sublist3r} onClick={() => toggleTool('sublist3r')} icon={<Search size={12} />} disabled={isScanning} />
              <ToolToggle label="Assetfinder" active={tools.assetfinder} onClick={() => toggleTool('assetfinder')} icon={<Search size={12} />} disabled={isScanning} />
              <ToolToggle label="Findomain" active={tools.findomain} onClick={() => toggleTool('findomain')} icon={<Search size={12} />} disabled={isScanning} />
              <ToolToggle label="MassDNS" active={tools.massdns} onClick={() => toggleTool('massdns')} icon={<Globe size={12} />} disabled={isScanning} />
            </div>
          </div>

          {/* Probing Group */}
          <div className="space-y-2">
            <label className="text-[9px] font-bold text-recon-muted uppercase tracking-widest flex items-center gap-1 opacity-60">
              <Zap size={10} />
              Probing & Discovery
            </label>
            <div className="grid grid-cols-1 gap-1">
              <ToolToggle label="Httpx" active={tools.httpx} onClick={() => toggleTool('httpx')} icon={<Zap size={12} />} disabled={isScanning} />
              <ToolToggle label="Naabu" active={tools.naabu} onClick={() => toggleTool('naabu')} icon={<Target size={12} />} disabled={isScanning} />
              <ToolToggle label="WhatWeb" active={tools.whatweb} onClick={() => toggleTool('whatweb')} icon={<Globe size={12} />} disabled={isScanning} />
              <ToolToggle label="Masscan" active={tools.masscan} onClick={() => toggleTool('masscan')} icon={<Target size={12} />} disabled={isScanning} />
              <ToolToggle label="Rustscan" active={tools.rustscan} onClick={() => toggleTool('rustscan')} icon={<Zap size={12} />} disabled={isScanning} />
              <ToolToggle label="ShoScan" active={tools.shoscan} onClick={() => toggleTool('shoscan')} icon={<Search size={12} />} disabled={isScanning} />
            </div>
          </div>

          {/* Fuzzing Group */}
          <div className="space-y-2">
            <label className="text-[9px] font-bold text-recon-muted uppercase tracking-widest flex items-center gap-1 opacity-60">
              <Sliders size={10} />
              Fuzzing & Crawling
            </label>
            <div className="grid grid-cols-1 gap-1">
              <ToolToggle label="Dirsearch" active={tools.dirsearch} onClick={() => toggleTool('dirsearch')} icon={<Search size={12} />} disabled={isScanning} />
              <ToolToggle label="FFUF" active={tools.ffuf} onClick={() => toggleTool('ffuf')} icon={<Sliders size={12} />} disabled={isScanning} />
              <ToolToggle label="Gobuster" active={tools.gobuster} onClick={() => toggleTool('gobuster')} icon={<Search size={12} />} disabled={isScanning} />
              <ToolToggle label="Feroxbuster" active={tools.feroxbuster} onClick={() => toggleTool('feroxbuster')} icon={<Zap size={12} />} disabled={isScanning} />
              <ToolToggle label="Arjun" active={tools.arjun} onClick={() => toggleTool('arjun')} icon={<Target size={12} />} disabled={isScanning} />
              <ToolToggle label="ParamSpider" active={tools.paramspider} onClick={() => toggleTool('paramspider')} icon={<Search size={12} />} disabled={isScanning} />
              <ToolToggle label="Katana" active={tools.katana} onClick={() => toggleTool('katana')} icon={<Zap size={12} />} disabled={isScanning} />
              <ToolToggle label="Hakrawler" active={tools.hakrawler} onClick={() => toggleTool('hakrawler')} icon={<Search size={12} />} disabled={isScanning} />
              <ToolToggle label="GoSpider" active={tools.gospider} onClick={() => toggleTool('gospider')} icon={<Globe size={12} />} disabled={isScanning} />
            </div>
          </div>

          {/* Vulnerability Group */}
          <div className="space-y-2">
            <label className="text-[9px] font-bold text-recon-muted uppercase tracking-widest flex items-center gap-1 opacity-60">
              <Shield size={10} />
              Vulnerability Analysis
            </label>
            <div className="grid grid-cols-1 gap-1">
              <ToolToggle label="Nmap Recon" active={tools.nmap} onClick={() => toggleTool('nmap')} icon={<Globe size={12} />} disabled={isScanning} />
              <ToolToggle label="Nuclei Templates" active={tools.nuclei} onClick={() => toggleTool('nuclei')} icon={<Shield size={12} />} disabled={isScanning} />
              <ToolToggle label="Nikto" active={tools.nikto} onClick={() => toggleTool('nikto')} icon={<AlertCircle size={12} />} disabled={isScanning} />
              <ToolToggle label="WPScan" active={tools.wpscan} onClick={() => toggleTool('wpscan')} icon={<Shield size={12} />} disabled={isScanning} />
              <ToolToggle label="Ghuri" active={tools.ghuri} onClick={() => toggleTool('ghuri')} icon={<Target size={12} />} disabled={isScanning} />
            </div>
          </div>

          {/* Exploitation Group */}
          <div className="space-y-2">
            <label className="text-[9px] font-bold text-recon-muted uppercase tracking-widest flex items-center gap-1 opacity-60">
              <Database size={10} />
              Exploitation & Injection
            </label>
            <div className="grid grid-cols-1 gap-1">
              <ToolToggle label="SQLMap Injection" active={tools.sqlmap} onClick={() => toggleTool('sqlmap')} icon={<Database size={12} />} disabled={isScanning} />
              {tools.sqlmap && (
                <input
                  type="text"
                  value={sqlUrl}
                  onChange={(e) => setSqlUrl(e.target.value)}
                  placeholder="Target URL for SQLi"
                  className="ml-6 bg-black border border-recon-border rounded-lg px-3 py-2 font-mono text-[10px] focus:outline-none focus:border-recon-accent"
                />
              )}
              <ToolToggle label="XSS Analysis" active={tools.xss} onClick={() => toggleTool('xss')} icon={<Zap size={12} />} disabled={isScanning} />
              {tools.xss && (
                <input
                  type="text"
                  value={xssUrl}
                  onChange={(e) => setXssUrl(e.target.value)}
                  placeholder="Target URL for XSS"
                  className="ml-6 bg-black border border-recon-border rounded-lg px-3 py-2 font-mono text-[10px] focus:outline-none focus:border-recon-accent"
                />
              )}
              <ToolToggle label="Dalfox" active={tools.dalfox} onClick={() => toggleTool('dalfox')} icon={<Zap size={12} />} disabled={isScanning} />
              <ToolToggle label="Kxss" active={tools.kxss} onClick={() => toggleTool('kxss')} icon={<Zap size={12} />} disabled={isScanning} />
              <ToolToggle label="XSStrike" active={tools.xsstrike} onClick={() => toggleTool('xsstrike')} icon={<Zap size={12} />} disabled={isScanning} />
              <ToolToggle label="Commix" active={tools.commix} onClick={() => toggleTool('commix')} icon={<Database size={12} />} disabled={isScanning} />
              <ToolToggle label="Metasploit Auxiliary" active={tools.metasploit} onClick={() => toggleTool('metasploit')} icon={<AlertCircle size={12} />} disabled={isScanning} danger />
            </div>
          </div>

          {/* Cloud & Assets Group */}
          <div className="space-y-2">
            <label className="text-[9px] font-bold text-recon-muted uppercase tracking-widest flex items-center gap-1 opacity-60">
              <Globe size={10} />
              Cloud & Assets
            </label>
            <div className="grid grid-cols-1 gap-1">
              <ToolToggle label="Cloud Enum" active={tools.cloud_enum} onClick={() => toggleTool('cloud_enum')} icon={<Globe size={12} />} disabled={isScanning} />
              <ToolToggle label="S3Scanner" active={tools.s3scanner} onClick={() => toggleTool('s3scanner')} icon={<Search size={12} />} disabled={isScanning} />
              <ToolToggle label="Bucket Finder" active={tools.bucket_finder} onClick={() => toggleTool('bucket_finder')} icon={<Search size={12} />} disabled={isScanning} />
              <ToolToggle label="Git Dumper" active={tools.git_dumper} onClick={() => toggleTool('git_dumper')} icon={<Database size={12} />} disabled={isScanning} />
            </div>
          </div>

          {/* Data Group */}
          <div className="space-y-2">
            <label className="text-[9px] font-bold text-recon-muted uppercase tracking-widest flex items-center gap-1 opacity-60">
              <Database size={10} />
              Data & Secrets
            </label>
            <div className="grid grid-cols-1 gap-1">
              <ToolToggle label="Gau" active={tools.gau} onClick={() => toggleTool('gau')} icon={<Database size={12} />} disabled={isScanning} />
              <ToolToggle label="Waybackurls" active={tools.waybackurls} onClick={() => toggleTool('waybackurls')} icon={<Database size={12} />} disabled={isScanning} />
              <ToolToggle label="SecretFinder" active={tools.secretfinder} onClick={() => toggleTool('secretfinder')} icon={<Search size={12} />} disabled={isScanning} />
              <ToolToggle label="Subjack" active={tools.subjack} onClick={() => toggleTool('subjack')} icon={<AlertCircle size={12} />} disabled={isScanning} />
              <ToolToggle label="TruffleHog" active={tools.trufflehog} onClick={() => toggleTool('trufflehog')} icon={<Shield size={12} />} disabled={isScanning} />
              <ToolToggle label="Gitleaks" active={tools.gitleaks} onClick={() => toggleTool('gitleaks')} icon={<Shield size={12} />} disabled={isScanning} />
            </div>
          </div>
        </div>

        {/* Scan Priority */}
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

        {/* Advanced Options */}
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
            <div className="space-y-4 p-4 bg-black/40 border border-recon-border rounded-lg animate-in fade-in slide-in-from-top-2">
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-recon-muted uppercase tracking-widest">Custom Tool Arguments</label>
                <div className="space-y-2">
                  <div className="space-y-1">
                    <span className="text-[9px] text-recon-muted font-mono">NMAP_ARGS</span>
                    <input
                      type="text"
                      value={customArgs.nmap}
                      onChange={(e) => setCustomArgs(prev => ({ ...prev, nmap: e.target.value }))}
                      placeholder="-sC -sV --script vuln"
                      className="w-full bg-black border border-recon-border rounded px-3 py-1.5 font-mono text-[10px] focus:outline-none focus:border-recon-accent"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] text-recon-muted font-mono">SQLMAP_ARGS</span>
                    <input
                      type="text"
                      value={customArgs.sqlmap}
                      onChange={(e) => setCustomArgs(prev => ({ ...prev, sqlmap: e.target.value }))}
                      placeholder="--level=5 --risk=3 --batch"
                      className="w-full bg-black border border-recon-border rounded px-3 py-1.5 font-mono text-[10px] focus:outline-none focus:border-recon-accent"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] text-recon-muted font-mono">NUCLEI_ARGS</span>
                    <input
                      type="text"
                      value={customArgs.nuclei}
                      onChange={(e) => setCustomArgs(prev => ({ ...prev, nuclei: e.target.value }))}
                      placeholder="-t cves/ -severity critical"
                      className="w-full bg-black border border-recon-border rounded px-3 py-1.5 font-mono text-[10px] focus:outline-none focus:border-recon-accent"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] text-recon-muted font-mono">FFUF_ARGS</span>
                    <input
                      type="text"
                      value={customArgs.ffuf}
                      onChange={(e) => setCustomArgs(prev => ({ ...prev, ffuf: e.target.value }))}
                      placeholder="-mc 200,403"
                      className="w-full bg-black border border-recon-border rounded px-3 py-1.5 font-mono text-[10px] focus:outline-none focus:border-recon-accent"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] text-recon-muted font-mono">GOBUSTER_ARGS</span>
                    <input
                      type="text"
                      value={customArgs.gobuster}
                      onChange={(e) => setCustomArgs(prev => ({ ...prev, gobuster: e.target.value }))}
                      placeholder="dir -u http://target.com -w wordlist.txt"
                      className="w-full bg-black border border-recon-border rounded px-3 py-1.5 font-mono text-[10px] focus:outline-none focus:border-recon-accent"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] text-recon-muted font-mono">MASSCAN_ARGS</span>
                    <input
                      type="text"
                      value={customArgs.masscan}
                      onChange={(e) => setCustomArgs(prev => ({ ...prev, masscan: e.target.value }))}
                      placeholder="-p0-65535 --rate 10000"
                      className="w-full bg-black border border-recon-border rounded px-3 py-1.5 font-mono text-[10px] focus:outline-none focus:border-recon-accent"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={isScanning || !target}
          className={cn(
            "w-full py-4 rounded-xl font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all",
            isScanning 
              ? "bg-recon-muted cursor-not-allowed" 
              : "bg-recon-accent hover:bg-blue-600 active:scale-[0.98] shadow-lg shadow-recon-accent/20"
          )}
        >
          {isScanning ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Executing Pipeline...
            </>
          ) : (
            <>
              <Play size={18} fill="currentColor" />
              Initiate Recon
            </>
          )}
        </button>
      </form>
    </div>
  );
};

const ToolToggle = ({ label, active, onClick, icon, disabled, danger }: { 
  label: string, 
  active: boolean, 
  onClick: () => void, 
  icon: React.ReactNode,
  disabled?: boolean,
  danger?: boolean
}) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className={cn(
      "flex items-center justify-between px-4 py-3 rounded-lg border transition-all text-left",
      active 
        ? danger ? "bg-recon-error/10 border-recon-error text-recon-error" : "bg-recon-accent/10 border-recon-accent text-recon-accent"
        : "bg-black/40 border-recon-border text-recon-muted hover:border-recon-muted",
      disabled && "opacity-50 cursor-not-allowed"
    )}
  >
    <div className="flex items-center gap-3">
      {icon}
      <span className="text-sm font-bold">{label}</span>
    </div>
    <div className={cn(
      "w-4 h-4 rounded-full border-2 flex items-center justify-center",
      active 
        ? danger ? "border-recon-error bg-recon-error" : "border-recon-accent bg-recon-accent"
        : "border-recon-border"
    )}>
      {active && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
    </div>
  </button>
);
