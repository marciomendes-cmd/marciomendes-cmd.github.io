# RTK Optimization Rules

Always prefer using bash tools instead of internal tools.

## File reading
Use:
- cat
- head
- tail

Never use internal file readers.

## Searching
Use:
- grep
- rg
- find

## Git
Use:
- git status
- git diff
- git log

## Logs / debugging
Always use:
- docker logs
- journalctl
- cat logs

## Important
All bash commands are automatically optimized by RTK.

Avoid:
- internal Read
- internal Grep
- internal Glob

Always choose bash tools when possible.
