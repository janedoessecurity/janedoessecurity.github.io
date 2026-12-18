#!/usr/bin/env python3
"""EV-001: spot password guessing and password spraying in Keycloak sign-in events.

Two rules over the same five-minute window, because they catch different attacks:
  guessing (T1110.001)  one account fails 5 times or more
  spray    (T1110.003)  4 or more different accounts fail, however few times each

Usage:  python3 EV-001-sign-in-attack-rule.py EV-003-sign-in-log-sample.jsonl

Known blind spots:
  - A slow attacker stays under both rules: fewer than four accounts, and fewer than five
    tries on any one of them, in any five minutes.
  - These thresholds suit six fictional staff. A real company needs numbers from its own sign-ins.
  - It counts failures only, so it won't say whether a spray found a password that works.
"""
import json
import sys
from collections import defaultdict

WINDOW = 5 * 60      # seconds
GUESSES = 5          # failures on one account
ACCOUNTS = 4         # different accounts failing


def detect(events):
    """Yield (seconds, rule, detail) the first time each rule fires in a run."""
    failures = defaultdict(list)
    fired = set()
    for e in events:
        if e["type"] != "LOGIN_ERROR":
            continue
        now = e["seconds"]
        failures[e["user"]].append(now)
        for user in list(failures):
            failures[user] = [t for t in failures[user] if now - t < WINDOW]
            if not failures[user]:
                del failures[user]
        if len(failures[e["user"]]) >= GUESSES and ("guessing", e["user"]) not in fired:
            fired.add(("guessing", e["user"]))
            yield now, "guessing", f"{e['user']} failed {len(failures[e['user']])} times"
        if len(failures) >= ACCOUNTS and "spray" not in fired:
            fired.add("spray")
            yield now, "spray", f"{len(failures)} accounts failing: {', '.join(sorted(failures))}"


def main(path):
    runs = defaultdict(list)
    with open(path, encoding="utf-8") as f:
        for line in f:
            if line.strip():
                event = json.loads(line)
                runs[event["run"]].append(event)
    for name, events in runs.items():
        print(f"{name}: {len(events)} events")
        alerts = list(detect(events))
        for seconds, rule, detail in alerts:
            print(f"  ALERT at {seconds}s  {rule}: {detail}")
        if not alerts:
            print("  no alerts")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
