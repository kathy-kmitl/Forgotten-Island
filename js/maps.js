/* Forgotten Island — maps.js
 * Map1 (beach) / Map2 (forest) / Map3 (ruins) / Map4 (lighthouse): builders taken unchanged from Map.html
 * and wrapped so the game can load one map per chapter (Chapter 1..4 = Map1..Map4).
 */
function createIslandMaps() {
  let scene = null, mapGroup = null, ROCK_OBSTACLES = [], waterMesh = null, foamMesh = null, foamInnerMesh = null;
  let lights = null, npc = null;
    function seededRandom(seed) {
      let s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
      return s - Math.floor(s);
    }

    // Winding centerline for Chapter 4 Cliff Lighthouse so the whole island chain curves naturally
    function getLighthouseCenterX(z) {
      return Math.sin(z * 0.044) * 6.2 + Math.cos(z * 0.023 + 0.6) * 2.8;
    }

    const MAP_CONFIG_BEACH = {
      id: 'beach',
      length: 190,
      width: 56,
      playerStart: { x: -1.5, z: -68 },
      palmClusters: [
        { x: -10.5, z: -56, rocks: 4, palms: [ { dx: 0, dz: 0, h: 10.6, lean: 0.22 }, { dx: -2.6, dz: 3.6, h: 8.2, lean: -0.18 }, { dx: 2.0, dz: -3.2, h: 7.4, lean: 0.26 } ] },
        { x: -9.8, z: -6,   rocks: 5, palms: [ { dx: -1.0, dz: -2.2, h: 11.4, lean: 0.21 }, { dx: 1.8, dz: 2.4, h: 8.8, lean: 0.14 }, { dx: -2.8, dz: 4.2, h: 7.6, lean: -0.14 } ] },
        { x: -10.8, z: 48,  rocks: 5, palms: [ { dx: 0.2, dz: 0, h: 11.8, lean: 0.19 }, { dx: -2.5, dz: -3.6, h: 9.2, lean: -0.16 }, { dx: 1.6, dz: 3.8, h: 8.0, lean: 0.24 } ] }
      ],
      pois: [
        {
          id: 'bottle',
          name: 'ขวดแก้ว จุกไม้ก๊อก และจดหมายกระดาษ (Message in a Bottle)',
          x: 1.8,
          z: -24,
          radius: 6.5,
          desc: 'ขวดแก้วใสพร้อมจุกไม้ก๊อกวางอยู่บนผืนทราย ข้างกันมีแผ่นจดหมายกระดาษเขียนด้วยลายมือหันรับสายตาผู้เล่นตามแบบในภาพ item 1-2'
        },
        {
          id: 'hologram',
          name: 'ร่างเรืองแสงสีฟ้าข้างโขดหินริมน้ำ (Glowing Spirit NPC)',
          x: 6.2,
          z: 36,
          radius: 9.5,
          desc: 'โขดหินใหญ่ริมชายฝั่งน้ำตื้น มีร่างวิญญาณสีฟ้าขาวโปร่งแสงดวงตาเรืองแสงยืนหันหน้ามาทางผู้เล่นตามภาพ npc และ chapter 1'
        },
        {
          id: 'stranger',
          name: 'ชายเสื้อฮาวายลายดอกไม้ที่ปลายหาด (Hawaiian Shirt Man NPC)',
          x: -1.5,
          z: 74,
          radius: 7.5,
          desc: 'ชายสวมเสื้อฮาวายสีชมพูแดงลายดอกชบาสีเหลือง กางเกงยีนส์สีกรมท่า ยืนทอดสายตามองท้องทะเลที่ปลายแหลมทราย'
        }
      ]
    };

    const MAP_CONFIG_FOREST = {
      id: 'forest',
      length: 190,
      width: 76,
      playerStart: { x: 0, z: -72 },
      pois: [
        {
          id: 'bell_tree',
          name: 'ระฆังทองเหลืองเก่าแขวนกิ่งไม้ (Aged Bronze Hanging Bell)',
          x: -7.0,
          z: -54,
          radius: 7.0,
          desc: 'ระฆังทองเหลืองขึ้นสนิมเขียวคล้องเชือกแขวนอยู่บนกิ่งไม้สีเข้มริมทางแยก ใกล้ตะเกียงไฟอุ่นตามภาพ chapter 2 และ item 1-2'
        },
        {
          id: 'dead_tree',
          name: 'ต้นไม้สีทองยักษ์และตุ๊กตาผ้าเย็บ (Golden Tree & Stitched Doll)',
          x: -3.4,
          z: -22,
          radius: 7.8,
          desc: 'ต้นไม้สีทองสูงใหญ่โดดเด่นกิ่งก้านโค้งแผ่กว้างเหนือต้นไม้รอบข้าง ใต้โคนรากมีตุ๊กตาผ้ากระสอบเย็บตากระดุมไม่เท่ากัน แขนซ้ายขาด และป้ายกระดาษติดหน้าอกตามภาพ item 1-2'
        },
        {
          id: 'cabin',
          name: 'กระท่อมไม้ซุงและกุญแจทองเหลืองโบราณ (Cabin & Antique Brass Key)',
          x: -9.8,
          z: 14,
          radius: 8.5,
          desc: 'กระท่อมไม้เก่าหลังคาไม้กระดานผุพังมีปล่องหินพร้อมควันลอยอ่อนๆ และตะเกียงส่องสว่าง ด้านหน้าทางเดินดินมีกุญแจทองเหลืองโบราณตกอยู่ตามภาพ chapter 2 และ item 1-2'
        },
        {
          id: 'ruin',
          name: 'ซากบ้านหินพังทลายและกระจกตั้งพื้น (Ruined House & Standing Mirror)',
          x: 5.5,
          z: 54,
          radius: 8.5,
          desc: 'ซากบ้านกำแพงปูนหินพังทลายครึ่งหลัง พื้นกระดานไม้ ด้านในมีกระจกไม้ทรงโค้งตั้งพื้นคลุมผ้าด้านข้างและผืนผ้าวางกองบนพื้นตามภาพ chapter 2 และ item 1-2'
        }
      ]
    };

    const MAP_CONFIG_RUINS = {
      id: 'ruins',
      length: 190,
      width: 56,
      playerStart: { x: 0, z: -74 },
      pois: [
        {
          id: 'radio',
          name: 'โต๊ะวิทยุเทปคาสเซ็ตต์และตลับเทป 2 ตลับ (Retro Boombox & Cassettes)',
          x: -4.2,
          z: -70,
          radius: 6.5,
          desc: 'โต๊ะไม้เก่าตั้งเครื่องเล่นวิทยุเทปคาสเซ็ตต์สีครีมเทาพร้อมสายสะพาย ปุ่มอัดสีแดง และตลับเทปคาสเซ็ตต์ 2 ตลับหันหน้ามาทางผู้เล่นหน้าซุ้มประตูหินโค้งตามภาพ item 3-4'
        },
        {
          id: 'temple',
          name: 'โถงวิหารศิลา พรมเปอร์เซียม้วนขอบ และประตูห้องใต้ดิน (Temple, Rug & Trapdoor)',
          x: 0,
          z: -4,
          radius: 9.0,
          desc: 'โถงวิหารหินผุพังปูพื้นแผ่นศิลา มีพรมลายเปอร์เซียสีแดงทองม้วนขอบไว้ด้านหนึ่ง เคียงข้างประตูไม้ห้องใต้ดินติดบานพับเหล็กและแม่กุญแจตามภาพ chapter 3 และ item 3-4'
        },
        {
          id: 'bridge_figure',
          name: 'สะพานไม้หลังคาผุและเด็กชายเสื้อสเวตเตอร์ (Covered Bridge & Little Boy NPC)',
          x: 0,
          z: 74,
          radius: 8.5,
          desc: 'สะพานไม้ยาวโครงหลังคาไม้แผ่นผุพังยกสูงโปร่งทอดยาวสู่บันไดหินปลายสุด ซึ่งมีเด็กชายสวมเสื้อสเวตเตอร์สีฟ้าหม่นยืนอยู่กลางสายหมอกตามภาพ chapter 3 และ npc'
        }
      ]
    };

    const MAP_CONFIG_LIGHTHOUSE = {
      id: 'lighthouse',
      length: 190,
      width: 68,
      playerStart: { x: getLighthouseCenterX(-74) - 1.2, z: -74 },
      pois: [
        {
          id: 'stone_bridge',
          name: 'สะพานหินโค้งข้ามหุบผา (Stone Arch Bridge)',
          x: getLighthouseCenterX(-30),
          z: -30,
          radius: 7.5,
          desc: 'สะพานหินโค้งปูแผ่นหินเชื่อมต่อหน้าผาสีม่วงครามสองฝั่ง เหนือทะเลคลื่นซัดและหมอกยามค่ำคืนตามภาพ chapter 4'
        },
        {
          id: 'lighthouse',
          name: 'ประภาคารริมผาและชายเสื้อฮาวาย (Cliff Lighthouse & Hawaiian Man NPC)',
          x: getLighthouseCenterX(44) - 1.0,
          z: 44,
          radius: 9.5,
          desc: 'ประภาคารหินสูงตระหง่านสาดลำแสงสีทองลงสู่ปลายผา หน้าประตูประภาคารมีชายเสื้อฮาวายลายดอกไม้ยืนรออยู่ตามภาพ chapter 4 และ npc'
        },
        {
          id: 'treasure',
          name: 'หีบไม้เปิดฝา กรอบรูปเงา จดหมายผนึกครั่ง และกุญแจ (Chest, Photo, Letter & Key)',
          x: getLighthouseCenterX(75),
          z: 75,
          radius: 7.5,
          desc: 'หีบไม้หุ้มขอบเหล็กเปิดฝาไว้ใต้แสงประภาคาร ภายในและข้างหีบมีกรอบรูปเงาคนสองคน ซองจดหมายผนึกครั่งแดง และกุญแจโบราณครบชุดตามภาพ item 3-4'
        }
      ]
    };

    let activeMapId = 'beach';
    let MAP_CONFIG = MAP_CONFIG_BEACH;
    let lanternHead = null;
    let animatedMist = [];
    let animatedSmoke = [];
    let animatedWaves = [];
    let animatedSpirit = null;
    let animatedBell = null;

    // ============================================================================
    // 2. HIGH-DETAIL PROCEDURAL CANVAS TEXTURES & BUMP MAPS
    // ============================================================================
    const TEX_CACHE = {};

    function getGroundDetailTexture(type) {
      const key = 'ground_' + type;
      if (TEX_CACHE[key]) return TEX_CACHE[key];

      const size = 512;
      const c = document.createElement('canvas');
      c.width = size; c.height = size;
      const ctx = c.getContext('2d');

      const bc = document.createElement('canvas');
      bc.width = size; bc.height = size;
      const bctx = bc.getContext('2d');

      // Base neutral tint (multiplies with vertexColors cleanly!)
      ctx.fillStyle = '#e8e8e8';
      ctx.fillRect(0, 0, size, size);
      bctx.fillStyle = '#808080';
      bctx.fillRect(0, 0, size, size);

      if (type === 'beach') {
        // Wind-rippled sand lines + fine grains + tiny shell/pebble speckles
        for (let y = 0; y < size; y += 16) {
          ctx.strokeStyle = 'rgba(180, 150, 105, 0.20)';
          ctx.lineWidth = 4;
          ctx.beginPath();
          for (let x = 0; x <= size; x += 32) {
            const yy = y + Math.sin((x / size) * Math.PI * 4 + y * 0.1) * 4;
            if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
          }
          ctx.stroke();

          bctx.strokeStyle = 'rgba(210, 210, 210, 0.35)';
          bctx.lineWidth = 5;
          bctx.beginPath();
          for (let x = 0; x <= size; x += 32) {
            const yy = y + Math.sin((x / size) * Math.PI * 4 + y * 0.1) * 4;
            if (x === 0) bctx.moveTo(x, yy); else bctx.lineTo(x, yy);
          }
          bctx.stroke();
        }
        for (let i = 0; i < 3200; i++) {
          const x = seededRandom(i * 1.13) * size;
          const y = seededRandom(i * 2.37) * size;
          const r = 0.8 + seededRandom(i * 3.1) * 1.8;
          const light = seededRandom(i * 5.7) > 0.5;
          ctx.fillStyle = light ? 'rgba(255, 250, 235, 0.28)' : 'rgba(150, 125, 85, 0.24)';
          ctx.fillRect(x, y, r, r);
          bctx.fillStyle = light ? 'rgba(220,220,220,0.3)' : 'rgba(60,60,60,0.3)';
          bctx.fillRect(x, y, r, r);
        }
      } else if (type === 'forest') {
        // Rich organic soil grain, dirt clods, moss speckles & crisp fallen autumn leaves
        for (let i = 0; i < 2400; i++) {
          const x = seededRandom(i * 1.7) * size;
          const y = seededRandom(i * 2.9) * size;
          const r = 1.5 + seededRandom(i * 4.3) * 4.5;
          const shade = seededRandom(i * 6.1);
          ctx.fillStyle = shade > 0.6 ? 'rgba(255,235,210,0.12)' : (shade > 0.3 ? 'rgba(55,35,20,0.22)' : 'rgba(90,60,35,0.16)');
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
          bctx.fillStyle = shade > 0.5 ? 'rgba(195,195,195,0.28)' : 'rgba(70,70,70,0.28)';
          bctx.beginPath(); bctx.arc(x, y, r, 0, Math.PI * 2); bctx.fill();
        }
        // Subtle scattered leaf specks & pebble grit
        const leafCols = ['rgba(180,45,35,0.28)', 'rgba(220,150,40,0.26)', 'rgba(120,65,30,0.24)'];
        for (let i = 0; i < 420; i++) {
          const x = seededRandom(i * 7.3) * size;
          const y = seededRandom(i * 9.1) * size;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(seededRandom(i * 3.3) * Math.PI * 2);
          ctx.fillStyle = leafCols[i % leafCols.length];
          ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      } else if (type === 'ruins') {
        // Weathered dark slate-earth, frost grit, cracked stones & pebbles
        for (let i = 0; i < 2600; i++) {
          const x = seededRandom(i * 1.9) * size;
          const y = seededRandom(i * 3.1) * size;
          const r = 1.2 + seededRandom(i * 5.2) * 3.8;
          const bright = seededRandom(i * 7.7) > 0.55;
          ctx.fillStyle = bright ? 'rgba(210, 228, 245, 0.16)' : 'rgba(20, 32, 48, 0.24)';
          ctx.fillRect(x, y, r, r);
          bctx.fillStyle = bright ? 'rgba(215,215,215,0.32)' : 'rgba(55,55,55,0.32)';
          bctx.fillRect(x, y, r, r);
        }
        // Subtle rocky cracks
        ctx.strokeStyle = 'rgba(25, 38, 55, 0.22)';
        ctx.lineWidth = 1.5;
        for (let cIdx = 0; cIdx < 35; cIdx++) {
          const sx = seededRandom(cIdx * 11) * size;
          const sy = seededRandom(cIdx * 17) * size;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + (seededRandom(cIdx * 3) - 0.5) * 45, sy + (seededRandom(cIdx * 5) - 0.5) * 45);
          ctx.stroke();
        }
      } else {
        // Chapter 4 Twilight Violet-Slate Rock & Lichen Grit
        for (let i = 0; i < 2800; i++) {
          const x = seededRandom(i * 2.1) * size;
          const y = seededRandom(i * 4.7) * size;
          const r = 1.5 + seededRandom(i * 6.3) * 4.2;
          const bright = seededRandom(i * 8.1) > 0.52;
          ctx.fillStyle = bright ? 'rgba(215, 195, 245, 0.16)' : 'rgba(30, 18, 48, 0.26)';
          ctx.fillRect(x, y, r, r);
          bctx.fillStyle = bright ? 'rgba(220,220,220,0.36)' : 'rgba(45,45,45,0.36)';
          bctx.fillRect(x, y, r, r);
        }
        // Angular rock striations
        for (let s = 0; s < 50; s++) {
          const sx = seededRandom(s * 13) * size;
          const sy = seededRandom(s * 19) * size;
          ctx.strokeStyle = 'rgba(35, 22, 55, 0.22)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + 28, sy + 14);
          ctx.stroke();
          bctx.strokeStyle = 'rgba(40,40,40,0.4)';
          bctx.lineWidth = 2.5;
          bctx.beginPath();
          bctx.moveTo(sx, sy);
          bctx.lineTo(sx + 28, sy + 14);
          bctx.stroke();
        }
      }

      const map = new THREE.CanvasTexture(c);
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.repeat.set(10, 32);

      const bump = new THREE.CanvasTexture(bc);
      bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
      bump.repeat.set(10, 32);

      const res = { map, bump };
      TEX_CACHE[key] = res;
      return res;
    }

    function getFlagstoneTexture() {
      if (TEX_CACHE.flagstone) return TEX_CACHE.flagstone;
      const c = document.createElement('canvas');
      c.width = 512; c.height = 512;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#334152';
      ctx.fillRect(0, 0, 512, 512);

      const rows = 8;
      const rh = 512 / rows;
      for (let r = 0; r < rows; r++) {
        let x = (r % 2) * -32;
        while (x < 512) {
          const w = 54 + Math.floor(seededRandom(r * 31 + x) * 44);
          const shade = Math.floor(115 + seededRandom(r * 17 + x * 3) * 35);
          ctx.fillStyle = `rgb(${shade - 6}, ${shade + 4}, ${shade + 16})`;
          ctx.fillRect(x + 3, r * rh + 3, w - 6, rh - 6);
          // Subtle bevel highlight
          ctx.fillStyle = 'rgba(255,255,255,0.10)';
          ctx.fillRect(x + 3, r * rh + 3, w - 6, 4);
          ctx.fillStyle = 'rgba(0,0,0,0.16)';
          ctx.fillRect(x + 3, (r + 1) * rh - 7, w - 6, 4);
          x += w;
        }
      }
      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      TEX_CACHE.flagstone = tex;
      return tex;
    }

    function getHawaiianTexture() {
      if (TEX_CACHE.hawaiian) return TEX_CACHE.hawaiian;
      const c = document.createElement('canvas');
      c.width = 256; c.height = 256;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#e85368';
      ctx.fillRect(0, 0, 256, 256);

      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      for (let y = 0; y < 256; y += 4) ctx.fillRect(0, y, 256, 1);

      const leaves = [[38, 52, 0.5], [170, 44, -0.4], [95, 165, 0.8], [210, 195, -0.7], [42, 220, 0.3]];
      leaves.forEach(([lx, ly, rot]) => {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(rot);
        ctx.fillStyle = '#f5c45e';
        ctx.beginPath();
        ctx.ellipse(0, 0, 26, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#d98a36';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-24, 0); ctx.lineTo(24, 0);
        ctx.stroke();
        ctx.restore();
      });

      const flowers = [[115, 58, 17], [48, 132, 15], [198, 122, 18], [138, 220, 16], [28, 22, 12]];
      flowers.forEach(([fx, fy, r]) => {
        ctx.save();
        ctx.translate(fx, fy);
        ctx.fillStyle = '#fde068';
        for (let p = 0; p < 5; p++) {
          const a = (p / 5) * Math.PI * 2;
          ctx.beginPath();
          ctx.ellipse(Math.cos(a) * r * 0.65, Math.sin(a) * r * 0.65, r * 0.52, r * 0.38, a, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#d94848';
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      TEX_CACHE.hawaiian = tex;
      return tex;
    }

    function getWoodPlankTexture(baseHex = '#7a5234', darkHex = '#4e311d') {
      const key = 'wood_' + baseHex + '_' + darkHex;
      if (TEX_CACHE[key]) return TEX_CACHE[key];
      const c = document.createElement('canvas');
      c.width = 256; c.height = 256;
      const ctx = c.getContext('2d');
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, 256, 256);

      const planks = 6;
      const ph = 256 / planks;
      for (let i = 0; i < planks; i++) {
        const y = i * ph;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)';
        ctx.fillRect(0, y, 256, ph);
        ctx.strokeStyle = 'rgba(0,0,0,0.12)';
        ctx.lineWidth = 1.5;
        for (let g = 0; g < 5; g++) {
          ctx.beginPath();
          ctx.moveTo(0, y + 6 + g * (ph / 5.5));
          ctx.bezierCurveTo(80, y + 3 + g * 7, 170, y + 10 + g * 6, 256, y + 6 + g * (ph / 5.5));
          ctx.stroke();
        }
        ctx.fillStyle = darkHex;
        ctx.fillRect(0, y, 256, 3);
      }

      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      TEX_CACHE[key] = tex;
      return tex;
    }

    function getStoneBrickTexture(baseHex = '#6d7b8d', mortarHex = '#3a4654') {
      const key = 'stone_' + baseHex + '_' + mortarHex;
      if (TEX_CACHE[key]) return TEX_CACHE[key];
      const c = document.createElement('canvas');
      c.width = 256; c.height = 256;
      const ctx = c.getContext('2d');
      ctx.fillStyle = mortarHex;
      ctx.fillRect(0, 0, 256, 256);

      const rows = 8;
      const rh = 256 / rows;
      for (let r = 0; r < rows; r++) {
        const offset = (r % 2) * 32;
        for (let col = -1; col < 5; col++) {
          const x = col * 64 + offset;
          const y = r * rh;
          const shade = (seededRandom(r * 13 + col * 7) - 0.5) * 26;
          ctx.fillStyle = baseHex;
          ctx.fillRect(x + 2, y + 2, 60, rh - 4);
          ctx.fillStyle = shade > 0 ? `rgba(255,255,255,${shade / 200})` : `rgba(0,0,0,${-shade / 180})`;
          ctx.fillRect(x + 2, y + 2, 60, rh - 4);
        }
      }

      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      TEX_CACHE[key] = tex;
      return tex;
    }

    function getPersianRugTexture() {
      if (TEX_CACHE.rug) return TEX_CACHE.rug;
      const c = document.createElement('canvas');
      c.width = 256; c.height = 512;
      const ctx = c.getContext('2d');

      ctx.fillStyle = '#6f2228';
      ctx.fillRect(0, 0, 256, 512);
      ctx.strokeStyle = '#d8b27c';
      ctx.lineWidth = 14;
      ctx.strokeRect(14, 14, 228, 484);
      ctx.strokeStyle = '#333647';
      ctx.lineWidth = 8;
      ctx.strokeRect(28, 28, 200, 456);

      ctx.fillStyle = '#e5c896';
      for (let y = 40; y <= 472; y += 24) {
        ctx.fillRect(11, y - 3, 6, 6);
        ctx.fillRect(239, y - 3, 6, 6);
      }
      for (let x = 40; x <= 216; x += 24) {
        ctx.fillRect(x - 3, 11, 6, 6);
        ctx.fillRect(x - 3, 495, 6, 6);
      }

      ctx.fillStyle = '#842b31';
      ctx.fillRect(42, 42, 172, 428);

      ctx.save();
      ctx.translate(128, 256);
      ctx.fillStyle = '#d8b27c';
      ctx.beginPath();
      ctx.moveTo(0, -105); ctx.lineTo(64, 0); ctx.lineTo(0, 105); ctx.lineTo(-64, 0); ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#393242';
      ctx.beginPath();
      ctx.moveTo(0, -78); ctx.lineTo(46, 0); ctx.lineTo(0, 78); ctx.lineTo(-46, 0); ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e8c98e';
      ctx.beginPath();
      ctx.moveTo(0, -34); ctx.lineTo(22, 0); ctx.lineTo(0, 34); ctx.lineTo(-22, 0); ctx.closePath();
      ctx.fill();
      ctx.restore();

      [105, 407].forEach((cy) => {
        ctx.fillStyle = '#d8b27c';
        ctx.beginPath();
        ctx.moveTo(128, cy - 26); ctx.lineTo(154, cy); ctx.lineTo(128, cy + 26); ctx.lineTo(102, cy); ctx.closePath();
        ctx.fill();
      });

      const tex = new THREE.CanvasTexture(c);
      TEX_CACHE.rug = tex;
      return tex;
    }

    function getParchmentTexture() {
      if (TEX_CACHE.parchment) return TEX_CACHE.parchment;
      const c = document.createElement('canvas');
      c.width = 128; c.height = 160;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#ebd7b2';
      ctx.fillRect(0, 0, 128, 160);
      ctx.strokeStyle = '#b99c72';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, 124, 156);
      ctx.strokeStyle = '#5a432c';
      ctx.lineWidth = 2;
      for (let y = 26; y < 140; y += 14) {
        ctx.beginPath();
        ctx.moveTo(18, y);
        ctx.lineTo(95 + (y % 20), y + ((y % 3) - 1) * 2);
        ctx.stroke();
      }
      const tex = new THREE.CanvasTexture(c);
      TEX_CACHE.parchment = tex;
      return tex;
    }

    function getSilhouettePhotoTexture() {
      if (TEX_CACHE.photo) return TEX_CACHE.photo;
      const c = document.createElement('canvas');
      c.width = 128; c.height = 160;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#e5d8c3';
      ctx.fillRect(0, 0, 128, 160);
      ctx.fillStyle = '#c8b89f';
      ctx.fillRect(10, 10, 108, 140);

      ctx.fillStyle = '#8b7b67';
      ctx.beginPath(); ctx.arc(46, 56, 13, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(46, 112, 20, 42, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(82, 76, 11, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(82, 124, 16, 32, 0, 0, Math.PI * 2); ctx.fill();

      const tex = new THREE.CanvasTexture(c);
      TEX_CACHE.photo = tex;
      return tex;
    }

    function getMistTexture() {
      if (TEX_CACHE.mist) return TEX_CACHE.mist;
      const c = document.createElement('canvas');
      c.width = 256; c.height = 256;
      const ctx = c.getContext('2d');
      const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
      grad.addColorStop(0, 'rgba(220, 232, 245, 0.44)');
      grad.addColorStop(0.55, 'rgba(200, 218, 235, 0.18)');
      grad.addColorStop(1, 'rgba(200, 218, 235, 0.0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);
      const tex = new THREE.CanvasTexture(c);
      TEX_CACHE.mist = tex;
      return tex;
    }

    // ============================================================================
    // 3. PROCEDURAL LANDSCAPE MATHEMATICS (Sculpted Dunes, Cliffs & Paths)
    // ============================================================================
    function getShorelineX(z) {
      let x = 7.8
        + Math.sin(z * 0.068) * 2.6
        + Math.cos(z * 0.115) * 1.4
        - (z > 24 && z < 48 ? Math.exp(-Math.pow((z - 36) / 10.0, 2)) * 2.2 : 0);

      const absZ = Math.abs(z);
      if (absZ > 64.0) {
        const factor = Math.min(1, (absZ - 64.0) / 34.0);
        const scale = Math.cos(factor * Math.PI * 0.46);
        x = -5.5 + (x - (-5.5)) * scale;
      }
      return x;
    }

    function getLeftShorelineX(z) {
      let x = -22.0 + Math.sin(z * 0.08) * 1.5;
      const absZ = Math.abs(z);
      if (absZ > 64.0) {
        const factor = Math.min(1, (absZ - 64.0) / 34.0);
        const scale = Math.cos(factor * Math.PI * 0.46);
        x = -5.5 + (x - (-5.5)) * scale;
      }
      return x;
    }

    function getTerrainHeight(x, z) {
      const centerX = -6.5;
      let ridgeHeight = 4.4
        + Math.sin(z * 0.075) * 1.45
        + Math.cos(z * 0.13) * 0.85
        + Math.sin(z * 0.21 + x * 0.15) * 0.35;

      let distFactor = 1.0;
      if (x > centerX) {
        const shoreX = getShorelineX(z);
        const t = (x - centerX) / Math.max(0.1, shoreX - centerX);
        if (t >= 1.0) return Math.max(-2.6, -(x - shoreX) * 0.35);
        distFactor = 1.0 - t;
      } else {
        const leftShoreX = getLeftShorelineX(z);
        const t = (centerX - x) / Math.max(0.1, centerX - leftShoreX);
        if (t >= 1.0) return Math.max(-2.6, -(leftShoreX - x) * 0.35);
        distFactor = 1.0 - t;
      }

      const absZ = Math.abs(z);
      if (absZ > 72.0) {
        distFactor *= Math.max(0.0, 1.0 - (absZ - 72.0) / 26.0);
      }

      let h = ridgeHeight * Math.pow(distFactor, 1.32);
      if (h > 0.12) {
        h += Math.sin(x * 0.32 + z * 0.28) * 0.32 + Math.cos(x * 0.7 - z * 0.6) * 0.08;
      }
      return Math.max(0.06, h);
    }

    function getPathX(z) {
      return Math.sin(z * 0.075) * 3.8 + Math.cos(z * 0.042) * 1.6;
    }

    function getForestLeftShoreX(z) {
      if (z >= -61 && z <= -51) return -30.0;
      return getPathX(z) - 16.5;
    }
    function getForestRightShoreX(z) {
      if (z >= -61 && z <= -51) return 30.0;
      return getPathX(z) + 16.5;
    }

    function getRawForestHeight(x, z) {
      const pathX = getPathX(z);
      const dist = Math.abs(x - pathX);
      if (z < -36) return 0.18 + Math.sin(x * 0.3 + z * 0.25) * 0.07;
      let h = 0.18;
      if (dist > 4.2) {
        h += (dist - 4.2) * 0.24 + Math.sin(x * 0.42 + z * 0.32) * 0.44 + Math.cos(x * 0.8 + z * 0.7) * 0.10;
      } else {
        h += Math.sin(x * 0.6 + z * 0.5) * 0.05;
      }
      const absZ = Math.abs(z);
      if (absZ > 76.0) h *= Math.max(0.15, (98.0 - absZ) / 22.0);
      return Math.max(0.08, h);
    }

    function getForestTerrainHeight(x, z) {
      if (x >= -14.2 && x <= -5.8 && z >= 9.5 && z <= 18.5) return getRawForestHeight(-9.8, 14.0);
      if (x >= 1.5 && x <= 9.8 && z >= 49.5 && z <= 58.5) return getRawForestHeight(5.5, 54.0);
      return getRawForestHeight(x, z);
    }

    function getDistantMountainHeight(x, z, safeX, safeZ) {
      const absX = Math.abs(x);
      const absZ = Math.abs(z);
      if (absX <= safeX && absZ <= safeZ) return -4.5;
      const dist = Math.hypot(Math.max(0, absX - safeX), Math.max(0, absZ - safeZ));
      const ramp = Math.min(1.0, dist / 90.0);
      let mh = 14.0 + Math.sin(x * 0.015) * Math.cos(z * 0.015) * 38.0 + Math.sin(x * 0.04 + z * 0.03) * 14.0;
      return -4.5 + Math.max(4.0, mh + dist * 0.14) * ramp * ramp;
    }

    function getRuinsTerrainHeight(x, z) {
      const absX = Math.abs(x);
      if (absX <= 6.4 && z >= -82 && z < -62) return 1.25;
      if (absX <= 4.4 && z >= -62 && z < -55) {
        const t = (z - (-62)) / 7.0;
        return 1.25 - t * 0.55;
      }
      if (absX <= 4.4 && z >= -55 && z < -28) return 0.70;
      if (absX <= 4.4 && z >= -28 && z < -21) {
        const t = (z - (-28)) / 7.0;
        return 0.70 + t * 0.75;
      }
      if (absX <= 8.8 && z >= -21 && z <= 13) return 1.45;
      if (absX <= 3.8 && z > 13 && z <= 66) return 1.45;
      if (absX <= 5.2 && z > 66 && z <= 82) {
        if (z > 76) return 0.85;
        return 1.45;
      }
      let h = 0.14 + Math.sin(x * 0.28) * Math.cos(z * 0.26) * 0.34 + Math.sin(x * 0.7 + z * 0.5) * 0.08;
      return Math.max(0.05, h);
    }

    function getLighthouseTerrainHeight(x, z) {
      const cx = getLighthouseCenterX(z);
      const relX = Math.abs(x - cx);
      const edgeNoise = Math.sin(z * 0.22) * 1.4 + Math.cos(z * 0.38) * 0.9;

      if (z >= -94 && z <= -42) {
        const halfW = 9.8 + edgeNoise;
        if (relX <= halfW) return 1.45 + (relX > halfW - 1.6 ? -0.45 : Math.sin(x * 0.5 + z * 0.4) * 0.08);
      }
      if (relX <= 3.7 && z > -42 && z < -18) {
        const t = Math.abs(z - (-30.0)) / 12.0;
        return 2.65 - t * t * 1.15;
      }
      if (z >= -18 && z <= 15) {
        const halfW = 9.6 + edgeNoise;
        if (relX <= halfW) return 2.45 + (relX > halfW - 1.6 ? -0.45 : Math.sin(x * 0.5 + z * 0.4) * 0.08);
      }
      if (relX <= 3.3 && z > 15 && z < 30) {
        const t = (z - 15.0) / 15.0;
        return 2.45 + t * 2.5;
      }
      if (z >= 30 && z <= 86) {
        const taper = z > 68 ? (1.0 - (z - 68) / 26) : 1.0;
        const halfW = (12.2 + edgeNoise) * Math.max(0.45, taper);
        if (relX <= halfW) return 4.95 + (relX > halfW - 1.6 ? -0.55 : Math.sin(x * 0.5 + z * 0.4) * 0.08);
      }
      return -2.7 + Math.sin(x * 0.14) * Math.cos(z * 0.14) * 0.4;
    }

    function getLighthouseBounds(z) {
      const cx = getLighthouseCenterX(z);
      if (z >= -94 && z <= -42) return { minX: cx - 8.4, maxX: cx + 8.4 };
      if (z > -42 && z < -18) return { minX: cx - 2.9, maxX: cx + 2.9 };
      if (z >= -18 && z <= 15) return { minX: cx - 8.2, maxX: cx + 8.2 };
      if (z > 15 && z < 30) return { minX: cx - 2.4, maxX: cx + 2.4 };
      return { minX: cx - 9.4, maxX: cx + 9.4 };
    }

    function getCurrentTerrainY(x, z) {
      if (activeMapId === 'beach') return getTerrainHeight(x, z);
      if (activeMapId === 'forest') return getForestTerrainHeight(x, z);
      if (activeMapId === 'ruins') return getRuinsTerrainHeight(x, z);
      return getLighthouseTerrainHeight(x, z);
    }
    function createSculptedRockGeo(seed, detail = 1) {
      const geo = new THREE.IcosahedronGeometry(1, detail);
      const pos = geo.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        const n = 0.84 + 0.30 * Math.sin(v.x * 3.1 + seed) * Math.cos(v.y * 2.7 - seed * 0.7) + 0.14 * Math.sin(v.z * 4.2 + seed * 1.3);
        v.multiplyScalar(n);
        if (v.y < -0.25) v.y *= 0.65;
        pos.setXYZ(i, v.x, v.y, v.z);
      }
      const nonIdx = geo.toNonIndexed();
      nonIdx.computeVertexNormals();
      return nonIdx;
    }

    function createRock(x, z, scaleX, scaleY, scaleZ, colorHex = 0xb9aa98, addCollider = true, yOverride = null) {
      const geo = createSculptedRockGeo(x * 0.37 + z * 0.19, 1);
      const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.88, metalness: 0.04, flatShading: true });
      const rock = new THREE.Mesh(geo, mat);
      const y = yOverride !== null ? yOverride : getCurrentTerrainY(x, z);
      rock.position.set(x, y + scaleY * 0.32, z);
      rock.scale.set(scaleX, scaleY, scaleZ);
      rock.rotation.set(Math.sin(x) * 0.25, Math.cos(z) * 1.4, Math.sin(x + z) * 0.15);
      rock.castShadow = true;
      rock.receiveShadow = true;
      mapGroup.add(rock);

      if (addCollider) {
        const avgScale = (scaleX + scaleZ) / 2;
        ROCK_OBSTACLES.push({ x, z, radius: avgScale * 0.70 + 0.30 });
      }
      return rock;
    }

    // Small decorative pebbles / dirt clods / rubble (no collider!)
    function createPebbleCluster(x, z, count = 4, colorHex = 0x9c8e7c, maxScale = 0.32, yOverride = null) {
      const group = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.92, flatShading: true });
      const baseY = yOverride !== null ? yOverride : getCurrentTerrainY(x, z);
      for (let i = 0; i < count; i++) {
        const s = (0.35 + seededRandom(x * 3 + z + i * 7) * 0.65) * maxScale;
        const p = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), mat);
        const ox = (seededRandom(i * 11 + x) - 0.5) * 1.6;
        const oz = (seededRandom(i * 13 + z) - 0.5) * 1.6;
        p.position.set(ox, s * 0.35, oz);
        p.scale.set(1.2, 0.65, 1.0);
        p.rotation.set(seededRandom(i) * 2, seededRandom(i + 2) * 3, 0);
        p.castShadow = true;
        p.receiveShadow = true;
        group.add(p);
      }
      group.position.set(x, baseY - 0.02, z);
      mapGroup.add(group);
    }

    // Decorative fallen leaf patch (Chapter 2)
    function createFallenLeafPatch(x, z, count = 7) {
      const group = new THREE.Group();
      const cols = [0x9e242b, 0xd48b24, 0xc23b2b, 0xe8a832, 0x6b281c];
      const baseY = getCurrentTerrainY(x, z);
      for (let i = 0; i < count; i++) {
        const mat = new THREE.MeshStandardMaterial({ color: cols[i % cols.length], roughness: 0.88, side: THREE.DoubleSide });
        const leaf = new THREE.Mesh(new THREE.CircleGeometry(0.14 + seededRandom(x + i) * 0.14, 5), mat);
        leaf.rotation.x = -Math.PI / 2;
        leaf.rotation.z = seededRandom(i * 5 + z) * Math.PI * 2;
        leaf.position.set((seededRandom(i * 7 + x) - 0.5) * 2.4, 0.03 + i * 0.002, (seededRandom(i * 9 + z) - 0.5) * 2.4);
        group.add(leaf);
      }
      group.position.set(x, baseY, z);
      mapGroup.add(group);
    }

    // Low sculpted bush clump (Chapters 2, 3, 4)
    function createShrubBush(x, z, scale = 1.0, colorHex = 0x5c3a4c) {
      const group = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.88, flatShading: true });
      const baseY = getCurrentTerrainY(x, z);
      const puffs = [[0, 0.32, 0, 0.52], [0.35, 0.24, 0.2, 0.36], [-0.32, 0.22, -0.18, 0.34]];
      puffs.forEach(([px, py, pz, r], idx) => {
        const m = new THREE.Mesh(createSculptedRockGeo(x + idx * 5, 0), mat);
        m.scale.setScalar(r * scale);
        m.position.set(px * scale, py * scale, pz * scale);
        m.castShadow = true;
        m.receiveShadow = true;
        group.add(m);
      });
      group.position.set(x, baseY - 0.04, z);
      mapGroup.add(group);
    }

    // Rustic wooden fence section (Chapters 2 & 4)
    function createRusticFence(x, z, rotY = 0, posts = 3, colorHex = 0x543a2a) {
      const group = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.92, flatShading: true });
      const spacing = 1.15;
      const totalLen = (posts - 1) * spacing;
      for (let i = 0; i < posts; i++) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.95, 0.12), mat);
        p.position.set(-totalLen / 2 + i * spacing, 0.45, 0);
        p.rotation.z = (seededRandom(x + i) - 0.5) * 0.12;
        p.castShadow = true;
        group.add(p);
      }
      [0.32, 0.72].forEach((ry) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(totalLen + 0.35, 0.09, 0.07), mat);
        rail.position.set(0, ry, 0.06);
        rail.rotation.z = (seededRandom(z + ry) - 0.5) * 0.04;
        rail.castShadow = true;
        group.add(rail);
      });
      group.position.set(x, getCurrentTerrainY(x, z) - 0.05, z);
      group.rotation.y = rotY;
      mapGroup.add(group);
    }

    // Rising chimney smoke puffs (Chapter 2)
    function addSmokeColumn(x, y, z, count = 5) {
      const mat = new THREE.MeshBasicMaterial({
        map: getMistTexture(),
        color: 0xd6cfc7,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      for (let i = 0; i < count; i++) {
        const sprite = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), mat.clone());
        sprite.position.set(x, y + i * 0.9, z);
        mapGroup.add(sprite);
        animatedSmoke.push({ mesh: sprite, baseX: x, baseY: y, baseZ: z, offset: i / count });
      }
    }

    function createTropicalFern(x, z, scale = 1, colorHex = 0x5c9638) {
      const group = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.75, flatShading: true, side: THREE.DoubleSide });
      const fronds = 8;
      for (let i = 0; i < fronds; i++) {
        const angle = (i / fronds) * Math.PI * 2 + seededRandom(x + i) * 0.3;
        const leafGroup = new THREE.Group();
        leafGroup.rotation.y = angle;
        const s1 = new THREE.Mesh(new THREE.ConeGeometry(0.24 * scale, 1.0 * scale, 4), mat);
        s1.rotation.z = -0.82;
        s1.position.set(0.45 * scale, 0.38 * scale, 0);
        const s2 = new THREE.Mesh(new THREE.ConeGeometry(0.18 * scale, 0.85 * scale, 4), mat);
        s2.rotation.z = -1.35;
        s2.position.set(1.05 * scale, 0.42 * scale, 0);
        leafGroup.add(s1, s2);
        group.add(leafGroup);
      }
      group.position.set(x, getCurrentTerrainY(x, z) - 0.05, z);
      mapGroup.add(group);
    }

    function createGrassTuft(x, z, scale = 1, colorHex = 0x6c8c42) {
      const group = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.82, flatShading: true });
      for (let i = 0; i < 7; i++) {
        const h = (0.85 + seededRandom(x * 3 + i) * 0.6) * scale;
        const bladeGeo = new THREE.ConeGeometry(0.15 * scale, h, 4);
        bladeGeo.translate(0, h / 2, 0);
        const blade = new THREE.Mesh(bladeGeo, mat);
        const angle = (i / 7) * Math.PI * 2;
        blade.rotation.z = Math.cos(angle) * 0.44;
        blade.rotation.x = Math.sin(angle) * 0.44;
        group.add(blade);
      }
      group.position.set(x, getCurrentTerrainY(x, z) - 0.04, z);
      mapGroup.add(group);
    }

    function createPalmTree(x, z, height = 9.5, lean = 0.2) {
      const group = new THREE.Group();
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x86613e, roughness: 0.9, flatShading: true });
      const ringMat = new THREE.MeshStandardMaterial({ color: 0x6e4d2e, roughness: 0.92, flatShading: true });
      const leafMat = new THREE.MeshStandardMaterial({ color: 0x5da137, roughness: 0.72, flatShading: true });
      const leafTipMat = new THREE.MeshStandardMaterial({ color: 0x73b843, roughness: 0.72, flatShading: true });
      const cocoMat = new THREE.MeshStandardMaterial({ color: 0x5c3c1e, roughness: 0.85, flatShading: true });

      const segments = 8;
      const segH = height / segments;
      let curX = 0, curY = 0;

      for (let i = 0; i < segments; i++) {
        const t = i / segments;
        const rBottom = 0.48 * (1 - t * 0.52);
        const rTop = 0.44 * (1 - (t + 0.12) * 0.52);
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, segH * 1.06, 7), i % 2 === 0 ? trunkMat : ringMat);
        cyl.geometry.translate(0, segH / 2, 0);
        cyl.position.set(curX, curY, 0);
        const tilt = lean * ((i + 0.5) / segments) * 1.45;
        cyl.rotation.z = -tilt;
        cyl.castShadow = true;
        cyl.receiveShadow = true;
        group.add(cyl);

        curX += Math.sin(tilt) * segH;
        curY += Math.cos(tilt) * segH;
      }

      const crown = new THREE.Group();
      crown.position.set(curX, curY, 0);

      for (let c = 0; c < 3; c++) {
        const a = (c / 3) * Math.PI * 2;
        const coco = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), cocoMat);
        coco.position.set(Math.cos(a) * 0.3, -0.25, Math.sin(a) * 0.3);
        crown.add(coco);
      }

      const numFronds = 9;
      for (let i = 0; i < numFronds; i++) {
        const tier = i % 2;
        const frond = new THREE.Group();
        frond.rotation.y = (i / numFronds) * Math.PI * 2 + tier * 0.2;
        frond.rotation.z = tier === 0 ? 0.22 : -0.08;

        const seg1 = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.08, 0.72), leafMat);
        seg1.position.set(0.75, 0.12, 0);
        seg1.rotation.z = 0.12;
        seg1.castShadow = true;

        const seg2 = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.07, 0.88), leafMat);
        seg2.position.set(2.15, -0.18, 0);
        seg2.rotation.z = -0.34;
        seg2.castShadow = true;

        const seg3 = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.5, 4), leafTipMat);
        seg3.rotation.z = -Math.PI / 2 - 0.78;
        seg3.scale.set(0.25, 1, 1);
        seg3.position.set(3.25, -0.95, 0);
        seg3.castShadow = true;

        frond.add(seg1, seg2, seg3);
        crown.add(frond);
      }

      group.add(crown);
      group.position.set(x, getTerrainHeight(x, z) - 0.15, z);
      group.rotation.y = seededRandom(x + z) * Math.PI * 2;
      mapGroup.add(group);
      ROCK_OBSTACLES.push({ x, z, radius: 0.85 });
    }

    function createCloud(x, y, z, scale = 1) {
      const group = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true });
      const parts = [[0, 0, 0, 3.2], [2.7, -0.3, 0.4, 2.5], [-2.7, -0.4, -0.3, 2.3], [1.2, 0.9, -0.4, 2.5]];
      parts.forEach(([px, py, pz, r]) => {
        const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mat);
        m.position.set(px, py, pz);
        group.add(m);
      });
      group.position.set(x, y, z);
      group.scale.setScalar(scale);
      mapGroup.add(group);
    }

    function addMistPatch(x, y, z, size = 14, opacity = 0.34, tint = 0xcbd5e1) {
      const mat = new THREE.MeshBasicMaterial({
        map: getMistTexture(),
        color: tint,
        transparent: true,
        opacity,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x, y, z);
      mapGroup.add(mesh);
      animatedMist.push({ mesh, baseX: x, phase: seededRandom(x + z) * Math.PI * 2, speed: 0.35 + seededRandom(x) * 0.25 });
    }

    // ============================================================================
    // 6. DETAILED REQUIRED OBJECT BUILDERS (item 1-2.jpeg & item 3-4.jpeg)
    // ============================================================================

    // ITEM 1: Glass Bottle + Cork + Handwritten Parchment Letter (Rotated so paper faces player!)
    function createBottleAndLetter(x, z) {
      const group = new THREE.Group();
      const y = getTerrainHeight(x, z);

      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xb7e5eb,
        roughness: 0.12,
        metalness: 0.05,
        transparent: true,
        opacity: 0.72,
        clearcoat: 0.8
      });

      const bottleSub = new THREE.Group();
      bottleSub.rotation.z = Math.PI / 2;
      bottleSub.rotation.y = -0.35;

      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.36, 1.35, 12), glassMat);
      bottleSub.add(body);
      const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.34, 0.32, 12), glassMat);
      shoulder.position.y = 0.82;
      bottleSub.add(shoulder);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, 0.32, 10), glassMat);
      neck.position.y = 1.12;
      bottleSub.add(neck);
      const lip = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.04, 6, 12), glassMat);
      lip.rotation.x = Math.PI / 2;
      lip.position.y = 1.28;
      bottleSub.add(lip);

      const innerNote = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.95, 8), new THREE.MeshStandardMaterial({ color: 0xeed9b7, roughness: 0.9 }));
      bottleSub.add(innerNote);
      bottleSub.position.set(0.35, 0, 0.35);
      group.add(bottleSub);

      // Cork clearly visible on the player's approach side (-Z)
      const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.26, 8), new THREE.MeshStandardMaterial({ color: 0x9c6d44, roughness: 0.92, flatShading: true }));
      cork.position.set(-0.68, -0.14, -0.35);
      cork.rotation.set(0.3, 0.4, Math.PI / 2);
      cork.castShadow = true;
      group.add(cork);

      // Crumpled handwritten parchment sheet placed IN FRONT (-Z side) angled gently toward the approaching player!
      const noteGeo = new THREE.PlaneGeometry(0.95, 1.12, 4, 4);
      const nPos = noteGeo.attributes.position;
      for (let i = 0; i < nPos.count; i++) {
        nPos.setZ(i, Math.sin(i * 1.7) * 0.035);
      }
      noteGeo.computeVertexNormals();
      const note = new THREE.Mesh(noteGeo, new THREE.MeshStandardMaterial({
        map: getParchmentTexture(),
        roughness: 0.88,
        side: THREE.DoubleSide
      }));
      note.rotation.x = -Math.PI / 2 + 0.24; // Tilted slightly toward -Z so the player clearly sees the handwritten paper!
      note.rotation.z = 0.22;
      note.position.set(-0.22, -0.06, -0.82);
      note.castShadow = true;
      group.add(note);

      group.position.set(x, y + 0.26, z);
      mapGroup.add(group);
    }

    // ITEM 2: Aged Bronze Hanging Bell with Verdigris Patina (Chapter 2)
    function createBronzeBell() {
      const bellGroup = new THREE.Group();
      const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x8b7556, roughness: 0.55, metalness: 0.48, flatShading: true });
      const patinaMat = new THREE.MeshStandardMaterial({ color: 0x5c7c6f, roughness: 0.68, metalness: 0.28, flatShading: true });
      const ropeMat = new THREE.MeshStandardMaterial({ color: 0x8c704c, roughness: 0.95, flatShading: true });

      const rope = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.035, 6, 10), ropeMat);
      rope.position.y = 0.42;
      bellGroup.add(rope);

      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.22, 0.22, 10), bronzeMat);
      crown.position.y = 0.24;
      const mid = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 0.38, 10), patinaMat);
      mid.position.y = -0.05;
      const flare = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.50, 0.24, 10), bronzeMat);
      flare.position.y = -0.36;
      const lip = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.04, 6, 12), bronzeMat);
      lip.rotation.x = Math.PI / 2;
      lip.position.y = -0.48;

      const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), new THREE.MeshStandardMaterial({ color: 0x4b3b29, roughness: 0.6, metalness: 0.5 }));
      clapper.position.y = -0.52;

      bellGroup.add(crown, mid, flare, lip, clapper);
      bellGroup.traverse((m) => { if (m.isMesh) m.castShadow = true; });
      return bellGroup;
    }

    // ITEM 3: Stitched Burlap Ragdoll (Chapter 2)
    function createStitchedDoll() {
      const doll = new THREE.Group();
      const burlapMat = new THREE.MeshStandardMaterial({ color: 0xd5bea0, roughness: 0.94, flatShading: true });
      const seamMat = new THREE.MeshStandardMaterial({ color: 0x5c4632, roughness: 0.95 });
      const btnMat = new THREE.MeshStandardMaterial({ color: 0x3b2c20, roughness: 0.6, flatShading: true });
      const tagMat = new THREE.MeshStandardMaterial({ color: 0xece0c8, roughness: 0.9 });

      const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.44, 1), burlapMat);
      head.position.y = 0.92;
      head.castShadow = true;
      doll.add(head);

      const eyeL = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.05, 8), btnMat);
      eyeL.rotation.x = Math.PI / 2;
      eyeL.position.set(-0.16, 0.96, 0.39);
      const eyeR = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.05, 8), btnMat);
      eyeR.rotation.x = Math.PI / 2;
      eyeR.position.set(0.16, 0.96, 0.40);
      doll.add(eyeL, eyeR);

      const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.025, 0.03), seamMat);
      mouth.position.set(0, 0.77, 0.41);
      doll.add(mouth);
      for (let s = -2; s <= 2; s++) {
        const tick = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.06, 0.03), seamMat);
        tick.position.set(s * 0.05, 0.77, 0.415);
        doll.add(tick);
      }

      const body = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 1), burlapMat);
      body.scale.set(0.95, 1.15, 0.85);
      body.position.y = 0.38;
      body.castShadow = true;
      doll.add(body);

      const tag = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.22, 0.02), tagMat);
      tag.position.set(0.12, 0.38, 0.29);
      tag.rotation.z = 0.18;
      doll.add(tag);

      const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.10, 0.44, 7), burlapMat);
      armR.position.set(-0.34, 0.38, 0.06);
      armR.rotation.set(0.2, 0, -0.52);
      armR.castShadow = true;
      doll.add(armR);

      const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.22, 6), burlapMat);
      armL.position.set(0.30, 0.46, 0.05);
      armL.rotation.set(0.1, 0, 0.65);
      armL.castShadow = true;
      doll.add(armL);

      const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.48, 7), burlapMat);
      legL.position.set(-0.22, 0.12, 0.28);
      legL.rotation.set(Math.PI / 2 - 0.15, 0.45, 0);
      legL.castShadow = true;
      const legR = legL.clone();
      legR.position.x = 0.22;
      legR.rotation.y = -0.45;
      doll.add(legL, legR);

      return doll;
    }

    // ITEM 4: Ornate Brass Antique Key
    function createOrnateKey(scale = 1.0) {
      const key = new THREE.Group();
      const brassMat = new THREE.MeshStandardMaterial({ color: 0xdcb44a, roughness: 0.38, metalness: 0.72, flatShading: true });

      const ringMain = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 6, 10), brassMat);
      ringMain.rotation.x = Math.PI / 2;
      ringMain.position.x = -0.42;
      const lobe1 = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.032, 5, 8), brassMat);
      lobe1.rotation.x = Math.PI / 2;
      lobe1.position.set(-0.56, 0, 0.08);
      const lobe2 = lobe1.clone();
      lobe2.position.z = -0.08;
      key.add(ringMain, lobe1, lobe2);

      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.85, 8), brassMat);
      shaft.rotation.z = Math.PI / 2;
      shaft.position.x = 0.12;
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.08, 8), brassMat);
      collar.rotation.z = Math.PI / 2;
      collar.position.x = -0.18;
      key.add(shaft, collar);

      const tooth1 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.04, 0.22), brassMat);
      tooth1.position.set(0.42, 0, 0.11);
      const tooth2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.04, 0.14), brassMat);
      tooth2.position.set(0.28, 0, 0.08);
      key.add(tooth1, tooth2);

      key.scale.setScalar(scale);
      key.traverse((m) => { if (m.isMesh) m.castShadow = true; });
      return key;
    }

    // ITEM 5: Standing Arched Wooden Mirror with Draped Cloth
    function createStandingMirror() {
      const mirrorGroup = new THREE.Group();
      const woodMat = new THREE.MeshStandardMaterial({ map: getWoodPlankTexture('#8c623d', '#5c3c22'), roughness: 0.78 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.08, metalness: 0.85 });
      const clothMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd1, roughness: 0.92, flatShading: true });

      [-0.68, 0.68].forEach((sx) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.10, 1.75, 0.10), woodMat);
        post.position.set(sx, 0.92, 0);
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.95), woodMat);
        foot.position.set(sx, 0.06, 0);
        mirrorGroup.add(post, foot);
      });
      const crossbar = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.10, 0.10), woodMat);
      crossbar.position.set(0, 0.36, 0);
      mirrorGroup.add(crossbar);

      const frame = new THREE.Group();
      frame.position.set(0, 1.48, 0);
      frame.rotation.x = -0.10;

      const back = new THREE.Mesh(new THREE.BoxGeometry(1.22, 2.28, 0.10), woodMat);
      const archCap = new THREE.Mesh(new THREE.CylinderGeometry(0.61, 0.61, 0.10, 12, 1, false, 0, Math.PI), woodMat);
      archCap.rotation.z = Math.PI / 2;
      archCap.rotation.y = Math.PI / 2;
      archCap.position.y = 1.14;
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 2.12), glassMat);
      pane.position.z = 0.058;
      frame.add(back, archCap, pane);
      mirrorGroup.add(frame);

      const drapeTop = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 1), clothMat);
      drapeTop.scale.set(0.9, 0.65, 1.1);
      drapeTop.position.set(0.72, 1.52, 0.04);
      const drapeHang = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.05, 6), clothMat);
      drapeHang.position.set(0.76, 1.05, 0.08);
      drapeHang.rotation.z = -0.08;
      mirrorGroup.add(drapeTop, drapeHang);

      mirrorGroup.traverse((m) => { if (m.isMesh) m.castShadow = true; });
      return mirrorGroup;
    }

    // ITEM 6: Retro Cassette Boombox + 2 Loose Cassette Tapes
    function createBoomboxAndTapes() {
      const group = new THREE.Group();
      const creamMat = new THREE.MeshStandardMaterial({ color: 0xc9c2b2, roughness: 0.72, flatShading: true });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x3b424c, roughness: 0.65, flatShading: true });
      const redMat = new THREE.MeshStandardMaterial({ color: 0xc83e3b, roughness: 0.5 });
      const strapMat = new THREE.MeshStandardMaterial({ color: 0x6b4f3a, roughness: 0.9 });

      const body = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.54, 0.28), creamMat);
      body.position.y = 0.27;
      group.add(body);

      const deck = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.04), darkMat);
      deck.position.set(-0.20, 0.26, 0.135);
      group.add(deck);
      [-0.29, -0.11].forEach((rx) => {
        const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.05, 8), creamMat);
        reel.rotation.x = Math.PI / 2;
        reel.position.set(rx, 0.26, 0.145);
        group.add(reel);
      });

      const grille = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.30, 0.03), darkMat);
      grille.position.set(0.25, 0.24, 0.135);
      group.add(grille);

      for (let b = 0; b < 5; b++) {
        const btn = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.07), b === 3 ? redMat : darkMat);
        btn.position.set(-0.32 + b * 0.11, 0.56, 0.02);
        group.add(btn);
      }
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.06, 8), darkMat);
      knob.position.set(0.36, 0.56, 0.02);
      group.add(knob);

      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.025, 5, 10, Math.PI * 1.15), strapMat);
      strap.position.set(-0.52, 0.18, 0.05);
      strap.rotation.z = 1.2;
      group.add(strap);

      const tapeConfigs = [
        { x: 0.18, z: 0.34, rotY: 0.15, labelCol: 0xd97742 },
        { x: 0.54, z: 0.24, rotY: -0.35, labelCol: 0x4ca3b8 }
      ];
      tapeConfigs.forEach((tc) => {
        const tape = new THREE.Group();
        const shell = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.045, 0.17), darkMat);
        const lbl = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.05, 0.11), new THREE.MeshStandardMaterial({ color: tc.labelCol, roughness: 0.7 }));
        tape.add(shell, lbl);
        tape.position.set(tc.x, 0.025, tc.z);
        tape.rotation.y = tc.rotY;
        group.add(tape);
      });

      group.traverse((m) => { if (m.isMesh) m.castShadow = true; });
      return group;
    }

    // ITEM 7: Open Wooden Treasure Chest + Framed Silhouette Photo + Wax-Sealed Envelope + Key
    function createTreasureChestSet() {
      const group = new THREE.Group();
      const woodMat = new THREE.MeshStandardMaterial({ map: getWoodPlankTexture('#7b5233', '#492d19'), roughness: 0.8 });
      const ironMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.48, metalness: 0.65, flatShading: true });
      const liningMat = new THREE.MeshStandardMaterial({ color: 0x61412b, roughness: 0.92 });

      const floor = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.14, 1.06), liningMat);
      floor.position.y = 0.07;
      const frontW = new THREE.Mesh(new THREE.BoxGeometry(1.80, 0.78, 0.12), woodMat);
      frontW.position.set(0, 0.42, 0.50);
      const backW = frontW.clone();
      backW.position.z = -0.50;
      const leftW = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.78, 0.96), woodMat);
      leftW.position.set(-0.84, 0.42, 0);
      const rightW = leftW.clone();
      rightW.position.x = 0.84;
      group.add(floor, frontW, backW, leftW, rightW);

      [[-0.86, 0.52], [0.86, 0.52], [-0.86, -0.52], [0.86, -0.52]].forEach(([cx, cz]) => {
        const bTop = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.18), ironMat);
        bTop.position.set(cx, 0.74, cz);
        const bBot = bTop.clone();
        bBot.position.y = 0.10;
        group.add(bTop, bBot);
      });
      const lockPlate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.06), ironMat);
      lockPlate.position.set(0, 0.56, 0.56);
      group.add(lockPlate);

      const lidPivot = new THREE.Group();
      lidPivot.position.set(0, 0.80, -0.50);
      lidPivot.rotation.x = -1.18;
      const lidTop = new THREE.Mesh(new THREE.BoxGeometry(1.84, 0.24, 1.12), woodMat);
      lidTop.position.set(0, 0.12, 0.52);
      const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.22, 0.08), ironMat);
      clasp.position.set(0, 0.06, 1.08);
      lidPivot.add(lidTop, clasp);
      group.add(lidPivot);

      const photoGroup = new THREE.Group();
      const pFrame = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.68, 0.06), woodMat);
      const pPic = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.56), new THREE.MeshStandardMaterial({ map: getSilhouettePhotoTexture(), roughness: 0.7 }));
      pPic.position.z = 0.036;
      const pStand = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.52, 0.04), woodMat);
      pStand.position.set(0, -0.05, -0.14);
      pStand.rotation.x = 0.42;
      photoGroup.add(pFrame, pPic, pStand);
      photoGroup.position.set(-0.34, 0.48, 0.06);
      photoGroup.rotation.set(-0.18, 0.24, 0);
      group.add(photoGroup);

      const envGroup = new THREE.Group();
      const envBody = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.04, 0.38), new THREE.MeshStandardMaterial({ color: 0xf0e2c6, roughness: 0.85 }));
      const waxSeal = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.025, 10), new THREE.MeshStandardMaterial({ color: 0xa64438, roughness: 0.45 }));
      waxSeal.position.y = 0.025;
      envGroup.add(envBody, waxSeal);
      envGroup.position.set(0.32, 0.22, 0.12);
      envGroup.rotation.set(0.15, -0.28, 0.08);
      group.add(envGroup);

      const chestKey = createOrnateKey(0.65);
      chestKey.position.set(0.24, 0.20, 0.34);
      chestKey.rotation.y = 0.4;
      group.add(chestKey);

      const chestLight = new THREE.PointLight(0xfde08d, 2.2, 9);
      chestLight.position.set(0, 1.35, 0.3);
      group.add(chestLight);

      group.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      return group;
    }

    // ============================================================================
    // 7. CHARACTER BUILDERS (npc.jpeg)
    // ============================================================================
    function createHumanCharacter({ shirtColor = 0xffffff, pantsColor = 0x3b6998, hasWatch = true, isHawaiian = false, isBoy = false }) {
      const root = new THREE.Group();

      const skinMat = new THREE.MeshStandardMaterial({ color: 0xe2ae88, roughness: 0.78, flatShading: true });
      const hairMat = new THREE.MeshStandardMaterial({ color: isBoy ? 0x3e2a1e : 0x2a2220, roughness: 0.85, flatShading: true });
      const shoeMat = new THREE.MeshStandardMaterial({ color: 0x45352b, roughness: 0.85, flatShading: true });
      const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1e1917 });

      let shirtMat;
      if (isHawaiian) {
        shirtMat = new THREE.MeshStandardMaterial({ map: getHawaiianTexture(), roughness: 0.82 });
      } else if (isBoy) {
        shirtMat = new THREE.MeshStandardMaterial({ color: 0x5c7288, roughness: 0.88, flatShading: true });
      } else {
        shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.82, flatShading: true });
      }
      const pantsMat = new THREE.MeshStandardMaterial({ color: isBoy ? 0x2e3138 : (isHawaiian ? 0x26344b : pantsColor), roughness: 0.88, flatShading: true });

      const headGroup = new THREE.Group();
      headGroup.position.y = isBoy ? 2.12 : 2.66;
      const headMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(isBoy ? 0.34 : 0.31, 1), skinMat);
      headMesh.scale.set(0.95, 1.08, 0.98);
      headMesh.castShadow = true;
      headGroup.add(headMesh);

      [-0.10, 0.10].forEach((ex) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), eyeMat);
        eye.position.set(ex, 0.02, isBoy ? 0.30 : 0.27);
        headGroup.add(eye);
      });

      const hairMain = new THREE.Mesh(new THREE.IcosahedronGeometry(isBoy ? 0.37 : 0.34, 1), hairMat);
      hairMain.position.set(0, 0.10, -0.05);
      hairMain.scale.set(1.04, 0.92, 1.08);
      headGroup.add(hairMain);
      root.add(headGroup);

      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.22, 7), skinMat);
      neck.position.y = isBoy ? 1.78 : 2.32;
      root.add(neck);

      const torsoH = isBoy ? 0.86 : 1.16;
      const torsoMesh = new THREE.Mesh(new THREE.CylinderGeometry(isBoy ? 0.34 : 0.44, isBoy ? 0.31 : 0.36, torsoH, 8), shirtMat);
      torsoMesh.position.y = isBoy ? 1.36 : 1.74;
      torsoMesh.scale.set(1.0, 1.0, 0.68);
      torsoMesh.castShadow = true;
      root.add(torsoMesh);

      function makeArm(side) {
        const arm = new THREE.Group();
        arm.position.set(side * (isBoy ? 0.40 : 0.50), isBoy ? 1.72 : 2.22, 0);
        const upper = new THREE.Mesh(new THREE.CylinderGeometry(isBoy ? 0.12 : 0.14, isBoy ? 0.10 : 0.12, isBoy ? 0.42 : 0.40, 7), shirtMat);
        upper.position.y = -0.18;
        upper.castShadow = true;
        arm.add(upper);

        const lower = new THREE.Mesh(
          new THREE.CylinderGeometry(0.095, isBoy ? 0.08 : 0.075, isBoy ? 0.36 : 0.56, 7),
          isBoy ? shirtMat : skinMat
        );
        lower.position.y = isBoy ? -0.52 : -0.62;
        lower.castShadow = true;
        arm.add(lower);

        const hand = new THREE.Mesh(new THREE.IcosahedronGeometry(0.085, 0), skinMat);
        hand.position.y = isBoy ? -0.74 : -0.92;
        arm.add(hand);

        if (hasWatch && !isBoy && side === -1) {
          const watch = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.07, 8), new THREE.MeshStandardMaterial({ color: 0xb0b8c4, metalness: 0.6, roughness: 0.3 }));
          watch.position.y = -0.82;
          arm.add(watch);
        }
        return arm;
      }

      const leftArm = makeArm(-1);
      const rightArm = makeArm(1);
      root.add(leftArm, rightArm);

      function makeLeg(side) {
        const leg = new THREE.Group();
        leg.position.set(side * (isBoy ? 0.15 : 0.19), isBoy ? 0.95 : 1.15, 0);
        const pant = new THREE.Mesh(new THREE.CylinderGeometry(isBoy ? 0.135 : 0.165, isBoy ? 0.11 : 0.13, isBoy ? 0.84 : 1.05, 7), pantsMat);
        pant.position.y = isBoy ? -0.42 : -0.52;
        pant.castShadow = true;
        leg.add(pant);

        const shoe = new THREE.Mesh(new THREE.BoxGeometry(isBoy ? 0.20 : 0.23, 0.14, isBoy ? 0.32 : 0.38), shoeMat);
        shoe.position.set(0, isBoy ? -0.88 : -1.08, 0.06);
        shoe.castShadow = true;
        leg.add(shoe);
        return leg;
      }

      const leftLeg = makeLeg(-1);
      const rightLeg = makeLeg(1);
      root.add(leftLeg, rightLeg);

      if (isBoy) root.scale.setScalar(0.68);
      return { root, leftArm, rightArm, leftLeg, rightLeg };
    }

    function createGlowingSpirit() {
      const spirit = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0xdff6ff,
        emissive: 0x7dd3fc,
        emissiveIntensity: 0.68,
        roughness: 0.25,
        transparent: true,
        opacity: 0.90,
        flatShading: true
      });
      const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

      const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.50, 1), bodyMat);
      head.position.y = 1.62;
      spirit.add(head);

      [-0.17, 0.17].forEach((ex) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), eyeMat);
        eye.scale.set(0.85, 1.25, 0.5);
        eye.position.set(ex, 1.62, 0.44);
        spirit.add(eye);
      });

      const torso = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), bodyMat);
      torso.scale.set(0.95, 1.25, 0.85);
      torso.position.y = 0.86;
      spirit.add(torso);

      [-0.44, 0.44].forEach((ax) => {
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.52, 6), bodyMat);
        arm.position.set(ax, 0.92, 0);
        arm.rotation.z = ax < 0 ? -0.45 : 0.45;
        spirit.add(arm);
      });

      [-0.18, 0.18].forEach((lx) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.10, 0.46, 6), bodyMat);
        leg.position.set(lx, 0.26, 0);
        spirit.add(leg);
      });

      const glow = new THREE.PointLight(0x67e8f9, 2.4, 15);
      glow.position.set(0, 1.4, 0.3);
      spirit.add(glow);

      return spirit;
    }

    // ============================================================================
    // 8. CHAPTER 1: TROPICAL BEACH (High-detail sand, non-trapping rocks, facing spirit & note)
    // ============================================================================
    function buildBeachMap() {
      const segX = 76, segZ = 190;
      const sandGeo = new THREE.PlaneGeometry(MAP_CONFIG_BEACH.width, MAP_CONFIG_BEACH.length, segX, segZ);
      sandGeo.rotateX(-Math.PI / 2);

      const pos = sandGeo.attributes.position;
      const colors = [];
      const cDrySand = new THREE.Color(0xf6e2b3);
      const cDuneSand = new THREE.Color(0xedd194);
      const cWetSand = new THREE.Color(0xdcc084);
      const cSeaBed = new THREE.Color(0x2d9cbd);

      for (let i = 0; i < pos.count; i++) {
        let vx = pos.getX(i);
        const vz = pos.getZ(i);
        const absZ = Math.abs(vz);
        if (absZ > 64.0) {
          const scale = Math.cos(Math.min(1, (absZ - 64.0) / 34.0) * Math.PI * 0.46);
          vx = -5.5 + (vx - (-5.5)) * scale;
          pos.setX(i, vx);
        }
        const vy = getTerrainHeight(vx, vz);
        pos.setY(i, vy);

        const shoreX = getShorelineX(vz);
        const leftShoreX = getLeftShorelineX(vz);
        let col;
        if (vx > shoreX + 1.1 || vx < leftShoreX - 1.1) col = cSeaBed.clone();
        else if (vx > shoreX - 2.2 || vx < leftShoreX + 2.2) col = cWetSand.clone();
        else if (vy > 2.2) col = cDuneSand.clone();
        else col = cDrySand.clone();

        col.offsetHSL(0, 0, (seededRandom(i * 1.37) - 0.5) * 0.035);
        colors.push(col.r, col.g, col.b);
      }

      sandGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      const nonIdxSand = sandGeo.toNonIndexed();
      nonIdxSand.computeVertexNormals();
      const beachTex = getGroundDetailTexture('beach');
      const sandMesh = new THREE.Mesh(nonIdxSand, new THREE.MeshStandardMaterial({
        vertexColors: true,
        map: beachTex.map,
        bumpMap: beachTex.bump,
        bumpScale: 0.14,
        roughness: 0.90,
        flatShading: true
      }));
      sandMesh.receiveShadow = true;
      mapGroup.add(sandMesh);

      // Faceted Turquoise-to-Deep-Teal Ocean
      const waterGeo = new THREE.PlaneGeometry(2400, 2400, 64, 64);
      waterGeo.rotateX(-Math.PI / 2);
      const wPos = waterGeo.attributes.position;
      const wCols = [];
      const cShallow = new THREE.Color(0x4bc3cf);
      const cDeep = new THREE.Color(0x1f85a8);
      for (let i = 0; i < wPos.count; i++) {
        const wx = wPos.getX(i), wz = wPos.getZ(i);
        wPos.setY(i, Math.sin(wx * 0.06 + wz * 0.05) * 0.16);
        const dist = Math.min(1, Math.abs(wx) / 70);
        const col = cShallow.clone().lerp(cDeep, dist);
        wCols.push(col.r, col.g, col.b);
      }
      waterGeo.setAttribute('color', new THREE.Float32BufferAttribute(wCols, 3));
      const wNonIdx = waterGeo.toNonIndexed();
      wNonIdx.computeVertexNormals();
      waterMesh = new THREE.Mesh(wNonIdx, new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.25,
        metalness: 0.08,
        transparent: true,
        opacity: 0.88,
        flatShading: true
      }));
      waterMesh.position.y = 0.02;
      mapGroup.add(waterMesh);

      // Double-layered shoreline sea-foam
      const foamPts = [];
      for (let i = 0; i <= 110; i++) {
        const z = -93 + (i / 110) * 186;
        foamPts.push(new THREE.Vector3(getShorelineX(z) + 0.15, 0.14, z));
      }
      const foamCurve = new THREE.CatmullRomCurve3(foamPts, false);
      const foamGeo = new THREE.TubeGeometry(foamCurve, 220, 0.72, 5, false);
      foamGeo.scale(1, 0.10, 1);
      foamMesh = new THREE.Mesh(foamGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.88 }));
      mapGroup.add(foamMesh);

      const foamPts2 = foamPts.map((p) => new THREE.Vector3(p.x + 1.5, 0.11, p.z));
      const foamGeo2 = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(foamPts2, false), 180, 0.42, 4, false);
      foamGeo2.scale(1, 0.08, 1);
      foamInnerMesh = new THREE.Mesh(foamGeo2, new THREE.MeshBasicMaterial({ color: 0xe6fbff, transparent: true, opacity: 0.72 }));
      mapGroup.add(foamInnerMesh);

      // 3 Lush Palm & Granite Boulder Clusters
      MAP_CONFIG_BEACH.palmClusters.forEach((cluster) => {
        cluster.palms.forEach((p) => createPalmTree(cluster.x + p.dx, cluster.z + p.dz, p.h, p.lean));
        for (let r = 0; r < cluster.rocks; r++) {
          const rx = cluster.x + (r - 2) * 1.9;
          const rz = cluster.z + Math.sin(r * 2.1) * 4.4;
          createRock(rx, rz, 2.0 + (r % 2) * 1.1, 1.5 + (r % 3) * 0.55, 1.9 + (r % 2) * 0.9, 0xbfb19f);
          createTropicalFern(rx + 1.6, rz + 1.2, 1.05, 0x5c9638);
          createPebbleCluster(rx + 2.2, rz - 1.2, 4, 0xb8a995, 0.28);
        }
      });

      // Rich Beach Environmental Decor (pebbles, dune grass, ferns, driftwood, seashells)
      for (let dz = -78; dz <= 80; dz += 11) {
        const px = -5.5 + (seededRandom(dz * 1.7) - 0.5) * 6.5;
        createPebbleCluster(px, dz, 4, 0xc4b39c, 0.24);
        if (seededRandom(dz * 2.3) > 0.35) {
          createGrassTuft(-7.5 - seededRandom(dz) * 4.0, dz + 2.0, 0.85, 0x6ea043);
        }
        if (seededRandom(dz * 3.1) > 0.55) {
          createTropicalFern(-6.8 - seededRandom(dz + 5) * 3.5, dz - 2.0, 0.78, 0x5c9638);
        }
      }
      // Driftwood logs on the sand
      const driftMat = new THREE.MeshStandardMaterial({ map: getWoodPlankTexture('#a68e74', '#6e5c48'), roughness: 0.92 });
      [[-4.8, -42, 0.45], [-3.2, 10, -0.6], [-4.5, 62, 0.25]].forEach(([dx, dz, rot]) => {
        const log = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.20, 2.4, 6), driftMat);
        log.rotation.z = Math.PI / 2;
        log.rotation.y = rot;
        log.position.set(dx, getTerrainHeight(dx, dz) + 0.12, dz);
        log.castShadow = true;
        mapGroup.add(log);
      });

      createRock(4.2, -74, 1.6, 1.1, 1.5, 0xb8aa98);
      createTropicalFern(2.2, -72, 0.95);
      createRock(-5.8, 82, 1.7, 1.2, 1.6, 0xb8aa98);

      createCloud(-18, 44, 18, 1.4);
      createCloud(28, 39, 58, 1.8);
      createCloud(48, 36, -42, 1.3);

      // POI 1: Bottle + Cork + Parchment Note (angled toward player!)
      createBottleAndLetter(MAP_CONFIG_BEACH.pois[0].x, MAP_CONFIG_BEACH.pois[0].z);

      // POI 2: Foreground Water Boulder Cove + Glowing Spirit NPC
      // Placed cleanly along the water's edge with a single unified smooth collider so player can NEVER get trapped!
      const hx = MAP_CONFIG_BEACH.pois[1].x;
      const hz = MAP_CONFIG_BEACH.pois[1].z;
      createRock(hx + 0.6, hz + 1.2, 3.6, 3.4, 3.4, 0xc3b4a2, false, 0.25);
      createRock(hx + 3.4, hz - 2.2, 2.2, 1.8, 2.1, 0xb3a492, false, 0.15);
      createRock(hx + 0.4, hz - 3.2, 1.7, 1.4, 1.6, 0xc8b9a7, false, 0.20);
      createRock(hx + 4.4, hz + 2.4, 1.4, 1.1, 1.4, 0xa89988, false, 0.10);
      createRock(hx + 5.2, hz - 0.4, 1.2, 0.9, 1.2, 0xa89988, false, 0.08);
      createPebbleCluster(hx - 2.2, hz - 1.5, 5, 0xbdb09e, 0.26);

      // Single clean smooth convex collider around the boulder cove (no concave pocket to get stuck in!)
      ROCK_OBSTACLES.push({ x: hx + 1.4, z: hz + 0.4, radius: 4.4 });

      animatedSpirit = createGlowingSpirit();
      animatedSpirit.position.set(hx - 1.4, Math.max(0.22, getTerrainHeight(hx - 1.4, hz - 0.8)), hz - 0.8);
      // Face the approaching player (-Z and slightly inland -X)!
      animatedSpirit.rotation.y = Math.PI + 0.42;
      mapGroup.add(animatedSpirit);
    }

    // ============================================================================
    // 9. CHAPTER 2: AUTUMN FOREST (Towering Golden Tree, Denser Varied Trees, High-Detail Ground)
    // ============================================================================
    function createAutumnTree(x, z, palette = 'crimson', scale = 1.0, trunkHMult = 1.0) {
      const group = new THREE.Group();
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a301e, roughness: 0.92, flatShading: true });
      const cols = palette === 'crimson' ? [0x9e242b, 0xb83234, 0x7d1a22] : [0xe09f2d, 0xeca935, 0xc9821e];

      const tH = 3.8 * scale * trunkHMult;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22 * scale, 0.42 * scale, tH, 7), trunkMat);
      trunk.position.y = tH / 2;
      trunk.rotation.z = (seededRandom(x) - 0.5) * 0.14;
      trunk.castShadow = true;
      group.add(trunk);

      const branchL = new THREE.Mesh(new THREE.CylinderGeometry(0.09 * scale, 0.17 * scale, 1.7 * scale, 5), trunkMat);
      branchL.position.set(-0.52 * scale, tH * 0.84, 0.2 * scale);
      branchL.rotation.z = 0.62;
      const branchR = new THREE.Mesh(new THREE.CylinderGeometry(0.09 * scale, 0.17 * scale, 1.5 * scale, 5), trunkMat);
      branchR.position.set(0.52 * scale, tH * 0.80, -0.2 * scale);
      branchR.rotation.z = -0.58;
      group.add(branchL, branchR);

      const clumps = [
        [0, tH + 0.85 * scale, 0, 1.75],
        [-1.15 * scale, tH + 0.30 * scale, 0.45 * scale, 1.25],
        [1.1 * scale, tH + 0.20 * scale, -0.4 * scale, 1.2],
        [0.15 * scale, tH + 1.65 * scale, -0.2 * scale, 1.15]
      ];
      clumps.forEach(([cx, cy, cz, r], idx) => {
        const mat = new THREE.MeshStandardMaterial({ color: cols[idx % cols.length], roughness: 0.84, flatShading: true });
        const mesh = new THREE.Mesh(createSculptedRockGeo(x + idx * 3.1, 1), mat);
        mesh.scale.setScalar(r * scale);
        mesh.position.set(cx, cy, cz);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        group.add(mesh);
      });

      group.position.set(x, getForestTerrainHeight(x, z) - 0.12, z);
      group.rotation.y = seededRandom(x + z) * Math.PI * 2;
      mapGroup.add(group);
      ROCK_OBSTACLES.push({ x, z, radius: 0.95 * scale });
    }

    function createForestLantern(x, z, onPost = false, rotY = 0) {
      const y = getForestTerrainHeight(x, z);
      const lg = new THREE.Group();
      lg.position.set(x, y, z);
      lg.rotation.y = rotY;
      const darkMetal = new THREE.MeshStandardMaterial({ color: 0x2d241e, roughness: 0.7, metalness: 0.4 });
      const glowMat = new THREE.MeshBasicMaterial({ color: 0xffdf7a });

      if (onPost) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.9, 6), new THREE.MeshStandardMaterial({ color: 0x4d3220, roughness: 0.9 }));
        post.position.y = 0.95;
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.6, 5), new THREE.MeshStandardMaterial({ color: 0x4d3220, roughness: 0.9 }));
        arm.rotation.z = Math.PI / 2;
        arm.position.set(0.24, 1.82, 0);
        lg.add(post, arm);
      }

      const ly = onPost ? 1.56 : 0.24;
      const lx = onPost ? 0.48 : 0;
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.20, 0.08, 6), darkMetal);
      base.position.set(lx, ly - 0.16, 0);
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.28, 6), glowMat);
      glass.position.set(lx, ly, 0);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.20, 0.14, 6), darkMetal);
      cap.position.set(lx, ly + 0.19, 0);
      lg.add(base, glass, cap);

      const light = new THREE.PointLight(0xff9b38, 2.8, 16);
      light.position.set(lx, ly + 0.2, 0);
      lg.add(light);

      mapGroup.add(lg);
    }

    // Majestic Towering Golden Dead Tree (Distinctive Landmark in Chapter 2!)
    function createGrandGoldenDeadTree() {
      const deadGroup = new THREE.Group();
      const goldWood = new THREE.MeshStandardMaterial({
        color: 0xf4c542,
        emissive: 0x7a4f0a,
        emissiveIntensity: 0.32,
        roughness: 0.52,
        metalness: 0.34,
        flatShading: true
      });
      const goldTipMat = new THREE.MeshStandardMaterial({
        color: 0xffe07d,
        emissive: 0xa67318,
        emissiveIntensity: 0.40,
        roughness: 0.45,
        metalness: 0.38,
        flatShading: true
      });

      // Tall sculpted curved multi-segment golden trunk (~12m total height — towering above surrounding trees!)
      const trunkPts = [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(-0.35, 2.6, 0.15),
        new THREE.Vector3(0.32, 5.4, -0.12),
        new THREE.Vector3(-0.15, 7.8, 0.10)
      ];
      for (let i = 0; i < trunkPts.length - 1; i++) {
        const a = trunkPts[i], b = trunkPts[i + 1];
        const segLen = a.distanceTo(b);
        const rBot = 1.05 - i * 0.24;
        const rTop = 0.80 - i * 0.20;
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, segLen * 1.08, 8), goldWood);
        cyl.position.copy(a).lerp(b, 0.5);
        cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
        deadGroup.add(cyl);
      }

      // Dramatic gripping roots spreading into the earth (leaving front -Z sector completely open for the ragdoll!)
      [0.35, 1.35, 2.35, 3.35, 5.85].forEach((ang, idx) => {
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(Math.cos(ang) * 0.45, 1.3, Math.sin(ang) * 0.45),
          new THREE.Vector3(Math.cos(ang) * 1.45, 0.45, Math.sin(ang) * 1.45),
          new THREE.Vector3(Math.cos(ang) * 2.45, -0.15, Math.sin(ang) * 2.45)
        ]);
        const rMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 8, 0.23 - (idx % 2) * 0.04, 6, false), goldWood);
        deadGroup.add(rMesh);
      });

      // Sweeping curved gnarled golden boughs + forked upper branches reaching 12m+
      const boughCurves = [
        [[0, 6.2, 0], [-1.8, 8.2, 0.8], [-3.8, 9.8, 1.5], [-4.8, 11.4, 1.8]],
        [[0, 6.6, 0], [1.9, 8.5, -0.7], [3.9, 10.2, -1.3], [5.0, 11.8, -1.6]],
        [[-0.1, 7.2, 0.1], [-0.8, 9.4, -1.6], [-1.6, 11.2, -3.2], [-2.2, 12.6, -4.0]],
        [[0.1, 7.0, 0.1], [0.9, 9.2, 1.7], [1.9, 10.9, 3.3], [2.4, 12.2, 4.1]],
        [[-0.1, 7.6, 0], [0.2, 9.8, 0.2], [-0.4, 11.8, -0.3], [0.3, 13.4, 0.2]],
        [[0.0, 5.2, 0.0], [-1.9, 6.5, -1.2], [-3.4, 7.6, -2.0]],
        [[0.0, 5.5, 0.0], [2.1, 6.8, 1.1], [3.6, 7.9, 1.9]]
      ];

      boughCurves.forEach((pts, idx) => {
        const vecs = pts.map(([px, py, pz]) => new THREE.Vector3(px, py, pz));
        const curve = new THREE.CatmullRomCurve3(vecs);
        const radius = idx < 5 ? 0.22 : 0.16;
        const bough = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, radius, 6, false), idx < 5 ? goldWood : goldTipMat);
        deadGroup.add(bough);

        // Secondary fork twig
        const mid = curve.getPoint(0.58);
        const end = curve.getPoint(1.0);
        const forkEnd = mid.clone().add(new THREE.Vector3((idx % 2 === 0 ? 1 : -1) * 1.3, 1.8, (idx % 3 - 1) * 1.1));
        const forkCurve = new THREE.CatmullRomCurve3([mid, mid.clone().lerp(forkEnd, 0.5).add(new THREE.Vector3(0, 0.4, 0)), forkEnd]);
        const fork = new THREE.Mesh(new THREE.TubeGeometry(forkCurve, 7, 0.09, 5, false), goldTipMat);
        deadGroup.add(fork);

        // Delicate glowing golden leaf/ember motes at branch tips
        const tipGlow = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), goldTipMat);
        tipGlow.position.copy(end);
        deadGroup.add(tipGlow);
      });

      // Warm radiant golden halo light making it unmistakably distinctive
      const goldenAura = new THREE.PointLight(0xffd257, 3.2, 22);
      goldenAura.position.set(0, 6.5, -1.0);
      deadGroup.add(goldenAura);

      deadGroup.traverse((m) => { if (m.isMesh) m.castShadow = true; });
      return deadGroup;
    }

    function buildForestMap() {
      const segX = 76, segZ = 190;
      const floorGeo = new THREE.PlaneGeometry(MAP_CONFIG_FOREST.width, MAP_CONFIG_FOREST.length, segX, segZ);
      floorGeo.rotateX(-Math.PI / 2);

      const pos = floorGeo.attributes.position;
      const colors = [];
      const cPath = new THREE.Color(0x9e7d5b);
      const cPathEdge = new THREE.Color(0x6e533c);
      const cSoil = new THREE.Color(0x3f2a1d);
      const cMoss = new THREE.Color(0x4f432b);
      const cRedLeaves = new THREE.Color(0x6e2720);

      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i), vz = pos.getZ(i);
        pos.setY(i, getForestTerrainHeight(vx, vz));

        const pathX = getPathX(vz);
        let dist = Math.abs(vx - pathX);
        // Long, crisp, unmistakable crossroad extending far out to both sides at Z = -56
        if (vx >= -36 && vx <= 36) {
          const forkZ = -56 + Math.sin(vx * 0.08) * 1.4;
          const distFork = Math.abs(vz - forkZ);
          dist = Math.min(dist, distFork);
        }

        // Crisp dirt road with clean organic borders so the fork is unmistakable from all views
        const leafNoise = Math.sin(vx * 0.25 + vz * 0.18) * 0.5 + Math.cos(vx * 0.42 - vz * 0.31) * 0.5;
        let col;
        if (dist < 2.4) {
          col = cPath.clone();
        } else if (dist < 3.6) {
          const t = (dist - 2.4) / 1.2;
          col = cPath.clone().lerp(cPathEdge, t);
        } else {
          const baseGround = leafNoise > 0.10 ? cRedLeaves.clone().lerp(cSoil, 0.30) : cSoil.clone().lerp(cMoss, 0.42);
          const edgeBlend = Math.min(1, (dist - 3.6) / 2.0);
          col = cPathEdge.clone().lerp(baseGround, edgeBlend);
        }

        col.offsetHSL(0, 0, (seededRandom(i * 1.9) - 0.5) * 0.035);
        colors.push(col.r, col.g, col.b);
      }

      floorGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      const nonIdx = floorGeo.toNonIndexed();
      nonIdx.computeVertexNormals();
      const forestTex = getGroundDetailTexture('forest');
      const floorMesh = new THREE.Mesh(nonIdx, new THREE.MeshStandardMaterial({
        vertexColors: true,
        map: forestTex.map,
        bumpMap: forestTex.bump,
        bumpScale: 0.18,
        roughness: 0.92,
        flatShading: true
      }));
      floorMesh.receiveShadow = true;
      mapGroup.add(floorMesh);

      // Distant autumn mountains cleanly outside the playable forest (zero clipping!)
      const mGeo = new THREE.PlaneGeometry(2400, 2400, 72, 72);
      mGeo.rotateX(-Math.PI / 2);
      const mPos = mGeo.attributes.position;
      const mCols = [];
      for (let i = 0; i < mPos.count; i++) {
        const vx = mPos.getX(i), vz = mPos.getZ(i);
        mPos.setY(i, getDistantMountainHeight(vx, vz, 68, 128));
        const n = Math.sin(vx * 0.03) * Math.cos(vz * 0.03);
        const col = n > 0.25 ? cRedLeaves : (n < -0.25 ? new THREE.Color(0x8c501c) : cSoil);
        mCols.push(col.r, col.g, col.b);
      }
      mGeo.setAttribute('color', new THREE.Float32BufferAttribute(mCols, 3));
      const mNonIdx = mGeo.toNonIndexed();
      mNonIdx.computeVertexNormals();
      mapGroup.add(new THREE.Mesh(mNonIdx, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, flatShading: true })));

      // DENSER Autumn Trees with widely varied heights (inner row + dense outer forest row, keeping the extended fork road at Z=-56 open!)
      for (let z = -84; z <= 84; z += 7.5) {
        const inForkCorridor = (z >= -62 && z <= -50);
        const spread = z < -38 ? 10.5 : 8.2;
        const lx = getPathX(z) - spread - seededRandom(z * 2.1) * 3.8;
        const rx = getPathX(z) + spread + seededRandom(z * 3.3) * 3.8;

        const scaleL = 0.72 + seededRandom(z * 4.7) * 0.85;
        const trunkL = 0.82 + seededRandom(z * 5.9) * 0.68;
        const scaleR = 0.74 + seededRandom(z * 6.3) * 0.88;
        const trunkR = 0.80 + seededRandom(z * 7.1) * 0.72;

        if (!inForkCorridor && !(z > 4 && z < 24 && lx < -3.5)) {
          createAutumnTree(lx, z, seededRandom(z + 1) > 0.45 ? 'crimson' : 'amber', scaleL, trunkL);
        }
        if (!inForkCorridor && !(z > 44 && z < 64 && rx > 0.5)) {
          createAutumnTree(rx, z, seededRandom(z + 5) > 0.45 ? 'crimson' : 'amber', scaleR, trunkR);
        }

        // Second denser outer woodland row for rich depth
        if (!inForkCorridor && Math.floor(z) % 2 === 0) {
          const lx2 = getPathX(z) - spread - 6.5 - seededRandom(z * 8.1) * 5.5;
          const rx2 = getPathX(z) + spread + 6.5 + seededRandom(z * 9.2) * 5.5;
          createAutumnTree(lx2, z + 3.0, seededRandom(z + 9) > 0.5 ? 'crimson' : 'amber', 0.88 + seededRandom(z * 3) * 0.78, 0.9 + seededRandom(z) * 0.65);
          createAutumnTree(rx2, z - 2.5, seededRandom(z + 11) > 0.5 ? 'amber' : 'crimson', 0.86 + seededRandom(z * 5) * 0.80, 0.9 + seededRandom(z + 2) * 0.65);
        }
      }

      // Flanking trees lining BOTH sides of the extended crossroad at Z = -56 so the fork reads clearly!
      [-28, -21, -14, 14, 21, 28].forEach((fx, idx) => {
        const forkZ = -56 + Math.sin(fx * 0.08) * 1.4;
        createAutumnTree(fx, forkZ - 6.2, idx % 2 === 0 ? 'amber' : 'crimson', 0.85 + seededRandom(fx) * 0.65, 0.9 + seededRandom(fx + 2) * 0.5);
        createAutumnTree(fx, forkZ + 6.2, idx % 2 === 0 ? 'crimson' : 'amber', 0.88 + seededRandom(fx + 4) * 0.65, 0.9 + seededRandom(fx + 6) * 0.5);
      });

      // Rich Forest Floor Decor: rocks, pebbles, fallen leaves, red/amber bushes, grass tufts, rustic fences
      for (let z = -78; z <= 78; z += 11) {
        const px = getPathX(z);
        const inFork = (z >= -62 && z <= -50);
        if (!inFork && Math.abs(z - 54) > 10) createRock(px + 5.6 + seededRandom(z) * 1.4, z + 1.5, 1.4, 1.0, 1.3, 0x7b7d82);
        if (!inFork && Math.abs(z - 14) > 10) createRock(px - 5.4 - seededRandom(z + 2) * 1.4, z - 1.8, 1.3, 0.95, 1.25, 0x7b7d82);

        if (!inFork) {
          createGrassTuft(px - 4.2, z + 1.0, 0.95, 0xa32a29);
          createGrassTuft(px + 4.3, z - 1.5, 0.90, 0x8f2424);
          createShrubBush(px - 5.8, z + 3.2, 0.9 + seededRandom(z) * 0.5, seededRandom(z) > 0.5 ? 0x7a2124 : 0x6b3d1e);
          createShrubBush(px + 5.9, z - 3.0, 0.85 + seededRandom(z + 3) * 0.5, seededRandom(z + 1) > 0.5 ? 0x8a2926 : 0x5c361d);
        }
        createPebbleCluster(px + (seededRandom(z * 2) - 0.5) * 6.5, z + 0.5, 5, 0x6e655e, 0.24);
        createFallenLeafPatch(px + (seededRandom(z * 3) - 0.5) * 5.0, z, 8);
      }

      // Rustic wooden fence sections near the path & cabin
      createRusticFence(getPathX(-42) + 4.4, -42, Math.PI / 2 - 0.2, 3, 0x543824);
      createRusticFence(getPathX(2) - 4.6, 2, Math.PI / 2 + 0.15, 3, 0x543824);
      createRusticFence(getPathX(32) + 4.6, 32, Math.PI / 2 - 0.15, 3, 0x543824);

      // POI 1: Crimson Tree with Aged Bronze Hanging Bell
      {
        const bx = MAP_CONFIG_FOREST.pois[0].x;
        const bz = MAP_CONFIG_FOREST.pois[0].z;
        const by = getForestTerrainHeight(bx, bz);
        const bellTree = new THREE.Group();
        bellTree.position.set(bx, by, bz);

        const tMat = new THREE.MeshStandardMaterial({ color: 0x452c1c, roughness: 0.92, flatShading: true });
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.44, 4.4, 7), tMat);
        trunk.position.y = 2.2;
        trunk.castShadow = true;
        bellTree.add(trunk);

        const fMat = new THREE.MeshStandardMaterial({ color: 0x9b222a, roughness: 0.85, flatShading: true });
        [[0, 4.7, 0, 1.6], [-0.9, 4.1, 0.3, 1.1], [0.7, 4.4, -0.3, 1.1]].forEach(([cx, cy, cz, r], i) => {
          const c = new THREE.Mesh(createSculptedRockGeo(i + 9, 1), fMat);
          c.scale.setScalar(r);
          c.position.set(cx, cy, cz);
          c.castShadow = true;
          bellTree.add(c);
        });

        const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, 2.2, 6), tMat);
        branch.position.set(1.05, 2.85, 0);
        branch.rotation.z = -Math.PI / 2 + 0.12;
        branch.castShadow = true;
        bellTree.add(branch);

        animatedBell = createBronzeBell();
        animatedBell.position.set(2.0, 2.55, 0);
        bellTree.add(animatedBell);

        const bellGlow = new THREE.PointLight(0xffb84d, 1.8, 10);
        bellGlow.position.set(2.0, 2.0, 0.3);
        bellTree.add(bellGlow);

        mapGroup.add(bellTree);
        ROCK_OBSTACLES.push({ x: bx, z: bz, radius: 1.0 });
      }

      // POI 2: Towering Distinctive Golden Dead Tree + Stitched Burlap Ragdoll!
      {
        const dx = MAP_CONFIG_FOREST.pois[1].x;
        const dz = MAP_CONFIG_FOREST.pois[1].z;
        const dy = getForestTerrainHeight(dx, dz);
        const deadGroup = createGrandGoldenDeadTree();
        deadGroup.position.set(dx, dy, dz);

        const doll = createStitchedDoll();
        doll.position.set(0.12, 0.02, -1.95);
        doll.rotation.set(-0.08, Math.PI, 0);
        deadGroup.add(doll);

        const dollSpot = new THREE.PointLight(0xffe082, 1.8, 10);
        dollSpot.position.set(0.12, 1.5, -2.5);
        deadGroup.add(dollSpot);

        mapGroup.add(deadGroup);
        ROCK_OBSTACLES.push({ x: dx, z: dz, radius: 1.65 });
      }

      // POI 3: Weathered Wooden Cabin + Chimney Smoke + Ornate Brass Key
      {
        const cx = MAP_CONFIG_FOREST.pois[2].x;
        const cz = MAP_CONFIG_FOREST.pois[2].z;
        const cy = getForestTerrainHeight(cx, cz);
        const cabin = new THREE.Group();
        cabin.position.set(cx, cy, cz);
        cabin.rotation.y = 0.22;

        const wallMat = new THREE.MeshStandardMaterial({ map: getWoodPlankTexture('#8c6b4a', '#4a3420'), roughness: 0.9 });
        const roofMat = new THREE.MeshStandardMaterial({ map: getWoodPlankTexture('#6b4f35', '#362415'), roughness: 0.92 });
        const darkWood = new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.92 });
        const stoneMat = new THREE.MeshStandardMaterial({ map: getStoneBrickTexture('#757c85', '#42474f'), roughness: 0.92 });

        const found = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.2, 4.6), stoneMat);
        found.position.y = -0.35;
        const walls = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.2, 4.2), wallMat);
        walls.position.y = 1.8;
        cabin.add(found, walls);

        [[-2.6, -2.1], [2.6, -2.1], [-2.6, 2.1], [2.6, 2.1]].forEach(([lx, lz]) => {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.20, 3.4, 6), darkWood);
          post.position.set(lx, 1.85, lz);
          cabin.add(post);
        });

        const gableGeo = new THREE.ConeGeometry(2.95, 1.65, 4);
        gableGeo.rotateY(Math.PI / 4);
        const gable = new THREE.Mesh(gableGeo, wallMat);
        gable.scale.set(1.24, 1.0, 1.0);
        gable.position.y = 4.2;
        cabin.add(gable);

        const roofDarkBack = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.08, 2.8), new THREE.MeshStandardMaterial({ color: 0x1a120d, roughness: 1.0 }));
        const roofL = new THREE.Group();
        roofL.position.set(0, 4.05, 1.22);
        roofL.rotation.x = 0.58;
        roofL.add(roofDarkBack.clone());
        for (let p = -6; p <= 6; p++) {
          if (p === -2 || p === 3) continue;
          const plank = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 3.1), roofMat);
          plank.position.set(p * 0.44, 0.06, 0);
          roofL.add(plank);
        }
        const roofR = roofL.clone();
        roofR.position.z = -1.22;
        roofR.rotation.x = -0.58;
        cabin.add(roofL, roofR);

        const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.85, 2.2, 0.85), stoneMat);
        chimney.position.set(-1.4, 4.9, -0.9);
        cabin.add(chimney);

        // Chimney smoke column rising gently
        addSmokeColumn(cx - 1.5, cy + 6.1, cz - 0.6, 5);

        const door = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.15, 1.15), darkWood);
        door.position.set(2.62, 1.32, 0);
        const brace = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 1.05), wallMat);
        brace.position.set(2.64, 1.32, 0);
        brace.rotation.x = 0.6;
        cabin.add(door, brace);

        const win = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.85, 0.85), new THREE.MeshBasicMaterial({ color: 0xffc566 }));
        win.position.set(2.62, 1.95, 1.3);
        cabin.add(win);

        const key = createOrnateKey(1.15);
        key.position.set(4.1, 0.28, -0.4);
        key.rotation.y = 0.65;
        cabin.add(key);

        const keyLight = new THREE.PointLight(0xffcf5c, 1.6, 8);
        keyLight.position.set(4.1, 1.0, -0.4);
        cabin.add(keyLight);

        cabin.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
        mapGroup.add(cabin);
        ROCK_OBSTACLES.push({ x: cx, z: cz, radius: 3.4 });
      }

      // POI 4: Ruined Stone/Plaster House + Standing Mirror + Draped Cloth
      {
        const rx = MAP_CONFIG_FOREST.pois[3].x;
        const rz = MAP_CONFIG_FOREST.pois[3].z;
        const ry = getForestTerrainHeight(rx, rz);
        const ruin = new THREE.Group();
        ruin.position.set(rx, ry, rz);
        ruin.rotation.y = -0.25;

        const plasterMat = new THREE.MeshStandardMaterial({ map: getStoneBrickTexture('#9e8f7e', '#63584c'), roughness: 0.92 });
        const plankFloorMat = new THREE.MeshStandardMaterial({ map: getWoodPlankTexture('#8c6a47', '#4a3420'), roughness: 0.9 });
        const woodTrim = new THREE.MeshStandardMaterial({ color: 0x5c3d24, roughness: 0.88 });

        const platform = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.28, 4.8), plankFloorMat);
        platform.position.y = 0.14;
        ruin.add(platform);

        const wallBlocks = [
          [-1.8, 1.4, 2.25, 1.8, 2.8, 0.45],
          [0.0, 1.7, 2.25, 1.8, 3.4, 0.45],
          [1.8, 1.3, 2.25, 1.8, 2.6, 0.45],
          [2.5, 1.3, 1.2, 0.45, 2.6, 1.7],
          [2.5, 0.55, -0.35, 0.45, 1.1, 1.4],
          [2.5, 1.1, -1.7, 0.45, 2.2, 1.3],
          [-2.5, 0.95, 1.2, 0.45, 1.9, 1.8],
          [-2.5, 0.55, -1.2, 0.45, 1.1, 1.8]
        ];
        wallBlocks.forEach(([wx, wy, wz, sx, sy, sz]) => {
          const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), plasterMat);
          b.position.set(wx, wy, wz);
          ruin.add(b);
        });

        const wf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.05, 1.05), woodTrim);
        wf.position.set(2.52, 1.58, -0.35);
        ruin.add(wf);

        const mirror = createStandingMirror();
        mirror.position.set(0.3, 0.28, 1.15);
        mirror.rotation.y = Math.PI - 0.35;
        ruin.add(mirror);

        const clothMat = new THREE.MeshStandardMaterial({ color: 0xe3dac8, roughness: 0.92, flatShading: true });
        const sheet1 = new THREE.Mesh(createSculptedRockGeo(7.2, 1), clothMat);
        sheet1.scale.set(1.25, 0.24, 0.95);
        sheet1.position.set(-0.9, 0.32, -0.5);
        const sheet2 = new THREE.Mesh(createSculptedRockGeo(9.4, 1), clothMat);
        sheet2.scale.set(0.72, 0.22, 0.68);
        sheet2.position.set(-0.2, 0.30, -0.9);
        ruin.add(sheet1, sheet2);

        const ruinGlow = new THREE.PointLight(0xffb454, 1.8, 12);
        ruinGlow.position.set(0, 2.1, 0);
        ruin.add(ruinGlow);

        ruin.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
        mapGroup.add(ruin);
        ROCK_OBSTACLES.push({ x: rx, z: rz, radius: 3.1 });
      }

      // Path lantern post placed on the LEFT side of the player's view (+X) with arm reaching inward toward the crossroad
      createForestLantern(4.2, -60, true, Math.PI);
      createForestLantern(getPathX(-20) + 3.2, -20, false);
      createForestLantern(getPathX(8) - 3.6, 8, false);
      createForestLantern(getPathX(34) + 3.2, 34, false);
      createForestLantern(getPathX(62) - 3.2, 62, false);

      for (let mz = -74; mz <= 74; mz += 18) {
        addMistPatch(getPathX(mz) + (seededRandom(mz) - 0.5) * 9, 0.58, mz, 20, 0.24, 0xd8b4a0);
      }
    }

    // ============================================================================
    // 10. CHAPTER 3: MIDNIGHT FOREST RUINS
    //     (Boombox facing player, zero mountain clipping, taller bridge roof, taller varied trees, flagstone detail)
    // ============================================================================
    function createBareWinterTree(x, z, scale = 1.0, heightMult = 1.0) {
      const group = new THREE.Group();
      const barkMat = new THREE.MeshStandardMaterial({ color: 0x2a2930, roughness: 0.95, flatShading: true });

      const tH = 6.2 * scale * heightMult;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.44 * scale, tH, 6), barkMat);
      trunk.position.y = tH / 2;
      trunk.castShadow = true;
      group.add(trunk);

      const forks = [
        [0, tH * 0.58, 0, 3.2, 0.55, 0.3, 0.65],
        [0, tH * 0.66, 0, 3.4, -0.45, -0.5, -0.72],
        [0, tH * 0.78, 0, 3.0, 0.62, 1.1, 0.35],
        [0, tH * 0.84, 0, 2.9, -0.58, -1.2, -0.32],
        [0, tH * 0.92, 0, 2.6, 0.15, 0.2, 0.28]
      ];
      forks.forEach(([px, py, pz, l, rx, ry, rz]) => {
        const bg = new THREE.Group();
        bg.position.set(px * scale, py, pz * scale);
        bg.rotation.set(rx, ry, rz);
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.04 * scale, 0.14 * scale, l * scale, 5), barkMat);
        b.position.y = (l * scale) / 2;
        b.castShadow = true;
        bg.add(b);
        const sub = new THREE.Mesh(new THREE.CylinderGeometry(0.02 * scale, 0.06 * scale, l * 0.55 * scale, 4), barkMat);
        sub.position.set(0.28 * scale, l * 0.65 * scale, 0);
        sub.rotation.z = -0.6;
        bg.add(sub);
        group.add(bg);
      });

      group.position.set(x, getRuinsTerrainHeight(x, z) - 0.15, z);
      group.rotation.y = seededRandom(x + z) * Math.PI * 2;
      mapGroup.add(group);
      ROCK_OBSTACLES.push({ x, z, radius: 0.95 * scale });
    }

    function buildRuinsMap() {
      const segX = 76, segZ = 190;
      const floorGeo = new THREE.PlaneGeometry(MAP_CONFIG_RUINS.width, MAP_CONFIG_RUINS.length, segX, segZ);
      floorGeo.rotateX(-Math.PI / 2);

      const pos = floorGeo.attributes.position;
      const colors = [];
      const cGround = new THREE.Color(0x283c4f);
      const cGroundDark = new THREE.Color(0x1b2938);
      const cStone = new THREE.Color(0x6f7f91);
      const cWood = new THREE.Color(0x523b2c);

      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i), vz = pos.getZ(i);
        pos.setY(i, getRuinsTerrainHeight(vx, vz));

        const absX = Math.abs(vx);
        let col = seededRandom(i) > 0.5 ? cGround.clone() : cGroundDark.clone();
        if ((absX <= 6.4 && vz >= -82 && vz < -62) || (absX <= 4.4 && vz >= -62 && vz < -21) || (absX <= 8.8 && vz >= -21 && vz <= 13) || (absX <= 5.2 && vz > 66 && vz <= 82)) {
          col = cStone.clone();
        } else if (absX <= 3.8 && vz > 13 && vz <= 66) {
          col = cWood.clone();
        }
        col.offsetHSL(0, 0, (seededRandom(i * 2.3) - 0.5) * 0.04);
        colors.push(col.r, col.g, col.b);
      }

      floorGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      const nonIdx = floorGeo.toNonIndexed();
      nonIdx.computeVertexNormals();
      const ruinsTex = getGroundDetailTexture('ruins');
      const floorMesh = new THREE.Mesh(nonIdx, new THREE.MeshStandardMaterial({
        vertexColors: true,
        map: ruinsTex.map,
        bumpMap: ruinsTex.bump,
        bumpScale: 0.16,
        roughness: 0.90,
        flatShading: true
      }));
      floorMesh.receiveShadow = true;
      mapGroup.add(floorMesh);

      // Textured Flagstone Overlays on the Terrace, Walkway, Temple Courtyard & End Platform
      const flagTex = getFlagstoneTexture();
      function addFlagstoneDeck(w, d, x, y, z) {
        const t = flagTex.clone();
        t.needsUpdate = true;
        t.repeat.set(Math.max(1, w / 4.5), Math.max(1, d / 4.5));
        const mat = new THREE.MeshStandardMaterial({ map: t, roughness: 0.88 });
        const deck = new THREE.Mesh(new THREE.BoxGeometry(w, 0.10, d), mat);
        deck.position.set(x, y + 0.01, z);
        deck.receiveShadow = true;
        mapGroup.add(deck);
      }
      addFlagstoneDeck(12.2, 20.0, 0, 1.25, -72.0);
      addFlagstoneDeck(8.4, 28.0, 0, 0.70, -41.5);
      addFlagstoneDeck(16.8, 33.5, 0, 1.45, -4.0);
      addFlagstoneDeck(9.6, 10.0, 0, 1.45, 71.0);

      // Distant midnight mountains pushed FAR outside playable corridor (safeX=88, safeZ=138 -> ZERO clipping!)
      const mGeo = new THREE.PlaneGeometry(2400, 2400, 72, 72);
      mGeo.rotateX(-Math.PI / 2);
      const mPos = mGeo.attributes.position;
      const mCols = [];
      for (let i = 0; i < mPos.count; i++) {
        const vx = mPos.getX(i), vz = mPos.getZ(i);
        mPos.setY(i, getDistantMountainHeight(vx, vz, 88, 138));
        const col = Math.sin(vx * 0.03) * Math.cos(vz * 0.03) > 0.2 ? new THREE.Color(0x1f2d40) : new THREE.Color(0x141d2b);
        mCols.push(col.r, col.g, col.b);
      }
      mGeo.setAttribute('color', new THREE.Float32BufferAttribute(mCols, 3));
      const mNonIdx = mGeo.toNonIndexed();
      mNonIdx.computeVertexNormals();
      mapGroup.add(new THREE.Mesh(mNonIdx, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, flatShading: true })));

      const stoneTexMat = new THREE.MeshStandardMaterial({ map: getStoneBrickTexture('#7d8b9c', '#455161'), roughness: 0.9 });
      const plankMat = new THREE.MeshStandardMaterial({ map: getWoodPlankTexture('#664d3b', '#38281e'), roughness: 0.9 });

      // Taller, varied-height bare winter trees flanking the ruins (inner + outer rows)
      for (let z = -80; z <= 80; z += 11) {
        if (z < -23 || z > 15) {
          const sL = 1.15 + seededRandom(z * 1.9) * 0.75;
          const hL = 0.95 + seededRandom(z * 3.1) * 0.65;
          const sR = 1.15 + seededRandom(z * 2.7) * 0.80;
          const hR = 0.95 + seededRandom(z * 4.3) * 0.68;
          createBareWinterTree(-8.4 - seededRandom(z) * 3.8, z, sL, hL);
          createBareWinterTree(8.4 + seededRandom(z + 2) * 3.8, z, sR, hR);
        }
        // Outer deeper trees
        if (Math.floor(z) % 2 === 0) {
          createBareWinterTree(-16.5 - seededRandom(z * 5) * 4.5, z + 4, 1.3 + seededRandom(z) * 0.85, 1.0 + seededRandom(z + 4) * 0.6);
          createBareWinterTree(16.5 + seededRandom(z * 6) * 4.5, z - 3, 1.3 + seededRandom(z + 2) * 0.85, 1.0 + seededRandom(z + 6) * 0.6);
        }
      }

      // Ruins Environmental Decor: stone rubble, pebbles, cold dark shrubs & grass tufts
      for (let z = -76; z <= 78; z += 10) {
        createPebbleCluster(-6.5 - seededRandom(z) * 3.5, z, 5, 0x5c6b7c, 0.28);
        createPebbleCluster(6.5 + seededRandom(z + 2) * 3.5, z + 2, 5, 0x5c6b7c, 0.28);
        createShrubBush(-7.2 - seededRandom(z + 4) * 2.5, z - 2, 0.95, 0x26384a);
        createShrubBush(7.2 + seededRandom(z + 6) * 2.5, z + 3, 0.95, 0x26384a);
        createGrassTuft(-5.8, z + 1, 0.85, 0x354b61);
        createGrassTuft(5.8, z - 1, 0.85, 0x354b61);
      }

      // Low stone parapet curbs along the flagstone walkway
      [-4.1, 4.1].forEach((px) => {
        const curb = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.72, 30.0), stoneTexMat);
        curb.position.set(px, 1.05, -41.0);
        curb.castShadow = true;
        curb.receiveShadow = true;
        mapGroup.add(curb);
      });

      // POI 1: Wooden Table + Retro Cassette Boombox + 2 Tapes (ROTATED TO FACE PLAYER!)
      {
        const tx = MAP_CONFIG_RUINS.pois[0].x;
        const tz = MAP_CONFIG_RUINS.pois[0].z;
        const ty = getRuinsTerrainHeight(tx, tz);
        const tableGroup = new THREE.Group();
        tableGroup.position.set(tx, ty + 0.05, tz);
        // Face -Z (approaching player) and slightly inward (+X toward path center)!
        tableGroup.rotation.y = Math.PI - 0.35;

        const top = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.12, 0.95), plankMat);
        top.position.y = 0.86;
        tableGroup.add(top);
        [[-0.72, -0.36], [0.72, -0.36], [-0.72, 0.36], [0.72, 0.36]].forEach(([lx, lz]) => {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.86, 0.10), plankMat);
          leg.position.set(lx, 0.43, lz);
          tableGroup.add(leg);
        });

        const boombox = createBoomboxAndTapes();
        boombox.position.set(-0.1, 0.92, -0.05);
        tableGroup.add(boombox);

        const tableLight = new THREE.PointLight(0x93c5fd, 1.4, 9);
        tableLight.position.set(0, 2.0, 0.5);
        tableGroup.add(tableLight);

        tableGroup.traverse((m) => { if (m.isMesh) m.castShadow = true; });
        mapGroup.add(tableGroup);
        ROCK_OBSTACLES.push({ x: tx, z: tz, radius: 1.2 });
      }

      // Carved Stone Archway (Z = -62)
      {
        const arch = new THREE.Group();
        arch.position.set(0, getRuinsTerrainHeight(0, -62), -62);
        [-3.4, 3.4].forEach((ax) => {
          const col = new THREE.Mesh(new THREE.BoxGeometry(1.05, 5.2, 1.15), stoneTexMat);
          col.position.set(ax, 2.6, 0);
          const cap = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.35, 1.35), stoneTexMat);
          cap.position.set(ax, 5.25, 0);
          arch.add(col, cap);
          ROCK_OBSTACLES.push({ x: ax, z: -62, radius: 1.0 });
        });
        for (let a = 0; a < 9; a++) {
          const theta = (a / 8) * Math.PI;
          const vx = Math.cos(theta) * 3.4;
          const vy = 5.2 + Math.sin(theta) * 2.55;
          const stone = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.88, 1.12), stoneTexMat);
          stone.position.set(vx, vy, 0);
          stone.rotation.z = theta - Math.PI / 2;
          arch.add(stone);
        }
        arch.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
        mapGroup.add(arch);
      }

      // POI 2: Rectangular Ruined Stone Temple Courtyard + Persian Rug + Cellar Trapdoor
      {
        const tx = MAP_CONFIG_RUINS.pois[1].x;
        const tz = MAP_CONFIG_RUINS.pois[1].z;
        const ty = getRuinsTerrainHeight(tx, tz);
        const temple = new THREE.Group();
        temple.position.set(tx, ty + 0.05, tz);

        const wallSegments = [
          [-8.2, 2.4, -14.0, 1.0, 4.8, 5.2],
          [-8.2, 1.6, -7.2,  1.0, 3.2, 7.6],
          [-8.2, 1.2, 1.5,   1.0, 2.4, 8.6],
          [-8.2, 2.2, 11.5,  1.0, 4.4, 7.0],
          [8.2, 2.1, -13.5,  1.0, 4.2, 6.2],
          [8.2, 1.1, -4.5,   1.0, 2.2, 9.2],
          [8.2, 1.5, 4.5,    1.0, 3.0, 8.0],
          [8.2, 2.3, 12.2,   1.0, 4.6, 5.6],
          [-5.8, 2.1, -16.5, 5.2, 4.2, 1.0],
          [5.8, 1.8, -16.5,  5.2, 3.6, 1.0],
          [-5.8, 2.0, 15.8,  5.2, 4.0, 1.0],
          [5.8, 2.2, 15.8,   5.2, 4.4, 1.0]
        ];
        wallSegments.forEach(([wx, wy, wz, sx, sy, sz]) => {
          const w = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), stoneTexMat);
          w.position.set(wx, wy, wz);
          temple.add(w);
        });

        // Stone rubble piles near broken walls
        createPebbleCluster(tx - 6.8, tz - 5.0, 6, 0x6c7c8e, 0.38, ty + 0.06);
        createPebbleCluster(tx + 6.8, tz + 6.0, 6, 0x6c7c8e, 0.38, ty + 0.06);

        [[-5.8, -12.5, 0.2], [5.8, -12.5, -0.15], [-5.8, 11.5, -0.3], [5.8, 11.5, 0.25]].forEach(([cx, cz, ry]) => {
          const crate = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.0, 1.2), plankMat);
          crate.position.set(cx, 0.5, cz);
          crate.rotation.y = ry;
          temple.add(crate);
          ROCK_OBSTACLES.push({ x: tx + cx, z: tz + cz, radius: 1.0 });
        });

        // Ornate Patterned Persian Rug with ROLLED-UP EDGE
        const rugGroup = new THREE.Group();
        rugGroup.position.set(-1.3, 0.04, -2.5);
        rugGroup.rotation.y = 0.24;
        const rugMat = new THREE.MeshStandardMaterial({ map: getPersianRugTexture(), roughness: 0.92 });
        const rugFlat = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.04, 7.6), rugMat);
        rugGroup.add(rugFlat);
        const rugRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 7.6, 12), rugMat);
        rugRoll.rotation.x = Math.PI / 2;
        rugRoll.position.set(2.25, 0.30, 0);
        rugGroup.add(rugRoll);
        temple.add(rugGroup);

        // Wooden Cellar Trapdoor with Stone Curb, Iron Strap Hinges & Padlock
        const trap = new THREE.Group();
        trap.position.set(3.2, 0.04, 2.2);
        const curb = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.18, 3.2), stoneTexMat);
        curb.position.y = 0.08;
        const doorWood = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.16, 2.75), plankMat);
        doorWood.position.y = 0.16;
        trap.add(curb, doorWood);

        const ironMat = new THREE.MeshStandardMaterial({ color: 0x333c48, roughness: 0.45, metalness: 0.7 });
        [-0.78, 0.78].forEach((hz) => {
          const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.06, 0.20), ironMat);
          hinge.position.set(-0.92, 0.25, hz);
          trap.add(hinge);
        });
        const hasp = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.06, 0.16), ironMat);
        hasp.position.set(1.05, 0.25, 0);
        const padlockBody = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.30), ironMat);
        padlockBody.position.set(0.88, 0.30, 0.06);
        const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.10, 0.03, 5, 10, Math.PI), ironMat);
        shackle.rotation.x = Math.PI / 2;
        shackle.position.set(0.88, 0.30, -0.10);
        trap.add(hasp, padlockBody, shackle);
        temple.add(trap);

        const hallLight = new THREE.PointLight(0x93c5fd, 1.3, 24);
        hallLight.position.set(0, 6.0, 0);
        temple.add(hallLight);

        temple.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
        mapGroup.add(temple);
      }

      // POI 3: Long Timber Covered Bridge — RAISED HIGH (7.2m posts / 7.8m roof) so TPS camera is completely unobstructed!
      {
        const bridge = new THREE.Group();
        bridge.position.set(0, 1.45, 39.5);
        const timberMat = new THREE.MeshStandardMaterial({ map: getWoodPlankTexture('#5c4636', '#2e2219'), roughness: 0.92 });
        const roofWoodMat = new THREE.MeshStandardMaterial({ map: getWoodPlankTexture('#6b5342', '#35271d'), roughness: 0.94 });

        // Textured wooden bridge deck planks
        const deck = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.12, 52.0), timberMat);
        deck.position.y = 0.02;
        bridge.add(deck);

        for (let bz = -24; bz <= 24; bz += 6) {
          [-3.3, 3.3].forEach((px) => {
            const post = new THREE.Mesh(new THREE.BoxGeometry(0.30, 7.2, 0.30), timberMat);
            post.position.set(px, 3.6, bz);
            bridge.add(post);
            ROCK_OBSTACLES.push({ x: px, z: 39.5 + bz, radius: 0.55 });
          });
          const beam = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.26, 0.26), timberMat);
          beam.position.set(0, 7.05, bz);
          bridge.add(beam);
        }

        [-3.3, 3.3].forEach((rx) => {
          const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 50.0), timberMat);
          topRail.position.set(rx, 1.15, 0);
          const midRail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 50.0), timberMat);
          midRail.position.set(rx, 0.62, 0);
          bridge.add(topRail, midRail);
          for (let pz = -23; pz <= 23; pz += 1.5) {
            const picket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.1, 0.08), timberMat);
            picket.position.set(rx, 0.55, pz);
            bridge.add(picket);
          }
        });

        for (let rz = -24.5; rz <= 24.5; rz += 1.45) {
          const gapSeed = Math.floor((rz + 30) * 1.3);
          if (gapSeed % 7 !== 0) {
            const pL = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.14, 1.32), roofWoodMat);
            pL.position.set(-1.75, 7.65, rz);
            pL.rotation.z = 0.38;
            bridge.add(pL);
          }
          if ((gapSeed + 3) % 8 !== 0) {
            const pR = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.14, 1.32), roofWoodMat);
            pR.position.set(1.75, 7.65, rz);
            pR.rotation.z = -0.38;
            bridge.add(pR);
          }
        }

        bridge.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
        mapGroup.add(bridge);
      }

      // Low-lying blue-white cold mist sheets across the ruins
      for (let mz = -76; mz <= 78; mz += 14) {
        addMistPatch((seededRandom(mz) - 0.5) * 12, 0.72, mz, 24, 0.36, 0xc7dff5);
      }
    }

    // ============================================================================
    // 11. CHAPTER 4: CLIFF LIGHTHOUSE
    //     (Winding curved path, denser/taller varied trees, animated night ocean waves & cliff surf!)
    // ============================================================================
    function createTwilightStreetlamp(x, z) {
      const y = getLighthouseTerrainHeight(x, z);
      const lamp = new THREE.Group();
      lamp.position.set(x, y, z);
      const woodMat = new THREE.MeshStandardMaterial({ color: 0x4b352a, roughness: 0.9 });
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.13, 3.4, 6), woodMat);
      post.position.y = 1.7;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.12), woodMat);
      arm.position.set(0.38, 3.25, 0);
      const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.42, 0.30), new THREE.MeshBasicMaterial({ color: 0xffe494 }));
      lantern.position.set(0.75, 2.95, 0);
      const pLight = new THREE.PointLight(0xffa947, 3.2, 18);
      pLight.position.set(0.75, 2.9, 0);
      lamp.add(post, arm, lantern, pLight);
      lamp.traverse((m) => { if (m.isMesh) m.castShadow = true; });
      mapGroup.add(lamp);
      ROCK_OBSTACLES.push({ x, z, radius: 0.65 });
    }

    function createTwilightTree(x, y, z, isPine, scale = 1.0, heightMult = 1.0) {
      const tree = new THREE.Group();
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3f2d28, roughness: 0.92, flatShading: true });
      if (isPine) {
        const tH = 3.2 * scale * heightMult;
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.36 * scale, tH, 6), trunkMat);
        trunk.position.y = tH / 2;
        tree.add(trunk);
        const pineMat = new THREE.MeshStandardMaterial({ color: 0x3b314d, roughness: 0.88, flatShading: true });
        for (let t = 0; t < 4; t++) {
          const cone = new THREE.Mesh(new THREE.ConeGeometry((2.05 - t * 0.42) * scale, (2.7 - t * 0.22) * scale * heightMult, 6), pineMat);
          cone.position.y = tH * 0.85 + t * 1.55 * scale * heightMult;
          cone.castShadow = true;
          tree.add(cone);
        }
      } else {
        const tH = 3.8 * scale * heightMult;
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24 * scale, 0.44 * scale, tH, 6), trunkMat);
        trunk.position.y = tH / 2;
        trunk.rotation.z = (seededRandom(x) - 0.5) * 0.22;
        tree.add(trunk);
        const leafMat = new THREE.MeshStandardMaterial({ color: 0x57426e, roughness: 0.85, flatShading: true });
        [[0.2, tH + 0.8 * scale, 0, 1.8], [-1.15 * scale, tH + 0.2 * scale, 0.35 * scale, 1.25], [1.15 * scale, tH + 0.3 * scale, -0.35 * scale, 1.2]].forEach(([cx, cy, cz, r], i) => {
          const clump = new THREE.Mesh(createSculptedRockGeo(x + i * 4, 1), leafMat);
          clump.scale.setScalar(r * scale);
          clump.position.set(cx, cy, cz);
          clump.castShadow = true;
          tree.add(clump);
        });
      }
      tree.position.set(x, y - 0.15, z);
      mapGroup.add(tree);
      ROCK_OBSTACLES.push({ x, z, radius: 1.1 * scale });
    }

    // Animated night wave & surf ribbon crashing against the cliff islands
    function addCliffSurfWave(x, z, rotY, width = 8.0, phase = 0) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xc4b5fd,
        transparent: true,
        opacity: 0.48,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, 1.8, 8, 2), mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.z = rotY;
      mesh.position.set(x, -1.92, z);
      mapGroup.add(mesh);
      animatedWaves.push({ mesh, baseX: x, baseZ: z, dirX: Math.cos(rotY), dirZ: Math.sin(rotY), phase, mat });
    }

    function buildLighthouseMap() {
      const segX = 80, segZ = 200;
      const floorGeo = new THREE.PlaneGeometry(MAP_CONFIG_LIGHTHOUSE.width, MAP_CONFIG_LIGHTHOUSE.length, segX, segZ);
      floorGeo.rotateX(-Math.PI / 2);

      const pos = floorGeo.attributes.position;
      const colors = [];
      const cSea = new THREE.Color(0x281e3d);
      const cCliff = new THREE.Color(0x4f3f66);
      const cCliffTop = new THREE.Color(0x635275);
      const cPath = new THREE.Color(0x7c6f8c);

      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i), vz = pos.getZ(i);
        const vy = getLighthouseTerrainHeight(vx, vz);
        pos.setY(i, vy);

        const cx = getLighthouseCenterX(vz);
        const relX = Math.abs(vx - cx);
        let col = cSea.clone();
        if (vy > 0.4) {
          col = relX < 2.2 ? cPath.clone() : (vy > 1.1 ? cCliffTop.clone() : cCliff.clone());
        } else if (vy > -1.8) {
          col = cCliff.clone();
        }
        col.offsetHSL(0, 0, (seededRandom(i * 1.7) - 0.5) * 0.04);
        colors.push(col.r, col.g, col.b);
      }

      floorGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      const nonIdx = floorGeo.toNonIndexed();
      nonIdx.computeVertexNormals();
      const cliffTex = getGroundDetailTexture('lighthouse');
      const floorMesh = new THREE.Mesh(nonIdx, new THREE.MeshStandardMaterial({
        vertexColors: true,
        map: cliffTex.map,
        bumpMap: cliffTex.bump,
        bumpScale: 0.22,
        roughness: 0.88,
        flatShading: true
      }));
      floorMesh.receiveShadow = true;
      mapGroup.add(floorMesh);

      // Animated Faceted Deep Twilight Violet Ocean
      const seaGeo = new THREE.PlaneGeometry(2400, 2400, 64, 64);
      seaGeo.rotateX(-Math.PI / 2);
      const sPos = seaGeo.attributes.position;
      for (let i = 0; i < sPos.count; i++) {
        const wx = sPos.getX(i), wz = sPos.getZ(i);
        sPos.setY(i, Math.sin(wx * 0.05 + wz * 0.06) * 0.35);
      }
      const sNonIdx = seaGeo.toNonIndexed();
      sNonIdx.computeVertexNormals();
      waterMesh = new THREE.Mesh(sNonIdx, new THREE.MeshStandardMaterial({
        color: 0x3b2d59,
        emissive: 0x160e29,
        roughness: 0.28,
        metalness: 0.16,
        transparent: true,
        opacity: 0.90,
        flatShading: true
      }));
      waterMesh.position.y = -2.05;
      mapGroup.add(waterMesh);

      // Continuous animated ocean waves & surf foam crashing against all 3 cliff islands!
      for (let wz = -88; wz <= 82; wz += 12) {
        const cx = getLighthouseCenterX(wz);
        const onIsland = (wz <= -42) || (wz >= -18 && wz <= 15) || (wz >= 30);
        const offset = onIsland ? 11.2 : 5.5;
        addCliffSurfWave(cx - offset, wz, 0, 10.0, wz * 0.15);
        addCliffSurfWave(cx + offset, wz, Math.PI, 10.0, wz * 0.15 + 1.8);
      }

      // Sea stacks & boulders in the violet water
      [[-14, -64, 2.2], [13, -46, 2.4], [15, 6, 2.0], [-14, 24, 2.6], [16, 68, 2.5], [12, 86, 2.0]].forEach(([ox, sz, sc]) => {
        const sx = getLighthouseCenterX(sz) + ox;
        createRock(sx, sz, sc, sc * 1.1, sc, 0x453759, false, -1.8);
      });

      // Winding cobblestone paving slabs + cliffside decor (fences, bushes, pebbles, gnarled roots)
      const slabMat = new THREE.MeshStandardMaterial({ color: 0x897e99, roughness: 0.88, flatShading: true });
      for (let sz = -88; sz <= 74; sz += 2.8) {
        const cx = getLighthouseCenterX(sz);
        if (sz < -43 || (sz > -17 && sz < 14) || sz > 31) {
          const sy = getLighthouseTerrainHeight(cx, sz);
          if (sy > 0.5) {
            const slab = new THREE.Mesh(new THREE.BoxGeometry(1.85 + seededRandom(sz) * 0.5, 0.12, 1.35), slabMat);
            slab.position.set(cx + Math.sin(sz * 0.25) * 0.65, sy + 0.05, sz);
            slab.rotation.y = (seededRandom(sz + 3) - 0.5) * 0.25;
            slab.receiveShadow = true;
            mapGroup.add(slab);
          }
        }
      }

      // Denser, TALLER, varied-height Pine & Purple Deciduous Trees across all 3 islands!
      for (let tz = -86; tz <= 64; tz += 8.5) {
        const onIsland = (tz <= -45) || (tz >= -14 && tz <= 12) || (tz >= 34 && tz <= 62);
        if (!onIsland) continue;
        const cx = getLighthouseCenterX(tz);

        // Left side tree
        const lx = cx - 4.8 - seededRandom(tz * 1.7) * 3.2;
        const ly = getLighthouseTerrainHeight(lx, tz);
        if (ly > 0.6 && !(tz > 38 && tz < 50 && Math.abs(lx - cx) < 5.5)) {
          createTwilightTree(lx, ly, tz, seededRandom(tz * 2.3) > 0.42, 1.15 + seededRandom(tz * 3.1) * 0.65, 1.0 + seededRandom(tz * 4.1) * 0.55);
        }

        // Right side tree
        const rx = cx + 4.8 + seededRandom(tz * 2.9) * 3.2;
        const ry = getLighthouseTerrainHeight(rx, tz);
        if (ry > 0.6 && !(tz > 38 && tz < 50 && Math.abs(rx - cx) < 5.5)) {
          createTwilightTree(rx, ry, tz, seededRandom(tz * 3.7) > 0.45, 1.15 + seededRandom(tz * 4.7) * 0.70, 1.0 + seededRandom(tz * 5.3) * 0.55);
        }

        // Cliffside pebbles, purple bushes & rustic wooden fences
        createPebbleCluster(cx - 3.6, tz + 1.5, 4, 0x6b5d82, 0.28);
        createPebbleCluster(cx + 3.6, tz - 1.5, 4, 0x6b5d82, 0.28);
        createShrubBush(cx - 5.2, tz - 2.0, 0.85 + seededRandom(tz) * 0.45, 0x4b3863);
        createShrubBush(cx + 5.2, tz + 2.0, 0.85 + seededRandom(tz + 1) * 0.45, 0x4b3863);
        if (seededRandom(tz * 6.1) > 0.55) {
          createRusticFence(cx + (seededRandom(tz) > 0.5 ? 6.2 : -6.2), tz, Math.PI / 2, 3, 0x4a342c);
        }
      }

      // Stone Arch Bridge (Z: -42 to -18) following the winding curve!
      const bridgeStoneMat = new THREE.MeshStandardMaterial({ map: getStoneBrickTexture('#7c738c', '#453e52'), roughness: 0.9 });
      for (let bz = -42; bz <= -18; bz += 2.2) {
        const cx = getLighthouseCenterX(bz);
        const h = getLighthouseTerrainHeight(cx, bz);
        [-3.2, 3.2].forEach((bx) => {
          const wall = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.92, 2.45), bridgeStoneMat);
          wall.position.set(cx + bx, h + 0.42, bz);
          wall.castShadow = true;
          mapGroup.add(wall);
        });
      }
      const archRing = new THREE.Mesh(new THREE.TorusGeometry(11.8, 0.7, 6, 18, Math.PI), bridgeStoneMat);
      archRing.rotation.y = Math.PI / 2;
      archRing.scale.set(1.0, 0.42, 4.4);
      archRing.position.set(getLighthouseCenterX(-30), -2.5, -30);
      mapGroup.add(archRing);

      // Sloped Wooden Plank & Trestle Bridge (Z: 15 to 30) following the winding curve!
      const bridgeWood = new THREE.MeshStandardMaterial({ map: getWoodPlankTexture('#664632', '#382418'), roughness: 0.92 });
      for (let bz = 15; bz <= 30; bz += 1.25) {
        const cx = getLighthouseCenterX(bz);
        const t = (bz - 15) / 15;
        const h = 2.45 + t * 2.5;
        const step = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.16, 1.05), bridgeWood);
        step.position.set(cx, h + 0.06, bz);
        step.castShadow = true;
        step.receiveShadow = true;
        mapGroup.add(step);
      }
      for (let bz = 15; bz <= 30; bz += 3.75) {
        const cx = getLighthouseCenterX(bz);
        const h = 2.45 + ((bz - 15) / 15) * 2.5;
        [-2.6, 2.6].forEach((px) => {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.25, 0.16), bridgeWood);
          post.position.set(cx + px, h + 0.58, bz);
          post.castShadow = true;
          mapGroup.add(post);
          ROCK_OBSTACLES.push({ x: cx + px, z: bz, radius: 0.45 });
        });
      }

      // Warm Twilight Streetlamps along the winding cliffs
      createTwilightStreetlamp(getLighthouseCenterX(-48) - 4.2, -48);
      createTwilightStreetlamp(getLighthouseCenterX(32) - 4.0, 32);

      // POI 2: Majestic Tapered Stone Lighthouse + Volumetric Golden Beam
      {
        const lx = MAP_CONFIG_LIGHTHOUSE.pois[1].x;
        const lz = MAP_CONFIG_LIGHTHOUSE.pois[1].z;
        const ly = getLighthouseTerrainHeight(lx, lz);
        const lh = new THREE.Group();
        lh.position.set(lx, ly, lz);

        const towerMat = new THREE.MeshStandardMaterial({ map: getStoneBrickTexture('#a59cb0', '#6c6478'), roughness: 0.85 });
        const trimMat = new THREE.MeshStandardMaterial({ color: 0x3b3348, roughness: 0.78, flatShading: true });
        const doorWood = new THREE.MeshStandardMaterial({ color: 0x5c3c28, roughness: 0.9 });

        const base = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.05, 1.4, 10), trimMat);
        base.position.y = 0.7;
        const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.68, 9.8, 10), towerMat);
        tower.position.y = 6.2;
        lh.add(base, tower);

        const door = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.65, 0.22), doorWood);
        door.position.set(0, 1.45, -1.72);
        const doorArch = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.22, 10, 1, false, 0, Math.PI), doorWood);
        doorArch.rotation.z = Math.PI / 2;
        doorArch.rotation.y = Math.PI / 2;
        doorArch.position.set(0, 2.28, -1.72);
        lh.add(door, doorArch);

        [4.2, 6.8, 9.2].forEach((wy) => {
          const win = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.56, 0.14), new THREE.MeshBasicMaterial({ color: 0xffd97d }));
          win.position.set(0, wy, -1.45 + (wy - 4.2) * 0.05);
          lh.add(win);
        });

        const gallery = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.22, 0.45, 10), trimMat);
        gallery.position.y = 11.25;
        lh.add(gallery);
        for (let r = 0; r < 10; r++) {
          const a = (r / 10) * Math.PI * 2;
          const railPost = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.65, 5), trimMat);
          railPost.position.set(Math.cos(a) * 1.45, 11.78, Math.sin(a) * 1.45);
          lh.add(railPost);
        }
        const topRail = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.045, 6, 12), trimMat);
        topRail.rotation.x = Math.PI / 2;
        topRail.position.y = 12.08;
        lh.add(topRail);

        const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.65, 8), new THREE.MeshBasicMaterial({ color: 0xfff3c4 }));
        glass.position.y = 12.25;
        const roof = new THREE.Mesh(new THREE.ConeGeometry(1.18, 1.55, 8), trimMat);
        roof.position.y = 13.85;
        const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 0.95, 5), trimMat);
        finial.position.y = 14.95;
        lh.add(glass, roof, finial);

        // Aim golden beam toward the curved chest position at Z = 75
        lanternHead = new THREE.Group();
        lanternHead.position.set(0, 12.25, 0);
        const chestDx = MAP_CONFIG_LIGHTHOUSE.pois[2].x - lx;
        const chestDz = MAP_CONFIG_LIGHTHOUSE.pois[2].z - lz;
        lanternHead.rotation.y = Math.atan2(chestDx, chestDz);

        const beamMat = new THREE.MeshBasicMaterial({
          color: 0xffeb99,
          transparent: true,
          opacity: 0.22,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        const beam = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 0.25, 36.0, 14, 1, true), beamMat);
        beam.rotateX(Math.PI / 2 + 0.34);
        beam.position.set(0, -6.1, 17.5);
        lanternHead.add(beam);

        const lGlow = new THREE.PointLight(0xffe082, 3.0, 32);
        lanternHead.add(lGlow);
        lh.add(lanternHead);

        lh.traverse((m) => { if (m.isMesh && m !== beam) { m.castShadow = true; m.receiveShadow = true; } });
        mapGroup.add(lh);
        ROCK_OBSTACLES.push({ x: lx, z: lz, radius: 2.3 });
      }

      // POI 3: Open Wooden Treasure Chest + Framed Silhouette Photo + Wax-Sealed Envelope + Key
      {
        const cx = MAP_CONFIG_LIGHTHOUSE.pois[2].x;
        const cz = MAP_CONFIG_LIGHTHOUSE.pois[2].z;
        const cy = getLighthouseTerrainHeight(cx, cz);
        const chest = createTreasureChestSet();
        chest.position.set(cx, cy, cz);
        chest.rotation.y = Math.PI;
        mapGroup.add(chest);
        ROCK_OBSTACLES.push({ x: cx, z: cz, radius: 1.4 });
      }

      // Soft twilight purple mist around the cliff chasms
      [-30, 22, -62, 58, -5, 42].forEach((mz) => {
        addMistPatch(getLighthouseCenterX(mz), -1.1, mz, 26, 0.34, 0xb8a3d8);
      });
    }


  // ==========================================================================
  // PUBLIC API (added for the game integration)
  // ==========================================================================
  const MAP_ORDER = ['beach', 'forest', 'ruins', 'lighthouse'];
  const CONFIGS = { beach: MAP_CONFIG_BEACH, forest: MAP_CONFIG_FOREST, ruins: MAP_CONFIG_RUINS, lighthouse: MAP_CONFIG_LIGHTHOUSE };
  /* sky / fog / light presets: exactly the ones Map.html applies in loadMap() */
  const LOOK = {
    beach:      { sky: 0x8ec5fc, fog: 0.0018, hemi: 0xe8f6ff, ground: 0xf3d59b, hemiI: 0.78, sun: 0xfff8e7, sunI: 1.08 },
    forest:     { sky: 0x181020, fog: 0.0040, hemi: 0x9c7b8e, ground: 0x3a2016, hemiI: 0.64, sun: 0xffd7b0, sunI: 0.78 },
    ruins:      { sky: 0x131b2b, fog: 0.0042, hemi: 0x88aac9, ground: 0x1b2433, hemiI: 0.68, sun: 0xcbe2ff, sunI: 0.82 },
    lighthouse: { sky: 0x1e132d, fog: 0.0036, hemi: 0xa892cc, ground: 0x251a36, hemiI: 0.70, sun: 0xded2ff, sunI: 0.82 }
  };
  const Z_MIN = -86, Z_MAX = 84;

  function heightAt(id, x, z) {
    return id === 'beach' ? getTerrainHeight(x, z)
         : id === 'forest' ? getForestTerrainHeight(x, z)
         : id === 'ruins' ? getRuinsTerrainHeight(x, z)
         : getLighthouseTerrainHeight(x, z);
  }
  /* walkable strip, same rules as the walking code of Map.html */
  function boundsAt(id, z) {
    if (id === 'beach') return { minX: getLeftShorelineX(z) + 0.8, maxX: getShorelineX(z) - 0.6 };
    if (id === 'lighthouse') { const b = getLighthouseBounds(z); return { minX: b.minX, maxX: b.maxX }; }
    if (id === 'ruins') {
      if (z >= -21 && z <= 13) return { minX: -7.0, maxX: 7.0 };
      if (z > 13 && z <= 66) return { minX: -2.6, maxX: 2.6 };
      return { minX: -5.5, maxX: 5.5 };
    }
    return { minX: getForestLeftShoreX(z) + 0.8, maxX: getForestRightShoreX(z) - 0.8 };
  }
  function disposeGroup(g) {
    g.traverse((o) => {
      if (o.geometry && o.geometry.dispose) o.geometry.dispose();
      const m = o.material;
      if (m) (Array.isArray(m) ? m : [m]).forEach((mm) => { if (mm.map && mm.map.dispose) mm.map.dispose(); if (mm.dispose) mm.dispose(); });
    });
  }

  function init(sceneRef, lightRig) {
    scene = sceneRef;
    lights = lightRig || null;     // { hemi, sun }
    mapGroup = new THREE.Group();
    scene.add(mapGroup);
  }

  function load(id) {
    if (!CONFIGS[id]) id = 'beach';
    activeMapId = id;
    MAP_CONFIG = CONFIGS[id];
    ROCK_OBSTACLES = [];
    animatedMist = []; animatedSmoke = []; animatedWaves = [];
    animatedSpirit = null; animatedBell = null; lanternHead = null;
    waterMesh = null; foamMesh = null; foamInnerMesh = null; npc = null;
    while (mapGroup.children.length) {
      const c = mapGroup.children[0];
      mapGroup.remove(c);
      disposeGroup(c);
    }
    const L = LOOK[id];
    scene.background.setHex(L.sky);
    scene.fog.color.setHex(L.sky);
    scene.fog.density = L.fog;
    if (lights) {
      lights.hemi.color.setHex(L.hemi); lights.hemi.groundColor.setHex(L.ground); lights.hemi.intensity = L.hemiI;
      lights.sun.color.setHex(L.sun); lights.sun.intensity = L.sunI;
    }

    if (id === 'beach') buildBeachMap();
    else if (id === 'forest') buildForestMap();
    else if (id === 'ruins') buildRuinsMap();
    else buildLighthouseMap();

    // NPC models of each map (same placement as Map.html)
    const cfg = MAP_CONFIG;
    if (id === 'beach') {
      npc = createHumanCharacter({ isHawaiian: true, hasWatch: false });
      const p = cfg.pois[2];
      npc.root.position.set(p.x, getTerrainHeight(p.x, p.z), p.z);
    } else if (id === 'ruins') {
      npc = createHumanCharacter({ isBoy: true, hasWatch: false });
      const p = cfg.pois[2];
      npc.root.position.set(p.x, getRuinsTerrainHeight(p.x, p.z), p.z);
    } else if (id === 'lighthouse') {
      npc = createHumanCharacter({ isHawaiian: true, hasWatch: false });
      const sx = cfg.pois[1].x + 2.2, sz = cfg.pois[1].z - 3.0;
      npc.root.position.set(sx, getLighthouseTerrainHeight(sx, sz), sz);
    }
    if (npc) { npc.root.rotation.y = Math.PI; mapGroup.add(npc.root); }

    return {
      id,
      config: cfg,
      start: { x: cfg.playerStart.x, z: cfg.playerStart.z },
      pois: cfg.pois,
      obstacles: ROCK_OBSTACLES,
      zMin: Z_MIN, zMax: Z_MAX,
      npc: npc ? { x: npc.root.position.x, z: npc.root.position.z } : null,
      heightAt: (x, z) => heightAt(id, x, z),
      boundsAt: (z) => boundsAt(id, z)
    };
  }

  /* ambient animation, ported from animate() of Map.html */
  function update(elapsed, camera) {
    if (waterMesh) {
      if (activeMapId === 'beach') {
        waterMesh.position.x = Math.sin(elapsed * 2.2) * 1.45;
        waterMesh.position.y = 0.04 + Math.sin(elapsed * 2.6) * 0.16;
      } else {
        waterMesh.position.x = Math.sin(elapsed * 1.6) * 0.55;
        if (activeMapId === 'lighthouse') waterMesh.position.y = -2.05 + Math.sin(elapsed * 1.9) * 0.18;
      }
    }
    if (foamMesh) {
      const fp = 1.0 + Math.sin(elapsed * 2.4) * 0.045;
      foamMesh.position.x = Math.sin(elapsed * 2.4) * 1.35;
      foamMesh.scale.set(fp, 0.12, 1.0);
    }
    if (foamInnerMesh) foamInnerMesh.position.x = Math.sin(elapsed * 2.4 + 0.9) * 1.65;
    animatedWaves.forEach((w) => {
      const cycle = (elapsed * 0.55 + w.phase) % 1.0;
      const surge = Math.sin(cycle * Math.PI);
      w.mesh.position.x = w.baseX + w.dirX * (cycle * 3.8 - 2.2);
      w.mesh.position.z = w.baseZ + w.dirZ * (cycle * 3.8 - 2.2);
      w.mesh.scale.set(1.0 + surge * 0.18, 1.0 + surge * 0.35, 1.0);
      w.mat.opacity = surge * 0.56;
    });
    if (animatedSpirit) {
      animatedSpirit.position.y = Math.max(0.25, getTerrainHeight(animatedSpirit.position.x, animatedSpirit.position.z)) + Math.sin(elapsed * 2.2) * 0.16;
    }
    if (animatedBell) animatedBell.rotation.z = Math.sin(elapsed * 1.7) * 0.12;
    if (lanternHead) {
      const baseYaw = Math.atan2(
        MAP_CONFIG_LIGHTHOUSE.pois[2].x - MAP_CONFIG_LIGHTHOUSE.pois[1].x,
        MAP_CONFIG_LIGHTHOUSE.pois[2].z - MAP_CONFIG_LIGHTHOUSE.pois[1].z
      );
      lanternHead.rotation.y = baseYaw + Math.sin(elapsed * 1.1) * 0.03;
    }
    animatedMist.forEach((m) => { m.mesh.position.x = m.baseX + Math.sin(elapsed * m.speed + m.phase) * 1.8; });
    animatedSmoke.forEach((s) => {
      const t = (elapsed * 0.22 + s.offset) % 1.0;
      s.mesh.position.y = s.baseY + t * 5.2;
      s.mesh.position.x = s.baseX + Math.sin(elapsed * 1.2 + s.offset * 6) * 0.55 + t * 0.8;
      s.mesh.scale.setScalar(0.8 + t * 1.5);
      if (camera) s.mesh.lookAt(camera.position);
      s.mesh.material.opacity = Math.sin(t * Math.PI) * 0.34;
    });
    if (npc && npc.leftArm) {   // gentle idle sway so NPCs don't look frozen
      npc.leftArm.rotation.x = Math.sin(elapsed * 1.4) * 0.06;
      npc.rightArm.rotation.x = -Math.sin(elapsed * 1.4) * 0.06;
    }
  }

  return { init, load, update, order: MAP_ORDER, configs: CONFIGS };
}
