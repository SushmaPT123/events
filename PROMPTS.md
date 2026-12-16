# Prompt pack: images and animations for every template

Works with Midjourney, ChatGPT images, Gemini, Firefly, Leonardo, Ideogram and similar.
Use with `ART-GUIDE.md` (the page list and folder names).

## 1. What to generate vs. animate

**Per template: 15 still images + 3 short animations (made from the stills).**

| Asset | File | Type | Size to generate | Final export |
|---|---|---|---|---|
| Opening page | `envelope.webp` | Still | 9:16 | 1080x1920 WebP |
| Hero / names | `intro.webp` | Still **+ animate** | 9:16 | 1080x1920 WebP, plus `intro.mp4` |
| Blessings | `blessings.webp` | Still | 9:16 | 1080x1920 WebP |
| Scratch + countdown | `scratch.webp` | Still **+ animate (optional)** | 9:16 | 1080x1920 WebP, plus `scratch.mp4` |
| Ceremonies | `ceremonies.webp` | Still | 9:16 | 1080x1920 WebP |
| Gallery | `gallery.webp` | Still | 9:16 | 1080x1920 WebP |
| Venue | `venue.webp` | Still | 9:16 | 1080x1920 WebP |
| RSVP frame | `rsvp.webp` | Still | 9:16 | 1080x1920 WebP |
| Closing | `closing.webp` | Still **+ animate** | 9:16 | 1080x1920 WebP, plus `closing.mp4` |
| Symbol | `symbol.webp` | Still, transparent | 1:1 | 1100x1100 transparent WebP |
| Divider tile | `divider.webp` | Still, transparent | 1:1 motif (I tile it) or wide strip | 1950x200 transparent WebP (or a 600x600 tile) |
| Seal | `seal.webp` | Still, transparent | 1:1 | 600x600 transparent WebP |
| Event art x3 | `event-1/2/3.webp` | Still, transparent | 1:1 | 1250x1250 transparent WebP |

### Size notes
- **Backgrounds are portrait 9:16.** Generate at the largest size your tool offers (aim for 1080x1920 or more), then export 1080x1920 at WebP quality ~80 (under 250 KB). Midjourney: `--ar 9:16`. Gemini and Firefly: choose 9:16.
- **If your tool only offers 2:3 (for example ChatGPT at 1024x1536):** generate that, then extend the top and bottom with generative fill or outpainting to reach 9:16. Keep the key detail inside the middle 4:5, because phones crop the edges differently.
- **Transparent cut-outs:** generate on a plain white (or green) background with `isolated, centered, no shadow`, remove the background, export transparent WebP.
- **Animations:** 720x1280 (9:16), 4-6 seconds, 24 fps, seamless loop, MP4 (H.264) under 1.5 MB, muted. Use image-to-video (Runway, Luma, Kling, Pika, Veo, Hailuo) starting from the finished still, and turn on "loop" if offered. Keep a still WebP as the fallback poster.
- **Animate only 3 pages per template.** Intro (always), closing (always), scratch (optional). Everything else stays still so the page stays light on phones.

### Always add these to every prompt
**Suffix:** `vertical 9:16, large calm empty area in the center for text, no text, no letters, no people, no faces, no watermark, no logo`
**For cut-outs:** `isolated on a plain white background, centered, no shadow, no text`

## 2. Page prompts (use with each template's STYLE and SETTING below)

Replace `[STYLE]`, `[SETTING]`, `[TEXTURE]` and `[VENUE]` with the template's values from section 3.

| Page | Prompt |
|---|---|
| envelope | `[STYLE]. A cream wedding invitation envelope card, flap closed, lying centered in [SETTING], large empty space in the middle of the envelope for a seal, soft light` |
| intro | `[STYLE]. Grand symmetrical establishing view of [SETTING], ornate decorative elements framing the top and bottom, golden light` |
| blessings | `[STYLE]. Warm, intimate view of [SETTING] with rows of lit lamps or candles and flower garlands along the edges, soft glow` |
| scratch | `[STYLE]. Dreamy sunset sky over [SETTING], golden clouds, soft gradient, gentle glow` |
| ceremonies | `[STYLE]. A quiet textured backdrop of [TEXTURE], low contrast, delicate ornament only along the edges` |
| gallery | `[STYLE]. A soft, minimal, blurred background of [SETTING], with a delicate ornamental border, mostly empty` |
| venue | `[STYLE]. A welcoming view of [VENUE] with a path leading in, calm sky, inviting` |
| rsvp | `[STYLE]. An ornate decorative frame border (carved gold or floral) around a large empty middle, elegant` |
| closing | `[STYLE]. Emotional evening scene of [SETTING], lamps lit, petals floating in the air, warm glow, silhouette of the architecture` |

**Animation prompt** (paste into the image-to-video tool with the still): `[MOTION]. Very slow camera push-in, seamless loop, subtle realistic motion, no people appear, no text.`

## 3. Per-template values

Each block has STYLE, SETTING, TEXTURE, VENUE, MOTION, SYMBOL, DIVIDER, SEAL and the three event-art prompts.

### Hindu

#### Divine Muhurtham (`tamil`)
- **STYLE:** rich detailed digital painting of a South Indian Tamil wedding, gold, maroon, ivory and green palette, warm sunrise light, jasmine and orange kanakambaram garlands, brass kuthuvilakku lamps, mango-leaf thoranam
- **SETTING:** a Madurai-style temple gopuram courtyard with banana-leaf pillars and kolam on the floor
- **TEXTURE:** maroon Kanjivaram silk with a gold zari border
- **VENUE:** a temple-front kalyana mandapam hall
- **MOTION:** lamp flames flicker, jasmine petals drift down, temple flags sway slightly
- **SYMBOL:** an ornate golden kalasam (brass pot with mango leaves and a coconut) with a flower garland, front view
- **DIVIDER:** a repeating border of jasmine and marigold garland with small lotus flowers, maroon and gold
- **SEAL:** a round gold-and-maroon temple-bell medallion with a lotus, blank center
- **EVENTS:** (1) a sacred wedding fire kund with brass items, flowers and a coconut; (2) a traditional gold thali (mangalsutra) on a plate with flowers and turmeric; (3) nadaswaram and thavil instruments with garlands

#### Royal Vivaha (`telugu`)
- **STYLE:** rich digital painting of a Telugu wedding, maroon, gold and green palette, jasmine and pearl strings, banana stems and flower-string decor, warm light
- **SETTING:** an Andhra temple tower beside a pelli pandiri wedding mandapam decorated with banana stems and flower strings
- **TEXTURE:** deep maroon silk with a gold border and tiny pearl embroidery
- **VENUE:** a decorated wedding mandapam with marigold pillars
- **MOTION:** flower strings sway, lamp flames flicker, petals fall
- **SYMBOL:** a golden kalasam with mango leaves and a coconut, decorated with pearls
- **DIVIDER:** repeating pearl strings with jasmine buds and small gold lotus, maroon and gold
- **SEAL:** a maroon-and-gold round medallion with a pearl border, blank center
- **EVENTS:** (1) talambralu: bowls of pearl-like rice with kumkum; (2) jeelakarra bellam paste on a betel leaf with flowers; (3) decorated brass pots and carved wedding mandapam pillars

#### Mysore Elegance (`kannada`)
- **STYLE:** elegant digital painting of a Kannada wedding, peacock blue-green and gold palette, sandalwood and jasmine, Mysore silk, evening glow
- **SETTING:** the Mysore Palace illuminated at dusk with Chamundi hill behind
- **TEXTURE:** peacock-blue Mysore silk with a gold zari border
- **VENUE:** a palace-style wedding hall entrance with arches and lamps
- **MOTION:** palace lights twinkle on, jasmine petals drift, a soft breeze moves the flags
- **SYMBOL:** an ornate gold Kalasam with a peacock-blue silk wrap
- **DIVIDER:** repeating jasmine and sandalwood-leaf pattern with small gold arches, peacock blue and gold
- **SEAL:** a round gold medallion in the shape of a palace dome, blank center
- **EVENTS:** (1) a palace archway with hanging brass lamps; (2) sandalwood paste bowl, jasmine garland and folded silk; (3) a ritual fire with a kalasa

#### Golden Kasavu (`kerala`)
- **STYLE:** serene digital painting of a Kerala Hindu wedding, cream and gold kasavu palette, soft morning light, coconut palms and backwaters
- **SETTING:** a Kerala temple with a sloped red-tile roof, a nilavilakku lamp in the foreground, coconut palms and still backwaters
- **TEXTURE:** cream handloom cloth with a fine gold kasavu border
- **VENUE:** a traditional Kerala wedding hall (kalyana mandapam) with a tiled roof and flower decor
- **MOTION:** the nilavilakku flames flicker, palm leaves sway, water ripples
- **SYMBOL:** a golden nilavilakku (traditional oil lamp), lit, front view
- **DIVIDER:** a repeating cream-and-gold kasavu border pattern with tiny lamp motifs
- **SEAL:** a round gold medallion with a tiny nilavilakku, blank center
- **EVENTS:** (1) a pookalam flower rangoli; (2) a banana-leaf sadya feast, no people; (3) a thali with flowers beside a lit nilavilakku

#### Raj Mahal (`rajasthani`)
- **STYLE:** opulent digital painting of a Rajasthani royal wedding, saffron, gold and peacock-blue palette, jharokha windows, bandhani and leheriya patterns, golden hour
- **SETTING:** an Udaipur palace over a lake with jharokha windows, peacocks and decorated elephants in the distance
- **TEXTURE:** saffron bandhani silk with gold embroidery
- **VENUE:** a royal haveli courtyard with arches and marigold garlands
- **MOTION:** peacock feathers sway, lake ripples, lamp flames flicker, petals fall
- **SYMBOL:** a Rajasthani-style Ganesha in gold and saffron, front view
- **DIVIDER:** repeating peacock feathers and lotus with small arches, saffron and gold
- **SEAL:** a gold round medallion with a peacock, blank center
- **EVENTS:** (1) an ornate jharokha window arch with lamps; (2) a decorated elephant side view with embroidered cloth, no rider; (3) brass diyas with marigold

#### The Big Fat Punjabi Wedding (`punjabi`)
- **STYLE:** vibrant digital painting of a Punjabi wedding, red, hot pink, orange and gold palette, phulkari embroidery, marigold garlands, joyful festive light
- **SETTING:** a decorated Punjabi haveli courtyard at sunset with mustard fields in the background
- **TEXTURE:** colorful phulkari embroidered cloth
- **VENUE:** a grand marigold-decorated wedding entrance with dhol drums
- **MOTION:** marigold petals fall, dhol drum tassels sway, lights twinkle
- **SYMBOL:** a decorated dhol drum with marigold garlands, front view
- **DIVIDER:** repeating phulkari diamond pattern in red, pink and gold
- **SEAL:** a round red-and-gold medallion with a phulkari star, blank center
- **EVENTS:** (1) a dhol drum with colorful tassels and marigold; (2) red chooda bangles and mehendi-patterned hands only, no face; (3) a decorated baraat horse with embroidered cloth, no rider

#### Shubho Bibaho (`bengali`)
- **STYLE:** graceful digital painting of a Bengali wedding, red, white and gold palette, alpona floor art, conch shell, kans grass, soft light
- **SETTING:** a terracotta temple courtyard with white alpona floor art on red, conch shell and a lit lamp
- **TEXTURE:** white cloth with a red lal-paar border
- **VENUE:** a Bengali wedding pandal with white and red decor
- **MOTION:** lamp flames flicker, kans grass sways, petals drift
- **SYMBOL:** an alpona-style circular motif with a conch shell and vermilion, front view
- **DIVIDER:** a repeating alpona vine and lotus pattern in white-and-red lines
- **SEAL:** a round red medallion with a conch, blank center
- **EVENTS:** (1) alpona floor pattern with a lamp; (2) a shola pith topor crown headgear; (3) a pair of betel leaves with a coconut and mango-leaf pot

#### Mangalashtak (`maharashtrian`)
- **STYLE:** elegant digital painting of a Maharashtrian wedding, emerald green, magenta and gold palette, Paithani peacock border, pearl strings, warm light
- **SETTING:** a traditional Maharashtrian wada courtyard with a tulsi vrindavan and a decorated mandap
- **TEXTURE:** Paithani silk with a peacock border in gold
- **VENUE:** a decorated Maharashtrian wedding hall with floral arches
- **MOTION:** the tulsi lamp flame flickers, peacock border shimmers, petals drift
- **SYMBOL:** a Ganesha in Siddhivinayak style with a gold crown, front view
- **DIVIDER:** repeating Paithani peacock and lotus border in green, magenta and gold
- **SEAL:** a gold round medallion with a pearl border and a peacock, blank center
- **EVENTS:** (1) a folded Paithani silk cloth with a peacock border; (2) mundavalya pearl strings on a cushion; (3) a tulsi vrindavan with a lamp

#### Garba & Forever (`gujarati`)
- **STYLE:** festive digital painting of a Gujarati wedding, magenta, orange, teal and gold palette, mirror work, bandhani, garba night lights
- **SETTING:** a garba night courtyard with glowing lanterns, a central lamp and colorful decor, no people
- **TEXTURE:** bandhani and mirror-work embroidered cloth
- **VENUE:** a vibrant Gujarati wedding venue with lanterns and bandhani canopies
- **MOTION:** lanterns glow and sway, sparks float up, the lamp flame flickers
- **SYMBOL:** a decorated earthen garba pot (garbo) with a lit diya inside, front view
- **DIVIDER:** repeating bandhani dots and mirror-work flowers in magenta and orange
- **SEAL:** a round mirror-work medallion in magenta and gold, blank center
- **EVENTS:** (1) a decorated garbo with a diya; (2) a pair of dandiya sticks with ribbons; (3) bandhani cloth with mirror embroidery

### Muslim

#### Eternal Nikah (`nikah`)
- **STYLE:** serene digital painting of a Muslim wedding, deep emerald, gold and ivory palette, Mughal arches, geometric girih and arabesque patterns, roses, dusk light. **No people, no animals, no calligraphy or script.**
- **SETTING:** a white marble Mughal palace with arches and a dome at dusk, fanous lanterns, rose petals
- **TEXTURE:** emerald velvet with fine gold arabesque embroidery
- **VENUE:** a grand arched banquet hall entrance with lanterns and roses
- **MOTION:** lanterns glow and sway, rose petals drift, a thin wisp of oud smoke rises
- **SYMBOL:** a crescent and star inside an ornate gold arabesque medallion, front view
- **DIVIDER:** a repeating geometric girih pattern with small arches, emerald and gold
- **SEAL:** a round gold medallion with an eight-pointed star pattern, blank center
- **EVENTS:** (1) an ornate closed book stand (rehal) with rose petals, no readable text; (2) a jewelry casket with two rings and roses; (3) a floral arch with hanging lanterns

### Christian

#### Heavenly Vows (`christian`)
- **STYLE:** ethereal digital painting of a Christian wedding, white, sky blue and soft gold palette, stained-glass light, white lilies and roses, doves
- **SETTING:** the interior of a stone church with a rose window, an aisle lined with candles and white flowers, rays of colored light
- **TEXTURE:** white satin with soft lace and a pale gold border
- **VENUE:** a stone church entrance with flower arrangements and an arched oak door
- **MOTION:** candle flames flicker, dust motes float in the stained-glass light, a dove flies slowly across
- **SYMBOL:** a floral cross made of white lilies and roses, front view
- **DIVIDER:** repeating white lilies and olive branches with a thin gold line
- **SEAL:** a round pale-gold medallion with a small cross and olive leaves, blank center
- **EVENTS:** (1) two wedding rings on an open prayer book, blurred pages, no readable text; (2) a bouquet of white roses and lilies with a ribbon; (3) decorated wooden church doors with flowers

### Modern

#### Our Little Love Story (`modern`)
- **STYLE:** minimal modern illustration in soft blush, cream and dusty rose, thin line art, pastel gradients, airy
- **SETTING:** a minimal arch with pampas grass and soft abstract circles
- **TEXTURE:** a soft blush paper texture with faint watercolor
- **VENUE:** a modern white venue with a floral arch and fairy lights
- **MOTION:** pampas grass sways, soft bubbles float upward
- **SYMBOL:** a single-line-art heart with a small botanical sprig
- **DIVIDER:** a thin line-art botanical vine with tiny leaves, rose gold
- **SEAL:** a round rose-gold medallion with a tiny heart, blank center
- **EVENTS:** (1) two champagne glasses clinking, minimalist; (2) wedding rings on a ceramic dish; (3) a floral arch

#### Happily Ever After (`fairytale`)
- **STYLE:** dreamy fairytale digital painting, lilac, pink and gold palette, twilight sky, glowing fairy lights, sparkles
- **SETTING:** a fairytale castle on a hill at twilight with stars and a crescent moon and a winding path
- **TEXTURE:** lilac velvet with tiny gold stars
- **VENUE:** a castle gate with lanterns and a flower-lined path
- **MOTION:** stars twinkle, fairy lights glow, soft sparkles drift upward
- **SYMBOL:** a small gold crown with a star, front view
- **DIVIDER:** repeating tiny stars and curling vines, lilac and gold
- **SEAL:** a round lilac and gold medallion with a crown, blank center
- **EVENTS:** (1) a glass carriage; (2) a castle gate with lanterns; (3) a ring inside a glowing glass slipper

#### The Wedding Movie (`cinematic`)
- **STYLE:** dark, moody cinematic digital painting, black and gold palette, volumetric spotlight beams, film grain, red velvet curtain accents, film-poster look
- **SETTING:** an empty old cinema theatre with a velvet curtain and spotlight beams cutting through haze, no people
- **TEXTURE:** black velvet with fine gold thread
- **VENUE:** a grand theatre entrance with marquee lights, no readable text
- **MOTION:** spotlight beams sweep slowly, dust floats in the light, marquee bulbs blink
- **SYMBOL:** a gold clapperboard (blank), front view
- **DIVIDER:** a repeating film-strip border in gold on transparent
- **SEAL:** a round gold film-reel medallion, blank center
- **EVENTS:** (1) a gold clapperboard, blank; (2) a vintage film reel; (3) two cinema tickets and a popcorn bucket, blank tickets

## 4. A complete worked example (Divine Muhurtham, intro page)

> rich detailed digital painting of a South Indian Tamil wedding, gold, maroon, ivory and green palette, warm sunrise light, jasmine and orange kanakambaram garlands, brass kuthuvilakku lamps, mango-leaf thoranam. Grand symmetrical establishing view of a Madurai-style temple gopuram courtyard with banana-leaf pillars and kolam on the floor, ornate decorative elements framing the top and bottom, golden light, vertical 9:16, large calm empty area in the center for text, no text, no letters, no people, no faces, no watermark, no logo

Midjourney: add `--ar 9:16 --style raw --v 7` (or your current version).

Then animate it (image-to-video):

> lamp flames flicker, jasmine petals drift down, temple flags sway slightly. Very slow camera push-in, seamless loop, subtle realistic motion, no people appear, no text.

## 5. Order of work
1. Generate `intro` for a template and approve the look.
2. Generate the other pages using that image as a style reference, or the same STYLE text.
3. Generate cut-outs and remove the backgrounds.
4. Animate `intro`, `closing` and (optional) `scratch`.
5. Export to WebP and MP4 at the sizes above, put them in `public/art/<template-id>/`, and tell me. I'll wire up the full-screen image pages and video backgrounds.
