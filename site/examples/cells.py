# What's in a microlitre of blood, roughly.
from dataclasses import dataclass

@dataclass
class Count:
    name: str
    per_ul: int

COUNTS = [
    Count("red cells", 5_000_000),
    Count("platelets", 250_000),
    Count("white cells", 7_000),
]

def share(name: str) -> float:
    total = sum(c.per_ul for c in COUNTS)
    return next(c.per_ul for c in COUNTS if c.name == name) / total

print(f"{share('red cells'):.1%} of the cells are red")
