/* ==========================================================================
   DecoNest — Premium Home Decor
   Vanilla JS storefront: routing, catalogue, cart, wishlist, checkout
   ========================================================================== */

(function () {
  'use strict';

  /* ---------------------------------------------------------------- images */

  const U = (id, w) => 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=' + (w || 900) + '&q=80';

  const ART = {
    'wall-art': { bg: ['#F1E9DC', '#E0D3C1'], glyph: '<rect x="330" y="420" width="240" height="310"/><path d="M370 690l70-120 50 70 40-40 60 90"/>' },
    lighting: { bg: ['#F3EADB', '#E4D5BE'], glyph: '<path d="M450 470v210"/><path d="M390 680h120"/><path d="M360 470h180l-40-90h-100z"/><path d="M420 680v34h60v-34"/>' },
    vases: { bg: ['#F1E7DA', '#DCCBB6'], glyph: '<path d="M405 470h90l-12 62c40 40 40 130 0 168h-66c-40-38-40-128 0-168z"/><path d="M450 470v-58"/><path d="M450 428l-32-42"/><path d="M450 440l36-48"/>' },
    plants: { bg: ['#EFEADC', '#D9D6C2'], glyph: '<path d="M392 618h116l-16 112h-84z"/><path d="M450 618v-88"/><path d="M450 572c-52 0-72-42-62-82 42 0 62 30 62 82Z"/><path d="M450 540c52 0 72-42 62-82-42 0-62 30-62 82Z"/>' },
    mirrors: { bg: ['#F0E9E0', '#DCD2C4'], glyph: '<ellipse cx="450" cy="590" rx="112" ry="152"/><ellipse cx="450" cy="590" rx="92" ry="132"/><path d="M418 706l-30 52M482 706l30 52"/>' },
    cushions: { bg: ['#F2EBDD', '#E2D4BE'], glyph: '<rect x="352" y="468" width="196" height="196" rx="26"/><path d="M352 468l42 42M548 468l-42 42M352 664l42-42M548 664l-42-42"/>' },
    rugs: { bg: ['#F1E8DB', '#DED1BE'], glyph: '<rect x="330" y="500" width="240" height="180" rx="8"/><path d="M352 542h196M352 582h196M352 622h196"/>' },
    clocks: { bg: ['#F2EBDF', '#E1D4C0'], glyph: '<circle cx="450" cy="592" r="122"/><path d="M450 592v-72"/><path d="M450 592l54 30"/><path d="M450 470v-16"/>' },
    'table-decor': { bg: ['#F1E9DD', '#DFD2BF'], glyph: '<path d="M330 556h240c0 72-50 122-120 122s-120-50-120-122Z"/><path d="M450 678v42"/><path d="M388 720h124"/>' },
    storage: { bg: ['#F1EADD', '#DED0BC'], glyph: '<path d="M352 540h196l-20 162H372z"/><path d="M352 540c0-22 196-22 196 0"/><path d="M400 560v142M450 560v142M500 560v142"/>' },
    living: { bg: ['#F2EBDF', '#E0D5C4'], glyph: '<path d="M300 600h300"/><path d="M330 600v-90h240v90"/><path d="M370 510v-60h160v60"/><path d="M330 600v70M570 600v70"/>' }
  };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function artUrl(cat, name) {
    const a = ART[cat] || ART.living;
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1100">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + a.bg[0] + '"/><stop offset="1" stop-color="' + a.bg[1] + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="900" height="1100" fill="url(#g)"/>' +
      '<path d="M250 980V520a200 200 0 0 1 400 0v460" fill="none" stroke="#A68B70" stroke-width="2" opacity=".45"/>' +
      '<g fill="none" stroke="#A68B70" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".95">' + a.glyph + '</g>' +
      '<text x="450" y="1032" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="#292725" opacity=".7">' + esc(name || 'DecoNest') + '</text>' +
      '<text x="450" y="72" text-anchor="middle" font-family="Helvetica, Arial" font-size="16" letter-spacing="9" fill="#292725" opacity=".45">DECONEST</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function dnImgError(img) {
    img.onerror = null;
    img.src = artUrl(img.getAttribute('data-cat') || 'living', img.getAttribute('data-name') || 'DecoNest');
  }
  window.dnImgError = dnImgError;

  const imgAttrs = (cat, name) => 'data-cat="' + cat + '" data-name="' + esc(name) + '" onerror="dnImgError(this)"';

  /* ---------------------------------------------------------------- data */

  const CATEGORIES = [
    { id: 'wall-art', name: 'Wall Art & Paintings', short: 'Wall Art', blurb: 'Framed prints, canvases and sculptural panels that anchor a room.', img: U('photo-1513519245088-0e12902e5a38', 700) },
    { id: 'lighting', name: 'Lamps & Lighting', short: 'Lighting', blurb: 'Warm pools of light, from bedside table lamps to sculptural pendants.', img: U('photo-1540932239986-30128078f3c5', 700) },
    { id: 'vases', name: 'Vases & Decorative Accessories', short: 'Vases', blurb: 'Hand-thrown stoneware and hand-blown glass in quiet, earthy glazes.', img: U('photo-1578500494198-246f612d3b3d', 700) },
    { id: 'plants', name: 'Plants & Planters', short: 'Planters', blurb: 'Tactile pots and planters that let greenery take centre stage.', img: U('photo-1485955900006-10f4d324d411', 700) },
    { id: 'mirrors', name: 'Mirrors', short: 'Mirrors', blurb: 'Organic shapes and slim frames that bounce light through a space.', img: U('photo-1618220179428-22790b461013', 700) },
    { id: 'cushions', name: 'Cushions & Throws', short: 'Textiles', blurb: 'Velvet, linen and bouclé layers for a sofa that feels lived in.', img: U('photo-1584100936595-c0654b55a2e2', 700) },
    { id: 'rugs', name: 'Rugs & Carpets', short: 'Rugs', blurb: 'Handwoven wool, jute and hand-knotted pieces that ground a room.', img: U('photo-1600166898405-da9535204843', 700) },
    { id: 'clocks', name: 'Clocks', short: 'Clocks', blurb: 'Silent-sweep movements in brass, oak and powder-coated steel.', img: U('photo-1567016376408-0226e4d0c1ea', 700) },
    { id: 'table-decor', name: 'Table Decor', short: 'Table Decor', blurb: 'Bowls, sculptures and bookends for the surfaces you actually use.', img: U('photo-1616627561839-074385245ff6', 700) },
    { id: 'storage', name: 'Storage & Organizers', short: 'Storage', blurb: 'Woven baskets, trays and jars that keep the everyday out of sight.', img: U('photo-1581783898377-1c85bf937427', 700) }
  ];

  const RAW_PRODUCTS = [
    { id: 'aura-table-lamp', name: 'Aura Table Lamp', cat: 'lighting', price: 2899, mrp: 3999, rating: 4.8, reviews: 214, material: 'Brushed brass & linen shade', dims: 'H 48 × Ø 28 cm', desc: 'A sculptural table lamp with a hand-finished brass base and a warm linen shade. It throws a soft, golden pool of light that flatters both a reading chair and a bedside table.', colors: [['Brass', '#B08D57'], ['Matte Black', '#2C2A28'], ['Ivory', '#EDE4D6']], stock: 'in', flags: ['trending', 'bestseller'], rooms: ['living', 'bedroom', 'reading'], pop: 98, imgs: ['photo-1507473885765-e6ed057f782c', 'photo-1540932239986-30128078f3c5', 'photo-1513506003901-1e6a229e2d15'] },
    { id: 'sculptural-ceramic-vase', name: 'Sculptural Ceramic Vase', cat: 'vases', price: 1599, mrp: 2199, rating: 4.7, reviews: 168, material: 'Hand-thrown stoneware', dims: 'H 32 × W 18 cm', desc: 'An asymmetric stoneware vessel, thrown by hand and glazed in a matte mineral finish. Beautiful empty, better with a single stem.', colors: [['Ivory', '#EDE5D8'], ['Sand', '#D8C6AC'], ['Charcoal', '#3A3836']], stock: 'in', flags: ['trending', 'editor'], rooms: ['living', 'dining'], pop: 96, imgs: ['photo-1578500494198-246f612d3b3d', 'photo-1616627561950-9f746e330187', 'photo-1581783898377-1c85bf937427'] },
    { id: 'abstract-canvas-art', name: 'Abstract Canvas Art', cat: 'wall-art', price: 4299, mrp: 5999, rating: 4.6, reviews: 92, material: 'Cotton canvas & oak frame', dims: 'W 90 × H 120 cm', desc: 'A tonal abstract in warm clay and sand, painted with a palette-knife texture and framed in solid oak. Wired and ready to hang.', colors: null, stock: 'in', flags: ['trending'], rooms: ['living', 'workspace'], pop: 90, imgs: ['photo-1541961017774-22349e4a1262', 'photo-1579783902614-a3fb3927b6a5', 'photo-1513519245088-0e12902e5a38'] },
    { id: 'organic-wall-mirror', name: 'Organic Wall Mirror', cat: 'mirrors', price: 5999, mrp: 7999, rating: 4.9, reviews: 141, material: 'Mango wood & bevelled glass', dims: 'H 80 × W 56 cm', desc: 'A soft-edged pebble form in mango wood with a hand-applied finish. Hung in a hallway or above a console, it doubles the light in the room.', colors: null, stock: 'in', flags: ['trending', 'editor'], rooms: ['bedroom', 'living', 'reading'], pop: 95, imgs: ['photo-1618220179428-22790b461013', 'photo-1616486029423-aaa4789e8c9a', 'photo-1616486338812-3dadae4b4ace'] },
    { id: 'nordic-floor-lamp', name: 'Nordic Floor Lamp', cat: 'lighting', price: 7499, mrp: 9999, rating: 4.7, reviews: 187, material: 'Ash wood & cotton shade', dims: 'H 158 × Ø 42 cm', desc: 'A slim ash-wood stem with an oversized cotton drum that diffuses light evenly. The dimmer sits on the cord, so the mood is always in your hands.', colors: [['Natural', '#D9C7A8'], ['Charcoal', '#3B3835']], stock: 'low', flags: ['bestseller'], rooms: ['living', 'bedroom', 'reading'], pop: 93, imgs: ['photo-1513506003901-1e6a229e2d15', 'photo-1507473885765-e6ed057f782c', 'photo-1540932239986-30128078f3c5'] },
    { id: 'minimalist-wall-clock', name: 'Minimalist Wall Clock', cat: 'clocks', price: 1499, mrp: 1999, rating: 4.5, reviews: 203, material: 'Powder-coated steel', dims: 'Ø 30 cm', desc: 'A flush, frameless dial with a completely silent sweep movement. The hands are milled to a whisper so nothing ticks in a quiet room.', colors: [['Charcoal', '#2F2D2B'], ['Bone', '#E9E1D4']], stock: 'in', flags: ['bestseller', 'trending'], rooms: ['workspace', 'living'], pop: 88, imgs: ['photo-1567016376408-0226e4d0c1ea', 'photo-1493857671505-72967e2e2760', 'photo-1513694203232-719a280e022f'] },
    { id: 'decorative-ceramic-bowl', name: 'Decorative Ceramic Bowl', cat: 'table-decor', price: 1299, mrp: 1799, rating: 4.6, reviews: 118, material: 'Glazed ceramic', dims: 'Ø 24 × H 9 cm', desc: 'A low, generous bowl with a reactive glaze that pools differently on every piece. Made for keys at the door or fruit on the table.', colors: null, stock: 'in', flags: ['bestseller'], rooms: ['dining', 'living'], pop: 86, imgs: ['photo-1578500494198-246f612d3b3d', 'photo-1616627561950-9f746e330187', 'photo-1581783898377-1c85bf937427'] },
    { id: 'indoor-plant-pot', name: 'Indoor Plant Pot', cat: 'plants', price: 1199, mrp: 1699, rating: 4.4, reviews: 245, material: 'Matte stoneware', dims: 'Ø 20 × H 22 cm', desc: 'A quiet stoneware planter with a matching saucer and drainage hole. The matte surface hides water marks and looks better the longer you own it.', colors: [['Chalk', '#E8E1D4'], ['Terracotta', '#B5764F'], ['Stone', '#A9A296']], stock: 'in', flags: ['bestseller'], rooms: ['living', 'workspace', 'bedroom'], pop: 89, imgs: ['photo-1485955900006-10f4d324d411', 'photo-1615874959474-d609969a20ed', 'photo-1509423350716-97f2360af2d4'] },
    { id: 'luxury-cushion-set', name: 'Luxury Cushion Set', cat: 'cushions', price: 1799, mrp: 2499, rating: 4.6, reviews: 312, material: 'Cotton velvet, set of 3', dims: '45 × 45 cm each', desc: 'Three feather-filled cushions in tonal velvet and brushed linen, chosen to layer without matching. Covers have concealed zips and are removable.', colors: [['Oat', '#D9CBB6'], ['Rust', '#A65A3C'], ['Sage', '#93A084'], ['Ink', '#33322F']], stock: 'in', flags: ['bestseller', 'trending'], rooms: ['living', 'bedroom', 'reading'], pop: 97, imgs: ['photo-1584100936595-c0654b55a2e2', 'photo-1616627561950-9f746e330187', 'photo-1586023492125-27b2c045efd7'] },
    { id: 'modern-table-sculpture', name: 'Modern Table Sculpture', cat: 'table-decor', price: 2799, mrp: 3799, rating: 4.8, reviews: 87, material: 'Cast brass & marble', dims: 'H 30 × W 14 cm', desc: 'An abstract balance of cast brass and a honed marble base. Heavy enough to feel permanent, quiet enough to sit on a stack of books.', colors: null, stock: 'low', flags: ['editor'], rooms: ['living', 'workspace'], pop: 84, imgs: ['photo-1616627561839-074385245ff6', 'photo-1578500494198-246f612d3b3d', 'photo-1615529182904-14819c35db37'] },
    { id: 'monochrome-line-art-print', name: 'Monochrome Line Art Print', cat: 'wall-art', price: 1899, mrp: 2499, rating: 4.5, reviews: 76, material: 'Archival print, oak frame', dims: 'W 50 × H 70 cm', desc: 'A single continuous line study on archival cotton paper, framed in oak with museum glass. Subtle enough for a hallway, strong enough for an office.', colors: null, stock: 'in', flags: ['new'], rooms: ['workspace', 'living'], pop: 78, imgs: ['photo-1578321272176-b7bbc0679853', 'photo-1513519245088-0e12902e5a38', 'photo-1541961017774-22349e4a1262'] },
    { id: 'golden-arch-wall-panel', name: 'Golden Arch Wall Panel', cat: 'wall-art', price: 3599, mrp: 4799, rating: 4.7, reviews: 58, material: 'Hand-finished iron', dims: 'W 45 × H 110 cm', desc: 'A slim arch in hand-brushed metal with a soft antique patina. Made to order in small batches, so no two panels share quite the same finish.', colors: [['Antique Gold', '#B4925C'], ['Blackened Steel', '#3A3835']], stock: 'order', flags: ['new', 'editor'], rooms: ['living', 'bedroom'], pop: 82, imgs: ['photo-1618221195710-dd6b41faaea6', 'photo-1616486338812-3dadae4b4ace', 'photo-1615529182904-14819c35db37'] },
    { id: 'halo-pendant-light', name: 'Halo Pendant Light', cat: 'lighting', price: 5299, mrp: 6999, rating: 4.6, reviews: 64, material: 'Opal glass & steel', dims: 'Ø 42 × H 30 cm', desc: 'A hand-blown opal globe on a slim steel stem, with a two-metre adjustable drop. Hung low over a table, it turns dinner into an occasion.', colors: null, stock: 'in', flags: ['new'], rooms: ['dining', 'living'], pop: 80, imgs: ['photo-1524484485831-a92ffc0de03f', 'photo-1540932239986-30128078f3c5', 'photo-1507473885765-e6ed057f782c'] },
    { id: 'amber-glass-bud-vase', name: 'Amber Glass Bud Vase', cat: 'vases', price: 899, mrp: 1299, rating: 4.3, reviews: 132, material: 'Hand-blown glass', dims: 'H 16 × Ø 9 cm', desc: 'A small hand-blown vessel in warm amber glass. Set a single dried stem in it and it will hold its own on any surface.', colors: [['Amber', '#B4803C'], ['Smoke', '#7D7A74'], ['Clear', '#E4E2DD']], stock: 'in', flags: ['new'], rooms: ['living', 'bedroom', 'reading'], pop: 74, imgs: ['photo-1616627561839-074385245ff6', 'photo-1578500494198-246f612d3b3d', 'photo-1616627561950-9f746e330187'] },
    { id: 'ribbed-stoneware-vase-set', name: 'Ribbed Stoneware Vase Set', cat: 'vases', price: 2499, mrp: 3299, rating: 4.8, reviews: 97, material: 'Ribbed stoneware', dims: 'H 26 & 18 cm (set of 2)', desc: 'Two hand-ribbed stoneware vessels in a sand glaze, designed to sit together or apart. Grouped on a console they read as one sculpture.', colors: [['Sand', '#D5C3A8'], ['Ivory', '#EDE5D7']], stock: 'in', flags: ['editor'], rooms: ['living', 'dining'], pop: 85, imgs: ['photo-1581783898377-1c85bf937427', 'photo-1616627561839-074385245ff6', 'photo-1578500494198-246f612d3b3d'] },
    { id: 'terracotta-planter-trio', name: 'Terracotta Planter Trio', cat: 'plants', price: 1699, mrp: 2299, rating: 4.5, reviews: 121, material: 'Terracotta', dims: 'Ø 12–18 cm (set of 3)', desc: 'Three unglazed terracotta pots that breathe with the soil and patina beautifully with age. Supplied with matching saucers.', colors: null, stock: 'in', flags: [], rooms: ['living', 'bedroom'], pop: 76, imgs: ['photo-1615874959474-d609969a20ed', 'photo-1485955900006-10f4d324d411', 'photo-1509423350716-97f2360af2d4'] },
    { id: 'woven-hanging-planter', name: 'Woven Hanging Planter', cat: 'plants', price: 999, mrp: 1399, rating: 4.2, reviews: 89, material: 'Seagrass & cotton', dims: 'H 70 cm', desc: 'A hand-knotted macramé hanger with a seagrass basket, made to trail greenery in a bright corner. Cotton cord, wooden ring, no plastic.', colors: null, stock: 'in', flags: ['new'], rooms: ['living', 'workspace'], pop: 70, imgs: ['photo-1509423350716-97f2360af2d4', 'photo-1615874959474-d609969a20ed', 'photo-1485955900006-10f4d324d411'] },
    { id: 'arched-full-length-mirror', name: 'Arched Full-Length Mirror', cat: 'mirrors', price: 9999, mrp: 13499, rating: 4.9, reviews: 74, material: 'Iron frame & glass', dims: 'H 180 × W 70 cm', desc: 'A tall arch in a slim iron frame, leaning or wall-mounted. The bevelled edge catches light and makes even a small bedroom feel generous.', colors: [['Black', '#2E2C2A'], ['Brushed Brass', '#B08D57']], stock: 'low', flags: ['trending'], rooms: ['bedroom', 'reading'], pop: 91, imgs: ['photo-1616486029423-aaa4789e8c9a', 'photo-1618220179428-22790b461013', 'photo-1616594039964-ae9021a400a0'] },
    { id: 'brass-round-mirror', name: 'Brass Round Mirror', cat: 'mirrors', price: 4499, mrp: 5999, rating: 4.6, reviews: 66, material: 'Antique brass', dims: 'Ø 60 cm', desc: 'A simple circle in antiqued brass with a hidden French cleat. The kind of mirror that makes a hallway feel intentional.', colors: null, stock: 'in', flags: [], rooms: ['living', 'bedroom'], pop: 79, imgs: ['photo-1616486338812-3dadae4b4ace', 'photo-1618220179428-22790b461013', 'photo-1615529182904-14819c35db37'] },
    { id: 'linen-throw-blanket', name: 'Linen Throw Blanket', cat: 'cushions', price: 2299, mrp: 3199, rating: 4.7, reviews: 143, material: 'Belgian linen', dims: '130 × 170 cm', desc: 'A stonewashed linen throw that softens with every wash and drapes without bulk. Long enough to share on a wide sofa.', colors: [['Natural', '#D8CBB6'], ['Clay', '#B0795C'], ['Olive', '#8C9070']], stock: 'in', flags: ['editor'], rooms: ['living', 'bedroom', 'reading'], pop: 88, imgs: ['photo-1583847268964-b28dc8f51f92', 'photo-1584100936595-c0654b55a2e2', 'photo-1522708323590-d24dbb6b0267'] },
    { id: 'textured-boucle-cushion', name: 'Textured Bouclé Cushion', cat: 'cushions', price: 1299, mrp: 1799, rating: 4.4, reviews: 156, material: 'Bouclé wool blend', dims: '50 × 50 cm', desc: 'A looped bouclé cushion with a feather insert and concealed zip. Texture without pattern — the easiest way to make a sofa look considered.', colors: [['Cream', '#EDE6D9'], ['Cocoa', '#8B6B52'], ['Pebble', '#B4ACA0']], stock: 'in', flags: ['new'], rooms: ['living', 'bedroom'], pop: 81, imgs: ['photo-1616627561950-9f746e330187', 'photo-1584100936595-c0654b55a2e2', 'photo-1583847268964-b28dc8f51f92'] },
    { id: 'handwoven-wool-rug', name: 'Handwoven Wool Rug', cat: 'rugs', price: 12999, mrp: 17999, rating: 4.8, reviews: 58, material: 'Handwoven wool', dims: '200 × 300 cm', desc: 'A dense handwoven wool rug in undyed natural tones, with a low pile that stands up to everyday life. Reversible and quietly durable.', colors: [['Natural', '#D6C8B2'], ['Ivory', '#EBE4D7']], stock: 'low', flags: ['bestseller', 'editor'], rooms: ['living', 'reading'], pop: 94, imgs: ['photo-1600166898405-da9535204843', 'photo-1584100936595-c0654b55a2e2', 'photo-1600210492486-724fe5c67fb0'] },
    { id: 'jute-flatweave-runner', name: 'Jute Flatweave Runner', cat: 'rugs', price: 4999, mrp: 6999, rating: 4.5, reviews: 71, material: 'Natural jute', dims: '80 × 250 cm', desc: 'A flatweave jute runner with a clean bound edge, made for the length of a table or a galley kitchen. Sheds naturally at first, then settles.', colors: null, stock: 'in', flags: [], rooms: ['dining', 'living'], pop: 77, imgs: ['photo-1600166898405-da9535204843', 'photo-1600566753086-00f18fb6b3ea', 'photo-1600210492486-724fe5c67fb0'] },
    { id: 'vintage-medallion-carpet', name: 'Vintage Medallion Carpet', cat: 'rugs', price: 18999, mrp: 24999, rating: 4.9, reviews: 34, material: 'Hand-knotted wool & silk', dims: '240 × 340 cm', desc: 'A washed, hand-knotted carpet with a faded central medallion. Every piece is unique, and no two are dyed to the same shade.', colors: null, stock: 'order', flags: ['editor'], rooms: ['living', 'dining'], pop: 83, imgs: ['photo-1600566753086-00f18fb6b3ea', 'photo-1600166898405-da9535204843', 'photo-1600607687920-4e2a09cf159d'] },
    { id: 'brass-desk-clock', name: 'Brass Desk Clock', cat: 'clocks', price: 2199, mrp: 2899, rating: 4.3, reviews: 64, material: 'Brass & glass', dims: 'H 16 × W 12 cm', desc: 'A small brass desk clock with a glass face and a weighted base. Quiet, accurate and discreet on a desk or shelf.', colors: null, stock: 'in', flags: [], rooms: ['workspace'], pop: 72, imgs: ['photo-1493857671505-72967e2e2760', 'photo-1567016376408-0226e4d0c1ea', 'photo-1524758631624-e2822e304c36'] },
    { id: 'silent-sweep-wall-clock', name: 'Silent Sweep Wall Clock', cat: 'clocks', price: 1899, mrp: 2499, rating: 4.5, reviews: 112, material: 'Oak & aluminium', dims: 'Ø 40 cm', desc: 'A wide oak dial with aluminium hands and a completely silent sweep. Reads clearly from across a room without announcing the time.', colors: [['Natural Oak', '#D8C39F'], ['Black', '#2E2C2A']], stock: 'in', flags: ['new'], rooms: ['workspace', 'living'], pop: 78, imgs: ['photo-1513694203232-719a280e022f', 'photo-1567016376408-0226e4d0c1ea', 'photo-1493857671505-72967e2e2760'] },
    { id: 'marble-bookends-pair', name: 'Marble Bookends Pair', cat: 'table-decor', price: 1899, mrp: 2599, rating: 4.6, reviews: 52, material: 'Carrara marble', dims: 'H 15 × W 9 cm (pair)', desc: 'A pair of solid Carrara bookends with felted bases, cut so the veining runs through both. Heavy, cool to the touch and quietly beautiful.', colors: null, stock: 'in', flags: ['new', 'editor'], rooms: ['workspace', 'living'], pop: 75, imgs: ['photo-1618220179428-22790b461013', 'photo-1616627561839-074385245ff6', 'photo-1616486029423-aaa4789e8c9a'] },
    { id: 'rattan-storage-basket', name: 'Rattan Storage Basket', cat: 'storage', price: 1599, mrp: 2199, rating: 4.4, reviews: 138, material: 'Handwoven rattan', dims: 'Ø 36 × H 30 cm', desc: 'A handwoven rattan basket with leather handles and a generous mouth. Made to hold throws, magazines or the things that never have a home.', colors: null, stock: 'in', flags: [], rooms: ['living', 'bedroom'], pop: 73, imgs: ['photo-1581783898377-1c85bf937427', 'photo-1615529182904-14819c35db37', 'photo-1586023492125-27b2c045efd7'] },
    { id: 'sculpted-wooden-tray', name: 'Sculpted Wooden Tray', cat: 'storage', price: 1299, mrp: 1799, rating: 4.5, reviews: 96, material: 'Solid acacia wood', dims: '38 × 24 cm', desc: 'A solid acacia tray with a softly carved rim, oiled to bring out the grain. Corrals the everyday clutter into something you want to look at.', colors: null, stock: 'in', flags: ['new'], rooms: ['living', 'dining'], pop: 76, imgs: ['photo-1616486338812-3dadae4b4ace', 'photo-1581783898377-1c85bf937427', 'photo-1618221195710-dd6b41faaea6'] },
    { id: 'ceramic-organizer-jar-set', name: 'Ceramic Organizer Jar Set', cat: 'storage', price: 1899, mrp: 2599, rating: 4.6, reviews: 84, material: 'Glazed stoneware', dims: 'H 12–20 cm (set of 3)', desc: 'Three glazed stoneware jars with wooden lids, sized for coffee, tea and the pantry. The set nests neatly when not in use.', colors: [['Ivory', '#EDE5D7'], ['Charcoal', '#3A3836']], stock: 'in', flags: [], rooms: ['workspace', 'dining'], pop: 79, imgs: ['photo-1616627561950-9f746e330187', 'photo-1578500494198-246f612d3b3d', 'photo-1616627561839-074385245ff6'] }
  ];

  function catById(id) {
    for (let i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].id === id) return CATEGORIES[i];
    return null;
  }
  function catName(id) {
    const c = catById(id);
    return c ? c.name : 'Decor';
  }
  function catImg(id) {
    const c = catById(id);
    return c ? c.img : U('photo-1616486338812-3dadae4b4ace', 900);
  }

  const PRODUCTS = RAW_PRODUCTS.map(function (p) {
    return Object.assign({}, p, {
      discount: Math.round((1 - p.price / p.mrp) * 100),
      images: p.imgs.map(id => U(id, 1100)),
      thumb: U(p.imgs[0], 700),
      catName: catName(p.cat)
    });
  });

  function byId(id) {
    for (let i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }
  function catCount(id) { return PRODUCTS.filter(p => p.cat === id).length; }

  const ROOMS = [
    { id: 'living', name: 'Modern Living Room', short: 'Living Room', eyebrow: 'Gather here', desc: 'Layered textiles, warm light and one sculptural moment. The living room is where a house becomes a home.', img: U('photo-1618221195710-dd6b41faaea6', 1200), cat: 'living' },
    { id: 'bedroom', name: 'Minimalist Bedroom', short: 'Bedroom', eyebrow: 'Rest easy', desc: 'Quiet palettes and tactile linen. Nothing shouts, so the room finally lets you sleep.', img: U('photo-1616594039964-ae9021a400a0', 1200), cat: 'cushions' },
    { id: 'dining', name: 'Elegant Dining Room', short: 'Dining Room', eyebrow: 'Set the table', desc: 'A generous bowl, a low pendant, a runner that grounds the table. Entertaining, quietly elevated.', img: U('photo-1600210492486-724fe5c67fb0', 1200), cat: 'table-decor' },
    { id: 'workspace', name: 'Contemporary Workspace', short: 'Workspace', eyebrow: 'Think clearly', desc: 'A calm surface, good light and a little green. Built for focus rather than decoration.', img: U('photo-1524758631624-e2822e304c36', 1200), cat: 'storage' },
    { id: 'reading', name: 'Cozy Reading Corner', short: 'Reading Corner', eyebrow: 'Slow down', desc: 'One good chair, a soft pool of light and a throw within reach. The corner you will keep coming back to.', img: U('photo-1505691938895-1758d7feb511', 1200), cat: 'lighting' }
  ];
  function roomById(id) {
    for (let i = 0; i < ROOMS.length; i++) if (ROOMS[i].id === id) return ROOMS[i];
    return null;
  }
  function roomCount(id) { return PRODUCTS.filter(p => p.rooms.indexOf(id) > -1).length; }

  const COLLECTIONS = [
    { slug: 'warm-minimal', name: 'The Warm Minimal Edit', desc: 'Soft neutrals, clean lines and a single sculptural gesture in every room.', img: U('photo-1616486338812-3dadae4b4ace', 1400), ids: ['aura-table-lamp', 'sculptural-ceramic-vase', 'linen-throw-blanket', 'organic-wall-mirror', 'sculpted-wooden-tray', 'ribbed-stoneware-vase-set'] },
    { slug: 'quiet-luxury', name: 'Quiet Luxury', desc: 'Brass, marble and hand-knotted wool. Fewer pieces, chosen better.', img: U('photo-1618221195710-dd6b41faaea6', 1400), ids: ['arched-full-length-mirror', 'modern-table-sculpture', 'vintage-medallion-carpet', 'halo-pendant-light', 'marble-bookends-pair', 'amber-glass-bud-vase'] },
    { slug: 'earth-and-clay', name: 'Earth & Clay', desc: 'Terracotta, jute and rattan — materials that age beautifully.', img: U('photo-1615529182904-14819c35db37', 1400), ids: ['terracotta-planter-trio', 'decorative-ceramic-bowl', 'jute-flatweave-runner', 'rattan-storage-basket', 'ribbed-stoneware-vase-set', 'indoor-plant-pot'] },
    { slug: 'modern-heritage', name: 'Modern Heritage', desc: 'Traditional craft, contemporary proportions. A collection with roots.', img: U('photo-1616594039964-ae9021a400a0', 1400), ids: ['abstract-canvas-art', 'brass-round-mirror', 'silent-sweep-wall-clock', 'luxury-cushion-set', 'monochrome-line-art-print', 'brass-desk-clock'] }
  ];
  function collectionBySlug(s) {
    for (let i = 0; i < COLLECTIONS.length; i++) if (COLLECTIONS[i].slug === s) return COLLECTIONS[i];
    return null;
  }

  const HERO_IMG = U('photo-1616486338812-3dadae4b4ace', 1600);
  const STORY_IMG = U('photo-1615529182904-14819c35db37', 1200);

  const TESTIMONIALS = [
    { name: 'Sarah M.', city: 'Bengaluru', rating: 5, text: 'The Aura Table Lamp has completely changed our living room in the evenings. Beautifully packed, and the brass is even warmer in person.' },
    { name: 'Rajesh K.', city: 'Mumbai', rating: 5, text: 'Ordered the Sculptural Ceramic Vase on a whim and it is the first thing every guest notices. Exactly as photographed, quality is superb.' },
    { name: 'Priya R.', city: 'New Delhi', rating: 5, text: 'The Nordic Floor Lamp exceeded expectations — the dimmer is a lovely detail. Delivery took four days, well within the promised window.' }
  ];

  const REVIEW_POOL = [
    { name: 'Ananya S.', city: 'Bengaluru', rating: 5, title: 'Beautifully made', body: 'The finish is even better in person — it has that quiet, expensive look without shouting. Packing was impeccable.' },
    { name: 'Rohan M.', city: 'Mumbai', rating: 5, title: 'Exactly as pictured', body: 'Arrived in three days, well protected. The proportions are spot on for a compact living room.' },
    { name: 'Meera K.', city: 'New Delhi', rating: 4, title: 'Lovely, slightly smaller', body: 'Gorgeous texture and colour. Do check the dimensions — it reads a little smaller in a large room.' },
    { name: 'Vikram R.', city: 'Pune', rating: 5, title: 'The centrepiece', body: 'Guests ask about it every single time. It feels considered rather than mass produced.' },
    { name: 'Sara D.', city: 'Goa', rating: 5, title: 'Worth every rupee', body: 'I hesitated at the price, but the quality justifies it. It has warmed up the whole room.' },
    { name: 'Aditya P.', city: 'Hyderabad', rating: 4, title: 'Very good quality', body: 'Solid, substantial and beautifully finished. Delivery took a day longer than promised.' }
  ];

  function reviewsFor(p) {
    const n = p.id.length;
    return [0, 1, 2].map(i => REVIEW_POOL[(n + i * 2) % REVIEW_POOL.length]);
  }

  const COUPONS = {
    NEST10: { label: '10% off your order', percent: 10 },
    WELCOME500: { label: '₹500 off orders above ₹2,999', flat: 500, min: 2999 },
    FREESHIP: { label: 'Complimentary delivery', freeShip: true }
  };

  const FREE_SHIP = 4999;
  const SHIP_FEE = 199;

  /* --------------------------------------------------------------- state */

  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }

  const cart = load('deconest.cart.v1', []);
  const state = {
    wish: load('deconest.wish.v1', []),
    coupon: load('deconest.coupon.v1', null),
    lastOrder: null,
    searchTerm: '',
    filtersOpen: false
  };

  function persistCart() { save('deconest.cart.v1', cart); }
  function persistWish() { save('deconest.wish.v1', state.wish); }
  function persistCoupon() { save('deconest.coupon.v1', state.coupon); }

  /* ------------------------------------------------------------- helpers */

  const inr = n => '₹' + Number(n || 0).toLocaleString('en-IN');
  const ic = (name, cls) => '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';

  function stars(r) {
    let out = '';
    for (let i = 1; i <= 5; i++) {
      const cls = r >= i ? 'on' : (r >= i - 0.5 ? 'half' : '');
      out += ic('star', 'star ' + cls);
    }
    return '<span class="stars" aria-label="' + r + ' out of 5">' + out + '</span>';
  }

  function qtyHTML(val, cls) {
    return '<div class="qty ' + (cls || '') + '">' +
      '<button class="qty-btn" type="button" data-act="step" data-step="-1" aria-label="Decrease quantity">' + ic('minus') + '</button>' +
      '<span class="qty-val">' + (val || 1) + '</span>' +
      '<button class="qty-btn" type="button" data-act="step" data-step="1" aria-label="Increase quantity">' + ic('plus') + '</button>' +
      '</div>';
  }

  function toast(msg, kind) {
    const stack = document.getElementById('toasts');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast' + (kind === 'warn' ? ' toast--warn' : '');
    el.innerHTML = ic(kind === 'warn' ? 'close' : 'check') + '<span>' + esc(msg) + '</span>';
    stack.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('in'); });
    setTimeout(function () {
      el.classList.remove('in');
      setTimeout(function () { el.remove(); }, 320);
    }, 2600);
  }

  function cartQty() { return cart.reduce(function (s, l) { return s + l.qty; }, 0); }

  function totals() {
    const items = cart.map(function (l) {
      const p = byId(l.id);
      return p ? Object.assign({}, p, { qty: l.qty, color: l.color, key: l.key }) : null;
    }).filter(Boolean);

    const subtotal = items.reduce(function (s, i) { return s + i.price * i.qty; }, 0);

    let discount = 0;
    let coupon = state.coupon;
    if (coupon && COUPONS[coupon]) {
      const def = COUPONS[coupon];
      if (subtotal < (def.min || 0)) {
        state.coupon = null;
        persistCoupon();
        coupon = null;
      } else if (def.percent) discount = Math.round(subtotal * def.percent / 100);
      else if (def.flat) discount = def.flat;
    } else if (coupon) {
      state.coupon = null;
      persistCoupon();
      coupon = null;
    }

    const shipping = subtotal === 0 ? 0 : ((coupon === 'FREESHIP' || subtotal >= FREE_SHIP) ? 0 : SHIP_FEE);

    return { items: items, subtotal: subtotal, discount: discount, shipping: shipping, total: Math.max(0, subtotal - discount) + shipping };
  }

  /* ----------------------------------------------------------- components */

  function sectionHead(eyebrow, title, copy, href, cta) {
    return '<header class="sec-head">' +
      '<div class="sec-head-text">' +
      '<span class="eyebrow">' + eyebrow + '</span>' +
      '<h2 class="sec-title">' + title + '</h2>' +
      (copy ? '<p class="sec-copy">' + copy + '</p>' : '') +
      '</div>' +
      (href ? '<a class="link-arrow" href="' + href + '">' + (cta || 'View all') + ' ' + ic('arrow') + '</a>' : '') +
      '</header>';
  }

  function card(p) {
    const wish = state.wish.indexOf(p.id) > -1;
    let badge = '';
    if (p.flags.indexOf('new') > -1) badge = '<span class="card-badge">New in</span>';
    else if (p.flags.indexOf('bestseller') > -1) badge = '<span class="card-badge">Bestseller</span>';
    else if (p.discount >= 30) badge = '<span class="card-badge card-badge--sale">–' + p.discount + '%</span>';

    return '<article class="product-card reveal">' +
      '<div class="card-media">' +
      '<a href="#/product/' + p.id + '" aria-label="' + esc(p.name) + '">' +
      '<img class="card-img" src="' + p.thumb + '" alt="' + esc(p.name) + '" ' + imgAttrs(p.cat, p.name) + ' loading="lazy" decoding="async">' +
      '</a>' + badge +
      '<div class="card-actions">' +
      '<button class="card-act' + (wish ? ' is-on' : '') + '" type="button" data-act="wish" data-wish-id="' + p.id + '" aria-label="Save ' + esc(p.name) + ' to wishlist" aria-pressed="' + wish + '">' + ic('heart') + '</button>' +
      '<button class="card-act" type="button" data-act="quick" data-id="' + p.id + '" aria-label="Quick view ' + esc(p.name) + '">' + ic('eye') + '</button>' +
      '</div>' +
      '<button class="card-add" type="button" data-act="add" data-id="' + p.id + '">Add to bag</button>' +
      '</div>' +
      '<div class="card-info">' +
      '<span class="card-cat">' + esc(p.catName) + '</span>' +
      '<h3 class="card-name"><a href="#/product/' + p.id + '">' + esc(p.name) + '</a></h3>' +
      '<div class="card-meta">' + stars(p.rating) + '<span>' + p.rating + ' (' + p.reviews + ')</span></div>' +
      '<div class="card-price"><strong>' + inr(p.price) + '</strong><s>' + inr(p.mrp) + '</s><em>' + p.discount + '% off</em></div>' +
      '</div></article>';
  }

  function productGrid(list) {
    return '<div class="products-grid">' + list.map(card).join('') + '</div>';
  }

  function breadcrumbs(items) {
    let out = '';
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (i) out += ic('chevron');
      out += it.href ? '<a href="' + it.href + '">' + esc(it.label) + '</a>' : '<span>' + esc(it.label) + '</span>';
    }
    return '<nav class="crumbs" aria-label="Breadcrumb">' + out + '</nav>';
  }

  function emptyState(icon, title, copy, actions) {
    return '<div class="empty">' +
      '<div class="empty-icon">' + ic(icon) + '</div>' +
      '<h2>' + title + '</h2><p>' + copy + '</p>' +
      (actions ? '<div class="empty-actions">' + actions + '</div>' : '') +
      '</div>';
  }

  /* --------------------------------------------------------------- views */

  function viewHome() {
    const trending = PRODUCTS.filter(p => p.flags.indexOf('trending') > -1).slice(0, 4);
    const fresh = PRODUCTS.filter(p => p.flags.indexOf('new') > -1).slice(0, 4);
    const best = PRODUCTS.filter(p => p.flags.indexOf('bestseller') > -1).slice(0, 4);
    const editors = PRODUCTS.filter(p => p.flags.indexOf('editor') > -1).slice(0, 4);

    const catTiles = CATEGORIES.map(function (c) {
      return '<a class="cat-tile reveal" href="#/category/' + c.id + '">' +
        '<div class="cat-media"><img src="' + c.img + '" alt="' + esc(c.name) + '" ' + imgAttrs(c.id, c.name) + ' loading="lazy" decoding="async"></div>' +
        '<div class="cat-label"><h3>' + esc(c.name) + '</h3><span class="cat-count">' + catCount(c.id) + '</span></div></a>';
    }).join('');

    const insp = ROOMS.map(function (r, i) {
      return '<a class="insp-card' + (i === 0 ? ' insp-card--wide' : '') + ' reveal" href="#/shop?room=' + r.id + '">' +
        '<img class="insp-img" src="' + r.img + '" alt="' + esc(r.name) + '" ' + imgAttrs(r.cat, r.name) + ' loading="lazy" decoding="async">' +
        '<div class="insp-body"><div><span class="eyebrow">' + r.eyebrow + '</span><h3>' + esc(r.name) + '</h3></div>' +
        '<span class="insp-arrow">' + ic('arrow') + '</span></div></a>';
    }).join('');

    const rooms = ROOMS.map(function (r) {
      return '<a class="room-card reveal" href="#/shop?room=' + r.id + '">' +
        '<img class="room-img" src="' + r.img + '" alt="' + esc(r.name) + '" ' + imgAttrs(r.cat, r.name) + ' loading="lazy" decoding="async">' +
        '<div class="room-body"><h3>' + esc(r.short) + '</h3><span>' + roomCount(r.id) + ' pieces</span></div></a>';
    }).join('');

    const reviews = TESTIMONIALS.map(function (t) {
      return '<article class="review-card reveal">' + ic('quote') +
        '<p class="review-text">“' + t.text + '”</p>' +
        '<div class="review-author"><div class="review-avatar">' + t.name.charAt(0) + '</div>' +
        '<div><strong>' + t.name + '</strong><span>' + t.city + ' · ' + stars(t.rating) + '</span></div></div></article>';
    }).join('');

    return '' +
      '<section class="hero">' +
      '<div class="hero-copy">' +
      '<span class="eyebrow">New season · The warm minimal edit</span>' +
      '<h1 class="hero-title">Transform <em>your</em> space</h1>' +
      '<p class="hero-sub">Thoughtfully selected pieces for beautiful everyday living.</p>' +
      '<div class="hero-cta">' +
      '<a class="btn btn-primary" href="#/shop">Shop collection</a>' +
      '<a class="btn btn-ghost" href="#/collections">Explore collections</a></div>' +
      '<div class="hero-meta">' +
      '<div><strong>30+</strong><span>Curated pieces</span></div>' +
      '<div><strong>4.8/5</strong><span>From 2,400 reviews</span></div>' +
      '<div><strong>Free</strong><span>Delivery over ₹4,999</span></div></div></div>' +
      '<div class="hero-media">' +
      '<img src="' + HERO_IMG + '" alt="A considered modern living room with warm neutral textures" ' + imgAttrs('living', 'The warm minimal edit') + '>' +
      '<div class="hero-tag"><span>Editor\'s pick</span><p>Aura Table Lamp</p><a href="#/product/aura-table-lamp">Shop the look →</a></div>' +
      '</div></section>' +

      '<div class="trust-strip">' +
      '<div class="trust-item">' + ic('truck') + '<span>Complimentary delivery over ₹4,999</span></div>' +
      '<div class="trust-item">' + ic('refresh') + '<span>30-day easy returns</span></div>' +
      '<div class="trust-item">' + ic('leaf') + '<span>Handpicked by stylists</span></div>' +
      '<div class="trust-item">' + ic('shield') + '<span>Secure checkout</span></div></div>' +

      '<section class="section"><div class="wrap">' +
      sectionHead('Browse the edit', 'Shop by category', 'Ten considered categories, from wall art to storage — each piece chosen to work with the others.', '#/categories', 'All categories') +
      '<div class="cat-grid">' + catTiles + '</div></div></section>' +

      '<section class="section"><div class="wrap">' +
      sectionHead('Most loved this week', 'Trending now', 'The pieces our customers are adding to their rooms the most.', '#/shop', 'Shop trending') +
      productGrid(trending) + '</div></section>' +

      '<section class="section section--paper"><div class="wrap">' +
      sectionHead('Fresh from the studio', 'New arrivals', 'Small-batch drops, added as they are finished by our makers.', '#/shop?sort=newest', 'All new in') +
      productGrid(fresh) + '</div></section>' +

      '<section class="section"><div class="wrap">' +
      sectionHead('Most reordered', 'Best sellers', 'Proven favourites that quietly earn their place in a home.', '#/shop', 'Shop best sellers') +
      productGrid(best) + '</div></section>' +

      '<section class="editorial-quote">' + ic('quote') +
      '<blockquote>“A home should feel <em>collected</em>, never decorated.”</blockquote>' +
      '<p>The DecoNest Studio</p></section>' +

      '<section class="section section--beige"><div class="wrap">' +
      sectionHead('Chosen by our stylists', 'Editor\'s picks', 'The pieces we reach for when a room needs one thing to feel finished.', '#/shop', 'Explore the edit') +
      productGrid(editors) + '</div></section>' +

      '<section class="section"><div class="wrap">' +
      sectionHead('Interiors we love', 'Interior inspiration', 'Five real room moods, each shoppable in one click.', '#/inspiration', 'See all rooms') +
      '<div class="insp-grid">' + insp + '</div></div></section>' +

      '<section class="section section--beige"><div class="wrap">' +
      sectionHead('Shop by room', 'Room by room', 'Start where you are. Each room is a complete, considered edit.', '#/inspiration', 'All rooms') +
      '<div class="rooms-grid">' + rooms + '</div></div></section>' +

      '<section class="section"><div class="wrap"><div class="story">' +
      '<div class="story-media reveal"><img src="' + STORY_IMG + '" alt="The DecoNest studio interior" ' + imgAttrs('living', 'DecoNest studio') + ' loading="lazy" decoding="async"></div>' +
      '<div class="story-copy reveal">' +
      '<span class="eyebrow">Our story</span>' +
      '<h2>Objects with a point of view</h2>' +
      '<p>DecoNest began in a small Bengaluru studio with a simple frustration: beautiful homeware was either mass produced or impossibly expensive. So we built the middle.</p>' +
      '<p>We work directly with independent makers and small studios, choosing pieces for their material honesty and their ability to sit quietly alongside one another.</p>' +
      '<p class="story-sign">Make space beautiful.</p>' +
      '<a class="btn btn-outline" href="#/about">Read our story</a>' +
      '<div class="story-stats">' +
      '<div><strong>30+</strong><span>Curated pieces</span></div>' +
      '<div><strong>120+</strong><span>Cities delivered</span></div>' +
      '<div><strong>18k</strong><span>Happy homes</span></div></div>' +
      '</div></div></div></section>' +

      '<section class="section section--beige"><div class="wrap">' +
      sectionHead('Words from our customers', 'Customer reviews', 'Verified reviews from people who have lived with these pieces.', '', '') +
      '<div class="reviews-grid">' + reviews + '</div></div></section>' +

      '<section class="newsletter"><div class="wrap newsletter-inner">' +
      '<div><span class="eyebrow">Stay in the loop</span><h2 style="margin-top:12px">A considered edit, once a month</h2><p>New arrivals, room notes and the occasional early access. No noise.</p></div>' +
      '<div><form class="newsletter-form js-newsletter">' +
      '<input type="email" placeholder="Your email address" required aria-label="Email address">' +
      '<button class="btn btn-primary" type="submit">Subscribe</button></form>' +
      '<p class="newsletter-note">By subscribing you agree to our privacy policy.</p></div>' +
      '</div></section>';
  }

  /* ---- shop ---- */

  function parseHash() {
    const raw = (location.hash || '#/').replace(/^#\/?/, '');
    const parts = raw.split('?');
    const segs = parts[0].split('/').filter(Boolean);
    let params;
    try { params = new URLSearchParams(parts[1] || ''); } catch (e) { params = new URLSearchParams(); }
    return { segs: segs, params: params };
  }

  function qsSuffix(params) {
    const q = params.toString();
    return q ? '?' + q : '';
  }

  function filterProducts(catId, params) {
    let list = PRODUCTS.slice();
    if (catId) list = list.filter(p => p.cat === catId);

    const q = (params.get('q') || '').toLowerCase().trim();
    if (q) {
      list = list.filter(p => (p.name + ' ' + p.catName + ' ' + p.material + ' ' + p.desc).toLowerCase().indexOf(q) > -1);
    }

    const room = params.get('room');
    if (room) list = list.filter(p => p.rooms.indexOf(room) > -1);

    const max = parseInt(params.get('max') || '0', 10);
    if (max) list = list.filter(p => p.price <= max);
    const min = parseInt(params.get('min') || '0', 10);
    if (min) list = list.filter(p => p.price >= min);

    if (params.get('stock') === '1') list = list.filter(p => p.stock !== 'order');
    if (params.get('rating') === '4') list = list.filter(p => p.rating >= 4);

    const sort = params.get('sort') || 'featured';
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      case 'newest': list.sort((a, b) => (b.flags.indexOf('new') > -1 ? 1 : 0) - (a.flags.indexOf('new') > -1 ? 1 : 0)); break;
      case 'discount': list.sort((a, b) => b.discount - a.discount); break;
      default: list.sort((a, b) => b.pop - a.pop);
    }
    return list;
  }

  function filterChips(params) {
    const chips = [];
    if (params.get('q')) chips.push(['q', '“' + params.get('q') + '”']);
    if (params.get('max')) chips.push(['max', 'Under ' + inr(params.get('max'))]);
    if (params.get('room')) {
      const r = roomById(params.get('room'));
      if (r) chips.push(['room', r.short]);
    }
    if (params.get('stock') === '1') chips.push(['stock', 'In stock']);
    if (params.get('rating') === '4') chips.push(['rating', '4★ & up']);
    if (!chips.length) return '';
    return '<div class="chips">' + chips.map(function (c) {
      return '<span class="chip">' + esc(c[1]) +
        '<button type="button" data-act="removeParam" data-key="' + c[0] + '" aria-label="Remove filter">' + ic('close') + '</button></span>';
    }).join('') + '</div>';
  }

  function viewShop(catId, params) {
    const cat = catId ? catById(catId) : null;
    if (catId && !cat) return viewNotFound();

    const list = filterProducts(catId, params);
    const sort = params.get('sort') || 'featured';
    const max = parseInt(params.get('max') || '20000', 10);
    const room = params.get('room') || '';

    const title = cat ? cat.name : (params.get('q') ? 'Search results' : 'The collection');
    const lede = cat ? cat.blurb : (params.get('q')
      ? 'Showing pieces matching “' + esc(params.get('q')) + '”.'
      : 'Every piece in the store, from wall art to storage — all chosen to work together.');

    const crumbTrail = [{ label: 'Home', href: '#/' }, { label: 'Shop', href: '#/shop' }];
    if (cat) crumbTrail.push({ label: cat.name });

    const filterHTML =
      '<aside class="filters' + (state.filtersOpen ? ' open' : '') + '" id="filters" aria-label="Product filters">' +
      '<div class="filter-block"><div class="filter-title">Category</div><div class="filter-list">' +
      '<a class="filter-link' + (!catId ? ' is-active' : '') + '" href="#/shop' + qsSuffix(params) + '">All pieces <b>' + PRODUCTS.length + '</b></a>' +
      CATEGORIES.map(function (c) {
        return '<a class="filter-link' + (catId === c.id ? ' is-active' : '') + '" href="#/category/' + c.id + '">' + esc(c.short) + '<b>' + catCount(c.id) + '</b></a>';
      }).join('') +
      '</div></div>' +
      '<div class="filter-block"><div class="filter-title">Price</div>' +
      '<input class="price-range" type="range" min="500" max="20000" step="500" value="' + max + '" data-act="price" aria-label="Maximum price">' +
      '<div class="range-line"><span>₹500</span><strong>₹' + max.toLocaleString('en-IN') + '</strong></div></div>' +
      '<div class="filter-block"><div class="filter-title">Room</div><div class="filter-list">' +
      '<button type="button" class="filter-link' + (!room ? ' is-active' : '') + '" data-act="room" data-room="">All rooms</button>' +
      ROOMS.map(function (r) {
        return '<button type="button" class="filter-link' + (room === r.id ? ' is-active' : '') + '" data-act="room" data-room="' + r.id + '">' + esc(r.short) + '</button>';
      }).join('') +
      '</div></div>' +
      '<div class="filter-block"><div class="filter-title">Availability</div>' +
      '<label class="filter-check"><input type="checkbox" data-act="stock" ' + (params.get('stock') === '1' ? 'checked' : '') + '> In stock only</label>' +
      '<label class="filter-check"><input type="checkbox" data-act="rating" ' + (params.get('rating') === '4' ? 'checked' : '') + '> Rated 4 stars &amp; up</label>' +
      '</div>' +
      '<button type="button" class="filter-reset" data-act="resetFilters">Reset filters</button></aside>';

    const toolbar =
      '<div class="shop-toolbar">' +
      '<span class="result-count"><b>' + list.length + '</b> ' + (list.length === 1 ? 'piece' : 'pieces') + (cat ? ' in ' + esc(cat.short) : '') + '</span>' +
      '<div class="toolbar-right">' +
      '<button type="button" class="filter-toggle" data-act="filtersOpen">' + ic('filter') + 'Filters</button>' +
      '<select class="sort" data-act="sort" aria-label="Sort products">' +
      '<option value="featured"' + (sort === 'featured' ? ' selected' : '') + '>Sort: Featured</option>' +
      '<option value="newest"' + (sort === 'newest' ? ' selected' : '') + '>Newest first</option>' +
      '<option value="price-asc"' + (sort === 'price-asc' ? ' selected' : '') + '>Price: Low to High</option>' +
      '<option value="price-desc"' + (sort === 'price-desc' ? ' selected' : '') + '>Price: High to Low</option>' +
      '<option value="rating"' + (sort === 'rating' ? ' selected' : '') + '>Top rated</option>' +
      '<option value="discount"' + (sort === 'discount' ? ' selected' : '') + '>Biggest saving</option>' +
      '</select></div></div>';

    const grid = list.length
      ? '<div class="products-grid">' + list.map(card).join('') + '</div>'
      : '<div class="no-results"><h3>Nothing here yet</h3><p>Try removing a filter, or browse the full collection.</p>' +
        '<a class="btn btn-outline" href="#/shop">View all pieces</a></div>';

    return '<div class="wrap">' +
      '<div class="page-head">' + breadcrumbs(crumbTrail) +
      '<div class="page-head-row"><div><h1 class="page-title">' + title + '</h1><p class="page-lede">' + lede + '</p></div></div></div>' +
      '<div class="shop-layout">' + filterHTML +
      '<div class="shop-main">' + toolbar + filterChips(params) + grid + '</div></div></div>';
  }

  function viewCategories() {
    return '<div class="wrap">' +
      '<div class="page-head">' + breadcrumbs([{ label: 'Home', href: '#/' }, { label: 'Categories' }]) +
      '<h1 class="page-title">Shop by category</h1>' +
      '<p class="page-lede">Ten categories, thirty considered pieces. Every item is chosen to sit comfortably alongside the rest.</p></div>' +
      '<div class="page-pad"><div class="cat-grid">' +
      CATEGORIES.map(function (c) {
        return '<a class="cat-tile reveal" href="#/category/' + c.id + '">' +
          '<div class="cat-media"><img src="' + c.img + '" alt="' + esc(c.name) + '" ' + imgAttrs(c.id, c.name) + ' loading="lazy" decoding="async"></div>' +
          '<div class="cat-label"><h3>' + esc(c.name) + '</h3><span class="cat-count">' + catCount(c.id) + '</span></div></a>';
      }).join('') + '</div>' +
      '<div class="section" style="padding-top:clamp(40px,5vw,70px);padding-bottom:0">' +
      sectionHead('Not sure where to start?', 'Shop by room', 'Browse complete room edits instead of individual categories.', '#/inspiration', 'All room edits') +
      '<div class="rooms-grid">' + ROOMS.map(function (r) {
        return '<a class="room-card reveal" href="#/shop?room=' + r.id + '">' +
          '<img class="room-img" src="' + r.img + '" alt="' + esc(r.name) + '" ' + imgAttrs(r.cat, r.name) + ' loading="lazy" decoding="async">' +
          '<div class="room-body"><h3>' + esc(r.short) + '</h3><span>' + roomCount(r.id) + ' pieces</span></div></a>';
      }).join('') + '</div></div></div></div>';
  }

  /* ---- product ---- */

  function galleryHTML(p) {
    const gallery = [p.images[0], p.images[1], p.images[2], catImg(p.cat)];
    return '<div class="pdp-gallery">' +
      '<div class="pdp-main"><img id="pdpMainImg" src="' + gallery[0] + '" alt="' + esc(p.name) + '" ' + imgAttrs(p.cat, p.name) + '></div>' +
      '<div class="pdp-thumbs">' + gallery.map(function (src, i) {
        return '<button type="button" class="pdp-thumb' + (i === 0 ? ' is-on' : '') + '" data-act="thumb" data-src="' + src + '" aria-label="View image ' + (i + 1) + '">' +
          '<img src="' + src + '" alt="' + esc(p.name) + ' view ' + (i + 1) + '" ' + imgAttrs(p.cat, p.name) + ' loading="lazy" decoding="async"></button>';
      }).join('') + '</div></div>';
  }

  function swatchesHTML(p) {
    if (!p.colors || !p.colors.length) return '';
    return '<span class="opt-label">Colour: <em>' + p.colors[0][0] + '</em></span>' +
      '<div class="swatches">' + p.colors.map(function (c, i) {
        return '<button type="button" class="swatch' + (i === 0 ? ' is-on' : '') + '" style="background:' + c[1] + '" data-act="swatch" data-color="' + esc(c[0]) + '" aria-label="' + esc(c[0]) + '"></button>';
      }).join('') + '</div>';
  }

  function viewProduct(id) {
    const p = byId(id);
    if (!p) return viewNotFound();

    const wish = state.wish.indexOf(p.id) > -1;
    let related = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    if (related.length < 4) {
      related = related.concat(PRODUCTS.filter(x => x.id !== p.id && related.indexOf(x) === -1)).slice(0, 4);
    }

    const stockLabel = p.stock === 'in' ? 'In stock · ready to ship' : (p.stock === 'low' ? 'Low stock · only a few left' : 'Made to order · ships in 3 weeks');
    const reviews = reviewsFor(p);

    return '<div class="wrap">' +
      '<div class="page-head">' +
      breadcrumbs([{ label: 'Home', href: '#/' }, { label: 'Shop', href: '#/shop' }, { label: catName(p.cat), href: '#/category/' + p.cat }, { label: p.name }]) +
      '</div>' +
      '<div class="pdp">' + galleryHTML(p) +
      '<div class="pdp-info" data-pid="' + p.id + '">' +
      '<span class="pdp-cat">' + esc(p.catName) + '</span>' +
      '<h1 class="pdp-title">' + esc(p.name) + '</h1>' +
      '<div class="pdp-rating">' + stars(p.rating) + '<span>' + p.rating + '</span><a href="#pdpReviews">' + p.reviews + ' reviews</a></div>' +
      '<div class="pdp-price">' +
      '<span class="price-now">' + inr(p.price) + '</span>' +
      '<s class="price-was">' + inr(p.mrp) + '</s>' +
      '<span class="price-off">Save ' + p.discount + '%</span>' +
      '<span class="pdp-tax">Inclusive of all taxes</span></div>' +
      '<p class="pdp-desc">' + esc(p.desc) + '</p>' +
      '<div class="pdp-specs">' +
      '<div><span>Material</span><strong>' + esc(p.material) + '</strong></div>' +
      '<div><span>Dimensions</span><strong>' + esc(p.dims) + '</strong></div>' +
      '<div><span>SKU</span><strong>DN-' + p.id.slice(0, 3).toUpperCase() + '-' + (PRODUCTS.indexOf(p) + 101) + '</strong></div>' +
      '<div><span>Origin</span><strong>Made in India</strong></div></div>' +
      swatchesHTML(p) +
      '<div class="stock-line"><span class="stock-dot ' + (p.stock === 'in' ? '' : p.stock) + '"></span>' + stockLabel + '</div>' +
      '<div class="buy-row">' + qtyHTML(1) +
      '<button class="btn btn-primary" type="button" data-act="addFrom">Add to bag</button>' +
      '<button class="wish-btn' + (wish ? ' is-on' : '') + '" type="button" data-act="wish" data-wish-id="' + p.id + '" aria-label="Save to wishlist" aria-pressed="' + wish + '">' + ic('heart') + '</button>' +
      '</div>' +
      '<div class="pdp-notes">' +
      '<div class="note">' + ic('truck') + '<span>Complimentary delivery on orders above ₹4,999</span></div>' +
      '<div class="note">' + ic('refresh') + '<span>30-day returns, collected from your door</span></div>' +
      '<div class="note">' + ic('shield') + '<span>Secure checkout · UPI, cards and cash on delivery</span></div></div>' +
      '<details class="acc" open><summary>Description</summary><div class="acc-body">' + esc(p.desc) + '</div></details>' +
      '<details class="acc"><summary>Materials &amp; care</summary><div class="acc-body"><ul>' +
      '<li>' + esc(p.material) + '</li><li>Dust with a soft, dry cloth; avoid abrasive cleaners</li>' +
      '<li>Natural materials vary slightly in tone and grain</li></ul></div></details>' +
      '<details class="acc"><summary>Delivery &amp; returns</summary><div class="acc-body">' +
      '<p>Dispatches within 48 hours. Delivery in 3–6 working days across India.</p>' +
      '<p style="margin-top:8px">Changed your mind? Return within 30 days in original packaging for a full refund.</p></div></details>' +
      '</div></div>' +

      '<section class="pdp-reviews" id="pdpReviews"><div class="wrap">' +
      sectionHead('Customer reviews', 'What owners say', 'Verified reviews from customers who bought this piece.', '', '') +
      '<div class="reviews-layout">' +
      '<div class="review-summary"><h3>Rated ' + p.rating + ' out of 5</h3>' +
      '<div class="review-score"><b>' + p.rating + '</b><span>based on ' + p.reviews + ' reviews</span></div>' +
      '<p>96% of reviewers would recommend this piece.</p><div class="review-bars">' +
      [5, 4, 3, 2, 1].map(function (n, i) {
        const w = [78, 15, 5, 1, 1][i];
        return '<div class="review-bar"><span>' + n + '★</span><i style="--w:' + w + '%"></i><span>' + w + '%</span></div>';
      }).join('') + '</div></div>' +
      '<div>' + reviews.map(function (r) {
        return '<article class="review-item"><div class="review-item-head">' + stars(r.rating) +
          '<strong>' + r.name + '</strong><span>' + r.city + '</span></div>' +
          '<h4>' + r.title + '</h4><p>' + r.body + '</p></article>';
      }).join('') + '</div></div></div></section>' +

      '<section class="section"><div class="wrap">' +
      sectionHead('Complete the room', 'You may also like', '', '#/shop', 'Shop all') +
      productGrid(related) + '</div></section></div>';
  }

  /* ---- collections ---- */

  function viewCollections() {
    return '<div class="wrap">' +
      '<div class="page-head">' + breadcrumbs([{ label: 'Home', href: '#/' }, { label: 'Collections' }]) +
      '<h1 class="page-title">Collections</h1>' +
      '<p class="page-lede">Four edits, each built around a material or a mood. Shop a collection and the room comes together almost on its own.</p></div>' +
      '<div class="page-pad"><div class="coll-grid">' +
      COLLECTIONS.map(function (c) {
        return '<a class="coll-card reveal" href="#/collection/' + c.slug + '">' +
          '<div class="coll-media"><img src="' + c.img + '" alt="' + esc(c.name) + '" ' + imgAttrs('living', c.name) + ' loading="lazy" decoding="async"></div>' +
          '<div class="coll-body"><h3>' + esc(c.name) + '</h3><p>' + esc(c.desc) + '</p><span>' + c.ids.length + ' pieces ' + ic('arrow') + '</span></div></a>';
      }).join('') + '</div></div></div>';
  }

  function viewCollection(slug) {
    const c = collectionBySlug(slug);
    if (!c) return viewNotFound();
    const list = c.ids.map(byId).filter(Boolean);
    return '<div class="wrap">' +
      '<div class="page-head">' + breadcrumbs([{ label: 'Home', href: '#/' }, { label: 'Collections', href: '#/collections' }, { label: c.name }]) +
      '<h1 class="page-title">' + esc(c.name) + '</h1><p class="page-lede">' + esc(c.desc) + '</p></div>' +
      '<div class="page-pad">' + productGrid(list) +
      '<div style="margin-top:36px"><a class="btn btn-outline" href="#/collections">' + ic('chevron-left') + ' All collections</a></div>' +
      '</div></div>';
  }

  /* ---- inspiration ---- */

  function viewInspiration() {
    const sections = ROOMS.map(function (r, i) {
      let items = PRODUCTS.filter(p => p.rooms.indexOf(r.id) > -1).slice(0, 3);
      if (items.length < 3) items = items.concat(PRODUCTS.filter(p => items.indexOf(p) === -1)).slice(0, 3);

      const media = '<div class="story-media reveal"><img src="' + r.img + '" alt="' + esc(r.name) + '" ' + imgAttrs(r.cat, r.name) + ' loading="lazy" decoding="async"></div>';
      const copy = '<div class="story-copy reveal"><span class="eyebrow">' + r.eyebrow + '</span>' +
        '<h2>' + esc(r.name) + '</h2><p>' + esc(r.desc) + '</p>' +
        '<a class="link-arrow" href="#/shop?room=' + r.id + '">Shop ' + esc(r.short.toLowerCase()) + ' ' + ic('arrow') + '</a></div>';

      return '<section class="section"><div class="wrap">' +
        '<div class="story">' + (i % 2 === 1 ? copy + media : media + copy) + '</div>' +
        '<div style="margin-top:clamp(28px,4vw,48px)">' + productGrid(items) + '</div></div></section>';
    }).join('');

    return '<div class="wrap"><div class="page-head">' +
      breadcrumbs([{ label: 'Home', href: '#/' }, { label: 'Interior inspiration' }]) +
      '<h1 class="page-title">Interior inspiration</h1>' +
      '<p class="page-lede">Five room moods, each shoppable. Start with the room you are in and build from there.</p></div></div>' + sections;
  }

  /* ---- wishlist ---- */

  function viewWishlist() {
    const list = state.wish.map(byId).filter(Boolean);
    const head = '<div class="wrap"><div class="page-head">' +
      breadcrumbs([{ label: 'Home', href: '#/' }, { label: 'Wishlist' }]) +
      '<div class="page-head-row"><div><h1 class="page-title">Your wishlist</h1>' +
      '<p class="page-lede">' + (list.length ? list.length + (list.length === 1 ? ' piece saved' : ' pieces saved') + ' for later.' : 'Nothing saved yet.') + '</p></div>' +
      (list.length ? '<button class="btn btn-outline" type="button" data-act="wishAll">Move all to bag</button>' : '') +
      '</div></div></div>';

    if (!list.length) {
      return head + '<div class="wrap page-pad">' +
        emptyState('heart', 'Your wishlist is empty', 'Tap the heart on any piece to keep it here while you decide.',
          '<a class="btn btn-primary" href="#/shop">Browse the collection</a>') + '</div>';
    }
    return head + '<div class="wrap page-pad"><div class="products-grid">' + list.map(card).join('') + '</div></div>';
  }

  /* ---- cart ---- */

  function qtyForCart(qty, key) {
    return '<div class="qty cl-qty">' +
      '<button class="qty-btn" type="button" data-act="cartStep" data-key="' + esc(key) + '" data-step="-1" aria-label="Decrease quantity">' + ic('minus') + '</button>' +
      '<span class="qty-val">' + qty + '</span>' +
      '<button class="qty-btn" type="button" data-act="cartStep" data-key="' + esc(key) + '" data-step="1" aria-label="Increase quantity">' + ic('plus') + '</button>' +
      '</div>';
  }

  function cartLine(l) {
    const p = byId(l.id);
    if (!p) return '';
    return '<div class="cart-line">' +
      '<div class="cl-media"><a href="#/product/' + p.id + '"><img src="' + p.thumb + '" alt="' + esc(p.name) + '" ' + imgAttrs(p.cat, p.name) + ' loading="lazy"></a></div>' +
      '<div><h3 class="cl-name"><a href="#/product/' + p.id + '">' + esc(p.name) + '</a></h3>' +
      '<p class="cl-cat">' + esc(p.catName) + '</p>' +
      (l.color ? '<p class="cl-color">Colour: ' + esc(l.color) + '</p>' : '') +
      '<div class="cl-bottom">' + qtyForCart(l.qty, l.key) +
      '<button class="cl-remove" type="button" data-act="cartRemove" data-key="' + esc(l.key) + '">' + ic('trash') + 'Remove</button></div></div>' +
      '<div class="cl-price"><strong>' + inr(p.price * l.qty) + '</strong><span>' + inr(p.price) + ' each</span></div></div>';
  }

  function summaryHTML(t, opts) {
    const o = opts || {};
    const coupon = state.coupon;
    let couponBlock;
    if (coupon && COUPONS[coupon]) {
      couponBlock = '<div class="coupon-applied"><span><strong>' + esc(coupon) + '</strong> · ' + esc(COUPONS[coupon].label) + '</span>' +
        '<button type="button" data-act="couponRemove" aria-label="Remove coupon">Remove</button></div>';
    } else {
      couponBlock = '<form class="coupon-form"><input type="text" placeholder="Coupon code" aria-label="Coupon code">' +
        '<button type="submit">Apply</button></form>' +
        '<p class="coupon-hint">Try <b>NEST10</b> for 10% off, or <b>WELCOME500</b> above ₹2,999.</p>';
    }

    return '<div class="summary"><h2>' + (o.title || 'Order summary') + '</h2>' +
      '<p class="summary-sub">' + cartQty() + (cartQty() === 1 ? ' item' : ' items') + ' in your bag</p>' +
      '<div class="summary-row"><span>Subtotal</span><b>' + inr(t.subtotal) + '</b></div>' +
      (t.discount ? '<div class="summary-row"><span>Discount</span><b>− ' + inr(t.discount) + '</b></div>' : '') +
      '<div class="summary-row"><span>Delivery</span>' + (t.shipping ? '<b>' + inr(t.shipping) + '</b>' : '<span class="free">Complimentary</span>') + '</div>' +
      '<div class="summary-total"><span>Total</span><strong>' + inr(t.total) + '</strong></div>' +
      '<div class="coupon">' + couponBlock + '</div>' +
      (o.cta || '') +
      '<p class="summary-note">Taxes included · Secure checkout</p></div>';
  }

  function viewCart() {
    const head = '<div class="wrap"><div class="page-head">' +
      breadcrumbs([{ label: 'Home', href: '#/' }, { label: 'Shopping bag' }]) +
      '<h1 class="page-title">Your bag</h1>' +
      '<p class="page-lede">' + (cart.length ? cartQty() + (cartQty() === 1 ? ' piece' : ' pieces') + ' reserved for you.' : 'Your bag is currently empty.') + '</p></div></div>';

    if (!cart.length) {
      return head + '<div class="wrap page-pad">' +
        emptyState('bag', 'Your bag is empty', 'Beautiful rooms start with one piece. Browse the edit and find yours.',
          '<a class="btn btn-primary" href="#/shop">Shop the collection</a><a class="btn btn-outline" href="#/collections">Explore collections</a>') + '</div>';
    }

    const t = totals();
    return head + '<div class="wrap"><div class="cart-layout"><div>' +
      '<div class="cart-lines">' + cart.map(cartLine).join('') + '</div>' +
      '<div style="margin-top:22px"><a class="link-arrow" href="#/shop">Continue shopping ' + ic('arrow') + '</a></div>' +
      '</div>' + summaryHTML(t, { cta: '<a class="btn btn-primary btn-block" href="#/checkout">Proceed to checkout</a>' }) +
      '</div></div>';
  }

  /* ---- checkout ---- */

  function viewCheckout() {
    const head = '<div class="wrap"><div class="page-head">' +
      breadcrumbs([{ label: 'Home', href: '#/' }, { label: 'Shopping bag', href: '#/cart' }, { label: 'Checkout' }]) +
      '<h1 class="page-title">Checkout</h1><p class="page-lede">Secure checkout. All prices include taxes.</p></div></div>';

    if (!cart.length) {
      return head + '<div class="wrap page-pad">' +
        emptyState('bag', 'Nothing to check out', 'Add a piece to your bag and it will appear here.',
          '<a class="btn btn-primary" href="#/shop">Shop the collection</a>') + '</div>';
    }

    const t = totals();

    const mini = t.items.map(function (i) {
      return '<div class="mini-line">' +
        '<img src="' + i.thumb + '" alt="' + esc(i.name) + '" ' + imgAttrs(i.cat, i.name) + ' loading="lazy">' +
        '<div class="mini-line-info"><strong>' + esc(i.name) + '</strong><span>' + (i.color ? esc(i.color) + ' · ' : '') + 'Qty ' + i.qty + '</span></div>' +
        '<b>' + inr(i.price * i.qty) + '</b></div>';
    }).join('');

    return head + '<div class="wrap"><div class="checkout-layout">' +
      '<form id="checkoutForm" class="checkout-form">' +
      '<div class="steps"><span class="step on"><i>1</i>Information</span><span class="step-sep"></span>' +
      '<span class="step"><i>2</i>Payment</span><span class="step-sep"></span>' +
      '<span class="step"><i>3</i>Confirmation</span></div>' +

      '<div class="form-section"><h2>Contact</h2><p>We will send order updates here.</p><div class="form-grid">' +
      '<div class="field field--full"><label for="coEmail">Email <span>*</span></label><input id="coEmail" name="email" type="email" required placeholder="you@example.com"></div>' +
      '<div class="field field--full"><label for="coPhone">Phone <span>*</span></label><input id="coPhone" name="phone" type="tel" required pattern="[0-9]{10}" placeholder="10-digit mobile number"><small>For delivery updates only.</small></div>' +
      '</div></div>' +

      '<div class="form-section"><h2>Shipping address</h2><p>Where should we send it?</p><div class="form-grid">' +
      '<div class="field"><label for="coFirst">First name <span>*</span></label><input id="coFirst" name="first" required autocomplete="given-name"></div>' +
      '<div class="field"><label for="coLast">Last name <span>*</span></label><input id="coLast" name="last" required autocomplete="family-name"></div>' +
      '<div class="field field--full"><label for="coAddr">Address <span>*</span></label><input id="coAddr" name="address" required autocomplete="street-address" placeholder="House, street, area"></div>' +
      '<div class="field"><label for="coCity">City <span>*</span></label><input id="coCity" name="city" required autocomplete="address-level2"></div>' +
      '<div class="field"><label for="coPin">PIN code <span>*</span></label><input id="coPin" name="pin" required inputmode="numeric" pattern="[0-9]{6}" placeholder="560038"></div>' +
      '<div class="field field--full"><label for="coState">State <span>*</span></label><select id="coState" name="state" required>' +
      '<option value="">Select state</option>' +
      ['Karnataka', 'Maharashtra', 'Delhi', 'Tamil Nadu', 'Telangana', 'West Bengal', 'Gujarat', 'Rajasthan', 'Kerala', 'Punjab', 'Uttar Pradesh', 'Other'].map(function (s) { return '<option>' + s + '</option>'; }).join('') +
      '</select></div></div></div>' +

      '<div class="form-section"><h2>Payment</h2><p>Choose how you would like to pay.</p><div class="pay-options">' +
      '<label class="pay-option"><input type="radio" name="pay" value="upi" checked><span><strong>UPI</strong><span>GPay, PhonePe, Paytm — pay on confirmation</span></span></label>' +
      '<label class="pay-option"><input type="radio" name="pay" value="card"><span><strong>Credit / Debit card</strong><span>Visa, Mastercard, RuPay, Amex</span></span></label>' +
      '<label class="pay-option"><input type="radio" name="pay" value="cod"><span><strong>Cash on delivery</strong><span>Pay when your order arrives</span></span></label>' +
      '</div>' +
      '<div class="form-grid card-fields" id="cardFields">' +
      '<div class="field field--full"><label for="cardNum">Card number</label><input id="cardNum" name="cardNum" inputmode="numeric" placeholder="4242 4242 4242 4242"></div>' +
      '<div class="field"><label for="cardExp">Expiry</label><input id="cardExp" name="cardExp" placeholder="MM / YY"></div>' +
      '<div class="field"><label for="cardCvc">CVC</label><input id="cardCvc" name="cardCvc" inputmode="numeric" placeholder="123"></div>' +
      '</div></div>' +

      '<button class="btn btn-primary btn-block" type="submit" style="margin-top:8px">Place order · ' + inr(t.total) + '</button>' +
      '<p class="summary-note" style="margin-top:14px">By placing your order you agree to our terms and returns policy.</p>' +
      '</form>' +

      '<aside class="checkout-aside">' + summaryHTML(t, { title: 'Your order' }) +
      '<div style="margin-top:16px">' + mini + '</div></aside>' +
      '</div></div>';
  }

  function viewThanks() {
    const o = state.lastOrder;
    if (!o) {
      return '<div class="wrap page-pad"><div class="thanks">' +
        '<div class="thanks-icon">' + ic('check') + '</div>' +
        '<h1>Thank you for shopping with DecoNest</h1>' +
        '<p>If you have just placed an order, a confirmation is on its way to your inbox.</p>' +
        '<div class="empty-actions" style="margin-top:26px"><a class="btn btn-primary" href="#/shop">Continue shopping</a></div>' +
        '</div></div>';
    }
    return '<div class="wrap page-pad"><div class="thanks">' +
      '<div class="thanks-icon">' + ic('check') + '</div>' +
      '<h1>Your space is about to get better</h1>' +
      '<p>Thank you, ' + esc(o.name || 'there') + '. We have received your order and sent a confirmation to ' + esc(o.email || 'your email') + '.</p>' +
      '<div class="order-box">' +
      '<div class="order-box-row"><span>Order number</span><b>' + esc(o.id) + '</b></div>' +
      '<div class="order-box-row"><span>Items</span><b>' + o.count + '</b></div>' +
      '<div class="order-box-row"><span>Total paid</span><b>' + inr(o.total) + '</b></div>' +
      '<div class="order-box-row"><span>Delivery</span><b>3–6 working days</b></div></div>' +
      '<p>Need to change something? Write to hello@deconest.in within 2 hours and we will sort it.</p>' +
      '<div class="empty-actions" style="margin-top:24px">' +
      '<a class="btn btn-primary" href="#/shop">Continue shopping</a>' +
      '<a class="btn btn-outline" href="#/contact">Contact us</a></div>' +
      '</div></div>';
  }

  /* ---- about / contact / faq / account ---- */

  function viewAbout() {
    return '<section class="about-hero">' +
      '<div class="about-hero-copy"><span class="eyebrow">Our story</span>' +
      '<h1>Objects with a point of view</h1>' +
      '<p style="color:var(--ink-soft);max-width:44ch">DecoNest began in a small Bengaluru studio in 2024, with a simple frustration: beautiful homeware was either mass produced or impossibly expensive.</p></div>' +
      '<div class="about-hero-media"><img src="' + STORY_IMG + '" alt="The DecoNest studio" ' + imgAttrs('living', 'DecoNest studio') + '></div></section>' +

      '<section class="section"><div class="wrap"><div class="about-grid">' +
      '<div class="about-copy reveal"><h2>We built the middle</h2>' +
      '<p>We work directly with independent makers and small studios across India — potters in Khurja, weavers in Panipat, metalworkers in Moradabad — choosing pieces for material honesty and the ability to sit quietly alongside one another.</p>' +
      '<p>Every piece is chosen by a stylist, not an algorithm. If it would not work in our own homes, it does not make the edit.</p>' +
      '<p>What you get is a collection that holds together: the same palette of clay, linen, oak and brass, so a new piece never feels like it arrived from another store.</p>' +
      '<a class="btn btn-outline" href="#/shop" style="margin-top:10px">Shop the collection</a></div>' +
      '<div class="story-media reveal"><img src="' + HERO_IMG + '" alt="A styled DecoNest living room" ' + imgAttrs('living', 'DecoNest living room') + ' loading="lazy"></div>' +
      '</div>' +
      '<div class="value-grid" style="margin-top:clamp(34px,5vw,70px)">' +
      '<div class="value-card reveal">' + ic('leaf') + '<h3>Honest materials</h3><p>Solid wood, hand-thrown stoneware, natural linen and wool. Materials that age rather than wear out.</p></div>' +
      '<div class="value-card reveal">' + ic('sparkle') + '<h3>Made in small batches</h3><p>We work with studios that can make thirty, not thirty thousand. That is why the edit stays small.</p></div>' +
      '<div class="value-card reveal">' + ic('shield') + '<h3>Built to last</h3><p>Replaceable parts where possible, 30-day returns always, and real people on the other end of the phone.</p></div>' +
      '</div>' +
      '<div class="story-stats" style="margin-top:clamp(34px,5vw,60px)">' +
      '<div><strong>30+</strong><span>Curated pieces</span></div>' +
      '<div><strong>120+</strong><span>Cities delivered</span></div>' +
      '<div><strong>18k</strong><span>Happy homes</span></div></div>' +
      '</div></section>' +

      '<section class="newsletter"><div class="wrap newsletter-inner">' +
      '<div><span class="eyebrow">Visit the studio</span><h2 style="margin-top:12px">14 Design Lane, Indiranagar</h2>' +
      '<p>Bengaluru 560038 · Mon–Sat, 10am–7pm. Coffee is usually on.</p></div>' +
      '<div><a class="btn btn-outline" href="#/contact">Get in touch</a></div></div></section>';
  }

  function viewContact() {
    return '<div class="wrap"><div class="page-head">' +
      breadcrumbs([{ label: 'Home', href: '#/' }, { label: 'Contact' }]) +
      '<h1 class="page-title">Talk to a human</h1>' +
      '<p class="page-lede">Questions about a piece, a delivery or a trade order — we answer within one working day.</p></div>' +
      '<div class="contact-grid">' +
      '<div class="contact-info">' +
      '<div class="info-card">' + ic('pin') + '<div><h3>Studio</h3><p>14 Design Lane, Indiranagar<br>Bengaluru 560038, Karnataka</p></div></div>' +
      '<div class="info-card">' + ic('mail') + '<div><h3>Email</h3><a href="mailto:hello@deconest.in">hello@deconest.in</a></div></div>' +
      '<div class="info-card">' + ic('phone') + '<div><h3>Phone</h3><a href="tel:+918041220011">+91 80 4122 0011</a><p style="margin-top:4px">Mon–Sat, 10am–7pm IST</p></div></div>' +
      '<div class="info-card">' + ic('truck') + '<div><h3>Delivery</h3><p>Dispatches within 48 hours across India. Complimentary above ₹4,999.</p></div></div>' +
      '<div class="info-card">' + ic('refresh') + '<div><h3>Returns</h3><p>30 days, collected from your door. Keep the original packaging.</p></div></div>' +
      '</div>' +
      '<div class="contact-form-card"><h2>Send a note</h2><p>We read every message ourselves.</p>' +
      '<form id="contactForm"><div class="form-grid">' +
      '<div class="field"><label for="ctName">Name <span>*</span></label><input id="ctName" name="name" required></div>' +
      '<div class="field"><label for="ctEmail">Email <span>*</span></label><input id="ctEmail" name="email" type="email" required></div>' +
      '<div class="field field--full"><label for="ctSubject">Subject</label><select id="ctSubject" name="subject">' +
      '<option>Order enquiry</option><option>Product question</option><option>Trade / bulk order</option><option>Returns</option><option>Something else</option></select></div>' +
      '<div class="field field--full"><label for="ctMsg">Message <span>*</span></label><textarea id="ctMsg" name="message" required placeholder="Tell us a little about what you need…"></textarea></div>' +
      '</div><button class="btn btn-primary" type="submit" style="margin-top:20px">Send message</button></form></div>' +
      '</div></div>';
  }

  function viewFaq() {
    const items = [
      ['Where do you deliver?', 'We deliver across India, and dispatch within 48 hours of your order. Metro cities usually receive orders in 3–4 working days; the rest of the country in 5–7.'],
      ['Is delivery really free?', 'Delivery is complimentary on orders above ₹4,999. Below that, a flat ₹199 applies. You can also use code FREESHIP on any order.'],
      ['What is your returns policy?', 'You have 30 days from delivery to return a piece in its original packaging. We arrange a free pickup and refund to your original payment method within 5–7 working days of collection.'],
      ['Are the pieces made in India?', 'Yes. Every piece in the collection is made by independent studios and workshops across India — from Khurja pottery to Panipat weaving.'],
      ['Will my piece look exactly like the photo?', 'Our photography is unretouched, but natural materials vary. Wood grain, glaze and hand-knotted patterns will differ slightly from piece to piece — that is the point of buying handmade.'],
      ['Do you offer trade or bulk pricing?', 'We do. Interior designers, architects and hospitality projects get tiered pricing and dedicated support. Email hello@deconest.in with your project details.'],
      ['Which payment methods do you accept?', 'UPI, all major credit and debit cards, net banking and cash on delivery. All transactions are encrypted and we never store your card details.'],
      ['How do I care for my pieces?', 'Each product page lists specific care. As a rule: dust with a soft dry cloth, keep ceramics away from thermal shock, and vacuum rugs without a beater bar.']
    ];

    return '<div class="wrap"><div class="page-head">' +
      breadcrumbs([{ label: 'Home', href: '#/' }, { label: 'FAQ' }]) +
      '<h1 class="page-title">Frequently asked</h1>' +
      '<p class="page-lede">The things customers ask us most. If your question is not here, write to us — a person replies.</p></div>' +
      '<div class="faq-layout"><div class="faq-intro"><h2>Still wondering?</h2>' +
      '<p>Send us a note and we will come back within one working day, usually much sooner.</p>' +
      '<a class="btn btn-outline" href="#/contact">Contact the studio</a></div>' +
      '<div>' + items.map(function (it, i) {
        return '<details class="faq-item"' + (i === 0 ? ' open' : '') + '><summary>' + it[0] + '</summary><p>' + it[1] + '</p></details>';
      }).join('') + '</div></div></div>';
  }

  function viewAccount() {
    return '<div class="wrap"><div class="page-head">' +
      breadcrumbs([{ label: 'Home', href: '#/' }, { label: 'Account' }]) +
      '<h1 class="page-title">Your account</h1>' +
      '<p class="page-lede">Sign in to track orders, save addresses and keep your wishlist in sync.</p></div>' +
      '<div class="account-grid"><div>' +
      '<div class="panel"><h2>Sign in</h2><p>Welcome back.</p>' +
      '<form id="signinForm"><div class="form-grid">' +
      '<div class="field field--full"><label for="siEmail">Email <span>*</span></label><input id="siEmail" name="email" type="email" required></div>' +
      '<div class="field field--full"><label for="siPass">Password <span>*</span></label><input id="siPass" name="password" type="password" required minlength="6"></div>' +
      '</div><button class="btn btn-primary btn-block" type="submit" style="margin-top:18px">Sign in</button></form></div>' +
      '<div class="panel"><h2>Create an account</h2><p>Save your favourites and check out faster next time.</p>' +
      '<form id="registerForm"><div class="form-grid">' +
      '<div class="field"><label for="rgName">Name <span>*</span></label><input id="rgName" name="name" required></div>' +
      '<div class="field"><label for="rgEmail">Email <span>*</span></label><input id="rgEmail" name="email" type="email" required></div>' +
      '<div class="field field--full"><label for="rgPass">Password <span>*</span></label><input id="rgPass" name="password" type="password" required minlength="6"></div>' +
      '</div><button class="btn btn-outline btn-block" type="submit" style="margin-top:18px">Create account</button></form></div>' +
      '</div>' +
      '<div class="account-side"><h2>Why create an account?</h2>' +
      '<p>Your wishlist and bag already live on this device. An account keeps them with you when you switch phones or laptops.</p>' +
      '<div class="perk-list">' +
      '<div class="perk">' + ic('check') + '<span>Track every order from dispatch to doorstep</span></div>' +
      '<div class="perk">' + ic('check') + '<span>Save addresses for one-tap checkout</span></div>' +
      '<div class="perk">' + ic('check') + '<span>Early access to small-batch collections</span></div>' +
      '<div class="perk">' + ic('check') + '<span>Trade pricing for designers and architects</span></div></div>' +
      '<a class="btn btn-outline" href="#/contact" style="margin-top:28px">Need help signing in?</a></div>' +
      '</div></div>';
  }

  function viewNotFound() {
    return '<div class="wrap page-pad">' +
      emptyState('sparkle', 'This page has moved', 'The piece or page you are looking for is no longer here. The collection is a good place to start.',
        '<a class="btn btn-primary" href="#/shop">Shop the collection</a><a class="btn btn-outline" href="#/">Back to home</a>') +
      '</div>';
  }

  /* -------------------------------------------------------------- router */

  let lastPath = null;

  function currentView() {
    const segs = parseHash().segs;
    return segs[0] || 'home';
  }

  function route(keepScroll) {
    const parsed = parseHash();
    const segs = parsed.segs;
    const view = segs[0] || 'home';
    const path = segs.join('/');
    const changed = path !== lastPath;
    lastPath = path;

    let html = '';
    switch (view) {
      case 'home': html = viewHome(); break;
      case 'shop': html = viewShop(null, parsed.params); break;
      case 'category': html = viewShop(segs[1], parsed.params); break;
      case 'categories': html = viewCategories(); break;
      case 'product': html = viewProduct(segs[1]); break;
      case 'collections': html = viewCollections(); break;
      case 'collection': html = viewCollection(segs[1]); break;
      case 'inspiration': html = viewInspiration(); break;
      case 'wishlist': html = viewWishlist(); break;
      case 'cart': html = viewCart(); break;
      case 'checkout': html = viewCheckout(); break;
      case 'thank-you': html = viewThanks(); break;
      case 'about': html = viewAbout(); break;
      case 'contact': html = viewContact(); break;
      case 'faq': html = viewFaq(); break;
      case 'account': html = viewAccount(); break;
      default: html = viewNotFound();
    }

    document.getElementById('app').innerHTML = html;
    document.title = titleFor(view, segs) + ' — DecoNest';
    setNav(view);
    closeOverlays();
    syncHeader();
    observeReveals();

    if (changed && !keepScroll) window.scrollTo(0, 0);

    const bar = document.getElementById('routeProgress');
    if (bar) {
      bar.classList.remove('run');
      void bar.offsetWidth;
      bar.classList.add('run');
    }
  }

  function titleFor(view, segs) {
    switch (view) {
      case 'home': return 'Premium Home Decor & Interior Living';
      case 'shop': return 'Shop all';
      case 'category': { const c = catById(segs[1]); return c ? c.name : 'Shop'; }
      case 'product': { const p = byId(segs[1]); return p ? p.name : 'Product'; }
      case 'collections': return 'Collections';
      case 'collection': { const c = collectionBySlug(segs[1]); return c ? c.name : 'Collection'; }
      case 'inspiration': return 'Interior inspiration';
      case 'wishlist': return 'Wishlist';
      case 'cart': return 'Shopping bag';
      case 'checkout': return 'Checkout';
      case 'thank-you': return 'Order confirmed';
      case 'about': return 'Our story';
      case 'contact': return 'Contact';
      case 'faq': return 'FAQ';
      case 'account': return 'Account';
      case 'categories': return 'Categories';
      default: return 'Not found';
    }
  }

  function setNav(view) {
    const map = {
      home: 'home', shop: 'shop', category: 'shop', product: 'shop',
      categories: 'categories', collections: 'collections', collection: 'collections',
      inspiration: 'collections', about: 'about', wishlist: '', cart: '', checkout: '',
      account: '', contact: '', faq: ''
    };
    const active = map[view] || '';
    document.querySelectorAll('.main-nav a').forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('data-nav') === active);
    });
  }

  function updateParams(patch) {
    const parsed = parseHash();
    const p = parsed.params;
    Object.keys(patch).forEach(function (k) {
      const v = patch[k];
      if (v === null || v === undefined || v === '' || v === false) p.delete(k);
      else p.set(k, v);
    });
    const path = '#/' + parsed.segs.join('/');
    const q = p.toString();
    location.hash = q ? path + '?' + q : path;
  }

  function refresh() { route(true); }

  /* ------------------------------------------------------------------ ui */

  function syncHeader() {
    const cQty = cartQty();
    const cCount = document.getElementById('cartCount');
    if (cCount) {
      cCount.textContent = cQty;
      cCount.classList.toggle('has', cQty > 0);
    }
    const wCount = document.getElementById('wishCount');
    if (wCount) {
      wCount.textContent = state.wish.length;
      wCount.classList.toggle('has', state.wish.length > 0);
    }
    const dCount = document.getElementById('drawerCount');
    if (dCount) dCount.textContent = cQty ? '(' + cQty + ')' : '';
    renderDrawer();
  }

  function renderDrawer() {
    const body = document.getElementById('drawerBody');
    const foot = document.getElementById('drawerFoot');
    if (!body || !foot) return;

    if (!cart.length) {
      body.innerHTML = '<div class="drawer-empty">' + ic('bag') +
        '<h3>Your bag is empty</h3><p>Start with one piece you love.</p>' +
        '<a class="btn btn-outline btn-sm" href="#/shop">Browse the edit</a></div>';
      foot.innerHTML = '';
      return;
    }

    const t = totals();

    body.innerHTML = cart.map(function (l) {
      const p = byId(l.id);
      if (!p) return '';
      return '<div class="drawer-line">' +
        '<a href="#/product/' + p.id + '"><img src="' + p.thumb + '" alt="' + esc(p.name) + '" ' + imgAttrs(p.cat, p.name) + ' loading="lazy"></a>' +
        '<div><div class="dl-name"><a href="#/product/' + p.id + '">' + esc(p.name) + '</a></div>' +
        '<div class="dl-meta">' + (l.color ? esc(l.color) + ' · ' : '') + inr(p.price) + '</div>' +
        '<div class="dl-qty">' +
        '<button type="button" data-act="drawerStep" data-key="' + esc(l.key) + '" data-step="-1" aria-label="Decrease quantity">−</button>' +
        '<span>' + l.qty + '</span>' +
        '<button type="button" data-act="drawerStep" data-key="' + esc(l.key) + '" data-step="1" aria-label="Increase quantity">+</button>' +
        '</div></div>' +
        '<div class="dl-price">' + inr(p.price * l.qty) + '</div></div>';
    }).join('');

    foot.innerHTML =
      '<div class="summary-row"><span>Subtotal</span><b>' + inr(t.subtotal) + '</b></div>' +
      (t.discount ? '<div class="summary-row"><span>Discount</span><b>− ' + inr(t.discount) + '</b></div>' : '') +
      '<div class="summary-total"><span>Total</span><strong>' + inr(t.total) + '</strong></div>' +
      '<a class="btn btn-primary btn-block" href="#/checkout">Checkout</a>' +
      '<div class="drawer-links">' +
      '<a class="btn btn-outline btn-sm" href="#/cart">View bag</a>' +
      '<a class="btn btn-ghost btn-sm" href="#/shop">Keep shopping</a></div>';
  }

  /* --------------------------------------------------------------- cart ops */

  function addToCart(id, qty, color) {
    const p = byId(id);
    if (!p) return;
    const key = p.id + (color ? '::' + color : '');
    let line = null;
    for (let i = 0; i < cart.length; i++) if (cart[i].key === key) { line = cart[i]; break; }
    if (line) line.qty = Math.min(10, line.qty + (qty || 1));
    else cart.push({ key: key, id: p.id, qty: Math.min(10, qty || 1), color: color || null });

    persistCart();
    syncHeader();
    refresh();
    toast(p.name + ' added to your bag');
  }

  function changeQty(key, delta) {
    for (let i = 0; i < cart.length; i++) {
      if (cart[i].key === key) {
        if (cart[i].qty === 1 && delta < 0) {
          toast('Minimum quantity is 1', 'warn');
          return;
        }
        cart[i].qty = Math.max(1, Math.min(10, cart[i].qty + delta));
        break;
      }
    }
    persistCart();
    syncHeader();
    refresh();
  }

  function removeLine(key) {
    const idx = cart.findIndex(function (l) { return l.key === key; });
    if (idx > -1) {
      const p = byId(cart[idx].id);
      cart.splice(idx, 1);
      persistCart();
      syncHeader();
      refresh();
      toast((p ? p.name : 'Item') + ' removed from your bag');
    }
  }

  function toggleWish(id) {
    const p = byId(id);
    const idx = state.wish.indexOf(id);
    if (idx > -1) {
      state.wish.splice(idx, 1);
      toast((p ? p.name : 'Piece') + ' removed from wishlist');
    } else {
      state.wish.push(id);
      toast((p ? p.name : 'Piece') + ' saved to wishlist');
    }
    persistWish();
    syncHeader();
    document.querySelectorAll('[data-wish-id="' + id + '"]').forEach(function (b) {
      const on = state.wish.indexOf(id) > -1;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    if (currentView() === 'wishlist') route();
  }

  function applyCoupon(form) {
    const input = form.querySelector('input');
    const code = (input.value || '').trim().toUpperCase();
    if (!code) { toast('Enter a coupon code', 'warn'); return; }
    const def = COUPONS[code];
    const t = totals();
    if (!def) { toast('That code is not valid', 'warn'); return; }
    if (def.min && t.subtotal < def.min) {
      toast('Add ' + inr(def.min - t.subtotal) + ' more to use ' + code, 'warn');
      return;
    }
    state.coupon = code;
    persistCoupon();
    refresh();
    toast(code + ' applied');
  }

  /* --------------------------------------------------------------- overlays */

  function openScrim() {
    const s = document.getElementById('scrim');
    if (s) { s.hidden = false; requestAnimationFrame(function () { s.classList.add('show'); }); }
    document.body.classList.add('no-scroll');
  }

  function openDrawer() {
    const d = document.getElementById('cartDrawer');
    if (!d) return;
    renderDrawer();
    d.classList.add('open');
    d.setAttribute('aria-hidden', 'false');
    openScrim();
  }
  function closeDrawer() {
    const d = document.getElementById('cartDrawer');
    if (d) { d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); }
  }
  function openNav() {
    const n = document.getElementById('mobileNav');
    if (!n) return;
    n.classList.add('open');
    n.setAttribute('aria-hidden', 'false');
    openScrim();
  }
  function closeNav() {
    const n = document.getElementById('mobileNav');
    if (n) { n.classList.remove('open'); n.setAttribute('aria-hidden', 'true'); }
  }
  function openSearch() {
    const s = document.getElementById('searchPanel');
    if (!s) return;
    s.classList.add('open');
    s.setAttribute('aria-hidden', 'false');
    openScrim();
    const input = document.getElementById('searchInput');
    if (input) setTimeout(function () { input.focus(); }, 120);
    renderSearchResults(state.searchTerm);
  }
  function closeSearch() {
    const s = document.getElementById('searchPanel');
    if (s) { s.classList.remove('open'); s.setAttribute('aria-hidden', 'true'); }
  }
  function openModal(html) {
    const m = document.getElementById('quickView');
    const b = document.getElementById('quickViewBody');
    if (!m || !b) return;
    b.innerHTML = html;
    m.classList.add('open');
    m.setAttribute('aria-hidden', 'false');
    openScrim();
  }
  function closeModal() {
    const m = document.getElementById('quickView');
    if (m) { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); }
  }

  function closeOverlays() {
    closeDrawer(); closeNav(); closeSearch(); closeModal();
    const s = document.getElementById('scrim');
    if (s) { s.classList.remove('show'); s.hidden = true; }
    document.body.classList.remove('no-scroll');
  }

  function renderSearchResults(term) {
    const box = document.getElementById('searchResults');
    if (!box) return;
    const q = (term || '').trim().toLowerCase();

    if (!q) {
      box.innerHTML = '<p class="sr-head">Popular searches</p><div class="search-hint">' +
        ['Table lamp', 'Mirror', 'Vase', 'Rug', 'Cushion', 'Planter'].map(function (t) {
          return '<button type="button" data-act="searchTerm" data-term="' + t + '">' + t + '</button>';
        }).join('') + '</div>';
      return;
    }

    const matches = PRODUCTS.filter(function (p) {
      return (p.name + ' ' + p.catName + ' ' + p.material).toLowerCase().indexOf(q) > -1;
    }).slice(0, 6);

    if (!matches.length) {
      box.innerHTML = '<p class="sr-head">No matches for “' + esc(term) + '”</p>' +
        '<div class="search-hint"><button type="button" data-act="searchTerm" data-term="">Clear search</button></div>';
      return;
    }

    box.innerHTML = '<p class="sr-head">' + matches.length + ' suggestion' + (matches.length > 1 ? 's' : '') + '</p>' +
      matches.map(function (p) {
        return '<a class="sr-item" href="#/product/' + p.id + '">' +
          '<img class="sr-thumb" src="' + p.thumb + '" alt="' + esc(p.name) + '" ' + imgAttrs(p.cat, p.name) + ' loading="lazy">' +
          '<div class="sr-info"><strong>' + esc(p.name) + '</strong><span>' + esc(p.catName) + '</span></div>' +
          '<span class="sr-price">' + inr(p.price) + '</span></a>';
      }).join('') +
      '<a class="btn btn-outline btn-sm sr-all" href="#/shop?q=' + encodeURIComponent(term) + '">See all results</a>';
  }

  function openQuick(id) {
    const p = byId(id);
    if (!p) return;
    const wish = state.wish.indexOf(p.id) > -1;
    const html = '<div class="qv-grid">' +
      '<div class="qv-media"><img src="' + p.images[0] + '" alt="' + esc(p.name) + '" ' + imgAttrs(p.cat, p.name) + '></div>' +
      '<div class="qv-info" data-pid="' + p.id + '">' +
      '<span class="pdp-cat">' + esc(p.catName) + '</span>' +
      '<h2>' + esc(p.name) + '</h2>' +
      '<div class="pdp-rating">' + stars(p.rating) + '<span>' + p.rating + ' · ' + p.reviews + ' reviews</span></div>' +
      '<div class="qv-price"><strong>' + inr(p.price) + '</strong><s>' + inr(p.mrp) + '</s></div>' +
      '<p class="qv-desc">' + esc(p.desc) + '</p>' +
      '<div class="qv-meta"><span>' + esc(p.material) + '</span><span>' + esc(p.dims) + '</span></div>' +
      swatchesHTML(p) +
      '<div class="buy-row">' + qtyHTML(1) +
      '<button class="btn btn-primary" type="button" data-act="addFrom">Add to bag</button>' +
      '<button class="wish-btn' + (wish ? ' is-on' : '') + '" type="button" data-act="wish" data-wish-id="' + p.id + '" aria-label="Save to wishlist">' + ic('heart') + '</button>' +
      '</div>' +
      '<a class="qv-link" href="#/product/' + p.id + '">View full details</a>' +
      '</div></div>';
    openModal(html);
  }

  /* --------------------------------------------------------------- observers */

  let revealObs = null;

  function observeReveals() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (revealObs) revealObs.disconnect();
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in'); });
      return;
    }
    revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          revealObs.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    els.forEach(function (e) { revealObs.observe(e); });
  }

  /* ---------------------------------------------------------------- events */

  document.addEventListener('click', function (e) {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.getAttribute('data-act');

    switch (act) {
      case 'navOpen': openNav(); break;
      case 'navClose': closeNav(); break;
      case 'cartOpen': openDrawer(); break;
      case 'cartClose': closeDrawer(); break;
      case 'searchOpen': openSearch(); break;
      case 'searchClose': closeSearch(); break;
      case 'modalClose': closeModal(); break;
      case 'closeAll': closeOverlays(); break;

      case 'filtersOpen': {
        state.filtersOpen = !state.filtersOpen;
        const f = document.getElementById('filters');
        if (f) f.classList.toggle('open', state.filtersOpen);
        break;
      }
      case 'add': e.preventDefault(); addToCart(el.getAttribute('data-id'), 1, null); break;
      case 'wish': e.preventDefault(); toggleWish(el.getAttribute('data-wish-id')); break;
      case 'quick': e.preventDefault(); openQuick(el.getAttribute('data-id')); break;

      case 'step': {
        e.preventDefault();
        const box = el.closest('.qty');
        if (!box) break;
        const val = box.querySelector('.qty-val');
        if (!val) break;
        const n = parseInt(val.textContent, 10) + parseInt(el.getAttribute('data-step'), 10);
        val.textContent = Math.max(1, Math.min(10, n));
        break;
      }
      case 'cartStep': e.preventDefault(); changeQty(el.getAttribute('data-key'), parseInt(el.getAttribute('data-step'), 10)); break;
      case 'drawerStep': e.preventDefault(); changeQty(el.getAttribute('data-key'), parseInt(el.getAttribute('data-step'), 10)); break;
      case 'cartRemove': e.preventDefault(); removeLine(el.getAttribute('data-key')); break;

      case 'addFrom': {
        e.preventDefault();
        const box = el.closest('[data-pid]');
        if (!box) break;
        const val = box.querySelector('.qty-val');
        const qty = parseInt(val ? val.textContent : '1', 10) || 1;
        const sw = box.querySelector('.swatch.is-on');
        addToCart(box.getAttribute('data-pid'), qty, sw ? sw.getAttribute('data-color') : null);
        closeModal();
        break;
      }
      case 'swatch': {
        e.preventDefault();
        const wrap = el.closest('.swatches');
        if (!wrap) break;
        wrap.querySelectorAll('.swatch').forEach(function (s) { s.classList.remove('is-on'); });
        el.classList.add('is-on');
        const holder = el.closest('[data-pid]');
        const label = holder ? holder.querySelector('.opt-label em') : null;
        if (label) label.textContent = el.getAttribute('data-color');
        break;
      }
      case 'thumb': {
        e.preventDefault();
        const main = document.getElementById('pdpMainImg');
        if (main) {
          main.src = el.getAttribute('data-src');
          main.alt = '';
        }
        document.querySelectorAll('.pdp-thumb').forEach(function (t) { t.classList.remove('is-on'); });
        el.classList.add('is-on');
        break;
      }
      case 'removeParam': {
        e.preventDefault();
        const patch = {};
        patch[el.getAttribute('data-key')] = null;
        updateParams(patch);
        break;
      }
      case 'room': e.preventDefault(); updateParams({ room: el.getAttribute('data-room') || null }); break;
      case 'resetFilters': {
        e.preventDefault();
        const parsed = parseHash();
        location.hash = '#/' + parsed.segs.join('/');
        break;
      }
      case 'couponRemove': {
        e.preventDefault();
        state.coupon = null;
        persistCoupon();
        refresh();
        toast('Coupon removed');
        break;
      }
      case 'wishAll': {
        e.preventDefault();
        const items = state.wish.map(byId).filter(Boolean);
        if (!items.length) break;
        items.forEach(function (p) { addToCart(p.id, 1, null); });
        toast(items.length + ' pieces moved to your bag');
        break;
      }
      case 'searchTerm': {
        e.preventDefault();
        const term = el.getAttribute('data-term') || '';
        state.searchTerm = term;
        const input = document.getElementById('searchInput');
        if (input) input.value = term;
        renderSearchResults(term);
        break;
      }
      default: break;
    }
  });

  document.addEventListener('input', function (e) {
    const el = e.target;
    if (el && el.id === 'searchInput') {
      state.searchTerm = el.value;
      renderSearchResults(el.value);
    }
  });

  document.addEventListener('change', function (e) {
    const el = e.target;
    if (!el || !el.getAttribute) return;
    const act = el.getAttribute('data-act');

    if (act === 'sort') {
      updateParams({ sort: el.value === 'featured' ? null : el.value });
    } else if (act === 'price') {
      const v = parseInt(el.value, 10);
      updateParams({ max: v >= 20000 ? null : String(v) });
    } else if (act === 'stock') {
      updateParams({ stock: el.checked ? '1' : null });
    } else if (act === 'rating') {
      updateParams({ rating: el.checked ? '4' : null });
    } else if (el.name === 'pay') {
      const fields = document.getElementById('cardFields');
      if (fields) fields.classList.toggle('show', el.value === 'card');
    }
  });

  document.addEventListener('submit', function (e) {
    const f = e.target;

    if (f.classList.contains('js-newsletter')) {
      e.preventDefault();
      toast('You are on the list — welcome to DecoNest.');
      f.reset();
      return;
    }

    if (f.id === 'searchForm') {
      e.preventDefault();
      const input = document.getElementById('searchInput');
      const term = input ? input.value.trim() : '';
      closeSearch();
      location.hash = term ? '#/shop?q=' + encodeURIComponent(term) : '#/shop';
      return;
    }

    if (f.classList.contains('coupon-form')) {
      e.preventDefault();
      applyCoupon(f);
      return;
    }

    if (f.id === 'checkoutForm') {
      e.preventDefault();
      const pay = f.querySelector('input[name="pay"]:checked');
      const method = pay ? pay.value : 'upi';
      if (method === 'card') {
        const num = f.querySelector('#cardNum');
        const exp = f.querySelector('#cardExp');
        const cvc = f.querySelector('#cardCvc');
        if (!num.value.trim() || !exp.value.trim() || !cvc.value.trim()) {
          toast('Please complete your card details', 'warn');
          return;
        }
      }
      const data = new FormData(f);
      const t = totals();
      state.lastOrder = {
        id: 'DN-' + String(Date.now()).slice(-6),
        total: t.total,
        count: cartQty(),
        email: data.get('email'),
        name: ((data.get('first') || '') + ' ' + (data.get('last') || '')).trim()
      };
      cart.length = 0;
      state.coupon = null;
      persistCart();
      persistCoupon();
      syncHeader();
      toast('Order placed — thank you!');
      location.hash = '#/thank-you';
      return;
    }

    if (f.id === 'contactForm') {
      e.preventDefault();
      toast('Message sent — we will reply within one working day.');
      f.reset();
      return;
    }

    if (f.id === 'signinForm' || f.id === 'registerForm') {
      e.preventDefault();
      toast(f.id === 'signinForm' ? 'Signed in — welcome back.' : 'Account created — welcome to DecoNest.');
      f.reset();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeOverlays();
  });

  window.addEventListener('hashchange', function () { route(false); });

  window.addEventListener('scroll', function () {
    const header = document.getElementById('siteHeader');
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }, { passive: true });

  /* ------------------------------------------------------------------ init */

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  route(false);
})();