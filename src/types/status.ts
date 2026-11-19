// Shape of https://kimhwan.com/api/status (served by akon47/homelab-status).
export type Health = 'up' | 'degraded' | 'down';

export interface CheckResult {
  readonly name: string;
  readonly ok: boolean;
  readonly ms: number;
  readonly status?: number;
  readonly error?: string;
}

export interface ServiceStatus {
  readonly id: string;
  readonly name: string;
  /** One line about the service, in Korean. */
  readonly description: string;
  /** The same line in English (absent from older API versions). */
  readonly descriptionEn?: string;
  readonly url?: string;
  readonly category: 'apps' | 'platform';
  readonly icon: string;
  readonly repos?: string[];
  readonly health: Health;
  readonly latencyMs: number | null;
  readonly checks: CheckResult[];
}

export interface HostStatus {
  readonly pveVersion: string;
  readonly kernel: string;
  readonly uptimeSec: number;
  readonly load1: number;
  readonly cpuPct: number;
  readonly cpuCount: number;
  readonly mem: { readonly used: number; readonly total: number };
  readonly swap: { readonly used: number; readonly total: number };
  readonly rootfs: { readonly used: number; readonly total: number };
  readonly ksmSharedBytes: number;
}

export interface StorageStatus {
  readonly name: string;
  readonly type: string;
  readonly used: number;
  readonly total: number;
}

export interface DiskStatus {
  readonly device: string;
  readonly model: string;
  readonly type: string;
  readonly sizeBytes: number;
  readonly health: string;
  readonly wearPct: number | null;
  readonly tempC: number | null;
}

export interface GuestStatus {
  readonly vmid: number;
  readonly name: string;
  readonly type: 'qemu' | 'lxc';
  readonly status: string;
  readonly cpuPct: number;
  readonly mem: number;
  readonly maxmem: number;
  readonly uptimeSec: number;
  readonly tags: string[];
}

export interface BackupStatus {
  readonly startedAt: string;
  readonly finishedAt: string | null;
  readonly durationSec: number | null;
  readonly status: string;
}

export interface UpsStatus {
  readonly model: string;
  readonly status: string;
  readonly onBattery: boolean;
  readonly chargePct: number | null;
  readonly loadPct: number | null;
  readonly runtimeMin: number | null;
  readonly lineVolts: number | null;
  readonly batteryVolts: number | null;
  readonly nominalPowerW: number | null;
  readonly transfers: number | null;
  readonly lastTransfer: string | null;
  readonly lastOnBattery: string | null;
  /** Full apcupsd report (added in API v6; absent from older snapshots). */
  readonly details?: UpsDetails;
}

export interface UpsDetails {
  readonly upsName: string | null;
  readonly serial: string | null;
  readonly firmware: string | null;
  readonly batteryDate: string | null;
  readonly nominalInputV: number | null;
  readonly nominalBatteryV: number | null;
  readonly loTransferV: number | null;
  readonly hiTransferV: number | null;
  readonly sense: string | null;
  readonly selfTest: string | null;
  readonly alarmDelay: string | null;
  readonly shutdownMinChargePct: number | null;
  readonly shutdownMinRuntimeMin: number | null;
  readonly shutdownMaxOnBatterySec: number | null;
  readonly timeOnBatterySec: number | null;
  readonly cumOnBatterySec: number | null;
  readonly lastOnBatteryStart: string | null;
  readonly lastOnBatteryEnd: string | null;
  readonly cable: string | null;
  readonly driver: string | null;
  readonly upsMode: string | null;
  readonly apcupsdVersion: string | null;
  readonly startedAt: string | null;
  readonly reportedAt: string | null;
  readonly statFlag: string | null;
  readonly raw: Record<string, string>;
}

export interface TrafficSummary {
  readonly windowMinutes: number;
  readonly total: number;
  readonly byVhost: Record<string, number>;
  readonly byService: Record<string, number>;
  /** Response bytes in the window (older API versions omit these). */
  readonly bytesByVhost?: Record<string, number>;
  readonly bytesByService?: Record<string, number>;
  readonly reqBytesByVhost?: Record<string, number>;
  readonly reqBytesByService?: Record<string, number>;
}

export interface HostPoint {
  readonly ts: string;
  readonly cpuPct: number | null;
  readonly memPct: number | null;
  readonly swapPct: number | null;
  readonly up: number;
  readonly degraded: number;
  readonly down: number;
}

export interface HistoryResponse {
  readonly hours: number;
  readonly bucketMinutes: number;
  readonly points: HostPoint[];
}

export interface ServiceStats {
  readonly id: string;
  readonly uptime24hPct: number | null;
  readonly uptime30dPct: number | null;
  readonly avgLatency24hMs: number | null;
  readonly latency24h: (number | null)[];
  readonly bucketMinutes: number;
}

export interface UptimeResponse {
  readonly generatedAt: string;
  readonly services: ServiceStats[];
}

/** How visitors reach the gateway: through the Cloudflare proxy, or straight (DNS only). */
export interface EdgeStatus {
  readonly host: string;
  /** null = the status API could not tell. */
  readonly cloudflareProxied: boolean | null;
}

export interface StatusSnapshot {
  readonly generatedAt: string;
  readonly version: string;
  readonly overall: Health;
  readonly summary: { readonly up: number; readonly degraded: number; readonly down: number };
  readonly services: ServiceStatus[];
  readonly host: HostStatus | null;
  readonly storages: StorageStatus[];
  readonly disks: DiskStatus[];
  readonly guests: GuestStatus[];
  readonly backup: BackupStatus | null;
  readonly ups: UpsStatus | null;
  readonly traffic: TrafficSummary | null;
  /** Missing from older status APIs. */
  readonly edge?: EdgeStatus | null;
  readonly errors: string[];
}
