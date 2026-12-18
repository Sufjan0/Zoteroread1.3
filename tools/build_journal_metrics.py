"""Build the compact JCR impact-factor dataset bundled with Zoteroread1.3.

Input is a ShowJCR JCR CSV (for example JCR2025-UTF8.csv). The generated file
keeps only the fields needed for journal lookup and display:
[journal, ISSN, eISSN, impact factor, primary category, quartile, rank, WoS].
"""

from pathlib import Path
import csv
import json
import re
import sys


ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "content" / "journal-metrics.json"


def normalize_issn(value):
    cleaned = str(value or "").replace("-", "").strip().upper()
    return cleaned if re.fullmatch(r"\d{7}[\dX]", cleaned) else ""


def main():
    csv_path = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "data" / "JCR2025-UTF8.csv"
    if not csv_path.exists():
        raise SystemExit(
            f"找不到 JCR CSV：{csv_path}\n"
            "用法：python tools/build_journal_metrics.py <JCR2025-UTF8.csv>"
        )

    with csv_path.open(encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        fields = reader.fieldnames or []
        if_column = next(
            (field for field in fields if field.upper().startswith("IF(") and field.endswith(")")),
            None,
        )
        if not if_column:
            raise SystemExit("CSV 中找不到 IF(年份) 列。")
        year = int(if_column[if_column.index("(") + 1 : -1])
        quartile_column = f"IF Quartile({year})_1"
        rank_column = f"IF Rank({year})_1"

        journals = []
        for row in reader:
            impact = (row.get(if_column) or "").strip()
            if not re.fullmatch(r"(?:\d+(?:\.\d+)?|<0\.1)", impact):
                continue
            journals.append(
                [
                    (row.get("Journal") or "").strip(),
                    normalize_issn(row.get("ISSN")),
                    normalize_issn(row.get("EISSN")),
                    impact,
                    (row.get("Category_1") or "").strip(),
                    (row.get(quartile_column) or "").strip(),
                    (row.get(rank_column) or "").strip(),
                    (row.get("Web of Science") or "").strip(),
                ]
            )

    payload = {
        "year": year,
        "source": f"Clarivate JCR {year}; compiled from ShowJCR {csv_path.name}",
        "journals": journals,
    }
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(
        json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print(f"Built {OUTPUT} ({OUTPUT.stat().st_size} bytes, {len(journals)} journals, IF {year})")


if __name__ == "__main__":
    main()
