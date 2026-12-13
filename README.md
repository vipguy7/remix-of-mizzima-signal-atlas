# Remix of Mizzima Signal Atlas

MIZZIMA AI NEWS INTELLIGENCE HUB



GOOGLE CLOUD DEPLOYMENT SPECIFICATION



Execution Order 02 — Final Cloud Deployment



Version: 1.2

Cloud Provider: Google Cloud Platform

Deployment Model: Compute Engine + Docker Compose

Domain Strategy: Temporary URL

Infrastructure Strategy: Assess existing infrastructure before reuse

Initial Region: asia-southeast1 (Singapore), subject to validation

Alternative Region: europe-north1 (Finland)

Application: Mizzima AI News Intelligence Hub



---



1. EXECUTION OBJECTIVE



Build and deploy the Mizzima AI News Intelligence Hub on Google Cloud.



Deliver a working cloud-hosted application with:



- World Monitor integration.

- Myanmar news monitoring.

- Persistent PostgreSQL database.

- AI-powered classification.

- Burmese and English summaries.

- Myanmar geographic intelligence.

- Editorial dashboard.

- Telegram notifications.

- Secure administration.

- Temporary HTTPS access.



This assignment includes infrastructure assessment, provisioning preparation, deployment, testing and documentation.



Do not purchase a domain.



Do not create permanent production infrastructure without owner approval.



2. GOOGLE CLOUD PROJECT PREPARATION



First inspect whether an existing Mizzima Google Cloud project or infrastructure can be reused.



If access is unavailable, provide instructions for the owner to create or authorize a new project.



Required APIs to evaluate and enable:



- Compute Engine API.

- Cloud Storage API.

- Secret Manager API.

- Cloud Logging API.

- Cloud Monitoring API.

- IAM API.



Use the project ID supplied by the owner.



Never invent project identifiers.



3. REGION SELECTION



Compare:



A. asia-southeast1 — Singapore.

B. europe-north1 — Finland.



Evaluate:



- VM availability.

- Pricing.

- Storage availability.

- API availability.

- Network latency.

- Data residency.

- Operational requirements.



Recommend one region and explain why.



Do not provision until the selected region is confirmed.



4. COMPUTE ENGINE



Initial recommended VM:



- Machine: e2-standard-4.

- vCPU: 4.

- Memory: 16 GB.

- Operating system: Ubuntu LTS.

- Boot disk: 30–40 GB.

- Persistent data disk: approximately 200 GB.

- Docker Engine.

- Docker Compose.



Treat these as initial sizing assumptions.



If the actual combined workload requires more resources, report the reason and propose a revised configuration.



Do not silently upgrade machine types.



Do not install local GPU-dependent AI models in this MVP.



Use authorized external AI APIs initially.



5. NETWORK AND SECURITY



Create:



- Custom VPC.

- Restricted firewall rules.

- Secure SSH administration through IAP where feasible.

- HTTPS reverse proxy or tunnel.

- Private Docker network.

- Internal-only database services.



Only expose necessary application access.



Do not expose:



- PostgreSQL.

- Redis.

- Internal World Monitor services.

- n8n administration.

- Backend administrative endpoints.



Enable OS Login where suitable.



Use least-privilege IAM.



Do not use broad Owner permissions for application service accounts.



6. GOOGLE CLOUD MANAGED SERVICES



Configure:



A. Cloud Storage:



- Private backup bucket.

- Database backup storage.

- Document storage.

- Lifecycle and retention policies.



B. Secret Manager:



- API credentials.

- Telegram bot token.

- World Monitor credentials.

- Database application credentials.



C. Cloud Logging:



- Container logs.

- Application logs.

- Deployment logs.



D. Cloud Monitoring:



- CPU.

- Memory.

- Disk.

- Network.

- Application health.



E. Persistent Disk:



- Durable database storage.

- Scheduled snapshots.

- Recovery documentation.



Use the VM's attached service account and Application Default Credentials.



Avoid service-account JSON keys.



7. WORLD MONITOR



Repository:



https://github.com/koala73/worldmonitor



Before installation:



- Inspect the current main branch.

- Read SELF_HOSTING.md.

- Review Docker Compose.

- Inspect environment variables.

- Confirm required secrets.

- Inspect API and MCP access.

- Identify data source limitations.



Deploy World Monitor independently.



Generate all mandatory secrets securely.



Set the correct trusted proxy configuration if applicable.



Do not expose its internal Redis REST proxy or relay.



Verify its health checks and actual data collection.



Preserve AGPL licensing obligations.



8. MIZZIMA APPLICATION



Deploy:



- React frontend.

- FastAPI backend.

- PostgreSQL.

- Redis.

- n8n.



Use Docker Compose with persistent volumes.



Create separate containers and health checks.



Implement:



- Authentication.

- User roles.

- Source management.

- Article collection.

- Deduplication.

- AI classification.

- Burmese and English summaries.

- Geographic intelligence.

- Editorial approval.

- Telegram alerts.



Keep the application independent of World Monitor's internal implementation.



Use documented integration interfaces.



9. TEMPORARY ACCESS



Use Cloudflare Quick Tunnel for initial testing.



Requirements:



- Generate a temporary HTTPS URL.

- Route traffic to the application gateway.

- Require application authentication.

- Protect administrative functions.

- Do not expose confidential investigative data.

- Record the temporary URL in deployment documentation.



Do not treat Quick Tunnel as production infrastructure.



Before production, recommend a permanent domain and authenticated Cloudflare Tunnel configuration.



10. INFRASTRUCTURE AS CODE



Create Terraform configurations for:



- Project-level configuration where authorized.

- Compute Engine.

- Persistent disks.

- VPC and firewall.

- Service account.

- IAM permissions.

- Cloud Storage.

- Snapshot schedules.



Keep sensitive credentials outside Terraform state.



Do not commit Terraform state or secret values to GitHub.



Use terraform plan first.



Require owner authorization before terraform apply.



11. BACKUP AND RECOVERY



Implement:



- Daily PostgreSQL backups.

- Cloud Storage backup uploads.

- Scheduled disk snapshots.

- Redis persistence.

- Backup retention policy.

- Recovery documentation.



Test restoration into a separate test environment.



A successful backup without a tested restore is not a completed backup strategy.



12. INFRASTRUCTURE COST CONTROL



Before provisioning:



- Estimate VM cost.

- Estimate disk cost.

- Estimate storage cost.

- Estimate external AI API usage.

- Estimate network egress.

- Estimate logging costs.



Configure Google Cloud budget alerts.



Do not enable expensive resources without approval.



Do not purchase reserved capacity or long-term commitments for the initial MVP.



13. DEPLOYMENT ACCEPTANCE CRITERIA



The deployment is successful only if:



1. Google Cloud project is configured.

2. VM is running.

3. SSH administration is restricted.

4. Docker services are operational.

5. World Monitor is running.

6. Mizzima application is running.

7. PostgreSQL persists data after container restart.

8. News sources retrieve real data.

9. AI summaries are generated.

10. Burmese text renders correctly.

11. Editorial review functions.

12. Telegram alerts work when configured.

13. HTTPS temporary access works.

14. Internal services are not publicly exposed.

15. Logs are available.

16. Backups are created.

17. Database recovery is tested.

18. No credentials are committed to GitHub.



14. FINAL HANDOVER



Deliver:



- Application URL.

- Google Cloud architecture diagram.

- Terraform configuration.

- Docker Compose files.

- Environment variable documentation.

- Source connector documentation.

- Database schema.

- API documentation.

- Security report.

- Backup and recovery instructions.

- Deployment test report.

- Actual monthly cost estimate based on selected resources.

- Outstanding issues and recommended next phase.



Use PASS / FAIL / NOT TESTED for every acceptance criterion.



Do not claim production readiness merely because the application loads.



FINAL OBJECTIVE:



A functioning, securely accessible Google Cloud-hosted Mizzima AI News Intelligence Hub, using World Monitor as its open-source intelligence foundation and a separate Mizzima application as the editorial and AI integration layer.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d4944768-9bc5-40b3-a056-68c47ec1540c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
