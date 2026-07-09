#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Generate luxury editorial images for Amri's website.
 * Uses z-ai-web-dev-sdk with parallel generation for speed.
 */
const ZAI = require("z-ai-web-dev-sdk").default;
const fs = require("fs");
const path = require("path");

const OUT = "/home/z/my-project/public/images";
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

const IMAGES = [
  {
    name: "hero-silk.jpg",
    size: "1344x768",
    prompt:
      "Luxury editorial photography of a deep emerald green silk saree draped elegantly with rich folds, intricate antique gold zari embroidery along the border, soft cinematic side lighting, dark moody atmosphere, premium silk texture with subtle sheen, royal Indian heritage textile, shot on medium format, shallow depth of field, museum quality, no people, no text",
  },
  {
    name: "atelier-portrait.jpg",
    size: "768x1344",
    prompt:
      "Cinematic editorial portrait of an elegant Indian woman artisan in her 30s with hair in a low bun, wearing an ivory silk blouse, gently examining a folded deep emerald silk textile with gold embroidery, hands close to fabric, warm low-key lighting from a single window, dark luxurious atelier background with shelves of folded textiles, shot on 85mm lens, shallow depth of field, Sabyasachi editorial mood, museum quality, no text",
  },
  {
    name: "dv-hero.jpg",
    size: "1344x768",
    prompt:
      "Extreme macro photograph of handwoven Kanchipuram silk fabric, deep emerald green base with intricate antique gold zari floral motifs and peacock patterns, visible weave texture, luxurious silk sheen catching warm light, traditional Indian textile craftsmanship, museum quality detail, no people, no text",
  },
  {
    name: "crochet-hero.jpg",
    size: "1024x1024",
    prompt:
      "Artistic editorial photograph of intricate handmade cream ivory crochet textile draped softly, delicate openwork patterns, fine cotton thread, warm directional lighting creating soft shadows through the crochet holes, dark green background for contrast, luxury craft aesthetic, no people, no text",
  },
  {
    name: "saree-kanchipuram.jpg",
    size: "1024x1024",
    prompt:
      "Macro detail of a Kanchipuram silk saree, deep emerald green with antique gold zari temple border and peacock motifs, traditional South Indian weaving, premium silk sheen, luxury textile closeup, no people, no text",
  },
  {
    name: "saree-banarasi.jpg",
    size: "1024x1024",
    prompt:
      "Macro detail of a Banarasi silk saree from Varanasi, deep maroon red with antique gold brocade floral jaal pattern, intricate Mughal-inspired motifs, premium silk sheen, luxury textile closeup, no people, no text",
  },
  {
    name: "saree-chanderi.jpg",
    size: "1024x1024",
    prompt:
      "Macro detail of a Chanderi silk saree, soft pastel mint green with delicate antique gold butis scattered, sheer lightweight texture, traditional Madhya Pradesh weaving, luxury textile closeup, no people, no text",
  },
  {
    name: "saree-maheshwari.jpg",
    size: "1024x1024",
    prompt:
      "Macro detail of a Maheshwari silk saree, deep teal blue with antique gold reversible border, geometric floral motifs, traditional Madhya Pradesh handloom, luxury textile closeup, no people, no text",
  },
  {
    name: "saree-tussar.jpg",
    size: "1024x1024",
    prompt:
      "Macro detail of a Tussar silk saree, natural raw silk in warm golden beige tone with handpainted floral motifs in antique gold and rust, visible slub texture, Bhagalpur handloom, organic earthy luxury, no people, no text",
  },
  {
    name: "saree-pochampally.jpg",
    size: "1024x1024",
    prompt:
      "Macro detail of a Pochampally ikat saree, deep emerald green with geometric antique gold and ivory ikat patterns, traditional Telangana double ikat weaving, premium silk sheen, luxury textile closeup, no people, no text",
  },
  {
    name: "saree-kasavu.jpg",
    size: "1024x1024",
    prompt:
      "Macro detail of a Kerala Kasavu saree, pure cream white cotton with antique gold zari kasavu border, simple elegant mundu style, traditional Kerala textile, soft natural cotton texture, luxury closeup, no people, no text",
  },
  {
    name: "saree-linen.jpg",
    size: "1024x1024",
    prompt:
      "Macro detail of a luxury linen saree in soft sage green with subtle antique gold thread work, natural linen texture with visible weave, breathable drape, contemporary Indian handloom, no people, no text",
  },
  {
    name: "saree-cotton.jpg",
    size: "1024x1024",
    prompt:
      "Macro detail of a handwoven pure cotton saree in earthy olive green with traditional antique gold block print floral motifs, natural matte cotton texture, artisan Indian handloom, organic luxury, no people, no text",
  },
  {
    name: "custom-embroidery.jpg",
    size: "1024x1024",
    prompt:
      "Macro closeup of hands doing intricate antique gold zardozi hand embroidery on deep emerald silk, fine needle and metallic gold thread, traditional Indian craftsmanship, warm directional light, luxury atelier, no faces visible, no text",
  },
  {
    name: "weaving-village.jpg",
    size: "1344x768",
    prompt:
      "Atmospheric photograph of a traditional Indian handloom weaving village in soft early morning light, weathered wooden looms visible through open doorways, folded colorful silks stacked, no people visible, documentary editorial mood, antique warm tones, no text",
  },
];

async function generateOne(zai, item) {
  const outPath = path.join(OUT, item.name);
  if (fs.existsSync(outPath)) {
    console.log(`[skip] ${item.name} (already exists)`);
    return { ok: true, name: item.name, skipped: true };
  }
  try {
    const t0 = Date.now();
    const response = await zai.images.generations.create({
      prompt: item.prompt,
      size: item.size,
    });
    const b64 = response.data[0].base64;
    const buf = Buffer.from(b64, "base64");
    fs.writeFileSync(outPath, buf);
    const dt = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(`[ok]   ${item.name}  (${(buf.length / 1024).toFixed(0)} KB, ${dt}s)`);
    return { ok: true, name: item.name };
  } catch (e) {
    console.error(`[fail] ${item.name}: ${e.message}`);
    return { ok: false, name: item.name, error: e.message };
  }
}

async function main() {
  console.log(`Generating ${IMAGES.length} images (sequential, with delays)...`);
  const zai = await ZAI.create();

  const results = [];
  for (let i = 0; i < IMAGES.length; i++) {
    const item = IMAGES[i];
    console.log(`\n[${i + 1}/${IMAGES.length}] ${item.name}`);
    const r = await generateOne(zai, item);
    results.push(r);
    // small delay between requests to avoid rate limiting
    if (i < IMAGES.length - 1) {
      await new Promise((res) => setTimeout(res, 1500));
    }
  }

  const ok = results.filter((r) => r.ok).length;
  const failed = results.filter((r) => !r.ok);
  console.log(`\n=== Done: ${ok}/${IMAGES.length} succeeded ===`);
  if (failed.length) {
    console.log("Failed:");
    failed.forEach((f) => console.log(`  - ${f.name}: ${f.error}`));
  }
}

main().catch((e) => {
  console.error("Fatal:", e);
  process.exit(1);
});
