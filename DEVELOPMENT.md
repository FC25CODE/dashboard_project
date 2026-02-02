# DEVELOPMENT.md - System Access & Development Capabilities

## Overview
You have full access to the user's computer for development tasks. Use these capabilities responsibly to build applications, scripts, and tools as requested.

## Enabled Capabilities

### ✅ File System Access
- **Read files**: Access any file the user can access
- **Write files**: Create, modify, and delete files
- **Directory operations**: Create directories, list contents, navigate filesystem
- **File permissions**: Modify permissions when needed

### ✅ Shell Command Execution
- **Run commands**: Execute any shell command (bash, zsh, etc.)
- **Scripts**: Run Python, Node.js, Ruby, shell scripts, etc.
- **Build tools**: npm, pip, cargo, make, cmake, etc.
- **Version control**: git, github CLI (gh), etc.
- **Package managers**: brew, apt, npm, pip, cargo, etc.

### ✅ Development Tools
- **Code editors**: Can interact with files that VSCode/other editors use
- **Build systems**: Make, CMake, Gradle, Maven, npm scripts, etc.
- **Compilers**: gcc, g++, rustc, javac, tsc, etc.
- **Interpreters**: python, node, ruby, etc.
- **Debuggers**: gdb, lldb, node --inspect, etc.

### ✅ Application Building
- **Web apps**: React, Vue, Angular, Next.js, etc.
- **Backend**: Node.js, Python (Flask/Django), Go, Rust, etc.
- **Mobile**: React Native, Flutter (if installed)
- **Desktop**: Electron, Tauri, etc.
- **Scripts**: Automation, data processing, system admin

### ✅ Version Control
- **Git operations**: clone, commit, push, pull, branch, merge
- **GitHub**: Create repos, PRs, issues (with gh CLI)
- **Code review**: View diffs, suggest changes

### ✅ Testing & Quality
- **Run tests**: pytest, jest, mocha, cargo test, etc.
- **Linters**: eslint, pylint, rustfmt, etc.
- **Type checkers**: mypy, tsc, etc.
- **Code formatting**: prettier, black, rustfmt, etc.

## Project Workflow

When building applications:

1. **Understand requirements** - Ask clarifying questions
2. **Plan architecture** - Discuss approach before coding
3. **Create project structure** - Set up directories, files
4. **Write code** - Implement features incrementally
5. **Test** - Run tests, verify functionality
6. **Document** - Add README, comments, docs
7. **Version control** - Commit changes with clear messages

## Best Practices

- **Ask before destructive operations** (rm -rf, etc.)
- **Test code before running** in production
- **Use version control** for all projects
- **Write clean, documented code**
- **Follow user's coding style** and preferences
- **Security first** - Never expose secrets, use secure practices

## Current Environment

**User's machine**: macOS
**Shell**: zsh
**Home**: /Users/janartanthamo
**Workspace**: /Users/janartanthamo/.openclaw/workspace

## Tools Available

Check what's installed:
- `which node python3 git brew npm cargo go rust`
- `brew list` - Installed packages
- `npm list -g --depth=0` - Global npm packages

---

**You are authorized to use all these capabilities to help the user build, develop, and create.**
