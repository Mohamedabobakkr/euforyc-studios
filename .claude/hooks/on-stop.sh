#!/bin/bash
# Runs when Claude Code is about to finish. In a cloud session it runs the site's checks and sends Claude back
# while they fail. On the Mac it does nothing, so normal work there isn't slowed down.
[ "$CLAUDE_CODE_REMOTE" = "true" ] || exit 0
cd "$CLAUDE_PROJECT_DIR" || exit 2

LOG=/tmp/check.log
TRIES=/tmp/check.tries

if bash tools/check.sh > "$LOG" 2>&1 < /dev/null; then
  rm -f "$TRIES"
  exit 0
fi

# After three goes, let Claude stop and say so, rather than loop all night. The pull request's check still fails.
echo try >> "$TRIES"
if [ "$(wc -l < "$TRIES")" -gt 3 ]; then
  rm -f "$TRIES"
  echo '{"systemMessage": "tools/check.sh is still failing after three tries. Do not merge this yet."}'
  exit 0
fi

# Exit code 2 is the one that sends Claude back to work, with stderr as the reason.
{
  echo "tools/check.sh failed:"
  tail -n 80 "$LOG" | tail -c 8000
  echo "Fix the cause. If the check itself is wrong or something can't be reached, don't work around it: say what is blocking you."
} >&2
echo "Checks failed"
exit 2
