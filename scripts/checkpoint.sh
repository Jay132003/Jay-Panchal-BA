#!/usr/bin/env bash
# Redesign checkpoints (Nov 24). Saves the whole working tree (tracked +
# untracked, minus .gitignore) as a hidden ref under refs/checkpoints/ —
# never touches the branch, HEAD, the staging area or `git log`.
#
#   scripts/checkpoint.sh save <name>     snapshot now, e.g. "01-images"
#   scripts/checkpoint.sh list            all checkpoints, oldest first
#   scripts/checkpoint.sh files <name>    files that step changed vs the one before
#   scripts/checkpoint.sh revert <name>   undo just that step's files (restores them
#                                         from the checkpoint before it)
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
cmd=${1:-list}; name=${2:-}
prev_of() { git for-each-ref --sort=refname --sort=committerdate --format='%(refname)' refs/checkpoints/ | grep -B1 "/$1\$" | head -1; }
case "$cmd" in
  save)
    [ -n "$name" ] || { echo "usage: save <name>"; exit 1; }
    idx=$(mktemp); trap 'rm -f "$idx"' EXIT
    GIT_INDEX_FILE=$idx git read-tree HEAD
    GIT_INDEX_FILE=$idx git add -A
    tree=$(GIT_INDEX_FILE=$idx git write-tree)
    c=$(git commit-tree "$tree" -p HEAD -m "checkpoint $name")
    git update-ref "refs/checkpoints/$name" "$c"
    echo "saved refs/checkpoints/$name ($c)";;
  list) git for-each-ref --sort=refname --sort=committerdate --format='%(refname:short)  %(committerdate:relative)' refs/checkpoints/;;
  files)
    p=$(prev_of "$name"); git diff --name-status "$p" "refs/checkpoints/$name";;
  revert)
    p=$(prev_of "$name"); [ "$p" != "refs/checkpoints/$name" ] || { echo "no earlier checkpoint"; exit 1; }
    git diff --name-status "$p" "refs/checkpoints/$name" | while IFS=$'\t' read -r st f g; do
      case "$st" in
        A) rm -f "$f"; echo "removed $f";;
        R*) rm -f "$g"; git checkout "$p" -- "$f"; git reset -q -- "$f"; echo "restored $f";;
        *) git checkout "$p" -- "$f"; git reset -q -- "$f"; echo "restored $f";;
      esac
    done;;
  *) echo "save | list | files | revert"; exit 1;;
esac
