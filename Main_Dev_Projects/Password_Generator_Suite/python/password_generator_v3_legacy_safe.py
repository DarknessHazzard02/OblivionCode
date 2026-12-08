# ======================================================================
# Password Generator v3 - adds legacy-safe mode and custom character exclusions
# Author: Haz
# ======================================================================
import math
import secrets
import string
import subprocess
import sys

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
AMBIGUOUS_CHARS = set("0O1lI|`'\"\\/;")


def build_char_pools(
    use_numbers: bool,
    use_specials: bool,
    exclude_ambiguous: bool,
    custom_excluded: str = "",
) -> tuple[str, str, str, str]:
    """Builds filtered lowercase, uppercase, digit, and special character pools."""
    blocked = set(custom_excluded)
    if exclude_ambiguous:
        blocked |= AMBIGUOUS_CHARS

    lowers = "".join(c for c in string.ascii_lowercase if c not in blocked)
    uppers = "".join(c for c in string.ascii_uppercase if c not in blocked)
    digits = "".join(c for c in string.digits if c not in blocked) if use_numbers else ""
    specials = "".join(c for c in SPECIAL_CHARS if c not in blocked) if use_specials else ""

    if not lowers or not uppers:
        raise ValueError("Too many letters excluded; at least one uppercase and lowercase letter must remain.")
    if use_numbers and not digits:
        raise ValueError("All digits were excluded while numbers are enabled.")
    if use_specials and not specials:
        raise ValueError("All special characters were excluded while specials are enabled.")

    return lowers, uppers, digits, specials


def mutate_reference(
    word: str,
    allowed_chars: set[str],
) -> list[str]:
    """Transforms a reference word using random casing and optional leetspeak within allowed characters."""
    tokens = []
    for char in word.strip():
        if not char.isalnum():
            continue
        lower = char.lower()
        raw_candidates = [lower, char.upper()]

        if lower in LEET_MAP:
            raw_candidates.extend(LEET_MAP[lower])

        valid_candidates = [c for c in dict.fromkeys(raw_candidates) if c in allowed_chars]
        if valid_candidates:
            tokens.append(secrets.choice(valid_candidates))
    return tokens


def calculate_entropy(
    password: str,
    pool_size: int,
    effective_ref_len: int,
) -> tuple[float, str]:
    """Calculates effective bit entropy and returns (bits, strength_label)."""
    if pool_size <= 1:
        return 0.0, "Weak"

    random_len = max(0, len(password) - effective_ref_len)
    bits = (random_len * math.log2(pool_size)) + (effective_ref_len * math.log2(2.5))

    if bits < 50:
        label = "Weak"
    elif bits < 70:
        label = "Moderate"
    elif bits < 90:
        label = "Strong"
    else:
        label = "Very Strong"

    return round(bits, 1), label


def copy_to_clipboard(text: str) -> bool:
    """Copies text to the Windows clipboard using native clip.exe without external libs."""
    if sys.platform != "win32":
        return False
    try:
        subprocess.run(
            ["clip"],
            input=text.encode("utf-16le"),
            check=True,
        )
        return True
    except (subprocess.SubprocessError, OSError):
        return False


def generate_password(
    reference: str = "",
    length: int = 12,
    use_numbers: bool = True,
    use_specials: bool = True,
    exclude_ambiguous: bool = False,
    custom_excluded: str = "",
) -> tuple[str, int, int]:
    """Generates a cryptographically secure password and returns (password, pool_size, used_ref_len)."""
    lowers, uppers, digits, specials = build_char_pools(
        use_numbers, use_specials, exclude_ambiguous, custom_excluded
    )

    pool = lowers + uppers + digits + specials
    allowed_set = set(pool)

    required = [
        secrets.choice(lowers),
        secrets.choice(uppers),
    ]
    if digits:
        required.append(secrets.choice(digits))
    if specials:
        required.append(secrets.choice(specials))

    ref_tokens = mutate_reference(reference, allowed_set) if reference else []
    max_ref_len = max(0, length - len(required))
    ref_tokens = ref_tokens[:max_ref_len]

    remaining = max(0, length - len(ref_tokens) - len(required))
    filler = [secrets.choice(pool) for _ in range(remaining)] + required

    secrets.SystemRandom().shuffle(filler)
    insert_idx = secrets.randbelow(len(filler) + 1)
    final_chars = filler[:insert_idx] + ref_tokens + filler[insert_idx:]

    return "".join(final_chars), len(pool), len(ref_tokens)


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
    exclude_ambiguous = prompt_bool(
        "Exclude ambiguous/legacy-unsafe chars (0/O, 1/l/I, quotes, slashes)?",
        default=True,
    )
    custom_excluded = input("Additional characters to exclude (optional, e.g. @#$): ").strip()

    raw_count = input("How many options to generate? [default 5]: ").strip()
    count = int(raw_count) if raw_count.isdigit() and int(raw_count) > 0 else 5

    options: list[str] = []
    print("\nGenerated Passwords:")
    try:
        for idx in range(1, count + 1):
            new_password, pool_size, ref_len = generate_password(
                reference,
                length,
                use_numbers,
                use_specials,
                exclude_ambiguous,
                custom_excluded,
            )
            bits, rating = calculate_entropy(new_password, pool_size, ref_len)
            options.append(new_password)
            print(f"  {idx}. {new_password:<20} | {bits:>5} bits ({rating})")
    except ValueError as err:
        print(f"\nConfiguration Error: {err}")
        return

    selection = input(f"\nSelect a password number to copy to clipboard [1-{count}, default 1]: ").strip()
    chosen_idx = int(selection) - 1 if selection.isdigit() and 1 <= int(selection) <= count else 0
    chosen_pwd = options[chosen_idx]

    if copy_to_clipboard(chosen_pwd):
        print(f"Copied option #{chosen_idx + 1} to Windows clipboard.")
    else:
        print(f"Clipboard unavailable on this OS. Copy manually: {chosen_pwd}")


if __name__ == "__main__":
    main()
