# Table of Contents

- [Introduction](#introduction)
- [Commands](#commands)
- [Getting Started](#getting-started)
- [Prepare to Commit](#prepare-to-commit)
- [Make Commits](#make-commits)
- [Move Between Branches](#move-between-branches)
- [Add a Remote and Alter Remote](#add-a-remote-and-alter-remote)
- [Push Your Changes](#push-your-changes)
- [Pull Changes](#pull-changes)
- [Reset Local Repo](#reset-local-repo)

---

## Introduction

Git is a distributed version control system used to track changes in source code.  
It was created in 2005 by [Linus Torvalds](https://en.wikipedia.org/wiki/Linus_Torvalds) to support the development of the Linux kernel.  
Git is designed to be fast, reliable, and suitable for both small and large projects.  
This cheat sheet covers the basics of Git and its most commonly used commands.

### Workflow

```mermaid
flowchart TD
    A["Working Directory"] -->|"git add"| B["Staging Area"]
    B -->|"git commit"| C["Local Repository"]
    C -->|"git push"| D["Remote Repository"]
    D -->|"git fetch / git pull"| C
```

---

# Commands



## Getting Started

Start a new repository:

```bash
git init
```

Clone an existing repository:

```bash
git clone <url>
```

---

<br>

## Prepare to Commit

Add an untracked file or stage unstaged changes:

```bash
git add <file>
```

Add all untracked files and stage all unstaged changes:

```bash
git add .
```

---
<br>

## Make Commits

Make a commit and open the text editor to write the commit message:

```bash
git commit
```

Make a commit with a message:

```bash
git commit -m "message"
```

Commit all tracked, modified files without staging them separately:

```bash
git commit -am "message"
```

---
<br>

## Move Between Branches

### Switch branches

```bash
git switch <name>
```

Or:

```bash
git checkout <name>
```

### Create a branch

```bash
git switch -c <name>
```

Or:

```bash
git checkout -b <name>
```

### List branches

```bash
git branch
```

### List branches by most recently committed to

```bash
git branch --sort=-committerdate
```

### Delete a branch

```bash
git branch -d <name>
```

Force-delete a branch:

```bash
git branch -D <name>
```

---

## Add a Remote and Alter Remote

### Add a remote

```bash
git remote add <name> <url>
```

### Alter a remote URL

```bash
git remote set-url origin git@gitlab.com:user/repo.git
```

### Check configured remotes

```bash
git remote -v
```

---

## Push Your Changes

### Push the `main` branch to the remote `origin`

```bash
git push origin main
```

### Push the current branch to its remote tracking branch

```bash
git push
```

### Push a branch that you have never pushed before

```bash
git push -u origin <name>
```

### Force-push

```bash
git push --force-with-lease
```

### Push tags

```bash
git push --tags
```

---

## Pull Changes

### Fetch changes without updating local branches

```bash
git fetch origin main
```

### Fetch changes and rebase the current branch

```bash
git pull --rebase
```

### Fetch changes and merge them into the current branch

```bash
git pull origin main
```

Or:

```bash
git pull
```

---

## Reset Local Repo

```bash
git fetch origin
git reset --hard origin/main
git clean -fdx
```
