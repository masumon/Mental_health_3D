#!/bin/sh
# Runs browser suites one at a time and keeps each result, so a passed suite is never run again.
# sh tools/e2e-each.sh name1 name2 ...   results: test-results/e2e-status.txt, details: test-results/e2e/<name>.txt
cd "$(dirname "$0")/.." || exit 1
mkdir -p test-results/e2e
S=test-results/e2e-status.txt
for n in "$@"; do
  grep -q "PASS $n\$" "$S" 2>/dev/null && continue
  echo "$(date +%H:%M) RUN  $n" >> "$S"
  if node tests/e2e/run.mjs "$n" > "test-results/e2e/$n.txt" 2>&1; then r=PASS; else r=FAIL; fi
  sed -i "/ RUN  $n\$/d" "$S"
  echo "$(date +%H:%M) $r $n" >> "$S"
done
echo "$(date +%H:%M) DONE" >> "$S"
