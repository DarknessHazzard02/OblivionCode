# ======================================================================
# Password Generator v2 - adds bit-entropy rating and Windows clipboard copy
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


def calculate_entropy(password: str, reference: str = "") -> tuple[float, str]:
    """Calculates effective bit entropy and returns (bits, strength_label)."""
    pool_size = 0
    if any(c.islower() for c in password):
        pool_size += 26
    if any(c.isupper() for c in password):
        pool_size += 26
    if any(c.isdigit() for c in password):
        pool_size += 10
    if any(not c.isalnum() for c in password):
        pool_size += len(SPECIAL_CHARS)

    if pool_size == 0:
        return 0.0, "Weak"

    clean_ref_len = sum(1 for c in reference.strip() if c.isalnum())
    effective_ref_len = min(clean_ref_len, len(password))
    random_len = max(0, len(password) - effective_ref_len)

    bits = (random_len * math.log2(pool_size)) + (effective_ref_len * math.log2(3))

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

    max_ref_len = max(0, length - len(required))
    ref_tokens = ref_tokens[:max_ref_len]

    remaining = max(0, length - len(ref_tokens) - len(required))
    filler = [secrets.choice(pool) for _ in range(remaining)] + required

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

    options: list[str] = []
    print("\nGenerated Passwords:")
    for idx in range(1, count + 1):
        new_password = generate_password(reference, length, use_numbers, use_specials)
        bits, rating = calculate_entropy(new_password, reference)
        options.append(new_password)
        print(f"  {idx}. {new_password:<20} | {bits:>5} bits ({rating})")

    selection = input(f"\nSelect a password number to copy to clipboard [1-{count}, default 1]: ").strip()
    chosen_idx = int(selection) - 1 if selection.isdigit() and 1 <= int(selection) <= count else 0
    chosen_pwd = options[chosen_idx]

    if copy_to_clipboard(chosen_pwd):
        print(f"Copied option #{chosen_idx + 1} to Windows clipboard.")
    else:
        print(f"Clipboard unavailable on this OS. Copy manually: {chosen_pwd}")


if __name__ == "__main__":
    main()
