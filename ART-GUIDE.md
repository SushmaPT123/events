# Image guide: what to create for each template

The reference invite is a stack of full-screen "pages". Each page has its own AI-made
background image, and transparent cut-out illustrations sit on top. This guide lists
exactly what to create. Names, dates, venues and countdowns stay as live text in the
site, so **never bake any text into an image**.

## 1. Technical specs (apply to everything)

| Item | Spec |
|---|---|
| Background pages | Portrait **9:16**, generate at ~1080x1920 (or larger), save as **WebP**, target under 250 KB each |
| Cut-outs (symbol, dividers, event art) | **Transparent background** WebP, 1000-1300 px wide, under 150 KB |
| Text-safe zone | Keep the middle 60% of every background calm and low-detail, because text and cards sit there. Put the detail in the top and bottom 20% and at the edges |
| No text | No letters, numbers, names or calligraphy in any image (AI renders them badly, and text is live) |
| No people's faces | Avoid faces and figures so one image fits every couple. Hands, silhouettes from behind or objects are fine |
| Style lock | Use the same style sentence on every image of a template so the set looks like one artist made it |
| Folder | `public/art/<template-id>/<filename>.webp` (ids are in section 3) |

**Prompt formula** (paste into Midjourney, ChatGPT images, Gemini, Firefly or similar):

> [PAGE SUBJECT], [TEMPLATE MOTIFS], [PALETTE], rich detailed digital painting, soft golden-hour light, ornate and elegant, vertical 9:16, large empty calm area in the center for text, no text, no people, no watermark

For cut-outs add: `isolated on a plain white background, centered, no shadow`, then remove the background (remove.bg, Photoshop, Canva or Firefly) and export as transparent WebP.

## 2. The pages (same set for every template)

### A. Backgrounds: 9 per template
| File | Page | What the picture shows |
|---|---|---|
| `envelope.webp` | Opening screen | The scene's setting with a large, empty, light envelope or card area in the middle for the seal |
| `intro.webp` | Hero / names | The most beautiful hero shot of the setting. Detailed frame at the top and bottom, a calm center |
| `blessings.webp` | Parents' blessings | Softer, warmer, more traditional. Lamps, flowers, a sacred or auspicious feel |
| `scratch.webp` | Scratch card and countdown | Sunset or evening sky over the setting. Dreamy, with room for a card |
| `ceremonies.webp` | Event cards | Textured, quiet backdrop (silk, stone or pattern). Cards sit on it, so keep it low-contrast |
| `gallery.webp` | Photo carousel | Soft, framed, minimal. It must not fight with photos |
| `venue.webp` | Directions | A map-like or architectural, welcoming view of the setting |
| `rsvp.webp` | RSVP form | A decorative frame (gold, floral or carved) with a large empty middle |
| `closing.webp` | Thank-you page | An emotional closing shot: lamps lit, evening, confetti of petals |

### B. Cut-outs: 6 per template (transparent)
| File | What |
|---|---|
| `symbol.webp` | The auspicious symbol at the top of the blessings page (see table below) |
| `divider.webp` | A thin, wide, repeating ornamental strip (about 1950x200), used between sections |
| `seal.webp` | The seal or button on the opening page (wax seal, a brass bell, a lotus or similar). Leave it blank, no initials |
| `event-1.webp` `event-2.webp` `event-3.webp` | One illustration for each of the three event cards (about 1200x1200). Suggestions are in the table below |

That is **15 images per template**. For 11 templates it is about 165. See section 4 for how to cut that down.

## 3. Per-template creative brief

Palette words are for the prompt. The site's actual colors for each template are in `src/themes.js`.

### Hindu

| Template (id) | Setting and motifs for the prompts | Palette | Symbol | Event card art (3) |
|---|---|---|---|---|
| **Divine Muhurtham** (`tamil`) | Madurai-style temple gopuram at sunrise, brass kuthuvilakku lamps, jasmine and kanakambaram garlands, banana leaves, kolam, mango-leaf thoranam | Gold, maroon, jasmine white | Kalasam (pot with coconut and mango leaves) or Ganesha | Pandal with sacred fire, thali, nadaswaram and thavil |
| **Royal Vivaha** (`telugu`) | Andhra temple tower, pelli pandiri mandapam, turmeric and kumkum, talambralu (rice pearls), pearl and jasmine strings | Maroon, gold, green | Kalasam or Ganesha | Mandapam, haldi and kumkum bowls, jeelakarra-bellam ritual |
| **Mysore Elegance** (`kannada`) | Mysore Palace lit at dusk, Chamundi hill, sandalwood, jasmine, Mysore silk | Peacock blue-green, gold | Ganesha or Kalasam | Palace arch with lamps, jasmine, ritual fire |
| **Golden Kasavu** (`kerala`) | Cream and gold kasavu border, nilavilakku, tiled-roof temple, coconut palms, backwaters, pookalam | Cream, gold | Nilavilakku or Aranmula mirror | Pookalam, banana-leaf sadya, thali with flowers |
| **Raj Mahal** (`rajasthani`) | Udaipur or Jaipur palace, jharokha windows, peacocks, decorated elephants, bandhani and leheriya | Saffron, gold, peacock | Rajasthani-style Ganesha or peacock | Jharokha archway, caparisoned elephant, brass lamps (diyas) |
| **The Big Fat Punjabi Wedding** (`punjabi`) | Phulkari embroidery, haveli, mustard fields, dhol, marigold garlands, baraat | Red, saffron, hot pink | Dhol or phulkari motif (see note below on Sikh) | Dhol and bhangra props, mehendi and chooda, baraat horse |
| **Shubho Bibaho** (`bengali`) | Alpona floor art, conch shell, shola headgear (topor), red-and-white sarees, dhak drums, terracotta temple | Red, white, gold | Alpona with conch and sindoor | Alpona, shola topor, pair of betel leaves (potto bostro) |
| **Mangalashtak** (`maharashtrian`) | Paithani peacock border, mundavalya pearl strings, nath, tulsi vrindavan, antarpat curtain | Green, gold, magenta | Ganesha (Siddhivinayak style) | Antarpat cloth, mundavalya, tulsi vrindavan |
| **Garba & Forever** (`gujarati`) | Garba night circle, dandiya sticks, chaniya-choli and bandhani, mirror work, mandvo | Magenta, orange, teal | Ganesha or swastik with diyas | Garba mandala with lamp, dandiya sticks, bandhani cloth |

### Muslim

| Template (id) | Setting and motifs | Palette | Symbol | Event card art (3) |
|---|---|---|---|---|
| **Eternal Nikah** (`nikah`) | Mughal arches, a white marble dome at dusk, lanterns (fanous), roses, oud smoke, geometric girih patterns | Deep emerald, gold, ivory | Crescent and star in an arabesque medallion | Decorative Quran stand (closed), mehr/rings casket, floral arch |

Muslim template notes: use geometric and floral patterns only. No figures, no animals, and no Quranic verses or calligraphy in generated images (they come out wrong and could be disrespectful).

### Christian

| Template (id) | Setting and motifs | Palette | Symbol | Event card art (3) |
|---|---|---|---|---|
| **Heavenly Vows** (`christian`) | Stone church with a rose window, stained glass, an aisle of candles, white lilies and roses, doves | White, sky blue, soft gold | A floral cross | Wedding rings on a prayer book, bouquet and candles, church doors |

### Modern

| Template (id) | Setting and motifs | Palette | Symbol | Event card art (3) |
|---|---|---|---|---|
| **Our Little Love Story** (`modern`) | Minimal and airy: soft pastel gradients, thin line-art botanicals, arches, abstract circles | Blush, cream, dusty rose | A single-line-art heart or botanical sprig | Line-art champagne glasses, rings, a floral arch |
| **Happily Ever After** (`fairytale`) | Castle on a hill at twilight, stars, a moon, a glass carriage, fairy lights | Lilac, pink, gold | A tiny crown or castle crest | Carriage, castle gate, a glass slipper or star-lit ring |
| **The Wedding Movie** (`cinematic`) | Dark film-poster look: spotlight beams, film strip, letterbox, clapperboard, velvet curtain, gold details | Black, gold, cream | A gold clapperboard or film reel | Clapperboard, film reel, popcorn and ticket stub |

### Not built yet
Anand Forever (Sikh) is not in a group yet. If you add it: use Ik Onkar, a gurdwara dome silhouette and phulkari as the symbol set, and do not use Ganesha.

## 4. How to cut the workload

Making everything unique is the best look, but you can start much smaller:

1. **Tier 1 (unique to each template, 6 images):** `intro`, `blessings`, `ceremonies`, `closing`, `symbol`, `divider`. This is about 66 images for 11 templates and carries most of the visual identity.
2. **Tier 2 (shared within a group, about 4 images each for Hindu, Muslim and Christian):** `scratch`, `gallery`, `venue`, `rsvp`. This is about 12 images.
3. **Tier 3 (nice to have):** `envelope`, `seal`, `event-1..3`.

Tier 1 plus Tier 2 is about **80 images**. Any page without an image falls back to the generated SVG art, so you can ship templates one at a time.

## 5. Where to put them
```
public/art/tamil/intro.webp
public/art/tamil/blessings.webp
public/art/tamil/symbol.webp
...
```
Tell me when a template's images are ready and I'll wire up the full-screen pages that use them (each section gets its own background, as in the reference). Mapping goes in `artwork` in `src/themes.js`.

## 6. Tips for consistent AI art
- Generate the `intro` image first, then reuse its style words, or its image as a style reference, for every other page of that template.
- Generate several variants of each page and pick the one with the calmest center.
- Check licensing and terms for your tool if you plan to sell templates (prices in your list start at 999 INR).
- Check images on a phone-sized screen. Text readability matters more than detail.

## 7. Status: Divine Muhurtham (`tamil`)
Wired to full-screen image pages in `public/art/tamil/`:

| Page | File | Source |
|---|---|---|
| envelope | `envelope.webp` | your envelope with gopuram (`envelope-alt.webp` is the flower variant, unused) |
| intro | `intro.webp` | gopuram and banana-leaf pillars |
| blessings | `blessings.webp` | arch with bells and lamps |
| scratch | `scratch.webp` | sunset by the lake |
| ceremonies | `ceremonies.webp` | cream paper with border |
| gallery | `gallery.webp` | soft bokeh pillar |
| venue | `venue.webp` | mandapam with sun and flower rangoli |
| rsvp | `rsvp.webp` | maroon envelope with parchment arch |
| closing | (reuses `scratch.webp` with a dusk overlay) | **still needed: export the closing image as its own file** |

Still to export at full resolution: the closing page, the 3 videos (intro, closing, scratch), and the transparent cut-outs (symbol, divider, seal, 3 event illustrations). The preview sheets only contain small thumbnails of those.
