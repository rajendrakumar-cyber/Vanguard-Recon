export interface ScanResult {
  id: string;
  target: string;
  timestamp: string;
  status: 'completed' | 'running' | 'failed';
  findings: Finding[];
  rawOutput: string;
}

export interface Finding {
  id: string;
  type: 'port' | 'vulnerability' | 'info' | 'critical';
  tool: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  evidence?: string;
}

export interface ScheduledScan {
  id: string;
  config: ScanConfig;
  frequency: 'daily' | 'weekly' | 'monthly';
  nextRun: string;
  lastRun?: string;
  active: boolean;
  history?: ScanHistoryItem[];
  description?: string;
  notes?: string;
}

export interface ScanHistoryItem {
  id: string;
  timestamp: string;
  status: 'success' | 'failed';
  findingsCount: number;
  toolsRun: string[];
  summary?: string;
}

export interface ScanConfig {
  target: string;
  tools: {
    nmap: boolean;
    sqlmap: boolean;
    xss: boolean;
    nuclei: boolean;
    metasploit: boolean;
    subfinder: boolean;
    amass: boolean;
    httpx: boolean;
    dirsearch: boolean;
    ffuf: boolean;
    gau: boolean;
    waybackurls: boolean;
    katana: boolean;
    naabu: boolean;
    nikto: boolean;
    wpscan: boolean;
    whatweb: boolean;
    arjun: boolean;
    paramspider: boolean;
    secretfinder: boolean;
    subjack: boolean;
    trufflehog: boolean;
    gitleaks: boolean;
    dnsrecon: boolean;
    whois: boolean;
    masscan: boolean;
    rustscan: boolean;
    gobuster: boolean;
    feroxbuster: boolean;
    hakrawler: boolean;
    gospider: boolean;
    dalfox: boolean;
    kxss: boolean;
    xsstrike: boolean;
    commix: boolean;
    ghuri: boolean;
    shoscan: boolean;
    cloud_enum: boolean;
    s3scanner: boolean;
    bucket_finder: boolean;
    git_dumper: boolean;
    sublist3r: boolean;
    assetfinder: boolean;
    findomain: boolean;
    massdns: boolean;
  };
  sqlUrl?: string;
  xssUrl?: string;
  wordlist?: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  customArgs?: {
    nmap?: string;
    sqlmap?: string;
    nuclei?: string;
    ffuf?: string;
    dirsearch?: string;
    gobuster?: string;
    masscan?: string;
  };
}
