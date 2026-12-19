# Ақжүрек logo

**Idea:** two balloons on one string: a coral heart balloon (*ақ жүрек*, a kind heart) and a small yellow one, the grown-up and the child. Balloons say celebration and play, not a clinic.

| File | Use |
|---|---|
| `aqjurek-logo-kk.svg` / `.png` | Main logo: icon, name, Kazakh tagline. On white or light backgrounds |
| `aqjurek-logo-ru.svg` / `.png` | Same with the Russian tagline «Няни Казахстана» |
| `aqjurek-logo-latin.svg` / `.png` | Latin spelling **Aqjurek**, for domains and international use |
| `aqjurek-logo-kk-white.svg` / `.png` | White balloons and type, for coral or photo backgrounds |
| `aqjurek-icon.svg`, `aqjurek-icon-1024/512/180.png` | App icon, social profile picture, favicon (180 = Apple touch icon) |
| `aqjurek-mark.svg`, `aqjurek-mark-white.svg` | The balloons alone (white version for dark backgrounds) |
| `aqjurek-wordmark.svg` | The name alone |
| `logo-sheet.png` | Overview of every version |

**Colours (palette «Өрік», apricot):** coral `#ff6b4a`, yellow `#ffc23c`, mint `#22b8a7`, plum `#2a1e3f`, cream `#fff6ee`, grey `#6b5d73`. Put plum text on coral, never white (too little contrast).

**Type:** Montserrat ExtraBold (name) and SemiBold (tagline), converted to outlines, so the files need no font installed. Montserrat is under the SIL Open Font License.

**Rules:** keep clear space around the logo of at least half the icon's height; don't stretch, recolour or add effects. Below about 32 px use the icon alone.

**Rebuilding:** `build.py` and `tp.py` generate the SVGs. They need `fonttools` and `mont.ttf`, the Montserrat variable font from github.com/google/fonts (ofl/montserrat).
