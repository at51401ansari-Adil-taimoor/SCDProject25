# NodeVault – Secure Password Vault  
**SCD Final Project – Fall 2025**
**Student:** Adil Taimoor 
**Status:** 100% Complete – All Parts 1–7 Finished 

A full-stack CLI password vault application demonstrating real-world DevOps practices from environment conflicts to modern container orchestration.

## Assignment Overview (All 7 Parts Completed

| Part | Task | Status | Marks |
|------|------|--------|-------|
| 1–2  | Environment inconsistency + solved with Docker | Completed | Done |
| 3    | Added Search, Sort, Export, Auto-Backup, Statistics, MongoDB + .env | Completed | Done |
| 4    | Dockerfile + Docker Hub image published | Completed | Done |
| 5    | Manual Docker deployment (private network + persistence) | Completed | 15/15 |
| 6    | Docker Compose on server (pre-built images) | Completed | 15/15 |
| 7    | Local repo with build-from-source docker-compose.yml | Completed | 10/10 |


## Features Implemented (Part 3)
- Search records (by name or ID, case-insensitive)
- Sort records (by Name/Date, Asc/Desc) 
- Export all data → `export.txt` 
- Automatic backup on every add/delete → `/backups/backup_YYYY-MM-DD_HH-mm-ss.json` 
- View vault statistics (total, longest name, dates, etc.) 
- Full MongoDB persistence 
- Secure configuration via `.env` file
