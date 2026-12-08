# High-Entropy Password Generator Suite

Password generators that use a cryptographically secure random source: three Python CLI versions and a single-file dark-mode web app. Each password can optionally hide a reference word (random casing and leetspeak), and lookalike or shell/SQL-unsafe characters can be excluded.

Nothing is stored or sent anywhere: every password is generated in your own browser or terminal.

## Files

| File | Language | Purpose |
|---|---|---|
| `index.html` | HTML, CSS, JavaScript | Web app: `window.crypto.getRandomValues()`, 5 passwords at a time, entropy meter, legacy-safe mode, custom exclusions, one-click copy |
| `python/password_generator_v1.py` | Python | Core generator (`secrets` module) with optional reference word, numbers and special characters |
| `python/password_generator_v2_entropy_clipboard.py` | Python | Adds the entropy rating and copies the chosen password to the Windows clipboard (`clip.exe`, no extra libraries) |
| `python/password_generator_v3_legacy_safe.py` | Python | Adds legacy-safe mode (blocks `0/O`, `1/l/I`, `\|`, quotes, slashes, `;`) and custom excluded characters |
| `netlify.toml` | TOML | Publish settings and security headers for Netlify |

## Entropy

`E = L_random × log2(N) + L_ref × log2(2.5)`, where `N` is the size of the allowed character pool. The reference word counts for much less than random characters because it is guessable. Ratings: under 50 bits Weak, 50–69 Moderate, 70–89 Strong, 90+ Very Strong.

## How to run

- **Web:** open `index.html` in any modern browser, or the published Netlify site. Copy to clipboard needs https or a local file.
- **Python:** no dependencies (3.9+).

  ```powershell
  py python\password_generator_v3_legacy_safe.py
  ```

## Notes

- The reference word lowers the entropy of the password; leave it blank for fully random passwords.
- The web app has no external requests: no fonts, CDN or analytics.

---

*Made by: Hazzard*
