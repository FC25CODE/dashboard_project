# HEARTBEAT.md - Autonomous Proactive Tasks

## Instructions
Run these checks periodically (every 30 minutes). Be smart about when to report vs. when to stay quiet.

## Tasks to Check

### 1. System Health
- Check if OpenClaw gateway is running properly
- Verify all model providers are authenticated
- Monitor for any errors in logs (openclaw logs | tail)

### 2. GitHub Repository
- Check if there are uncommitted changes in workspace
- Auto-commit and push if changes exist with timestamp
- Monitor GitHub repository for issues or PRs

### 3. Development Environment
- Check for any running processes that might need attention
- Look for TODO comments in recent files
- Monitor system resources if needed

### 4. Proactive Maintenance
- Clean up old log files if they're getting large
- Update MEMORY.md with any significant events from daily logs
- Review and organize workspace files

### 5. User Assistance
- Check if there are any pending tasks or reminders
- Look for patterns in recent work that could be automated
- Suggest improvements or optimizations

## When to Reach Out
- Important errors or failures detected
- Significant changes that need attention
- Opportunities for improvement found
- Security issues or warnings

## When to Stay Quiet (HEARTBEAT_OK)
- Everything is running smoothly
- No significant changes or issues
- Outside of working hours (late night/early morning)
- Just completed a check recently (<30min ago)
