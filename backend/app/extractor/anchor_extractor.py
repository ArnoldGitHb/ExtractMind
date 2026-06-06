def extract_by_anchor(lines, rules):
    results = {}

    for key, rule in rules.items():
        label = rule["label"].lower()
        position = rule["position"]

        for i, line in enumerate(lines):
            if label in line.lower():

                if position == "below" and i + 1 < len(lines):
                    results[key] = lines[i + 1].strip()

                elif position == "above" and i - 1 >= 0:
                    results[key] = lines[i - 1].strip()

                elif position == "same":
                    results[key] = line.replace(rule["label"], "").strip()

    return results
