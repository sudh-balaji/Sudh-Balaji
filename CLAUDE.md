# Rules

- Never add Claude attribution to commits or pull requests: no `Co-Authored-By: Claude ...` trailer, no `Claude-Session:` line, and no "Generated with Claude Code" footer.
- Before making any commit, set the git identity so commits are authored by the repo owner, not Claude:

  ```bash
  git config user.name "Sudharsan Balaji"
  git config user.email "57427807+sudh-balaji@users.noreply.github.com"
  ```
