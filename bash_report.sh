#!/bin/bash

{
echo "========================================"
echo "   Phase 2 - Learning Comments Report"
echo "========================================"
echo ""
echo "JavaScript (app.js):     $(grep "// new:" app.js | wc -l) new comments"
echo "CSS (style.css):         $(grep "/* new:" style.css | wc -l) new comments"
echo "HTML files:              $(grep "<!-- new:" *.html | wc -l) new comments"
echo ""
echo "TOTAL new learning comments: $(( $(grep "// new:" app.js | wc -l) + $(grep "/* new:" style.css | wc -l) + $(grep "<!-- new:" *.html | wc -l) ))"
echo ""
echo "Report generated on: $(date)"
echo "========================================"
} | tee aldo_bash_report.txt