#!/usr/bin/env python3
"""Fail closed on broad Firestore grants pending owner-approved authorization design.

This is a narrow static guard, not a Firebase Rules parser or emulator test.
It deliberately blocks known high-risk patterns so they cannot be mistaken
for a certified authorization policy.
"""
from __future__ import annotations

import re
from pathlib import Path

RULES = Path("firestore.rules")
if not RULES.is_file():
    raise SystemExit("BLOCKED: firestore.rules not found")

lines = RULES.read_text(encoding="utf-8").splitlines()
context = ""
findings: list[str] = []

for number, line in enumerate(lines, 1):
    stripped = line.strip()
    match = re.match(r"match\s+(.+?)\s+\{$", stripped)
    if match:
        context = match.group(1)

    # Match a truly unconditional signed-in grant, not a multiline expression
    # that continues with an ownership predicate on the next line.
    if re.search(
        r"allow\s+read\s*,\s*write\s*:\s*if\s+signedIn\(\)\s*;\s*$",
        stripped,
    ):
        findings.append(
            f"L{number} {context}: authenticated-only read/write is not resource ownership"
        )

    if re.search(r"allow\s+read\s*,\s*update\s*:\s*if\s+canAccessRecipient\(", stripped):
        findings.append(
            f"L{number} {context}: recipient update lacks field-level write constraints"
        )

    if "/surveys/" in context and re.search(
        r"allow\s+read\s*,\s*update\s*:\s*if\s+signedIn\(\)", stripped
    ):
        findings.append(
            f"L{number} {context}: survey email access still lacks field-level write constraints"
        )

    if context.startswith("/users/") and "/{data=**}" in context and re.search(
        r"allow\s+read\s*,\s*write\s*:\s*if\s+signedIn\(\)", stripped
    ):
        findings.append(
            f"L{number} {context}: owner-scoped nested user writes still need per-subcollection field allowlists"
        )

    if context.startswith("/organisations/") and re.search(
        r"allow\s+read\s*:\s*if\s+signedIn\(\)\s*;?$", stripped
    ):
        findings.append(
            f"L{number} {context}: all authenticated users can read every organisation document"
        )

if findings:
    print("BLOCKED — Firestore authorization review is incomplete:")
    for finding in findings:
        print(f"- {finding}")
    print(
        "Define resource ownership, field-level write allowlists, and emulator tests "
        "before removing this gate. Do not weaken the gate to obtain a green build."
    )
    raise SystemExit(1)

print("PASS — no configured broad-authentication patterns detected.")
print("Note: static scan only; this is not Firebase Rules certification.")
