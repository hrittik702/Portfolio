# 08 — Legacy Asset Cleanup Execution Report

## 1. Pre-Cleanup Verification

Before removing any file, all `16` legacy asset candidates (`11` Tier 1 + `5` Tier 2) were re-verified against source, configuration, HTML, CSS, JavaScript, and `dist/`:
- `grep -rnE` across `index.html`, `projects.js`, `prerender.js`, `vite.config.js`, `package.json`, `src/`, `public/`, and `dist/` returned **`ZERO REFERENCES FOUND IN SOURCE OR DIST`**.
- `sha256sum` re-confirmed that root [`hero-bg - reverse.jpg`](file:///home/hrittik702/Desktop/Portfolio/hero-bg%20-%20reverse.jpg) and `Assets/hero-bg - reverse.jpg` share identical digest `51abf6f80e859448ec98c284014f019b425a89a4f27bdca26413637616caf730`.
- Active assets under [`public/`](file:///home/hrittik702/Desktop/Portfolio/public/) (`20` files) remained untouched.

---

## 2. External Archive & SHA-256 Verification (Tier 2)

- **Archive Location:** `/home/hrittik702/Pictures/Portfolio-Archive/phase-00-legacy-assets/`
- **Checksum Manifest:** `/home/hrittik702/Pictures/Portfolio-Archive/phase-00-legacy-assets/SHA256SUMS.txt` (`457 B`)
- **Verification Command:** `(cd "$ARCHIVE_DIR" && sha256sum -c SHA256SUMS.txt)`

| Archived File (Relative Path Preserved) | Exact Bytes | SHA-256 Digest | Verification |
| --- | --- | --- | --- |
| `Assets/me.png` | `1,435,414 B` | `764c9671a3e061f53a51af46fa73d871c1e9b8ccef57e9b888186348a7941199` | **`OK`** |
| `Assets/hero-image.png` | `1,769,972 B` | `a073de0286a5be67059b412560fcaca7861e7367b972d55fcdf23214cb362785` | **`OK`** |
| `Assets/projects/antigravity.png` | `269,802 B` | `9b2f03d359d7d1e5a9b9cadbc861c2eef0e1d1ad85ef428daf5768be078d616b` | **`OK`** |
| `Assets/projects/portfolio.png` | `1,667,993 B` | `3aad6db97ae8467e0ca9f7802359e1b5724bf4ee6c7fbf18b4bdeb244e7bd04d` | **`OK`** |
| `Assets/projects/spotify.webp` *(sole workspace copy)* | `57,178 B` | `123759e23da3c5fc7575123c26a082e22467e8baf02550cfc8b4fdfc36d22ffc` | **`OK`** |

Total archived Tier 2 payload: **`5,200,359 B`** (`5/5` checksums verified `OK` prior to repository deletion).

---

## 3. Removed Repository File Inventory (`16` Files)

### Tier 1 Removed (`11` Files — `6,887,230 B`)
- **Tracked (`git rm`, `7` files):** `hero-bg - reverse.jpg` (`1,412,041 B`), `Assets/hero-bg - reverse.jpg` (`1,412,041 B`), `Assets/hero-bg.jpg` (`1,411,735 B`), `Assets/footer-bg.jpg` (`2,557,224 B`), `Assets/leetcode-brands-solid-full.svg` (`927 B`), `Assets/LeetCode_logo_black.png` (`40,735 B`), `Assets/leetcode.svg` (`1,485 B`).
- **Untracked (`rm -f`, `4` files):** `Assets/hero.webp` (`13,264 B`), `Assets/hero-mobile.webp` (`3,876 B`), `Assets/projects/antigravity.webp` (`24,134 B`), `Assets/projects/portfolio.webp` (`9,768 B`).

### Tier 2 Removed After Verified Backup (`5` Files — `5,200,359 B`)
- **Tracked (`git rm`, `4` files):** `Assets/me.png`, `Assets/hero-image.png`, `Assets/projects/antigravity.png`, `Assets/projects/portfolio.png`.
- **Untracked (`rm -f`, `1` file):** `Assets/projects/spotify.webp`.
- Empty directories `Assets/projects/` and `Assets/` were removed with `rmdir`.

---

## 4. Actual Disk-Space Savings

- **Removed Legacy Media Bytes (Working Tree):** **`12,087,589 B`** (`11.53 MiB` / `12.09 MB`).
- **Repository Root Working Directory (`du -sb .`):** Reduced from **`98,093,355 B` (`98M`)** before cleanup to **`88,940,684 B` (`89M`)** after cleanup (net reduction of **`9,152,671 B`**, reflecting `-12.09 MB` deleted legacy files offset by `+2.79 MB` Vite `.vite` cache inside `node_modules/`, `+166.9 KB` `docs/`, and `+104 KB` `.git/` commit objects).
- **Active Served Assets Preserved (`public/`):** `20` files (`469,404 B`) verified intact.
