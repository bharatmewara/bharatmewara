# Watchman — Infrastructure & Smart Metering Monitoring Platform

Watchman is a centralized infrastructure monitoring, alerting, and automated recovery platform built personally for large-scale smart metering operations (HES, MDM, WFM, and AMISP deployments) at Genus Power Infrastructure Pvt Ltd.

> Note: Internal hostnames, server credentials, and project-specific endpoints are intentionally omitted from this public documentation.

## Scale & Architecture Snapshot

- **Infrastructure Coverage**: Aggregates metrics across 22 Grafana project clusters, 450+ server node exporters, 500+ scheduled `pg_cron` jobs, 370+ data sync gap streams, and 24+ TLS/SSL certificate endpoints
- **Backend Surface**: 39 Express API and dashboard endpoints, 11 specialized collector/remediation modules, and 9 scheduled cron loops
- **Persistence & State**: 8 SQLite (`better-sqlite3`) tables with 9 indexes for historical snapshots/reports + Redis (`ioredis`) for cooldown state, caching, and deduplication
- **UI & Live Streaming**: 9 operational dashboard views with Server-Sent Events (`/metrics/refresh-stream`) for real-time telemetry updates

## Key Capabilities

### 1. Grafana & Prometheus Telemetry Aggregation
- Concurrent project polling across Grafana datasource APIs and Prometheus queries (`grafana-metrics.js`)
- Tracks server CPU, RAM, disk utilization, down servers, hung servers, down services, and Node Exporter availability
- Monitors smart metering pipelines: meter communication rates, HES/MDM/WFM endpoint health, DAS gateway counts/status, file processing delays, and failed file counts

### 2. Database, Job & API Observability
- Monitors PostgreSQL replication lag, slow queries, active database connections, and partition ranges
- Detects stuck and failed `pg_cron` jobs (`report.js`), generating automated daily and weekly operational reports
- Probes authenticated AMISP REST APIs (with token caching/refresh) and TLS/SSL certificate validity (`nonAmispSsl.js`) across metering portals

### 3. Automated Recovery & Self-Healing Workflows
- **Service Auto-Restart (`serviceRestart.js`)**: Multi-port SSH remediation (`node-ssh`) for down services, guarded by a **24-hour Redis failure cooldown** (`ioredis`) to prevent restart loops
- **Node Exporter Recovery (`nodeExporterRestart.js`)**: Automated restart workflows for unresponsive Prometheus node exporters
- **Disk Hygiene (`logCleanup.js`)**: Automated `/var/log` cleanup triggered when disk utilization crosses alert thresholds

### 4. Sustained-Alert Correlation Engine
- `sustained-alert.js` evaluates 7 days of historical SQLite snapshots to isolate instances continuously exceeding **90% CPU, RAM, or disk utilization for 3+ hours**, reducing transient spike noise in operational email alerts

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Runtime & API | Node.js, Express 5, Server-Sent Events (SSE), `node-cron` |
| Observability | Grafana APIs, Prometheus PromQL, ICMP `ping`, TLS/SSL probes |
| Storage & Cache | SQLite (`better-sqlite3`), Redis (`ioredis`) |
| Remediation & Alerts | `node-ssh`, Nodemailer, Axios |
| Dashboards | 9 HTML/CSS/JS operational views (`/`, `/analysis`, `/diagnostic`, `/secondary`, `/gap-filling-trend`, `/spm`, `/hesmdmgap`, `/working-sites`) |

## Module Breakdown

```text
watchman/
├── server.js                      # Express server, 39 endpoints, SSE stream, 9 cron schedules
├── db.js                          # SQLite schema (8 tables, 9 indexes, rollback journal mode)
├── functions/
│   ├── grafana-metrics.js         # Multi-cluster Grafana/Prometheus collector & parser
│   ├── sustained-alert.js         # 7-day snapshot analyzer (>90% sustained 3h+ alerts)
│   ├── serviceRestart.js          # Multi-port SSH service recovery + Redis 24h cooldown
│   ├── nodeExporterRestart.js     # Automated node_exporter remediation
│   ├── logCleanup.js              # Threshold-triggered log cleanup automation
│   ├── hesMdmData.js              # HES/MDM sync gap aggregation & CSV exports
│   ├── workingSites.js            # WFM / HES / MDM endpoint availability probes
│   ├── nonAmispSsl.js             # TLS/SSL certificate expiry monitoring
│   ├── service-checker.js         # Service state evaluation
│   ├── spmDashboard.js            # Smart meter project metrics aggregation
│   └── report.js                  # Daily & weekly stuck-job reporting
└── pages/                         # 9 dedicated operational & diagnostic web dashboards
```
