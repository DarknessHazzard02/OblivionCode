# ======================================================================
# Password Generator v1 - core CSPRNG generator with reference-word mutation
# Author: Haz
# ======================================================================
import secrets
import string

LEET_MAP = {
    "a": ["@", "4", "A"],
    "e": ["3", "E"],
    "i": ["!", "1", "I"],
    "o": ["0", "O"],
    "s": ["$", "5", "S"],
    "t": ["7", "T"],
    "b": ["8", "B"],
    "g": ["9", "G"],
}

SPECIAL_CHARS = "!@#$%^&*_-+=?"


def mutate_reference(word: str, use_numbers: bool, use_specials: bool) -> list[str]:
    """Transforms a reference word using random casing and optional leetspeak."""
    tokens = []
    for char in word.strip():
        if not char.isalnum():
            continue
        lower = char.lower()
        candidates = [lower, char.upper()]

        if lower in LEET_MAP:
            for sub in LEET_MAP[lower]:
                if sub.isdigit() and use_numbers:
                    candidates.append(sub)
                elif not sub.isalnum() and use_specials:
                    candidates.append(sub)

        tokens.append(secrets.choice(candidates))
    return tokens


def generate_password(
    reference: str = "",
    length: int = 12,
    use_numbers: bool = True,
    use_specials: bool = True,
) -> str:
    """Generates a cryptographically secure password incorporating an optional reference."""
    pool = string.ascii_letters
    required = [
        secrets.choice(string.ascii_lowercase),
        secrets.choice(string.ascii_uppercase),
    ]

    if use_numbers:
        pool += string.digits
        required.append(secrets.choice(string.digits))
    if use_specials:
        pool += SPECIAL_CHARS
        required.append(secrets.choice(SPECIAL_CHARS))

    ref_tokens = mutate_reference(reference, use_numbers, use_specials) if reference else []

    # Trim reference if it exceeds target length minus guaranteed character types
    max_ref_len = max(0, length - len(required))
    ref_tokens = ref_tokens[:max_ref_len]

    # Fill remaining slots from the allowed character pool
    remaining = max(0, length - len(ref_tokens) - len(required))
    filler = [secrets.choice(pool) for _ in range(remaining)] + required

    # Shuffle filler characters and inject the mutated reference at a random offset
    secrets.SystemRandom().shuffle(filler)
    insert_idx = secrets.randbelow(len(filler) + 1)
    final_chars = filler[:insert_idx] + ref_tokens + filler[insert_idx:]

    return "".join(final_chars)


def prompt_bool(message: str, default: bool = True) -> bool:
    hint = "Y/n" if default else "y/N"
    raw = input(f"{message} [{hint}]: ").strip().lower()
    if not raw:
        return default
    return raw in {"y", "yes", "s", "si", "1"}


def main() -> None:
    print("=== High-Entropy Password Generator ===")
    reference = input("Reference word or name (leave blank for fully random): ").strip()

    raw_len = input("Target length [default 12]: ").strip()
    length = int(raw_len) if raw_len.isdigit() and int(raw_len) >= 6 else 12

    use_numbers = prompt_bool("Include numbers?", default=True)
    use_specials = prompt_bool("Include special characters?", default=True)

    raw_count = input("How many options to generate? [default 5]: ").strip()
    count = int(raw_count) if raw_count.isdigit() and int(raw_count) > 0 else 5

    print("\nGenerated Passwords:")
    for idx in range(1, count + 1):
        new_password = generate_password(reference, length, use_numbers, use_specials)
        print(f"  {idx}. {new_password}")


if __name__ == "__main__":
    main()
