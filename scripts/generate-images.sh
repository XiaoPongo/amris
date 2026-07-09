#!/bin/bash
# Generate luxury editorial images for Amri's website.
# Run in background; each image takes ~15-30s.

set -e
OUT=/home/z/my-project/public/images
mkdir -p "$OUT"

echo "[$(date +%T)] Starting image generation..."

# 1. Home hero — cinematic draped emerald silk with gold zari embroidery
z-ai image -p "Luxury editorial photography of a deep emerald green silk saree draped elegantly with rich folds, intricate antique gold zari embroidery along the border, soft cinematic side lighting, dark moody atmosphere, premium silk texture with subtle sheen, royal Indian heritage textile, shot on medium format, shallow depth of field, museum quality, no people, no text" -o "$OUT/hero-silk.jpg" -s 1440x720 &

# 2. Atelier portrait — woman selecting/examining silk textiles
z-ai image -p "Cinematic editorial portrait of an elegant Indian woman artisan in her 30s with hair in a low bun, wearing an ivory silk blouse, gently examining a folded deep emerald silk textile with gold embroidery, hands close to fabric, warm low-key lighting from a single window, dark luxurious atelier background with shelves of folded textiles, shot on 85mm lens, shallow depth of field, Sabyasachi editorial mood, museum quality, no text" -o "$OUT/atelier-portrait.jpg" -s 768x1344 &

# 3. Drupathi Vastra hero — extreme macro of handwoven silk with gold zari
z-ai image -p "Extreme macro photograph of handwoven Kanchipuram silk fabric, deep emerald green base with intricate antique gold zari floral motifs and peacock patterns, visible weave texture, luxurious silk sheen catching warm light, traditional Indian textile craftsmanship, museum quality detail, no people, no text" -o "$OUT/dv-hero.jpg" -s 1440x720 &

# 4. Crochet hero — handmade crochet textile
z-ai image -p "Artistic editorial photograph of intricate handmade cream ivory crochet textile draped softly, delicate openwork patterns, fine cotton thread, warm directional lighting creating soft shadows through the crochet holes, dark green background for contrast, luxury craft aesthetic, no people, no text" -o "$OUT/crochet-hero.jpg" -s 1024x1024 &

wait
echo "[$(date +%T)] Batch 1 done."

# 5. Kanchipuram silk
z-ai image -p "Macro detail of a Kanchipuram silk saree, deep emerald green with antique gold zari temple border and peacock motifs, traditional South Indian weaving, premium silk sheen, luxury textile closeup, no people, no text" -o "$OUT/saree-kanchipuram.jpg" -s 1024x1024 &

# 6. Banarasi silk
z-ai image -p "Macro detail of a Banarasi silk saree from Varanasi, deep maroon red with antique gold brocade floral jaal pattern, intricate Mughal-inspired motifs, premium silk sheen, luxury textile closeup, no people, no text" -o "$OUT/saree-banarasi.jpg" -s 1024x1024 &

# 7. Chanderi silk
z-ai image -p "Macro detail of a Chanderi silk saree, soft pastel mint green with delicate antique gold butis scattered, sheer lightweight texture, traditional Madhya Pradesh weaving, luxury textile closeup, no people, no text" -o "$OUT/saree-chanderi.jpg" -s 1024x1024 &

# 8. Maheshwari silk
z-ai image -p "Macro detail of a Maheshwari silk saree, deep teal blue with antique gold reversible border, geometric floral motifs, traditional Madhya Pradesh handloom, luxury textile closeup, no people, no text" -o "$OUT/saree-maheshwari.jpg" -s 1024x1024 &

wait
echo "[$(date +%T)] Batch 2 done."

# 9. Tussar silk
z-ai image -p "Macro detail of a Tussar silk saree, natural raw silk in warm golden beige tone with handpainted floral motifs in antique gold and rust, visible slub texture, Bhagalpur handloom, organic earthy luxury, no people, no text" -o "$OUT/saree-tussar.jpg" -s 1024x1024 &

# 10. Pochampally ikat
z-ai image -p "Macro detail of a Pochampally ikat saree, deep emerald green with geometric antique gold and ivory ikat patterns, traditional Telangana double ikat weaving, premium silk sheen, luxury textile closeup, no people, no text" -o "$OUT/saree-pochampally.jpg" -s 1024x1024 &

# 11. Kerala Kasavu
z-ai image -p "Macro detail of a Kerala Kasavu saree, pure cream white cotton with antique gold zari kasavu border, simple elegant mundu style, traditional Kerala textile, soft natural cotton texture, luxury closeup, no people, no text" -o "$OUT/saree-kasavu.jpg" -s 1024x1024 &

# 12. Linen saree
z-ai image -p "Macro detail of a luxury linen saree in soft sage green with subtle antique gold thread work, natural linen texture with visible weave, breathable drape, contemporary Indian handloom, no people, no text" -o "$OUT/saree-linen.jpg" -s 1024x1024 &

wait
echo "[$(date +%T)] Batch 3 done."

# 13. Pure cotton
z-ai image -p "Macro detail of a handwoven pure cotton saree in earthy olive green with traditional antique gold block print floral motifs, natural matte cotton texture, artisan Indian handloom, organic luxury, no people, no text" -o "$OUT/saree-cotton.jpg" -s 1024x1024 &

# 14. Customization — hand embroidery closeup
z-ai image -p "Macro closeup of hands doing intricate antique gold zardozi hand embroidery on deep emerald silk, fine needle and metallic gold thread, traditional Indian craftsmanship, warm directional light, luxury atelier, no faces visible, no text" -o "$OUT/custom-embroidery.jpg" -s 1024x1024 &

# 15. Weaving village
z-ai image -p "Atmospheric photograph of a traditional Indian handloom weaving village in soft early morning light, weathered wooden looms visible through open doorways, folded colorful silks stacked, no people visible, documentary editorial mood, antique warm tones, no text" -o "$OUT/weaving-village.jpg" -s 1344x768 &

wait
echo "[$(date +%T)] All images generated."
ls -lh "$OUT"
