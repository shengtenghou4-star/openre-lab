"""Compare independent treaty scenarios on synthetic events. All amounts use one unit."""
import json
import sys
from pathlib import Path


def compare(case):
    def amount(x, minimum=0):
        if type(x) not in (int, float) or not minimum <= x <= 1_000_000_000:
            raise ValueError("Invalid amount")
        return x

    events = case["losses"]
    if not isinstance(events, list) or not 1 <= len(events) <= 1000:
        raise ValueError("Use 1 to 1000 events")
    rate = amount(case["share"]) / 100
    if rate > 1:
        raise ValueError("Share must be a percentage from 0 to 100")
    start = amount(case["attachment"])
    limit = amount(case["limit"], 0.01)
    annual = amount(case["threshold"])
    cap = amount(case["cap"], 0.01)
    total = 0
    paid = 0
    table = []
    for event in events:
        total += amount(event)
        new_paid = min(cap, max(0, total - annual))
        table.append([event, event * rate, min(limit, max(0, event - start)), new_paid - paid])
        paid = new_paid
    sums = [sum(column) for column in zip(*table)]
    return {"columns": ["gross", "quota", "occurrence", "aggregate"],
            "rows": table, "totals": sums, "retained": [total - x for x in sums[1:]]}


if __name__ == "__main__":
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).with_name("examples.json")
    print(json.dumps(compare(json.loads(path.read_text(encoding="utf-8-sig"))), indent=2))
