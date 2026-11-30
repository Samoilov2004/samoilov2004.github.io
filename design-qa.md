# Design QA · 2026-11-29 · Contacts and university marks

final result: passed

## Publication preparation

- GitHub Pages source verified as `main` / root, with HTTPS enforced. Publishing uses the repository's existing configuration.
- Disabled `noindex` for the public version. Excluded all local reference material from Git, including CV backups, private drafts and photo originals.
- Build, script syntax, generated output parity, local links/assets, accessible ID references and the removal of CV/legacy files pass publication checks.

## Latest stack adjustment: right alignment and Optuna

- Right-aligned the group headings and wrapping badge rows. Their right edges remain aligned at desktop, tablet and mobile widths.
- Added Optuna between scikit-learn and MLflow. Restored its original SVG byte-for-byte from Git HEAD; CSS raises its blue mark's contrast for the dark theme. Total: 16 unique technologies.
- Inspected desktop and mobile screenshots. Checked 320, 390, 768, 1024 and 1122 px for badge clipping and horizontal overflow; none found. Optuna loads correctly, all three right edges coincide, and the build/output checks pass.
- Evidence: `.qa/right-tools-desktop.jpg`, `.qa/right-tools-mobile.jpg`, `.qa/right-tools-detail.jpg`, `.qa/right-tools-mobile-detail.jpg`.

## Latest stack adjustment: three labeled groups

- Grouped all existing badges into Languages & Engineering (6), Machine Learning (4), and Data & Pipelines (5), matching the agreed membership and order. No technologies or icon assets were replaced.
- Added small group headings above wrapping badge lists. Each list is labeled by its heading; the main section title and existing palette remain in place.
- Inspected desktop and mobile screenshots. Checked 320, 390, 768, 1024 and 1122 px: no clipped badge labels, missing images or horizontal overflow. No browser console warnings/errors.
- Build, script syntax, all 15 unique badges, asset paths, accessible group IDs and `git diff --check` pass.
- Evidence: `.qa/grouped-tools-desktop.jpg`, `.qa/grouped-tools-mobile.jpg`, `.qa/grouped-tools-detail.jpg`, `.qa/grouped-tools-mobile-detail.jpg`.

## Latest education cleanup

- Removed the optional QSAR/ML description and its unused template/CSS. MEPhI retains Chemoinformatics & Computational Methods.
- Verified rendered education text and all 15 unchanged technology badges in their previous order. Build and `git diff --check` pass; no horizontal overflow.
- Evidence: `.qa/education-concise.jpg`.

## Latest education adjustment: study areas and QSAR

- Retained MIPT / Biophysics. Added ROSBIOTECH / Artificial Intelligence & Software Engineering to the shared bachelor's card.
- Updated MEPhI to Chemoinformatics & Computational Methods, with the supporting line: “QSAR modeling and machine learning for molecular property prediction.” This describes the study focus supplied by the user, without adding achievements or course claims.
- Education descriptions are optional data fields. University marks align with the top of each text block; the bachelor's connector follows row height when text wraps.
- Inspected desktop and mobile layouts at 1122 and 390 px; also checked 320 px for clipped text and horizontal overflow. All pass. Evidence: `.qa/education-programs-desktop.jpg`, `.qa/education-programs-mobile.jpg`, `.qa/education-programs-detail.jpg`.

## Latest menu cleanup: full-row links

- Removed the trailing external-link icons from all three profile rows and removed the unused CSS rule.
- Each row remains one full-width anchor. Browser hit-testing confirmed that the empty right side of every row targets its link; no separate icon target is needed.
- Inspected the rendered menu and rebuilt successfully. Evidence: `.qa/clean-profile-menu.jpg`.

## Latest profile adjustment: verified destinations and Google Scholar

- Clicked LeetCode and Kaggle in the actual More menu: both opened new tabs and loaded the expected public profiles (`Cro-Magnon` and `SAMOILOV MIKHAIL`). The reported broken-link behavior was not reproduced; URLs already matched the user's confirmed links.
- Added Google Scholar last, using `https://scholar.google.com/citations?user=aFTmSyYAAAAJ&hl=ru`. Clicked it from the menu and confirmed the `Samoilov Mikhail` profile loads. Removed unnecessary parameters from the supplied long URL.
- Added a blue Simple Icons Scholar mark, with source attribution and existing CC0 license. Added new-tab tooltips and accessible link names for all three profile links.
- Inspected 1122 px desktop and 320 px mobile screenshots: all three rows fit within the viewport. Evidence: `.qa/verified-profile-links.jpg`, `.qa/verified-profile-links-mobile.jpg`.

## Latest contact adjustment: More replaces CV

- Removed the CV button, résumé navigation label, public PDF and `documents/` build input. Confirmed the preserved local PDF matches the removed public copy byte for byte; `reference/cv/` is ignored by Git and excluded from `dist/`.
- More is a native disclosure containing the previous site's Kaggle and LeetCode URLs and colored SVG marks. Scholar is omitted because the saved profile draft says it has not been created. No placeholder destinations were added.
- Email and More share dismissal behavior: Enter opens, Tab reaches links, Escape closes and restores summary focus, outside click and focus departure close the disclosure. Opening Email closes More; footer Email retains both addresses and its upward placement.
- Four hero actions stay on one row above 1100 px and use two columns below that breakpoint. More aligns its panel to the right edge of the button. Checked 320, 390, 768, 1024, 1100, 1101 and 1122 px: no page overflow or clipped popovers.
- Inspected desktop and mobile screenshots. No browser warnings/errors. Evidence: `.qa/more-profiles-desktop.jpg`, `.qa/more-profiles-mobile.jpg`, `.qa/more-profiles-detail.jpg`.

## Latest copy adjustment: section labels and Yandex

- Eyebrows now read Core stack / Career / Academic background; none repeats its section heading.
- Added a short Yandex description covering spam/fraud detection, automated data labeling and production deployment, based on the previously saved CV. No internal metrics or unprovided results were added.
- The description is optional per experience entry and comes from `data/portfolio.mjs`. A subtle rule separates it from the team name.
- Inspected desktop and mobile screenshots: the text wraps naturally and the dated timeline extends with the card. Build, script syntax and `git diff --check` pass.
- Evidence: `.qa/career-copy-desktop.jpg`, `.qa/career-copy-mobile.jpg`, `.qa/career-copy-detail.jpg`.

## Latest visual adjustment: colored marks

- VK is blue with a light letter cutout; the Yandex monogram uses muted coral red.
- MEPhI and MIPT retain their blue hues, with brightness raised for dark cards. ROSBIOTECH uses the previous site's light-on-dark variant, preserving its green accent.
- University monochrome/inversion filters removed. Saturation is softened consistently with the technology badges.
- Inspected 1122 px desktop and 390 px mobile renders: marks remain visible, no broken images or horizontal overflow. Build and `git diff --check` pass.
- Evidence: `.qa/colored-logos-desktop.jpg`, `.qa/colored-logos-mobile.jpg`, and `.qa/colored-logos-detail.jpg`.

## Current revision

- Replaced LinkedIn with Telegram `https://t.me/samoilov_ma` in both the hero and footer.
- Email opens a compact native disclosure with two visible addresses: `samoilov.m1@yandex.ru` (RU) and `kryiska9@gmail.com` (International). Both are regular `mailto:` links; no form or backend is involved.
- The same choice is available from the footer mail icon, opening upwards. Only one email disclosure stays open at a time.
- Restored MEPhI, MIPT and ROSBIOTECH SVGs from the previous site. For MEPhI, extracted the original atom symbol for legibility at icon size; its vector paths are unchanged. Original SVGs and provenance remain in `assets/logos/`.
- Education retains one master's card and one bachelor's card. MIPT and ROSBIOTECH have separate logo/name/date rows within the bachelor's card, joined by a subtle line.
- Contact buttons use a deliberate 2×2 grid on tablet and mobile. Desktop retains one row.
- Personal content, employment intervals, technology stack and photograph remain as approved in the preceding revision.

## Visual evidence

- `.qa/contacts-education-desktop.jpg`: final desktop, disclosure closed.
- `.qa/contact-email-desktop.jpg`: final desktop with both email options visible.
- `.qa/contacts-education-mobile.jpg`: final 390 px mobile view.
- `.qa/contacts-education-tablet.jpg`: tablet layout and two-column contact buttons.
- `.qa/contact-email-mobile.jpg`, `.qa/contact-email-footer-mobile.jpg`: 320 px email disclosure checks.

Inspected desktop, tablet and mobile renders. University marks remain distinct, both bachelor's institutions fit with their dates, email addresses are readable and the popovers stay inside the viewport. No actionable P0/P1/P2 visual defects found.

## Interaction checks

- Enter opens the Email disclosure. Tab reaches RU, then International in order.
- Escape closes the disclosure and returns focus to its summary.
- Clicking outside closes it. Opening the footer choice closes the hero choice.
- On a 320 px viewport, the hero email panel fits between x=14 and x=294; the footer panel fits between x=18 and x=298 and opens fully within the visible viewport.
- Native details/summary keeps disclosure interaction and the mailto links available without custom rendering.
- No email client was launched and no messages were sent; mailto destinations were verified in the rendered markup.

## Build and layout checks

- Viewports checked: 320, 375, 390, 768, 1024 and 1440 px. No horizontal overflow or broken images.
- Fixed the tablet's initial 3+1 contact wrap to 2+2.
- Browser console has no warnings or errors.
- `npm run build`, JavaScript syntax checks and `git diff --check` pass.
- Local asset paths, fragment links, unique IDs and `aria-controls` targets validated.
- Both mailto addresses and Telegram appear in the two intended locations. LinkedIn is absent from generated HTML.
- University SVGs parse successfully. Restored originals are byte-identical to their Git HEAD versions.

## Limits

- CV is absent from the current site and build; backup files remain local. `noindex` is disabled for publication.
- Photo source/edit provenance is recorded in `reference/photography/README.md`.
- Visual verification used Chromium/IAB. GitHub Pages settings remain unchanged; publication is performed by pushing the generated root site to `main`.

## Дополнение 30.11.2026 — обложка ссылки и просмотр фото

Обложка 1200 × 630 продолжает графитовую палитру сайта: крупное имя слева, профессия и RecSys / Trust & Safety, справа авторская фотография Авачинской сопки. В локальном макете Telegram она показана вместе с названием и коротким описанием сайта. Макет не обещает идентичный вид во всех клиентах.

Фотография открывается нажатием на весь снимок; плашка View photo убрана по просьбе Михаила. Полный кадр открывается поверх затемнённой страницы; название места и авторство вынесены под снимок. Проверены desktop 1280 × 900 и mobile 390 × 844, Escape, Enter, крестик, клик по фону и возврат фокуса. Кадр не обрезан, подпись помещается, фон недоступен для взаимодействия до закрытия диалога. В заголовке превью и на обложке согласовано короткое название `ML Engineer`.
