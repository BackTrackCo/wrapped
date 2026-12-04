#!/usr/bin/env python3
"""Make a cost table of the paid Tenjin calls for this project.

  python cost_log.py --since 2026-12-03T23:00 [--until 2026-12-04T03:00]
                     [--ids id1,id2] [--out wrapped/costs.md]

Reads Tenjin's ledger on this machine (~/.tenjin/paid/ledger.jsonl). The ledger
holds the calls of every agent session on the machine, so give --since (UTC) as
the time this project started, and use --ids to keep only the tools this project
used. Read the rows before you report a total: remove any that are not yours.

The ledger is Tenjin's own file and its format can change. If a field is missing
this script prints what it can and says so. No extra packages needed.
"""
import argparse
import collections
import json
import os
import sys


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--since", required=True, help="UTC, for example 2026-12-03T23:00")
    ap.add_argument("--until", default="9999")
    ap.add_argument("--ids", default="", help="comma list of tool ids to keep")
    ap.add_argument("--ledger", default=os.path.expanduser("~/.tenjin/paid/ledger.jsonl"))
    ap.add_argument("--out", default=None)
    args = ap.parse_args()

    if not os.path.exists(args.ledger):
        sys.exit(f"No ledger at {args.ledger}. Is Tenjin installed, and has it made a paid call?")
    keep = {i.strip() for i in args.ids.split(",") if i.strip()}
    rows, bad = [], 0
    for line in open(args.ledger):
        line = line.strip()
        if not line:
            continue
        try:
            r = json.loads(line)
        except ValueError:
            bad += 1
            continue
        ts = str(r.get("ts", ""))
        tool = r.get("capabilityId") or r.get("label") or "?"
        if not (args.since <= ts < args.until) or (keep and tool not in keep):
            continue
        try:
            usd = int(r.get("amountAtomic") or 0) / 1e6
        except (TypeError, ValueError):
            usd, bad = 0.0, bad + 1
        sent = r.get("sent")
        sent = sent if isinstance(sent, str) else json.dumps(sent, ensure_ascii=False)
        rows.append((ts[:19].replace("T", " "), tool, usd, " ".join((sent or "").split())[:90]))

    lines = ["# Tenjin costs", "", "Times are UTC. Add what each call made and whether it was kept.", "",
             "| # | Time | Tool | USD | Input (start) | Made / kept? |", "|---|---|---|---|---|---|"]
    by_tool = collections.OrderedDict()
    for i, (ts, tool, usd, sent) in enumerate(rows, 1):
        lines.append(f"| {i} | {ts} | `{tool}` | {usd:.5f} | {sent.replace('|', '/')} | |")
        n, t = by_tool.get(tool, (0, 0.0))
        by_tool[tool] = (n + 1, t + usd)
    total = sum(r[2] for r in rows)
    lines += ["", f"**Total: {total:.5f} USD for {len(rows)} calls.**", "", "| Tool | Calls | USD |", "|---|---|---|"]
    lines += [f"| `{tool}` | {n} | {t:.5f} |" for tool, (n, t) in by_tool.items()]
    if bad:
        lines += ["", f"Note: {bad} ledger lines could not be read in full."]
    text = "\n".join(lines) + "\n"
    if args.out:
        os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
        open(args.out, "w").write(text)
        print(f"{args.out}: {len(rows)} calls, {total:.5f} USD")
    else:
        print(text)


if __name__ == "__main__":
    main()
