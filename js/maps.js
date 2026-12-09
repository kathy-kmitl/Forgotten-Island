/* Forgotten Island — maps.js
 * Map1 (beach) / Map2 (forest) / Map3 (ruins) / Map4 (lighthouse): code taken unchanged from Map4.html
 * (which contains the exact builders of Map1-3) and wrapped so the game can load one map per chapter.
 */
function createIslandMaps() {
  let scene = null, mapGroup = null, ROCK_OBSTACLES = [];
    // ============================================================================
    // 1. DUAL MAP DATA SPECIFICATION
    // ============================================================================
    const MAP_CONFIG_BEACH = {
      id: 'beach',
      length: 190,       // ความยาวชายหาด (แกน Z)
      width: 56,         // ความกว้างของฉาก (แกน X)
      playerStart: { x: -1.5, z: -68 }, // จุดเริ่มต้นของผู้เล่น (หันหน้ามองไปทางปลายหาด +Z)
      palmClusters: [
        // กลุ่มต้นปาล์มและโขดหินที่ 1 (ฝั่งต้นหาด)
        { x: -11, z: -55, rocks: 4, palms: [ { dx: 0, dz: 0, h: 9.5, lean: 0.18 }, { dx: -2.5, dz: 3.5, h: 8.0, lean: -0.15 }, { dx: 1.8, dz: -3.2, h: 7.2, lean: 0.25 } ] },
        // กลุ่มต้นปาล์มและโขดหินที่ 2 (ช่วงกลางหาด)
        { x: -10, z: -8,  rocks: 5, palms: [ { dx: -1, dz: -2, h: 10.0, lean: 0.2 }, { dx: 1.5, dz: 2.2, h: 8.4, lean: 0.12 }, { dx: -2.8, dz: 4.0, h: 7.5, lean: -0.1 } ] },
        // กลุ่มต้นปาล์มและโขดหินที่ 3 (ฝั่งใกล้โขดหินเรืองแสง)
        { x: -11.5, z: 48, rocks: 6, palms: [ { dx: 0, dz: 0, h: 10.5, lean: 0.16 }, { dx: -2.5, dz: -3.5, h: 8.8, lean: -0.14 }, { dx: 1.5, dz: 3.8, h: 7.8, lean: 0.22 } ] }
      ],
      pois: [
        {
          id: 'bottle',
          name: 'ขวดแก้วและม้วนจดหมาย (Message in a Bottle)',
          x: 2.2,
          z: -36,
          radius: 6.5,
          desc: 'ขวดแก้วใสเกยตื้นอยู่บนผืนทราย ข้างกันมีม้วนกระดาษผูกเชือกวางอยู่ตามภาพต้นฉบับ'
        },
        {
          id: 'hologram',
          name: 'ร่างเรืองแสงสีฟ้าข้างโขดหินริมน้ำ (Glowing Figure)',
          x: 4.8,
          z: 32,
          radius: 8.5,
          desc: 'โขดหินขนาดใหญ่ริมคลื่นซัด มีร่างมนุษย์โปร่งแสงสีฟ้าขาวเรืองแสงยืนอยู่ข้างโขดหิน'
        },
        {
          id: 'stranger',
          name: 'ชายที่ยืนอยู่ปลายหาด (Distant Figure on the Spit)',
          x: -1.5,
          z: 74,
          radius: 7.5,
          desc: 'ชายสวมเสื้อฮาวายลายดอกไม้กางเกงขายาวสีเข้ม ยืนทอดสายตามองออกไปยังท้องทะเลที่ปลายแหลมทราย'
        }
      ]
    };

    const MAP_CONFIG_FOREST = {
      id: 'forest',
      length: 190,
      width: 56,
      playerStart: { x: 0, z: -68 },
      pois: [
        {
          id: 'dead_tree',
          name: 'ต้นไม้แห้งและตุ๊กตาหมี (Dead Tree & Teddy Bear)',
          x: -3.5,
          z: -26,
          radius: 6.5,
          desc: 'ต้นไม้สีเหลืองทองแห้งเหี่ยวไร้ใบตามรูปภาพ ใต้โคนต้นมีตุ๊กตาหมีสีเทาซุกซ่อนเคียงข้างรากไม้'
        },
        {
          id: 'cabin',
          name: 'กระท่อมไม้ซุงและกุญแจทอง (Wooden Cabin & Golden Key)',
          x: -11.0, // ขยับหลบเข้าข้างทางด้านซ้ายพ้นจากถนนหลัก
          z: 8,
          radius: 8.5,
          desc: 'กระท่อมไม้ซุงสมบูรณ์แบบสไตล์ยุโรปตั้งอยู่ริมทาง ด้านนอกปักตะเกียงเรืองแสงสีส้มสว่างไสว และมีกุญแจโบราณสีทองตกอยู่บนพื้นทรายดิน'
        },
        {
          id: 'ruin',
          name: 'ซากบ้านโบราณและกระจกเงา (Ruined Stone House & Mirror)',
          x: 5.5,
          z: 48,
          radius: 8.5,
          desc: 'โครงสร้างบ้านหินโบราณพังทลายครึ่งซีก ด้านในมีกระจกเงาบานใหญ่ปูพรมด้วยผ้าห่มผืนหนาสีขาววางสอดคล้องกับภาพถ่าย'
        }
      ]
    };

    const MAP_CONFIG_RUINS = {
      id: 'ruins',
      length: 190,
      width: 56,
      playerStart: { x: 0, z: -68 },
      pois: [
        {
          id: 'radio',
          name: 'โต๊ะวิทยุโบราณและซุ้มประตูโค้ง (Old Radio & Stone Arch)',
          x: -4.0,
          z: -68,
          radius: 6.5,
          desc: 'โต๊ะไม้โบราณที่มีเครื่องเล่นวิทยุเทปคาสเซ็ตต์เก่าตั้งอยู่ ข้างกันมีประตูโค้งศิลาตั้งตระหง่านอยู่ปากทางเข้าบันไดหิน'
        },
        {
          id: 'temple',
          name: 'โถงวิหารศิลาและพรมลายเปอร์เซีย (Ruined Temple & Carpet)',
          x: 0,
          z: -2,
          radius: 8.5,
          desc: 'ห้องวิหารอิฐศิลาโบราณพังย่อยยับ บนพื้นปูกระเบื้องหินประดับด้วยพรมเปอร์เซียลายคลาสสิกผืนใหญ่ที่ม้วนขอบพับอยู่ครึ่งหนึ่ง'
        },
        {
          id: 'bridge_figure',
          name: 'สะพานไม้มีหลังคาและเด็กหนุ่มที่ปลายแหลม (Covered Bridge & Boy)',
          x: 0,
          z: 74,
          radius: 8.5,
          desc: 'ทางเดินสะพานไม้ครอบหลังคาเกล็ดไม้ที่ผุพังทรุดโทรมเป็นแนวยาว ที่ปลายทางเดินสุดขอบแท่นหินมีเด็กหนุ่มสวมเสื้อดำยืนทอดสายตามองป่าทะมึนสีน้ำเงินเข้มยามค่ำคืน'
        }
      ]
    };

    const MAP_CONFIG_LIGHTHOUSE = {
      id: 'lighthouse',
      length: 190,
      width: 56,
      playerStart: { x: -2.0, z: -72 },
      pois: [
        {
          id: 'stone_bridge',
          name: 'สะพานหินโค้งข้ามเหว (Stone Arch Bridge)',
          x: 0,
          z: -30,
          radius: 7.5,
          desc: 'สะพานหินโค้งสถาปัตยกรรมคลาสสิก ทอดข้ามหุบเหวเชื่อมต่อหน้าผาสองฝั่งอย่างมั่นคงพ้นจากโขดหิน'
        },
        {
          id: 'lighthouse',
          name: 'ประภาคารริมหน้าผาตระหง่านฟ้า (Cliff Lighthouse)',
          x: -1.0,
          z: 42,
          radius: 8.5,
          desc: 'ประภาคารหินสไตล์ยุโรปสูงเด่นบนยอดผาสูง ปล่อยลำแสงสีเหลืองทองส่องสว่างนำทางออกไปสู่ความมืดมิดยามค่ำคืน'
        },
        {
          id: 'treasure',
          name: 'หีบขุมทรัพย์โจรสลัด (Pirate Treasure Chest)',
          x: -0.5,
          z: 75,
          radius: 6.5,
          desc: 'หีบสมบัติไม้โบราณขนาดใหญ่วางอยู่ตรงปลายสุดขอบผา โดยเปิดอ้าออกและส่องประกายขุมทรัพย์ใต้แสงประภาคารเรืองรอง'
        }
      ]
    };

    let activeMapId = 'beach'; // 'beach' | 'forest' | 'ruins' | 'lighthouse'
    let MAP_CONFIG = MAP_CONFIG_BEACH;
    let lanternHead; // สปอตไลท์หัวประภาคารหมุนได้

    // ============================================================================
    // 2. PROCEDURAL LANDSCAPE MATHEMATICS
    // ============================================================================
    
    // MAP 1 (Beach) Shoreline Functions
    function getShorelineX(z) {
      let x = 7.5
        + Math.sin(z * 0.065) * 2.6
        + Math.cos(z * 0.11) * 1.4
        - (z > 22 && z < 42 ? Math.exp(-Math.pow((z - 32) / 9, 2)) * 3.2 : 0);
      
      const absZ = Math.abs(z);
      const taperStart = 55.0;
      const maxZ = 95.0;
      if (absZ > taperStart) {
        const factor = (absZ - taperStart) / (maxZ - taperStart);
        const scale = Math.cos(factor * Math.PI / 2);
        const centerX = -6.0;
        x = centerX + (x - centerX) * scale;
      }
      return x;
    }

    function getLeftShorelineX(z) {
      let x = -22.0 + Math.sin(z * 0.08) * 1.5;
      
      const absZ = Math.abs(z);
      const taperStart = 55.0;
      const maxZ = 95.0;
      if (absZ > taperStart) {
        const factor = (absZ - taperStart) / (maxZ - taperStart);
        const scale = Math.cos(factor * Math.PI / 2);
        const centerX = -6.0;
        x = centerX + (x - centerX) * scale;
      }
      return x;
    }

    function getTerrainHeight(x, z) {
      const centerX = -6.0;
      let ridgeHeight = 4.2;
      ridgeHeight += Math.sin(z * 0.07) * 1.2 + Math.cos(z * 0.12) * 0.6;
      
      let distFactor = 1.0;
      if (x > centerX) {
        const shoreX = getShorelineX(z);
        const widthRight = shoreX - centerX;
        const t = (x - centerX) / widthRight;
        if (t >= 1.0) {
          return Math.max(-2.6, -(x - shoreX) * 0.35);
        }
        distFactor = 1.0 - t;
      } else {
        const leftShoreX = getLeftShorelineX(z);
        const widthLeft = centerX - leftShoreX;
        const t = (centerX - x) / widthLeft;
        if (t >= 1.0) {
          return Math.max(-2.6, -(leftShoreX - x) * 0.35);
        }
        distFactor = 1.0 - t;
      }
      
      const edgeFalloffStart = 68.0;
      const maxZ = 95.0;
      const absZ = Math.abs(z);
      if (absZ > edgeFalloffStart) {
        const zFactor = 1.0 - (absZ - edgeFalloffStart) / (maxZ - edgeFalloffStart);
        distFactor *= Math.max(0.0, zFactor);
      }
      
      let h = ridgeHeight * Math.pow(distFactor, 1.3);
      if (h > 0.1) {
        h += Math.sin(x * 0.3 + z * 0.4) * 0.25;
      }
      return Math.max(0.05, h);
    }

    // MAP 2 (Forest Cabin) Path & Terrain Height Functions
    function getPathX(z) {
      return Math.sin(z * 0.08) * 3.5 + Math.cos(z * 0.04) * 1.5;
    }

    function getForestLeftShoreX(z) {
      return getPathX(z) - 15.0;
    }

    function getForestRightShoreX(z) {
      return getPathX(z) + 15.0;
    }

    function getRawForestHeight(x, z) {
      const pathX = getPathX(z);
      let dist = Math.abs(x - pathX);
      
      // ทำทางเดินส่วนแยกซ้ายขวาช่วง Z < -35 ให้แบนราบระดับเดียวกันกับทางเดินดั้งเดิม และกำจัดเนินดินลาดชันขวากซ้ายขวาออกให้หมด
      if (z < -35) {
        return 0.15; // คืนค่าระนาบแบนราบสมบูรณ์แบบเพื่อเอาเนินดินสูงชันซ้ายขวาออกไป
      }
      
      let h = 0.15;
      if (dist > 4.5) {
        h += (dist - 4.5) * 0.28 + Math.sin(x * 0.45 + z * 0.3) * 0.45;
      }
      
      // Gentle slope down near outer boundaries
      const absZ = Math.abs(z);
      if (absZ > 62.0) {
        h *= Math.max(0.0, (95.0 - absZ) / 33.0);
      }
      return Math.max(0.05, h);
    }

    function getForestTerrainHeight(x, z) {
      // ทำการปรับระดับพื้นใต้กระท่อมไม้ซุง (X: -14.5 ถึง -7.5, Z: 5.0 ถึง 11.0) ให้แบนราบเพื่อไม่ให้บ้านลอย
      if (x >= -14.5 && x <= -7.5 && z >= 5.0 && z <= 11.0) {
        return getRawForestHeight(-11.0, 8.0);
      }
      return getRawForestHeight(x, z);
    }

    // ฟังก์ชันคำนวณความสูงของเทือกเขาสูงชันล้อมรอบพื้นที่เล่นป่าสน (Endless Mountain Range)
    function getForestMountainHeight(x, z) {
      const absX = Math.abs(x);
      const absZ = Math.abs(z);
      
      // หากอยู่ในขอบเขตถนนป่าสนหลัก ให้ส่งคืนความสูงพิกัดป่าสนธรรมดา
      if (absX <= 24 && absZ <= 90) {
        return getForestTerrainHeight(x, z);
      }
      
      // คำนวณระยะห่างจากขอบชายป่าสนที่เดินได้
      const distBorderX = Math.max(0, absX - 22);
      const distBorderZ = Math.max(0, absZ - 85);
      const dist = Math.hypot(distBorderX, distBorderZ);
      
      const baseHeight = getForestTerrainHeight(Math.max(-22, Math.min(22, x)), Math.max(-85, Math.min(85, z)));
      
      // เทือกเขา Low-Poly สูงชันสลับซับซ้อนในระยะไกล
      let mountainHeight = 12.0 
        + Math.sin(x * 0.015) * Math.cos(z * 0.015) * 38.0 
        + Math.sin(x * 0.04 + z * 0.03) * 14.0
        + Math.cos(x * 0.1) * 2.5;
      
      mountainHeight = Math.max(1.5, mountainHeight + dist * 0.18);
      
      // ทำการเกลี่ยค่าความสูง (Linear Interpolation) เพื่อเชื่อมทางเดินราบกับหุบเขาสูงให้ไร้รอยต่อ
      const blendFactor = Math.min(1.0, dist / 28.0);
      return baseHeight * (1.0 - blendFactor) + mountainHeight * blendFactor;
    }

    // ฟังก์ชันคำนวณความสูงของพื้นที่เล่นแนวระนาบสำหรับวิหารหิมะ (Map 3 Ruins)
    function getRuinsTerrainHeight(x, z) {
      const absX = Math.abs(x);
      
      // 1. แนวทางเดินบันไดหินยกสูงและบันได (Z: -80 ถึง -25)
      if (absX <= 4.2 && z >= -80 && z <= -25) {
        // ค่อยๆ ไล่บันไดขึ้นทีละสเต็ป
        if (z < -70) return 0.2;
        if (z < -50) return 0.5;
        if (z < -35) return 0.8;
        return 1.1; // ทางเดินก่อนเข้าวิหาร
      }
      
      // 2. โถงวิหารศิลาส่วนกลางขยายกว้าง (Z: -25 ถึง 15)
      if (absX <= 8.5 && z >= -25 && z <= 15) {
        return 1.4; // ยกพื้นขึ้นเป็นแท่นวิหารร้าง
      }
      
      // 3. สะพานไม้มีหลังคาคร่อมแนวยาว (Z: 15 ถึง 65)
      if (absX <= 3.6 && z >= 15 && z <= 65) {
        return 1.4; // เสมอกับความสูงวิหาร
      }
      
      // 4. แท่นหินและบันไดส่วนปลาย (Z: 65 ถึง 82)
      if (absX <= 4.2 && z >= 65 && z <= 82) {
        if (z > 75) return 1.1;
        return 1.4;
      }
      
      // พื้นหิมะขรุขระรอบข้างนอกเส้นทางหลัก
      let h = 0.1;
      h += Math.sin(x * 0.25) * Math.cos(z * 0.25) * 0.35;
      
      const absZ = Math.abs(z);
      if (absZ > 65) {
        h *= Math.max(0.0, (95 - absZ) / 30);
      }
      return Math.max(0.05, h);
    }

    // ฟังก์ชันคำนวณความสูงหน้าผาสามระดับของประภาคาร (Map 4 Lighthouse)
    function getLighthouseTerrainHeight(x, z) {
      const absX = Math.abs(x);
      
      // หน้าผาที่ 1: จุดเริ่มทางเดินหิน (Z: -95 ถึง -42, X ในอาณาเขต [-9.5, 9.5])
      if (absX <= 9.5 && z >= -95 && z <= -42) {
        return 1.2;
      }
      
      // ทางสะพานหินโค้งขึ้นเหว (Z: -42 ถึง -18)
      if (absX <= 3.6 && z >= -42 && z <= -18) {
        const midZ = -30.0;
        const distToMid = Math.abs(z - midZ);
        const t = distToMid / 12.0;
        return 2.4 - t * t * 1.2;
      }
      
      // หน้าผาที่ 2: ด่านกลางทางเดิน (Z: -18 ถึง 15, X ในอาณาเขต [-9.5, 9.5])
      if (absX <= 9.5 && z >= -18 && z <= 15) {
        return 2.4;
      }
      
      // ทางสะพานไม้ไต่ทางชันสูงขึ้น (Z: 15 ถึง 30)
      if (absX <= 3.2 && z >= 15 && z <= 30) {
        const t = (z - 15.0) / 15.0;
        return 2.4 + t * 2.4;
      }
      
      // หน้าผาที่ 3: แท่นประภาคารและหีบขุมทรัพย์สูงสุด (Z: 30 ถึง 85, X ในอาณาเขต [-12, 12])
      if (absX <= 12.0 && z >= 30 && z <= 85) {
        return 4.8;
      }
      
      // พื้นทะเลสีม่วงรอบนอกพื้นที่เล่น
      let h = -2.6;
      h += Math.sin(x * 0.15) * Math.cos(z * 0.15) * 0.45;
      return h;
    }

    // ขอบเขตพิกัดการเดินเฉพาะเพื่อไม่ให้ผู้เล่นตกหน้าผาใน Map 4
    function getLighthouseBounds(z) {
      if (z >= -95 && z <= -42) {
        return { minX: -9.0, maxX: 9.0 }; // Mound 1
      }
      if (z > -42 && z < -18) {
        return { minX: -3.0, maxX: 3.0 }; // Bridge 1 (Stone Bridge)
      }
      if (z >= -18 && z <= 15) {
        return { minX: -9.0, maxX: 9.0 }; // Mound 2
      }
      if (z > 15 && z < 30) {
        return { minX: -2.4, maxX: 2.4 }; // Bridge 2 (Wooden Bridge)
      }
      return { minX: -11.0, maxX: 11.0 }; // Mound 3
    }
    // ============================================================================
    // 4. LOW-POLY PROCEDURAL SHAPE BUILDERS
    // ============================================================================
    function createRock(x, z, scaleX, scaleY, scaleZ, colorHex = 0xb5a695) {
      const geo = new THREE.DodecahedronGeometry(1, 0);
      const mat = new THREE.MeshLambertMaterial({ color: colorHex, flatShading: true });
      const rock = new THREE.Mesh(geo, mat);
      const y = (activeMapId === 'beach') ? getTerrainHeight(x, z) : getForestTerrainHeight(x, z);
      rock.position.set(x, y + scaleY * 0.35, z);
      rock.scale.set(scaleX, scaleY, scaleZ);
      rock.rotation.set(Math.sin(x) * 0.4, Math.cos(z) * 1.2, 0);
      rock.castShadow = true;
      rock.receiveShadow = true;
      mapGroup.add(rock);

      const avgScale = (scaleX + scaleZ) / 2;
      ROCK_OBSTACLES.push({
        x: x,
        z: z,
        radius: avgScale * 0.72 + 0.38
      });
      return rock;
    }

    function createGrassTuft(x, z, scale = 1, colorHex = 0x6c8c42) {
      const group = new THREE.Group();
      const mat = new THREE.MeshLambertMaterial({ color: colorHex, flatShading: true });
      for (let i = 0; i < 6; i++) {
        const bladeGeo = new THREE.ConeGeometry(0.18 * scale, 1.3 * scale, 4);
        bladeGeo.translate(0, 0.65 * scale, 0);
        const blade = new THREE.Mesh(bladeGeo, mat);
        const angle = (i / 6) * Math.PI * 2;
        blade.rotation.z = Math.cos(angle) * 0.38;
        blade.rotation.x = Math.sin(angle) * 0.38;
        group.add(blade);
      }
      const y = (activeMapId === 'beach') ? getTerrainHeight(x, z) : getForestTerrainHeight(x, z);
      group.position.set(x, y, z);
      mapGroup.add(group);
    }

    function createPalmTree(x, z, height = 9, lean = 0.18) {
      const group = new THREE.Group();
      const trunkMat = new THREE.MeshLambertMaterial({ color: 0x7c5836, flatShading: true });
      const leafMat = new THREE.MeshLambertMaterial({ color: 0x5d9936, flatShading: true });

      const segments = 6;
      const segH = height / segments;
      let curX = 0;
      let curY = 0;

      for (let i = 0; i < segments; i++) {
        const rBottom = 0.42 * (1 - i * 0.08);
        const rTop = 0.36 * (1 - i * 0.08);
        const cylGeo = new THREE.CylinderGeometry(rTop, rBottom, segH, 6);
        cylGeo.translate(0, segH / 2, 0);
        const seg = new THREE.Mesh(cylGeo, trunkMat);
        seg.position.set(curX, curY, 0);
        const tilt = lean * ((i + 0.5) / segments);
        seg.rotation.z = -tilt;
        seg.castShadow = true;
        group.add(seg);

        curX += Math.sin(tilt) * segH;
        curY += Math.cos(tilt) * segH;
      }

      const crown = new THREE.Group();
      crown.position.set(curX, curY, 0);
      const numFronds = 7;
      for (let i = 0; i < numFronds; i++) {
        const frondGroup = new THREE.Group();
        const leafGeo = new THREE.BoxGeometry(3.4, 0.12, 0.85);
        leafGeo.translate(1.7, 0, 0);
        const leaf = new THREE.Mesh(leafGeo, leafMat);
        leaf.rotation.z = -0.32;
        leaf.castShadow = true;
        frondGroup.add(leaf);
        frondGroup.rotation.y = (i / numFronds) * Math.PI * 2;
        crown.add(frondGroup);
      }
      group.add(crown);
      group.position.set(x, getTerrainHeight(x, z) - 0.1, z);
      mapGroup.add(group);
      
      ROCK_OBSTACLES.push({ x: x, z: z, radius: 0.8 });
    }

    function createCloud(x, y, z, scale = 1) {
      const group = new THREE.Group();
      const mat = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });
      const parts = [
        [0, 0, 0, 3.2],
        [2.6, -0.3, 0.4, 2.4],
        [-2.6, -0.4, -0.3, 2.2],
        [1.1, 0.9, -0.4, 2.5]
      ];
      parts.forEach(([px, py, pz, r]) => {
        const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), mat);
        m.position.set(px, py, pz);
        group.add(m);
      });
      group.position.set(x, y, z);
      group.scale.setScalar(scale);
      mapGroup.add(group);
    }

    // ============================================================================
    // 5. MAP 1: BEACH ENVIRONMENT BUILDER
    // ============================================================================
    let waterMesh, foamMesh;

    function buildBeachMap() {
      // 5.1 Sand Plane
      const segX = 44;
      const segZ = 120;
      const sandGeo = new THREE.PlaneGeometry(MAP_CONFIG_BEACH.width, MAP_CONFIG_BEACH.length, segX, segZ);
      sandGeo.rotateX(-Math.PI / 2);

      const pos = sandGeo.attributes.position;
      const colors = [];
      const cDrySand = new THREE.Color(0xf5deb3);
      const cDuneSand = new THREE.Color(0xe9c992);
      const cWetSand = new THREE.Color(0xdbbd85);
      const cSeaBed = new THREE.Color(0x2892b5);

      for (let i = 0; i < pos.count; i++) {
        let vx = pos.getX(i);
        const vz = pos.getZ(i);
        
        const absZ = Math.abs(vz);
        const taperStart = 55.0;
        const maxZ = 95.0;
        if (absZ > taperStart) {
          const factor = (absZ - taperStart) / (maxZ - taperStart);
          const scale = Math.cos(factor * Math.PI / 2);
          const centerX = -6.0;
          vx = centerX + (vx - centerX) * scale;
          pos.setX(i, vx);
        }

        const vy = getTerrainHeight(vx, vz);
        pos.setY(i, vy);

        const shoreX = getShorelineX(vz);
        const leftShoreX = getLeftShorelineX(vz);
        let col;
        if (vx > shoreX + 1.2 || vx < leftShoreX - 1.2) {
          col = cSeaBed;
        } else if (vx > shoreX - 2.0 || vx < leftShoreX + 2.0) {
          col = cWetSand;
        } else if (vx < -5 && vx > -15) {
          col = cDuneSand;
        } else {
          col = cDrySand;
        }
        colors.push(col.r, col.g, col.b);
      }

      sandGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      const nonIndexedSand = sandGeo.toNonIndexed();
      nonIndexedSand.computeVertexNormals();

      const sandMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
      const sandMesh = new THREE.Mesh(nonIndexedSand, sandMat);
      sandMesh.receiveShadow = true;
      mapGroup.add(sandMesh);

      // 5.2 Sea water
      const waterGeo = new THREE.PlaneGeometry(3000, 3000, 40, 40);
      waterGeo.rotateX(-Math.PI / 2);
      const waterNonIndexed = waterGeo.toNonIndexed();
      waterNonIndexed.computeVertexNormals();

      const waterMat = new THREE.MeshPhongMaterial({
        color: 0x1ea3c8,
        emissive: 0x073b54,
        specular: 0x99ebff,
        shininess: 60,
        flatShading: true,
        transparent: true,
        opacity: 0.86
      });
      waterMesh = new THREE.Mesh(waterNonIndexed, waterMat);
      waterMesh.position.set(0, 0.0, 0);
      mapGroup.add(waterMesh);

      // 5.3 Foam curve
      const foamPoints = [];
      const steps = 100;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const z = -93.0 + t * 186.0;
        foamPoints.push(new THREE.Vector3(getShorelineX(z), 0.14, z));
      }
      const northRightX = getShorelineX(93.0);
      const northLeftX = getLeftShorelineX(93.0);
      for (let angle = 0; angle <= Math.PI; angle += Math.PI / 10) {
        const z = 93.0 + Math.sin(angle) * 2.5;
        const x = northLeftX + (northRightX - northLeftX) * (1.0 - angle / Math.PI);
        foamPoints.push(new THREE.Vector3(x, 0.14, z));
      }
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const z = 93.0 - t * 186.0;
        foamPoints.push(new THREE.Vector3(getLeftShorelineX(z), 0.14, z));
      }
      const southRightX = getShorelineX(-93.0);
      const southLeftX = getLeftShorelineX(-93.0);
      for (let angle = 0; angle <= Math.PI; angle += Math.PI / 10) {
        const z = -93.0 - Math.sin(angle) * 2.5;
        const x = southLeftX + (southRightX - southLeftX) * (angle / Math.PI);
        foamPoints.push(new THREE.Vector3(x, 0.14, z));
      }
      const foamCurve = new THREE.CatmullRomCurve3(foamPoints, true);
      const foamGeo = new THREE.TubeGeometry(foamCurve, 280, 0.65, 5, true);
      foamGeo.scale(1, 0.12, 1);
      const foamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
      foamMesh = new THREE.Mesh(foamGeo, foamMat);
      mapGroup.add(foamMesh);

      // 5.4 Palm Trees & Rocks Clusters
      MAP_CONFIG_BEACH.palmClusters.forEach((cluster) => {
        cluster.palms.forEach((p) => {
          createPalmTree(cluster.x + p.dx, cluster.z + p.dz, p.h, p.lean);
        });
        for (let r = 0; r < cluster.rocks; r++) {
          const rx = cluster.x + (r - 2) * 1.8;
          const rz = cluster.z + Math.sin(r * 2.1) * 4.2;
          createRock(rx, rz, 1.8 + (r % 2) * 0.9, 1.3 + (r % 3) * 0.5, 1.7 + (r % 2) * 0.8);
          createGrassTuft(rx + 1.4, rz + 1.1, 0.95);
        }
      });

      // Scatter rocks & decor
      createRock(5.2, -74, 1.5, 1.0, 1.4);
      createGrassTuft(3.2, -73, 1.0);
      createGrassTuft(-4.2, -68, 1.1);
      createGrassTuft(-3.5, -56, 0.9);
      createRock(-3.0, -52, 0.9, 0.6, 0.8);
      createGrassTuft(-4.5, -24, 1.0);
      createGrassTuft(-3.8, 16, 1.0);
      createRock(-5.0, 80, 1.6, 1.2, 1.5);
      createGrassTuft(-4.0, 81, 1.0);
      createRock(-7.0, -82, 1.8, 1.3, 1.6);
      createGrassTuft(-6.0, -83, 1.0);

      createCloud(-18, 42, 20, 1.4);
      createCloud(26, 38, 55, 1.8);
      createCloud(52, 34, 95, 1.1);

      // POI 1: Bottle & Scroll
      const bottleGroup = new THREE.Group();
      {
        const bx = MAP_CONFIG_BEACH.pois[0].x;
        const bz = MAP_CONFIG_BEACH.pois[0].z;
        const by = getTerrainHeight(bx, bz);
        const glassMat = new THREE.MeshPhongMaterial({ color: 0xa6d8d4, transparent: true, opacity: 0.68, shininess: 90, flatShading: true });
        const bodyMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 1.45, 7), glassMat);
        bodyMesh.rotation.z = Math.PI / 2;
        bodyMesh.rotation.y = 0.42;
        bottleGroup.add(bodyMesh);

        const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.28, 0.45, 7), glassMat);
        neckMesh.position.set(0.82, 0, -0.36);
        neckMesh.rotation.z = Math.PI / 2;
        neckMesh.rotation.y = 0.42;
        bottleGroup.add(neckMesh);

        const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 6), new THREE.MeshLambertMaterial({ color: 0x8b5a2b, flatShading: true }));
        cork.position.set(1.02, 0, -0.45);
        cork.rotation.z = Math.PI / 2;
        cork.rotation.y = 0.42;
        bottleGroup.add(cork);

        const scroll = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.1, 7), new THREE.MeshLambertMaterial({ color: 0xebd5b3, flatShading: true }));
        scroll.position.set(0.35, -0.08, 0.55);
        scroll.rotation.z = Math.PI / 2;
        scroll.rotation.y = -0.35;
        bottleGroup.add(scroll);

        bottleGroup.position.set(bx, by + 0.22, bz);
        mapGroup.add(bottleGroup);
      }

      // POI 2: Hologram Glowing figure inside rocks
      const hologramGroup = new THREE.Group();
      {
        const hx = MAP_CONFIG_BEACH.pois[1].x;
        const hz = MAP_CONFIG_BEACH.pois[1].z;

        createRock(hx - 2.2, hz + 1.8, 3.6, 3.2, 3.4, 0xb8a99a);
        createRock(hx + 1.8, hz - 2.0, 2.5, 2.2, 2.4, 0xa8998a);
        createRock(hx - 1.2, hz - 2.6, 1.9, 1.5, 1.8, 0xc2b3a3);
        createRock(hx + 3.2, hz + 1.5, 1.5, 1.2, 1.5, 0x9e8f80);
        createRock(hx + 3.8, hz - 3.5, 1.2, 0.9, 1.2, 0x9e8f80);

        const holoMat = new THREE.MeshBasicMaterial({ color: 0xb5f2ff, transparent: true, opacity: 0.82 });
        const holoChar = new THREE.Group();
        const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), holoMat);
        head.position.y = 2.65;
        holoChar.add(head);

        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.28, 1.15, 6), holoMat);
        torso.position.y = 1.8;
        holoChar.add(torso);

        const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 1.1, 5), holoMat);
        legL.position.set(-0.16, 0.65, 0);
        holoChar.add(legL);

        const legR = legL.clone();
        legR.position.x = 0.16;
        holoChar.add(legR);

        const glowLight = new THREE.PointLight(0x5ce1ff, 1.8, 14);
        glowLight.position.set(0, 2.0, 0);
        holoChar.add(glowLight);
        
        holoChar.position.set(-1.6, 0, -1.0);
        hologramGroup.add(holoChar);

        const hy = getTerrainHeight(hx, hz);
        hologramGroup.position.set(hx, hy, hz);
        mapGroup.add(hologramGroup);
      }
    }

    // ============================================================================
    // 6. MAP 2: AUTUMN FOREST BUILDER (ตรงตามภาพอ้างอิงที่เพิ่งอัปโหลดมาล่าสุด)
    // ============================================================================
    function createForestTree(x, z, leafColorHex) {
      const group = new THREE.Group();
      const trunkMat = new THREE.MeshLambertMaterial({ color: 0x54361e, flatShading: true });
      const foliageMat = new THREE.MeshLambertMaterial({ color: leafColorHex, flatShading: true });

      // Trunk
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 4.4, 5), trunkMat);
      trunk.position.y = 2.2;
      trunk.castShadow = true;
      group.add(trunk);

      // Low-poly layered conical foliage
      for (let j = 0; j < 3; j++) {
        const leafGeo = new THREE.DodecahedronGeometry(1.55 - j * 0.35, 0);
        const leafMesh = new THREE.Mesh(leafGeo, foliageMat);
        leafMesh.position.y = 3.5 + j * 1.25;
        leafMesh.castShadow = true;
        group.add(leafMesh);
      }

      const y = getForestTerrainHeight(x, z);
      group.position.set(x, y - 0.1, z);
      mapGroup.add(group);

      ROCK_OBSTACLES.push({ x: x, z: z, radius: 1.15 });
    }

    function buildForestMap() {
      // 6.1 Terrain Forest Floor Plane (High-Resolution Walkable Path)
      const segX = 44;
      const segZ = 120;
      const floorGeo = new THREE.PlaneGeometry(MAP_CONFIG_FOREST.width, MAP_CONFIG_FOREST.length, segX, segZ);
      floorGeo.rotateX(-Math.PI / 2);

      const pos = floorGeo.attributes.position;
      const colors = [];
      const cPath = new THREE.Color(0x8a4f32);      // สีทางเดินแดงอมน้ำตาลเข้มดั้งเดิม (Terracotta red-brown)
      const cSoil = new THREE.Color(0x382212);      // ดินแดงเข้มป่าสน
      const cMoss = new THREE.Color(0x423821);      // มอสเปียกชื้นข้างทาง
      const cRedFloor = new THREE.Color(0x732014);  // ดินปูใบไม้แดงฤดูใบไม้ร่วง
      const cMountainOrange = new THREE.Color(0xd97706); // หุบเขาส้มทองระยะไกล

      for (let i = 0; i < pos.count; i++) {
        let vx = pos.getX(i);
        const vz = pos.getZ(i);

        // Taper ends of the walkable high-res mesh
        const absZ = Math.abs(vz);
        const taperStart = 55.0;
        const maxZ = 95.0;
        if (absZ > taperStart) {
          const factor = (absZ - taperStart) / (maxZ - taperStart);
          const scale = Math.cos(factor * Math.PI / 2);
          const centerX = 0.0;
          vx = centerX + (vx - centerX) * scale;
          pos.setX(i, vx);
        }

        const vy = getForestTerrainHeight(vx, vz);
        pos.setY(i, vy);

        const pathX = getPathX(vz);
        let dist = Math.abs(vx - pathX);
        
        // ทางแยกกากบาทช่วงเริ่มต้นแผนที่ 2 (Z < -35) แยกซ้ายขวาตามรูปถ่ายอ้างอิงใหม่ล่าสุด
        if (vz < -35) {
          const distStraight = Math.abs(vx - pathX);
          const distToJunctionZ = Math.abs(vz - (-56));
          
          let distHorizontal = 999;
          if (vx >= -14 && vx <= 14) {
            distHorizontal = distToJunctionZ;
          }
          dist = Math.min(distStraight, distHorizontal);
        }

        let col;
        if (dist < 3.2) {
          col = cPath; // สีแดงผสมน้ำตาลเข้มสำหรับแนวทางเดินหลัก
        } else if (dist < 6.8) {
          col = cMoss;
        } else if (Math.sin(vx * 0.4) * Math.cos(vz * 0.4) > 0.08) {
          col = cRedFloor;
        } else {
          col = cSoil;
        }
        colors.push(col.r, col.g, col.b);
      }

      floorGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      const nonIndexedFloor = floorGeo.toNonIndexed();
      nonIndexedFloor.computeVertexNormals();

      const floorMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
      const floorMesh = new THREE.Mesh(nonIndexedFloor, floorMat);
      floorMesh.receiveShadow = true;
      mapGroup.add(floorMesh);

      // 6.2 Terrain Forest Distant Endless Mountains Plane (Low-Resolution Background)
      const mSegX = 60;
      const mSegZ = 60;
      const mGeo = new THREE.PlaneGeometry(3000, 3000, mSegX, mSegZ);
      mGeo.rotateX(-Math.PI / 2);

      const mPos = mGeo.attributes.position;
      const mColors = [];

      for (let i = 0; i < mPos.count; i++) {
        const vx = mPos.getX(i);
        const vz = mPos.getZ(i);

        const absX = Math.abs(vx);
        const absZ = Math.abs(vz);

        let vy;
        if (absX <= 110 && absZ <= 140) {
          // ยุบศูนย์กลางแผ่นหลังลงใต้ระดับการเล่นเพื่อไม่ให้เกิด z-fighting และป้องกันไม่ให้ตีนเขากินแผ่นดินเล่นหลัก
          vy = -2.0;
        } else {
          vy = getForestMountainHeight(vx, vz);
        }
        mPos.setY(i, vy);

        // ลงสีเทือกเขาด้านนอกด้วยลายใบไม้แดงสลับทองและสีดินเข้ม
        const noise = Math.sin(vx * 0.03) * Math.cos(vz * 0.03);
        let col;
        if (noise > 0.3) {
          col = cRedFloor;
        } else if (noise < -0.3) {
          col = cMountainOrange;
        } else {
          col = cSoil;
        }
        mColors.push(col.r, col.g, col.b);
      }

      mGeo.setAttribute('color', new THREE.Float32BufferAttribute(mColors, 3));
      const mNonIndexed = mGeo.toNonIndexed();
      mNonIndexed.computeVertexNormals();

      const mMesh = new THREE.Mesh(mNonIndexed, floorMat);
      mMesh.receiveShadow = true;
      mapGroup.add(mMesh);

      // 6.3 ย้ายบึงน้ำเปียกปอนออกไป โดยให้เหลือผืนแผ่นดินป่าสนกว้างขวางล้อมรอบอย่างสมบูรณ์แบบ
      // (ไม่มีแผ่นน้ำสีดำลอยตัดขอบโลกอีกต่อไป)
      const foamPoints = [];
      const steps = 100;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const z = -93.0 + t * 186.0;
        foamPoints.push(new THREE.Vector3(getForestRightShoreX(z), 0.12, z));
      }
      for (let angle = 0; angle <= Math.PI; angle += Math.PI / 10) {
        const z = 93.0 + Math.sin(angle) * 2.5;
        const x = getForestLeftShoreX(93.0) + (getForestRightShoreX(93.0) - getForestLeftShoreX(93.0)) * (1.0 - angle / Math.PI);
        foamPoints.push(new THREE.Vector3(x, 0.12, z));
      }
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const z = 93.0 - t * 186.0;
        foamPoints.push(new THREE.Vector3(getForestLeftShoreX(z), 0.12, z));
      }
      for (let angle = 0; angle <= Math.PI; angle += Math.PI / 10) {
        const z = -93.0 - Math.sin(angle) * 2.5;
        const x = getForestLeftShoreX(-93.0) + (getForestRightShoreX(-93.0) - getForestLeftShoreX(-93.0)) * (angle / Math.PI);
        foamPoints.push(new THREE.Vector3(x, 0.12, z));
      }
      const foamCurve = new THREE.CatmullRomCurve3(foamPoints, true);
      const foamGeo = new THREE.TubeGeometry(foamCurve, 280, 0.55, 4, true);
      foamGeo.scale(1, 0.12, 1);
      const foamMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.65 });
      foamMesh = new THREE.Mesh(foamGeo, foamMat);
      mapGroup.add(foamMesh);

      // 6.3 Procedural trees (Crimson red & Amber yellow matching reference)
      for (let z = -80; z <= 80; z += 13) {
        let lx, rx;
        if (z < -35) {
          // เลื่อนตำแหน่งต้นไม้ให้ออกไปด้านข้างลึกขึ้น เพื่อหลีกเลี่ยงการสปอว์นทับทางแยกซ้ายและขวาตัวใหม่!
          lx = getPathX(z) - 13.5 - Math.random() * 4.0;
          rx = getPathX(z) + 13.5 + Math.random() * 4.0;
        } else {
          lx = getPathX(z) - 9.5 - Math.random() * 5.0;
          rx = getPathX(z) + 9.5 + Math.random() * 5.0;
        }

        const colorL = Math.random() > 0.4 ? 0x991b1b : 0xd97706; // Red vs. Yellow/Amber
        createForestTree(lx, z, colorL);

        const colorR = Math.random() > 0.4 ? 0x991b1b : 0xd97706;
        createForestTree(rx, z, colorR);
      }

      // สร้างต้นไม้พิเศษสีแดงมีกระดิ่งทองคำแขวนอยู่ตรงทางแยกซ้าย (Golden Bell Autumn Tree at Left Fork, Z = -56)
      {
        const bz = -56;
        const bx = getPathX(bz) - 8.5; // ขอบทางแยกซ้าย
        const by = getForestTerrainHeight(bx, bz);

        const bellTreeGroup = new THREE.Group();
        bellTreeGroup.position.set(bx, by, bz);

        const trunkMat = new THREE.MeshLambertMaterial({ color: 0x54361e, flatShading: true });
        const foliageMat = new THREE.MeshLambertMaterial({ color: 0x991b1b, flatShading: true }); // สีแดงแครนเบอร์รี่ต้นฉบับ

        // Trunk
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.38, 4.0, 5), trunkMat);
        trunk.position.y = 2.0;
        trunk.castShadow = true;
        bellTreeGroup.add(trunk);

        // Foliage layers
        for (let j = 0; j < 3; j++) {
          const leaves = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4 - j * 0.3, 0), foliageMat);
          leaves.position.y = 3.2 + j * 1.1;
          leaves.castShadow = true;
          bellTreeGroup.add(leaves);
        }

        // Horizontal branch pointing right (+X) to hang the bell
        const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.6, 5), trunkMat);
        branch.position.set(0.8, 2.8, 0);
        branch.rotation.z = -Math.PI / 2;
        branch.castShadow = true;
        bellTreeGroup.add(branch);

        // Golden Bell - ปรับปรุงตัวกระดิ่งทองคำให้สเกลลงเล็กน้อยตามสัดส่วนที่พอดีและสวยงาม (ลดจากขนาดยักษ์ลง 30%)
        const bellGroup = new THREE.Group();
        bellGroup.position.set(1.5, 2.3, 0); // hanging from the branch tip

        const goldMat = new THREE.MeshLambertMaterial({ color: 0xfacc15, flatShading: true }); // สีทองสว่างใส
        const darkGoldMat = new THREE.MeshLambertMaterial({ color: 0xd97706, flatShading: true }); // ทองแดงเข้มขุมทรัพย์

        // 1. หูแขวนห่วงกลมด้านบนประภาคารกระดิ่ง (Top Hook)
        const hook = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.03, 5, 8), goldMat);
        hook.position.y = 0.35;
        hook.rotation.y = Math.PI / 4;
        bellGroup.add(hook);

        // 2. คอระฆังส่วนบน (Neck Segment)
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.19, 0.24, 6), goldMat);
        neck.position.y = 0.21;
        neck.castShadow = true;
        bellGroup.add(neck);

        // 3. ตัวระฆังหลักทรงเหลี่ยมบานออก (Main Bell Body)
        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.40, 0.45, 6), goldMat);
        body.position.y = -0.14;
        body.castShadow = true;
        bellGroup.add(body);

        // 4. ขอบระฆังส่วนบานล่างสุด (Flared Rim Segment)
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.50, 0.17, 6), goldMat);
        rim.position.y = -0.45;
        rim.castShadow = true;
        bellGroup.add(rim);

        // 5. ลิ่มตีระฆังขนาดใหญ่ห้อยยื่นลงมา (Large Clapper)
        const clapperStem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.55, 4), darkGoldMat);
        clapperStem.position.y = -0.35;
        clapperStem.castShadow = true;
        const clapperBall = new THREE.Mesh(new THREE.SphereGeometry(0.09, 5, 5), darkGoldMat);
        clapperBall.position.y = -0.63; // ห้อยพ้นขอบระฆังออกมาให้มองเห็นเด่นชัดดั่งในรูปภาพอ้างอิง
        clapperBall.castShadow = true;
        bellGroup.add(clapperStem, clapperBall);

        // Small warm light to highlight the bell
        const bellLight = new THREE.PointLight(0xfacc15, 2.0, 8);
        bellLight.position.set(0, -0.4, 0);
        bellGroup.add(bellLight);

        bellTreeGroup.add(bellGroup);
        mapGroup.add(bellTreeGroup);

        ROCK_OBSTACLES.push({ x: bx, z: bz, radius: 1.1 });
      }

      // ปลูกกลุ่มโขดหินและต้นไม้กั้นฝั่งสุดทางแยกซ้ายและขวา เพื่อไม่ให้ผู้เล่นเดินออกนอกแผนที่ไกลเกินไป (แต่ยังเดินสำรวจสั้นๆ ได้)
      createRock(-11, -55, 4, 1.8, 1.4, 0x64748b);
      createRock(-12.5, -57.5, 5, 2.2, 1.8, 0x475569);
      createRock(11, -55, 4, 1.8, 1.4, 0x64748b);
      createRock(12.5, -57.5, 5, 2.2, 1.8, 0x475569);

      // วางเสาไฟตะเกียงไม้แบบชนบทดั้งเดิมที่หัวโค้งทางแยก (Rustic Wood Lantern Post at Corner)
      {
        const lx = -4.2;
        const lz = -61;
        const ly = getForestTerrainHeight(lx, lz);
        const lGroup = new THREE.Group();
        lGroup.position.set(lx, ly, lz);

        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.8, 5), new THREE.MeshLambertMaterial({ color: 0x54361e }));
        post.position.y = 0.9;
        post.castShadow = true;
        lGroup.add(post);

        const hanger = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.65, 4), new THREE.MeshLambertMaterial({ color: 0x54361e }));
        hanger.position.set(0.22, 1.7, 0);
        hanger.rotation.z = Math.PI/2;
        lGroup.add(hanger);

        const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.28, 0.18), new THREE.MeshLambertMaterial({ color: 0xfef08a }));
        lantern.position.set(0.45, 1.5, 0);
        lGroup.add(lantern);

        const pLight = new THREE.PointLight(0xf97316, 2.2, 9);
        pLight.position.set(0.45, 1.5, 0);
        lGroup.add(pLight);

        mapGroup.add(lGroup);
        ROCK_OBSTACLES.push({ x: lx, z: lz, radius: 0.6 });
      }

      // Add rocks and grass along the trail
      for (let z = -75; z <= 75; z += 30) {
        if (z === -75) {
          createRock(getPathX(z) + 8.5, z + 2.5, 1.4, 1.1, 1.4, 0x64748b); // เลื่อนหินหลบทางโค้งขวาป้องขวางทางแยกที่ทำใหม่
        } else if (z === 45) {
          // ข้ามการวางก้อนหินตรงพิกัดนี้ เพื่อไม่ให้ไปตั้งบดบังกระจกเงาบานใหญ่ของบ้านร้างฝั่งตรงข้าม
        } else {
          createRock(getPathX(z) + 4.5, z + 2.5, 1.4, 1.1, 1.4, 0x64748b);
        }
        createGrassTuft(getPathX(z) - 4.2, z - 2.5, 1.0, 0xb91c1c); // red grass
      }
      createRock(-11.0, -50, 1.2, 0.9, 1.2); // เลื่อนหินหลบทางโค้งซ้ายป้องขวางทางแยกที่ทำใหม่
      createRock(6.0, -10, 1.6, 1.2, 1.6);
      createRock(-5.0, 35, 1.4, 1.0, 1.3);

      // 6.4 POI 1: Dead tree with toy bear (ต้นไม้ดัดแต่งและตุ๊กตาไหมพรม)
      const dx = MAP_CONFIG_FOREST.pois[0].x;
      const dz = MAP_CONFIG_FOREST.pois[0].z;
      const dy = getForestTerrainHeight(dx, dz);
      const deadGroup = new THREE.Group();
      deadGroup.position.set(dx, dy, dz);

      // ต้นไม้สีเหลืองทองแบบบิดเกลี้ยวและแตกกิ่งก้านสาขาสามมิติตามภาพถ่ายต้นฉบับ - ขยายขนาดใหญ่ขึ้น 2 เท่าให้สมจริงน่าเกรงขาม
      const treeGroup = new THREE.Group();
      const woodMat = new THREE.MeshLambertMaterial({ color: 0xe3be74, flatShading: true }); // sand-gold wood

      // ลำต้นหลักสลับสโลปโค้งเอียงสเกลยักษ์ใหญ่โต (สองเท่าตัว!)
      const segments = [
        { h: 2.4, rB: 0.72, rT: 0.62, dx: 0.0, dy: 1.2, dz: 0.0, rotX: 0.1, rotZ: -0.1 },
        { h: 2.2, rB: 0.62, rT: 0.48, dx: -0.18, dy: 3.2, dz: 0.15, rotX: -0.15, rotZ: 0.2 },
        { h: 2.0, rB: 0.48, rT: 0.38, dx: 0.18, dy: 5.0, dz: -0.1, rotX: 0.2, rotZ: -0.1 }
      ];

      segments.forEach((seg) => {
        const tMesh = new THREE.Mesh(new THREE.CylinderGeometry(seg.rT, seg.rB, seg.h, 6), woodMat);
        tMesh.position.set(seg.dx, seg.dy, seg.dz);
        tMesh.rotation.set(seg.rotX, 0, seg.rotZ);
        tMesh.castShadow = true;
        tMesh.receiveShadow = true;
        treeGroup.add(tMesh);
      });

      // รากไม้ใหญ่ยักษ์หยั่งลึกคดเคี้ยวแผ่ซ่านลงผืนดิน (หลบพิกัดแกนใต้ Z- เพื่อไม่ให้รากไม้ทับตัวตุ๊กตา)
      const rootCoords = [
        { rX: 0.8, rY: -0.5, rZ: 0.8, l: 3.2, rotY: 0.4, rotX: 0.4 },
        { rX: -1.0, rY: -0.4, rZ: 0.8, l: 3.0, rotY: -1.2, rotX: 0.3 },
        { rX: -1.0, rY: -0.4, rZ: -0.8, l: 3.0, rotY: -1.2, rotX: -0.3 }
      ];

      rootCoords.forEach((rc) => {
        const root = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.42, rc.l, 5), woodMat);
        root.position.set(rc.rX, 0.1, rc.rZ);
        root.rotation.set(rc.rotX, rc.rotY, 1.2);
        root.castShadow = true;
        treeGroup.add(root);
      });

      // กิ่งก้านบิดเกลี้ยวโค้งแตกกิ่งสาขายักษ์พุ่งทะยานสู่ท้องฟ้ายามราตรี (สเกลยักษ์!)
      const branches = [
        { px: -0.36, py: 3.6, pz: 0.18, length: 3.2, rB: 0.38, rT: 0.22, rotX: -0.4, rotY: 1.4, rotZ: 0.8,
          twigs: [
            { px: 1.4, py: 0.8, pz: 0.0, l: 1.6, rB: 0.18, rT: 0.08, rotX: 0.3, rotY: 0.5, rotZ: 0.6 },
            { px: 2.2, py: -0.2, pz: 0.4, l: 1.4, rB: 0.14, rT: 0.06, rotX: -0.4, rotY: -0.6, rotZ: 0.5 }
          ]
        },
        { px: 0.36, py: 4.0, pz: -0.18, length: 3.4, rB: 0.42, rT: 0.24, rotX: 0.3, rotY: -1.2, rotZ: -0.9,
          twigs: [
            { px: 1.6, py: 0.8, pz: 0.0, l: 1.8, rB: 0.2, rT: 0.08, rotX: -0.2, rotY: 0.4, rotZ: -0.7 },
            { px: 2.4, py: -0.4, pz: -0.4, l: 1.2, rB: 0.12, rT: 0.05, rotX: 0.4, rotY: -0.5, rotZ: -0.4 }
          ]
        },
        { px: 0.0, py: 5.6, pz: 0.0, length: 2.8, rB: 0.32, rT: 0.16, rotX: -0.2, rotY: 0.8, rotZ: 0.5,
          twigs: [
            { px: 1.4, py: 0.6, pz: 0.2, l: 1.4, rB: 0.14, rT: 0.06, rotX: 0.2, rotY: 0.3, rotZ: 0.4 }
          ]
        },
        { px: 0.18, py: 5.8, pz: -0.18, length: 3.0, rB: 0.32, rT: 0.16, rotX: 0.2, rotY: -0.8, rotZ: -0.5,
          twigs: [
            { px: 1.4, py: 0.6, pz: -0.2, l: 1.6, rB: 0.14, rT: 0.06, rotX: -0.2, rotY: -0.3, rotZ: -0.4 }
          ]
        }
      ];

      branches.forEach((b) => {
        const bGroup = new THREE.Group();
        bGroup.position.set(b.px, b.py, b.pz);
        bGroup.rotation.set(b.rotX, b.rotY, b.rotZ);
        
        const bMesh = new THREE.Mesh(new THREE.CylinderGeometry(b.rT, b.rB, b.length, 5), woodMat);
        bMesh.position.y = b.length / 2;
        bMesh.castShadow = true;
        bGroup.add(bMesh);

        b.twigs.forEach((t) => {
          const tMesh = new THREE.Mesh(new THREE.CylinderGeometry(t.rT, t.rB, t.l, 4), woodMat);
          tMesh.position.set(t.px, t.py, t.pz);
          tMesh.rotation.set(t.rotX, t.rotY, t.rotZ);
          tMesh.castShadow = true;
          bGroup.add(tMesh);
        });
        treeGroup.add(bGroup);
      });
      deadGroup.add(treeGroup);

      // สร้างตุ๊กตาไหมพรมถักสีครีมนั่งพิงโคนต้นไม้ ( Stitch Doll ) มีดวงตากระดุมดำสองดวงโตตามรูปถ่าย
      const doll = new THREE.Group();
      const dollMat = new THREE.MeshLambertMaterial({ color: 0xeae6df, flatShading: true }); // ผ้าทอไหมพรมสีครีม
      const blackMat = new THREE.MeshLambertMaterial({ color: 0x111111, flatShading: true }); // ตากระดุมดำ
      const stitchMat = new THREE.MeshLambertMaterial({ color: 0x7c2d12, flatShading: true }); // ลายปักอก

      // หัวตุ๊กตาทรงกลมโต
      const dollHead = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), dollMat);
      dollHead.position.y = 0.65;
      doll.add(dollHead);

      // ตากระดุมดำกลมโตสองดวงที่เด่นชัดมองมาข้างหน้า
      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.065, 5, 5), blackMat);
      eyeL.position.set(-0.13, 0.68, 0.28);
      doll.add(eyeL);

      const eyeR = eyeL.clone();
      eyeR.position.x = 0.13;
      doll.add(eyeR);

      // ลำตัวทรงกลมกระบอก
      const dollBody = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.45, 6), dollMat);
      dollBody.position.y = 0.3;
      doll.add(dollBody);

      // ขาซ้ายและขวา กางออกแนบกับพื้นเก๋ๆ สไตล์ตุ๊กตานั่งพิงโคนต้นไม้
      const dollLegL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.32, 5), dollMat);
      dollLegL.position.set(-0.16, 0.1, 0.2);
      dollLegL.rotation.set(0.2, 0.4, -0.2);
      doll.add(dollLegL);

      const dollLegR = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.32, 5), dollMat);
      dollLegR.position.set(0.16, 0.1, 0.2);
      dollLegR.rotation.set(0.2, -0.4, 0.2);
      doll.add(dollLegR);

      // แขนซ้ายและขวา วางราบข้างลำตัวข้างๆ ลำต้น
      const dollArmL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.3, 5), dollMat);
      dollArmL.position.set(-0.25, 0.36, 0.06);
      dollArmL.rotation.set(0.3, 0, -0.4);
      doll.add(dollArmL);

      const dollArmR = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.3, 5), dollMat);
      dollArmR.position.set(0.25, 0.36, 0.06);
      dollArmR.rotation.set(0.3, 0, 0.4);
      doll.add(dollArmR);

      // ลายปักอกรูปไม้กางเขนเล็กๆ สไตล์ดอลล์ถักแฮนด์เมด
      const stitch = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.25, 0.03), stitchMat);
      stitch.position.set(0, 0.32, 0.21);
      stitch.rotation.z = 0.1;
      doll.add(stitch);

      // วางตำแหน่งตุ๊กตาให้นั่งอิงและเอนพิงโคนต้นไม้สีทองอย่างอบอุ่น (หันหน้ามาทางทิศใต้ Z-)
      doll.position.set(0.0, 0.05, -0.85);
      doll.rotation.set(-0.14, Math.PI, 0); // เอนหลังอิง หันหน้ากลับมารับสายตาผู้เล่นที่เดินมาจากจุดเริ่มต้น (Z-)
      deadGroup.add(doll);

      mapGroup.add(deadGroup);
      ROCK_OBSTACLES.push({ x: dx, z: dz, radius: 1.5 });

      // 6.5 POI 2: Wooden Log Cabin
      const cx = MAP_CONFIG_FOREST.pois[1].x;
      const cz = MAP_CONFIG_FOREST.pois[1].z;
      const cy = getForestTerrainHeight(cx, cz);
      const cabin = new THREE.Group();
      cabin.position.set(cx, cy, cz);

      // Walls
      const wallMat = new THREE.MeshLambertMaterial({ color: 0x7c2d12, flatShading: true });
      const wallMesh = new THREE.Mesh(new THREE.BoxGeometry(4.8, 3.2, 4.0), wallMat);
      wallMesh.position.y = 1.6;
      wallMesh.castShadow = true;
      cabin.add(wallMesh);
      
      // ฐานรากหินสีเทาเข้ม ป้องกันไม่ให้บ้านลอยเวลาตั้งบนเนินลาดชัน
      const baseMat = new THREE.MeshLambertMaterial({ color: 0x334155, flatShading: true });
      const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(5.0, 1.5, 4.2), baseMat);
      baseMesh.position.y = -0.75; // ขยายลึกลงไปใต้ดิน
      baseMesh.castShadow = true;
      baseMesh.receiveShadow = true;
      cabin.add(baseMesh);

      // Roof
      const roofMat = new THREE.MeshLambertMaterial({ color: 0x451a03, flatShading: true });
      const roofL = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.18, 2.6), roofMat);
      roofL.position.set(0, 3.4, 1.2);
      roofL.rotation.x = 0.52;
      const roofR = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.18, 2.6), roofMat);
      roofR.position.set(0, 3.4, -1.2);
      roofR.rotation.x = -0.52;
      cabin.add(roofL, roofR);

      // Golden Key on the dirt floor
      const key = new THREE.Group();
      const goldMat = new THREE.MeshLambertMaterial({ color: 0xfacc15, emissive: 0x451a03, flatShading: true });
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.8), goldMat);
      shaft.rotation.x = Math.PI / 2;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.05, 4, 8), goldMat);
      ring.position.z = -0.4;
      key.add(shaft, ring);
      key.position.set(2.1, 0.14, -2.4);
      key.rotation.y = 0.8;
      cabin.add(key);

      mapGroup.add(cabin);
      ROCK_OBSTACLES.push({ x: cx, z: cz, radius: 3.4 });

      // 6.6 POI 3: Ruined house with mirror
      const rx = MAP_CONFIG_FOREST.pois[2].x;
      const rz = MAP_CONFIG_FOREST.pois[2].z;
      const ry = getForestTerrainHeight(rx, rz);
      const ruin = new THREE.Group();
      ruin.position.set(rx, ry, rz);

      const stoneMat = new THREE.MeshLambertMaterial({ color: 0x8a7f75, flatShading: true }); // ปูนฉาบดิบสไตล์ยุโรปโบราณ
      const brickMat = new THREE.MeshLambertMaterial({ color: 0x475569, flatShading: true }); // ก้อนอิฐศิลาเทา
      const darkWoodMat = new THREE.MeshLambertMaterial({ color: 0x78350f, flatShading: true }); // ไม้เก่า

      // 1. พื้นระแนงแผ่นไม้ปูพื้นกระดานกระดำกระด่าง (Wooden Floorboard Platform)
      const floorPlatform = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.15, 4.0), new THREE.MeshLambertMaterial({ color: 0xa16207, flatShading: true }));
      floorPlatform.position.y = 0.075;
      floorPlatform.receiveShadow = true;
      ruin.add(floorPlatform);

      // วางแนวบอร์ดระแนงไม้ลวดลายตารางเฉียงๆ ให้ดูสมจริงพังทลาย
      for (let w = 0; w < 4; w++) {
        const board = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.02, 0.4), new THREE.MeshLambertMaterial({ color: 0x713f12 }));
        board.position.set(0, 0.16, -1.5 + w * 1.0);
        ruin.add(board);
      }

      // 2. บันไดหินทางขึ้น 3 ขั้นด้านซ้ายฝั่งทางเดินติดถนน (Entrance Steps)
      for (let s = 0; s < 3; s++) {
        const step = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.12, 0.45 - s * 0.1), brickMat);
        step.position.set(-2.5, 0.06 + s * 0.12, -0.8 + s * 0.1);
        step.castShadow = true;
        ruin.add(step);
      }

      // 3. กำแพงบ้านพังทลาย (Broken Walls)
      // กำแพงด้านหลัง (ฝั่งทิศใต้ South) - มีแนวหน้าต่างไม้กากบาท
      const wallEast = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.2, 0.6), stoneMat);
      wallEast.position.set(0.0, 1.6, 2.0);
      wallEast.castShadow = true;
      wallEast.receiveShadow = true;
      ruin.add(wallEast);

      // หน้าต่างไม้กากบาทโบราณบนกำแพงหลังฝั่งขวา (Ornate Wooden Window Cross Frame)
      const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.4, 1.0), darkWoodMat);
      winFrame.position.set(0.95, 1.8, 2.0);
      winFrame.rotation.y = Math.PI / 2;
      winFrame.castShadow = true;
      const winBarV = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.3, 0.06), darkWoodMat);
      winBarV.position.set(0.95, 1.8, 2.0);
      const winBarH = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.9), darkWoodMat);
      winBarH.position.set(0.95, 1.8, 2.0);
      ruin.add(winFrame, winBarV, winBarH);

      // กำแพงด้านขวาที่พังทลายเป็นรอยขั้นอิฐ (East Wall with Stepped Crumble Bricks)
      const wallNorthBase = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.2, 4.0), stoneMat);
      wallNorthBase.position.set(2.2, 0.6, 0.0);
      wallNorthBase.castShadow = true;
      const wallNorthMid = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.0, 2.4), stoneMat);
      wallNorthMid.position.set(2.2, 1.7, 0.8);
      wallNorthMid.castShadow = true;
      const wallNorthTop = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 1.2), stoneMat);
      wallNorthTop.position.set(2.2, 2.6, 1.4);
      wallNorthTop.castShadow = true;
      ruin.add(wallNorthBase, wallNorthMid, wallNorthTop);

      // เสาไม้ค้ำยันหักที่มุมปากทางเข้ากำแพงพัง
      const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.8, 5), darkWoodMat);
      postL.position.set(-1.8, 0.9, -1.8);
      postL.rotation.z = 0.15;
      postL.castShadow = true;
      ruin.add(postL);

      // 4. กระจกเงาบานใหญ่ตั้งห้อยขาอิงกำแพงหลัง (Detailed Standing Mirror leaning on South wall)
      const mirrorGroup = new THREE.Group();
      mirrorGroup.position.set(-0.6, 0.15, 1.4); // ตั้งอยู่ตีนกำแพงหลัง
      mirrorGroup.rotation.y = -Math.PI / 4; // หันทำมุมเฉียงรับสายตาตรงเข้าหาทางเดินกวาดมาหาผู้เล่นพอดีเป๊ะ

      // กรอบกระจกไม้โค้งหนาหรูหราโบราณ
      const mFrame = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.6, 1.3), darkWoodMat);
      mFrame.position.y = 1.3;
      mFrame.castShadow = true;
      mirrorGroup.add(mFrame);

      // แผ่นกระจกเงาสว่างสะท้อน Phong
      const mPane = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.3), new THREE.MeshPhongMaterial({ color: 0xe2e8f0, specular: 0xffffff, shininess: 95 }));
      mPane.position.set(-0.1, 1.3, 0);
      mPane.rotation.y = -Math.PI / 2;
      mirrorGroup.add(mPane);

      // ขารองขาตั้งกระจกไม้ประดับห้อยล่างขอบ
      const mLegL = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.4, 0.12), darkWoodMat);
      mLegL.position.set(0, 0.2, 0.55);
      const mLegR = mLegL.clone();
      mLegR.position.z = -0.55;
      mirrorGroup.add(mLegL, mLegR);

      ruin.add(mirrorGroup);

      // 5. ผ้าปูขาวลู่ลงพื้นกระดานไม้สมจริง (Draped White Cloth pouring from Mirror)
      const clothGroup = new THREE.Group();
      clothGroup.position.set(-0.4, 0.15, 0.6);
      
      const clothTop = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.8), new THREE.MeshLambertMaterial({ color: 0xf1f5f9 }));
      clothTop.position.set(0.1, 0.12, -0.1);
      clothTop.rotation.y = -0.4;
      clothTop.rotation.x = 0.18;
      
      const clothTail = new THREE.Mesh(new THREE.DodecahedronGeometry(0.48, 1), new THREE.MeshLambertMaterial({ color: 0xe2e8f0, flatShading: true }));
      clothTail.position.set(-0.4, 0.04, 0.15);
      clothTail.scale.set(1.9, 0.15, 1.4);
      clothGroup.add(clothTop, clothTail);
      ruin.add(clothGroup);

      // --- ชิ้นส่วนสถาปัตยกรรมเศษซากหักพังเพิ่มเติมให้สมจริงสะใจมากขึ้น (Rubble & Debris) ---
      for (let s = 0; s < 10; s++) { // เพิ่มเศษหินถล่มขึ้นเป็น 10 ก้อน กระจัดกระจายสมจริงสะใจขึ้น
        const dStone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24 + Math.random()*0.15, 0), brickMat);
        dStone.position.set(
          -1.8 + Math.random() * 3.6,
          0.12,
          -1.8 + Math.random() * 3.6
        );
        dStone.rotation.set(Math.random()*Math.PI, Math.random()*Math.PI, 0);
        dStone.castShadow = true;
        ruin.add(dStone);
      }

      // วางเสากองไฟที่มอดแล้วเรืองแสงสีส้มก้นซากบ้าน (Cozy Campfire Hearth inside)
      const fireGroup = new THREE.Group();
      fireGroup.position.set(0.2, 0.05, 0.2); // ขยับกองไฟให้มองเห็นเด่นชัดขึ้น
      for (let s = 0; s < 5; s++) {
        const pebble = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12, 0), new THREE.MeshLambertMaterial({ color: 0x1e293b }));
        const angle = (s / 5) * Math.PI * 2;
        pebble.position.set(Math.cos(angle)*0.25, 0.05, Math.sin(angle)*0.25);
        fireGroup.add(pebble);
      }
      const coal = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.16), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
      coal.position.y = 0.06;
      fireGroup.add(coal);
      const fLight = new THREE.PointLight(0xf97316, 2.2, 8);
      fLight.position.set(0, 0.2, 0);
      fireGroup.add(fLight);
      ruin.add(fireGroup);

      mapGroup.add(ruin);
      ROCK_OBSTACLES.push({ x: rx, z: rz, radius: 3.0 });

      // 6.7 Glowing path lanterns
      const lanterns = [
        { x: getPathX(-52) + 2.0, z: -52 },
        { x: getPathX(-12) - 2.0, z: -12 },
        { x: getPathX(24) + 2.0, z: 24 },
        { x: getPathX(60) - 2.0, z: 60 }
      ];
      lanterns.forEach((l) => {
        const ly = getForestTerrainHeight(l.x, l.z);
        const lg = new THREE.Group();
        lg.position.set(l.x, ly, l.z);

        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 5), new THREE.MeshLambertMaterial({ color: 0x334155 }));
        post.position.y = 1.1;
        lg.add(post);

        const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.32, 0.25), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        bulb.position.y = 2.1;
        lg.add(bulb);

        const light = new THREE.PointLight(0xf97316, 1.8, 11);
        light.position.set(0, 2.1, 0);
        lg.add(light);

        mapGroup.add(lg);
      });
    }

    // ============================================================================
    // 6B. MAP 3: WINTER RUINS BUILDER (ตรงตามภาพถ่ายศิลปะใหม่ล่าสุด!)
    // ============================================================================
    function createRuinsDeadTree(x, z) {
      const group = new THREE.Group();
      const woodMat = new THREE.MeshLambertMaterial({ color: 0x333333, flatShading: true }); // Dark black/grey dead wood

      // ขยายขนาดต้นไม้แห้งให้ใหญ่ขึ้นสองเท่า (Double the scale!)
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.76, 6.8, 5), woodMat);
      trunk.position.y = 3.4;
      trunk.castShadow = true;
      group.add(trunk);

      // Curved branches
      const branchCoords = [
        { px: -0.2, py: 3.2, pz: 0.2, l: 2.8, rx: 0.4, ry: 1.2, rz: 0.6 },
        { px: 0.2, py: 3.6, pz: -0.2, l: 3.0, rx: -0.3, ry: -1.2, rz: -0.7 },
        { px: 0.0, py: 5.0, pz: 0.0, l: 2.4, rx: 0.2, ry: 0.6, rz: 0.4 }
      ];

      branchCoords.forEach((b) => {
        const bMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.28, b.l, 4), woodMat);
        bMesh.position.set(b.px, b.py + b.l/2, b.pz);
        bMesh.rotation.set(b.rx, b.ry, b.rz);
        bMesh.castShadow = true;
        group.add(bMesh);
      });

      const y = getRuinsTerrainHeight(x, z);
      group.position.set(x, y - 0.1, z);
      mapGroup.add(group);

      // เพิ่มความแข็งให้โคนต้นไม้ใหญ่ขึ้นสองเท่า
      ROCK_OBSTACLES.push({ x: x, z: z, radius: 2.3 });
    }

    function buildRuinsMap() {
      // 6B.1 Terrain Snowy Floor Plane (High-Resolution Walkable Corridor) - ปรับเป็นป่าทะมึนสีน้ำเงินเข้มยามค่ำคืน
      const segX = 44;
      const segZ = 120;
      const floorGeo = new THREE.PlaneGeometry(MAP_CONFIG_RUINS.width, MAP_CONFIG_RUINS.length, segX, segZ);
      floorGeo.rotateX(-Math.PI / 2);

      const pos = floorGeo.attributes.position;
      const colors = [];
      const cSnow = new THREE.Color(0x151c2c);      // ป่าทะมึนสีน้ำเงินเข้ม (Midnight indigo-blue)
      const cTile = new THREE.Color(0x64748b);      // แผ่นศิลาทางเดินหินสีเทา
      const cWood = new THREE.Color(0x451a03);      // ไม้สะพานสีน้ำตาลเข้ม

      for (let i = 0; i < pos.count; i++) {
        let vx = pos.getX(i);
        const vz = pos.getZ(i);

        // Taper ends of the walkable high-res mesh
        const absZ = Math.abs(vz);
        const taperStart = 55.0;
        const maxZ = 95.0;
        if (absZ > taperStart) {
          const factor = (absZ - taperStart) / (maxZ - taperStart);
          const scale = Math.cos(factor * Math.PI / 2);
          const centerX = 0.0;
          vx = centerX + (vx - centerX) * scale;
          pos.setX(i, vx);
        }

        const vy = getRuinsTerrainHeight(vx, vz);
        pos.setY(i, vy);

        const absX = Math.abs(vx);
        let col = cSnow;

        // Color based on the multi-tiered ruins structures
        if (absX <= 4.2 && vz >= -80 && vz <= -25) {
          col = cTile; // Stone stairs
        } else if (absX <= 8.5 && vz >= -25 && vz <= 15) {
          col = cTile; // Temple hall floor
        } else if (absX <= 3.6 && vz >= 15 && vz <= 65) {
          col = cWood; // Bridge wooden floor
        } else if (absX <= 4.2 && vz >= 65 && vz <= 82) {
          col = cTile; // Far platform
        }
        colors.push(col.r, col.g, col.b);
      }

      floorGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      const nonIndexedFloor = floorGeo.toNonIndexed();
      nonIndexedFloor.computeVertexNormals();

      const floorMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
      const floorMesh = new THREE.Mesh(nonIndexedFloor, floorMat);
      floorMesh.receiveShadow = true;
      mapGroup.add(floorMesh);

      // 6B.2 Snowy Mountains background - ปรับเป็นป่าทะมึนสีน้ำเงินเข้มยามค่ำคืน
      const mSegX = 60;
      const mSegZ = 60;
      const mGeo = new THREE.PlaneGeometry(3000, 3000, mSegX, mSegZ);
      mGeo.rotateX(-Math.PI / 2);

      const mPos = mGeo.attributes.position;
      const mColors = [];

      for (let i = 0; i < mPos.count; i++) {
        const vx = mPos.getX(i);
        const vz = mPos.getZ(i);
        const absX = Math.abs(vx);
        const absZ = Math.abs(vz);

        let vy;
        if (absX <= 35 && absZ <= 105) {
          vy = -2.0; // Hollow center
        } else {
          // Re-use mountain height function
          vy = getForestMountainHeight(vx, vz);
        }
        mPos.setY(i, vy);

        // ลงสีเทือกเขายามค่ำคืนเป็นเฉดน้ำเงินเข้มมืดมิดและสีเทาดำ
        const noise = Math.sin(vx * 0.03) * Math.cos(vz * 0.03);
        const col = (noise > 0.2) ? new THREE.Color(0x1a233a) : new THREE.Color(0x111622);
        mColors.push(col.r, col.g, col.b);
      }

      mGeo.setAttribute('color', new THREE.Float32BufferAttribute(mColors, 3));
      const mNonIndexed = mGeo.toNonIndexed();
      mNonIndexed.computeVertexNormals();

      const mMesh = new THREE.Mesh(mNonIndexed, floorMat);
      mMesh.receiveShadow = true;
      mapGroup.add(mMesh);

      // 6B.3 Dark leafless trees flanking the path
      for (let z = -80; z <= 80; z += 15) {
        if (z < -25 || z > 15) {
          createRuinsDeadTree(getPathX(z) - 6.5 - Math.random()*2, z);
          createRuinsDeadTree(getPathX(z) + 6.5 + Math.random()*2, z);
        }
      }

      // 6B.4 POI 1: Antique cassette desk & Stone archway (Z = -68, X = -4.0)
      const px = MAP_CONFIG_RUINS.pois[0].x;
      const pz = MAP_CONFIG_RUINS.pois[0].z;
      const py = getRuinsTerrainHeight(px, pz);

      const tableGroup = new THREE.Group();
      tableGroup.position.set(px, py, pz);

      // Wooden Table
      const tMat = new THREE.MeshLambertMaterial({ color: 0x54361e, flatShading: true });
      const tTop = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.1, 0.7), tMat);
      tTop.position.y = 0.6;
      tableGroup.add(tTop);
      for (let l = 0; l < 4; l++) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.6), tMat);
        leg.position.set(
          (l % 2 === 0 ? 0.45 : -0.45),
          0.3,
          (l < 2 ? 0.25 : -0.25)
        );
        tableGroup.add(leg);
      }

      // Boombox/Radio - ขยายใหญ่ขึ้นและเพิ่มดีเทลลำโพงคู่และที่ถือให้สมจริงโดดเด่น
      const rMat = new THREE.MeshLambertMaterial({ color: 0x2d3748, flatShading: true }); // ตัวถังสีชาร์โคลดำเข้ม
      const radioBody = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.46, 0.28), rMat);
      radioBody.position.y = 0.83;
      tableGroup.add(radioBody);
      
      const speakerMat = new THREE.MeshLambertMaterial({ color: 0x111111, flatShading: true });
      const speakerL = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 8), speakerMat);
      speakerL.rotation.x = Math.PI / 2;
      speakerL.position.set(-0.22, 0.83, 0.15);
      const speakerR = speakerL.clone();
      speakerR.position.x = 0.22;
      tableGroup.add(speakerL, speakerR);

      const handleMat = new THREE.MeshLambertMaterial({ color: 0x718096, flatShading: true });
      const handleTop = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.05), handleMat);
      handleTop.position.set(0, 1.1, 0);
      const handleL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 0.05), handleMat);
      handleL.position.set(-0.25, 1.05, 0);
      const handleR = handleL.clone();
      handleR.position.x = 0.25;
      tableGroup.add(handleTop, handleL, handleR);

      mapGroup.add(tableGroup);
      ROCK_OBSTACLES.push({ x: px, z: pz, radius: 1.2 });

      // Stone Archway at entrance (Z = -60) - ปรับปรุงให้ซุ้มประตูมีความโค้งมนสูงใหญ่อลังการสะกดสายตา
      const arch = new THREE.Group();
      arch.position.set(0, getRuinsTerrainHeight(0, -60), -60);
      const stoneMat = new THREE.MeshLambertMaterial({ color: 0x475569, flatShading: true });
      
      // เสาซ้ายขวาสูงใหญ่ (4.5m)
      const leftCol = new THREE.Mesh(new THREE.BoxGeometry(0.8, 4.5, 0.8), stoneMat);
      leftCol.position.set(-3.2, 2.25, 0);
      const rightCol = leftCol.clone();
      rightCol.position.x = 3.2;
      arch.add(leftCol, rightCol);

      // สร้างส่วนโค้งกลม (Semicircle Arch Vault) ด้านบนโดยการเรียงอิฐหิน 5 ก้อนที่เฉียงประกบกัน
      const archPart1 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.8, 0.8), stoneMat);
      archPart1.position.set(-2.6, 4.55, 0);
      archPart1.rotation.z = 0.52; // เอียงทำมุมโค้ง
      
      const archPart2 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.8, 0.8), stoneMat);
      archPart2.position.set(-1.3, 5.0, 0);
      archPart2.rotation.z = 0.26;
      
      const archPart3 = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.8, 0.8), stoneMat); // อิฐก้อนกลางยอดโดม
      archPart3.position.set(0, 5.15, 0);
      
      const archPart4 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.8, 0.8), stoneMat);
      archPart4.position.set(1.3, 5.0, 0);
      archPart4.rotation.z = -0.26;
      
      const archPart5 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.8, 0.8), stoneMat);
      archPart5.position.set(2.6, 4.55, 0);
      archPart5.rotation.z = -0.52;

      arch.add(archPart1, archPart2, archPart3, archPart4, archPart5);
      mapGroup.add(arch);
      ROCK_OBSTACLES.push({ x: -3.2, z: -60, radius: 1.1 });
      ROCK_OBSTACLES.push({ x: 3.2, z: -60, radius: 1.1 });

      // 6B.5 POI 2: Ruined Stone Temple Hall & Carpet (Z = -2)
      const tx = MAP_CONFIG_RUINS.pois[1].x;
      const tz = MAP_CONFIG_RUINS.pois[1].z;
      const ty = getRuinsTerrainHeight(tx, tz);

      const temple = new THREE.Group();
      temple.position.set(tx, ty, tz);

      // สร้างแนวกำแพงวิหารแบบตึกถล่ม (Collapsed Building masonry) มีหินก้อนยักษ์และเศษกำแพงล้มระเนระนาด
      for (let s = 0; s < 12; s++) {
        const isCollapsed = (s % 3 === 0);
        const wallH = isCollapsed ? 0.4 + Math.random()*0.5 : 1.5 + Math.random()*2.2;
        const wall = new THREE.Mesh(new THREE.BoxGeometry(2.4, wallH, 0.8), stoneMat);
        const angle = (s / 12) * Math.PI * 2;
        const radius = 8.2;
        
        wall.position.set(Math.cos(angle) * radius, wallH/2, Math.sin(angle) * radius);
        wall.rotation.y = -angle;
        
        // หากเป็นส่วนตึกถล่ม ให้สโลปเอียงเอียงและบิดตัวล้มคว่ำลงกับพื้น
        if (isCollapsed) {
          wall.position.y = 0.25;
          wall.rotation.set(Math.random()*0.4, -angle, 0.6 + Math.random()*0.8);
        }
        
        wall.castShadow = true;
        wall.receiveShadow = true;
        temple.add(wall);
        ROCK_OBSTACLES.push({ x: tx + Math.cos(angle)*radius, z: tz + Math.sin(angle)*radius, radius: 1.8 });
      }

      // สร้างแผ่นพรมเปียลวดลายสวยงามสมจริง (Detailed Patterned Persian Rug) แบบเลเยอร์สามมิติ
      const rugGroup = new THREE.Group();
      rugGroup.position.set(-1.0, 0.02, -1.0);
      rugGroup.rotation.y = 0.52;

      // เลเยอร์ 1: ฐานแดงเข้มตัวพรม
      const rugBase = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.04, 5.5), new THREE.MeshLambertMaterial({ color: 0x991b1b, flatShading: true }));
      rugGroup.add(rugBase);

      // Leveเลเยอร์ 2: ขอบลายสีเหลืองทองหรูหรา
      const rugBorder = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.05, 5.2), new THREE.MeshLambertMaterial({ color: 0xd97706, flatShading: true }));
      rugGroup.add(rugBorder);

      // เลเยอร์ 3: ลานแกนกลางสีแดงสด
      const rugCenter = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.06, 4.8), new THREE.MeshLambertMaterial({ color: 0x7f1d1d, flatShading: true }));
      rugGroup.add(rugCenter);

      // เลเยอร์ 4: ลายเพชรแกนพรมสีเหลืองทองโบราณ
      const rugMedallion = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.07, 0.8), new THREE.MeshLambertMaterial({ color: 0xe3be74, flatShading: true }));
      rugMedallion.rotation.y = Math.PI / 4;
      rugGroup.add(rugMedallion);

      temple.add(rugGroup);

      const rolledRug = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 3.5, 6), new THREE.MeshLambertMaterial({ color: 0xe3be74, flatShading: true }));
      rolledRug.position.set(0.6, 0.18, 1.5);
      rolledRug.rotation.z = Math.PI/2;
      rolledRug.rotation.y = 0.52;
      temple.add(rolledRug);

      // สร้างประตูไม้/ฝาห้องลับบนพื้น (Highly Visible Wooden Trapdoor) ลายไม้ตัดกับสีพื้นพร้อมกรอบเหล็กดำและบานพับหนา
      const trapdoor = new THREE.Group();
      trapdoor.position.set(2.4, 0.02, -2.4);

      // บอร์ดไม้หนาสีส้มน้ำตาลเด่นชัด (ประตูไม้)
      const woodPlate = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 1.5), new THREE.MeshLambertMaterial({ color: 0xb45309, flatShading: true }));
      trapdoor.add(woodPlate);

      // กรอบเหล็กสีชาร์โคลล้อมตัวประตูไม้
      const ironFrame = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.04, 1.6), new THREE.MeshLambertMaterial({ color: 0x1e293b, flatShading: true }));
      ironFrame.position.y = -0.01;
      trapdoor.add(ironFrame);

      // บานพับเหล็กสีดำหนา 3 บานบนแนวสลักประตู
      for (let b = 0; b < 3; b++) {
        const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.38), new THREE.MeshLambertMaterial({ color: 0x0f172a }));
        hinge.position.set(-0.6 + b * 0.6, 0.05, -0.65);
        trapdoor.add(hinge);
      }

      temple.add(trapdoor);

      // --- ส่วนตกแต่งเสริมสำหรับซากวิหารร้างเพิ่มเติมให้ดูอลังการและอัดแน่นไปด้วยเนื้อหา ---
      // 1. เสาศิลาโบราณหักพัง 4 มุม (Broken Pillars)
      const pillarMat = new THREE.MeshLambertMaterial({ color: 0x5a6a80, flatShading: true });
      const pillarCoords = [
        { x: -5.5, z: -5.5, h: 3.5, broken: false },
        { x: 5.5, z: -5.5, h: 1.8, broken: true }, // เสาหักครึ่ง
        { x: -5.5, z: 5.5, h: 4.2, broken: false },
        { x: 5.5, z: 5.5, h: 1.1, broken: true }   // เสาหักสั้น
      ];

      pillarCoords.forEach((p) => {
        const pGroup = new THREE.Group();
        pGroup.position.set(p.x, 0.02, p.z);

        // ฐานเสา
        const pBase = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.4, 6), pillarMat);
        pBase.position.y = 0.2;
        pBase.castShadow = true;
        pGroup.add(pBase);

        // ลำต้นเสาแบบมีลวดลายร่องหิน
        const colMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.42, p.h, 6), pillarMat);
        colMesh.position.y = 0.2 + p.h/2;
        colMesh.castShadow = true;
        pGroup.add(colMesh);

        // หากเป็นเสาที่หักโค่น ให้มีเศษท่อนเสาตกอยู่ข้างๆ บนพื้น
        if (p.broken) {
          const brokenPart = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 1.8, 6), pillarMat);
          brokenPart.position.set(0.6, 0.38, 0.6);
          brokenPart.rotation.set(0.2, 0.8, Math.PI/2 - 0.2);
          brokenPart.castShadow = true;
          pGroup.add(brokenPart);
        } else {
          // ยอดหัวเสาโรมันโบราณ
          const pTop = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.3, 1.0), pillarMat);
          pTop.position.y = 0.2 + p.h + 0.15;
          pTop.castShadow = true;
          pGroup.add(pTop);
        }

        temple.add(pGroup);
        // บันทึกตำแหน่งบล็อกหินเสาแข็ง
        ROCK_OBSTACLES.push({ x: tx + p.x, z: tz + p.z, radius: 0.95 });
      });

      // 2. แท่นบูชาคริสตัลศักดิ์สิทธิ์เรืองแสงสีคราม (Magic Crystal Altar)
      const altarGroup = new THREE.Group();
      altarGroup.position.set(-4.5, 0.02, 0);

      // แท่นบูชาหินทรงหกเหลี่ยม
      const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.58, 1.2, 6), stoneMat);
      pedestal.position.y = 0.6;
      pedestal.castShadow = true;
      pedestal.receiveShadow = true;
      altarGroup.add(pedestal);

      // ผลึกคริสตัลลอยกลางอากาศเรืองแสงสีฟ้าครามลึกลับ
      const crystalGeo = new THREE.OctahedronGeometry(0.25, 0);
      const crystalMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 });
      const crystal = new THREE.Mesh(crystalGeo, crystalMat);
      crystal.position.set(0, 1.6, 0);
      altarGroup.add(crystal);

      // แสงครามสลัวจากคริสตัล
      const crystalLight = new THREE.PointLight(0x0ea5e9, 2.2, 10);
      crystalLight.position.set(0, 1.6, 0);
      altarGroup.add(crystalLight);

      temple.add(altarGroup);
      ROCK_OBSTACLES.push({ x: tx - 4.5, z: tz, radius: 0.85 });

      // 3. หีบสมบัติศิลาโบราณตกแต่ง (Ancient Stone Chest)
      const chestGroup = new THREE.Group();
      chestGroup.position.set(4.2, 0.02, -2.8);
      chestGroup.rotation.y = -0.42;

      const chestBody = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.65, 0.75), stoneMat);
      chestBody.position.y = 0.325;
      chestBody.castShadow = true;
      chestGroup.add(chestBody);

      const chestLid = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.22, 0.79), new THREE.MeshLambertMaterial({ color: 0x334155, flatShading: true }));
      chestLid.position.y = 0.76;
      chestLid.castShadow = true;
      chestGroup.add(chestLid);

      // แม่กุญแจสีทองตกแต่งหีบศิลา
      const goldLock = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.2, 0.06), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      goldLock.position.set(0, 0.52, 0.39);
      chestGroup.add(goldLock);

      temple.add(chestGroup);
      ROCK_OBSTACLES.push({ x: tx + 4.2, z: tz - 2.8, radius: 0.9 });

      // 4. เศษซากเศษศิลาหักพังกลาดเกลื่อนบนพื้นวิหาร (Rubble & Debris)
      for (let i = 0; i < 6; i++) {
        const debris = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18 + Math.random()*0.14, 0), stoneMat);
        const rx = -5.0 + Math.random() * 10.0;
        const rz = -5.0 + Math.random() * 10.0;
        // ปัดไม่ให้ทับกับตัวพรมทางหลัก
        if (Math.abs(rx) > 2.0) {
          debris.position.set(rx, 0.1, rz);
          debris.rotation.set(Math.random()*Math.PI, Math.random()*Math.PI, 0);
          debris.castShadow = true;
          temple.add(debris);
        }
      }

      // --- ตกแต่งเพิ่มเติมตามคำขอ "ขอเยอะกว่านี้อีกหน่อย" ---
      // 5. เตาไฟศิลาเรืองแสงส้มวูบวาบ 2 ฝั่งประตูทางเข้าโถงวิหาร (2 Fire Braziers at Entrance)
      const fireCoords = [
        { x: -3.8, z: -7.5 },
        { x: 3.8, z: -7.5 }
      ];
      
      fireCoords.forEach((fc) => {
        const fGroup = new THREE.Group();
        fGroup.position.set(fc.x, 0.02, fc.z);
        
        // เตาไฟหินทรงกลมประบอก
        const fPost = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 1.2, 5), stoneMat);
        fPost.position.y = 0.6;
        fPost.castShadow = true;
        fGroup.add(fPost);
        
        const fBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.22, 0.32, 5), new THREE.MeshLambertMaterial({ color: 0x334155 }));
        fBowl.position.y = 1.2;
        fBowl.castShadow = true;
        fGroup.add(fBowl);
        
        // ถ่านและประกายไฟเรืองแสงส้มทองสั่นระยิบระยับ
        const flame = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 0), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
        flame.position.y = 1.38;
        fGroup.add(flame);
        
        const fLight = new THREE.PointLight(0xf97316, 2.2, 11);
        fLight.position.set(0, 1.4, 0);
        fGroup.add(fLight);
        
        temple.add(fGroup);
        ROCK_OBSTACLES.push({ x: tx + fc.x, z: tz + fc.z, radius: 0.65 });
      });

      // 6. รูปปั้นผู้พิทักษ์โบราณแบบเสี้ยวเสาศิลาหักพังที่ท้ายวิหาร (Giant Guardian Statue at back)
      const statueGroup = new THREE.Group();
      statueGroup.position.set(0, 0.02, 7.8); // ตั้งตระหง่านอยู่ปากทางเข้าสะพานไม้
      statueGroup.rotation.y = Math.PI; // หันหน้ามองเข้ามาในโถงวิหาร
      
      // แท่นรองรูปปั้นกลมหกเหลี่ยม
      const sBase = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.0, 0.55, 6), stoneMat);
      sBase.position.y = 0.275;
      sBase.castShadow = true;
      statueGroup.add(sBase);
      
      // ลำตัวรูปปั้นหินถอดแบบอารยธรรมโบราณ
      const sBody = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.6, 0.68), stoneMat);
      sBody.position.y = 1.35;
      sBody.castShadow = true;
      statueGroup.add(sBody);
      
      // ไหล่และโล่หินโบราณครึ่งซีกหักพัง
      const sShield = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.2, 0.6), stoneMat);
      sShield.position.set(-0.65, 1.3, -0.1);
      sShield.rotation.z = 0.15;
      statueGroup.add(sShield);
      
      // หัวรูปปั้นทรงเหลี่ยมหินแบบลึกลับ
      const sHead = new THREE.Mesh(new THREE.DodecahedronGeometry(0.38, 0), stoneMat);
      sHead.position.y = 2.4;
      sHead.castShadow = true;
      statueGroup.add(sHead);
      
      temple.add(statueGroup);
      ROCK_OBSTACLES.push({ x: tx, z: tz + 7.8, radius: 1.3 });

      // 7. พืชพันธุ์ธรรมชาติหญ้าแฝกและใบไม้แดงเริ่มยึดวิหารร้าง (Vegetation & Nature reclaim)
      createGrassTuft(tx - 3.2, tz + 4.2, 1.25, 0x6c8c42); // หญ้าเขียวชุ่มชื้นตามความชื้นคริสตัล
      createGrassTuft(tx + 4.8, tz - 4.8, 1.1, 0xb91c1c);  // หญ้าแดงลู่ขนานไปกับพรม
      createGrassTuft(tx - 4.5, tz - 5.5, 0.9, 0xb91c1c);

      mapGroup.add(temple);

      // 6B.6 POI 3: Long Covered Wooden Bridge (Z = 15 to 65)
      const bridgeGroup = new THREE.Group();
      bridgeGroup.position.set(0, 1.4, 40);

      const woodMat = new THREE.MeshLambertMaterial({ color: 0x451a03, flatShading: true });

      // Pillars, Rails and slatted rafters roof - ปรับปรุงให้โครงเสาสะพานไม้มีความสูงตระหง่านอลังการ
      const intervals = [-22, -14, -6, 2, 10, 18, 22];
      intervals.forEach((bz) => {
        // Left pillar (สูงขึ้นมากจากเดิมเป็น 4.2m)
        const pL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.2, 0.24), woodMat);
        pL.position.set(-3.1, 2.1, bz);
        pL.castShadow = true;
        // Right pillar
        const pR = pL.clone();
        pR.position.x = 3.1;
        bridgeGroup.add(pL, pR);

        // Add colliders for the bridge railings/pillars on sides
        ROCK_OBSTACLES.push({ x: -3.1, z: 40 + bz, radius: 0.65 });
        ROCK_OBSTACLES.push({ x: 3.1, z: 40 + bz, radius: 0.65 });
      });

      // สร้างแผงบอร์ดไม้หลังคาแบบทึบแนวยาวตลอดทั้งตัวสะพาน (Solid/Opaque continuous gabled roof)
      // หลังคาซีกซ้ายทึบ
      const solidRoofL = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.15, 48.0), woodMat);
      solidRoofL.position.set(-1.6, 4.35, 0);
      solidRoofL.rotation.z = 0.42;
      solidRoofL.castShadow = true;
      bridgeGroup.add(solidRoofL);

      // หลังคาซีกขวาทึบ
      const solidRoofR = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.15, 48.0), woodMat);
      solidRoofR.position.set(1.6, 4.35, 0);
      solidRoofR.rotation.z = -0.42;
      solidRoofR.castShadow = true;
      bridgeGroup.add(solidRoofR);

      // Railings
      const railL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 45.0), woodMat);
      railL.position.set(-3.1, 1.0, 0);
      const railR = railL.clone();
      railR.position.x = 3.1;
      bridgeGroup.add(railL, railR);

      mapGroup.add(bridgeGroup);

      // 6B.7 Cool cyan misty glowing lanterns - ลบเสาออกตามคำขอของลูกค้าเพื่อทัศนียภาพที่มืดมิดและสมจริง
      // ลบเสาไฟทางเดินทั้งหมดออกเรียบร้อยแล้ว
    }

    // ============================================================================
    // 6C. MAP 4: CLIFF LIGHTHOUSE BUILDER (ด่านที่ 4 - ประภาคารริมหน้าผาสามระดับ)
    // ============================================================================
    function buildLighthouseMap() {
      // 6C.1 Terrain Cliffs (High-Resolution Walkable Cliffs)
      const segX = 44;
      const segZ = 120;
      const floorGeo = new THREE.PlaneGeometry(MAP_CONFIG_LIGHTHOUSE.width, MAP_CONFIG_LIGHTHOUSE.length, segX, segZ);
      floorGeo.rotateX(-Math.PI / 2);

      const pos = floorGeo.attributes.position;
      const colors = [];
      const cSea = new THREE.Color(0x1e122b);       // ทะเลสีม่วงเข้ม (Deep Violet Sea)
      const cCliff = new THREE.Color(0x423850);     // หินหน้าผาสีกรมท่าปนม่วง
      const cPath = new THREE.Color(0x5a5068);      // แผ่นหินปูทางเดิน
      const cGrass = new THREE.Color(0x352d40);     // หญ้าภูเขาเปียกชื้น

      for (let i = 0; i < pos.count; i++) {
        let vx = pos.getX(i);
        const vz = pos.getZ(i);

        // Taper ends
        const absZ = Math.abs(vz);
        const taperStart = 55.0;
        const maxZ = 95.0;
        if (absZ > taperStart) {
          const factor = (absZ - taperStart) / (maxZ - taperStart);
          const scale = Math.cos(factor * Math.PI / 2);
          const centerX = 0.0;
          vx = centerX + (vx - centerX) * scale;
          pos.setX(i, vx);
        }

        const vy = getLighthouseTerrainHeight(vx, vz);
        pos.setY(i, vy);

        const absX = Math.abs(vx);
        let col = cSea;

        // Color cliffs, path and grass - ทำทางเดินเป็นทางแยกที่ยอดผาแรก (Z < -42)
        if (vy > 0.0) {
          let onPath = false;
          if (vz >= -95 && vz <= -45) {
            const distL = Math.abs(vx - (-2.8));
            const distR = Math.abs(vx + 2.8);
            onPath = (distL <= 1.5 || distR <= 1.5);
          } else {
            onPath = (absX <= 2.2);
          }

          if (onPath) {
            col = cPath; // Stone path
          } else if (absX <= 6.5) {
            col = cGrass;
          } else {
            col = cCliff;
          }
        }
        colors.push(col.r, col.g, col.b);
      }

      floorGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      const nonIndexedFloor = floorGeo.toNonIndexed();
      nonIndexedFloor.computeVertexNormals();

      const floorMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
      const floorMesh = new THREE.Mesh(nonIndexedFloor, floorMat);
      floorMesh.receiveShadow = true;
      mapGroup.add(floorMesh);

      // 6C.2 Deep Violet Endless Sea Plane
      const seaGeo = new THREE.PlaneGeometry(3000, 3000, 10, 10);
      seaGeo.rotateX(-Math.PI / 2);
      const seaMat = new THREE.MeshPhongMaterial({
        color: 0x1e122b,
        emissive: 0x07040d,
        specular: 0x332244,
        flatShading: true,
        transparent: true,
        opacity: 0.90
      });
      const seaMesh = new THREE.Mesh(seaGeo, seaMat);
      seaMesh.position.set(0, -2.5, 0);
      mapGroup.add(seaMesh);

      // Sea wave foam loop around the cliffs
      const foamPoints = [];
      const steps = 100;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const z = -93.0 + t * 186.0;
        foamPoints.push(new THREE.Vector3(9.5, 0.12, z));
      }
      for (let angle = 0; angle <= Math.PI; angle += Math.PI / 10) {
        const z = 93.0 + Math.sin(angle) * 2.5;
        const x = -9.5 + 19.0 * (1.0 - angle / Math.PI);
        foamPoints.push(new THREE.Vector3(x, 0.12, z));
      }
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const z = 93.0 - t * 186.0;
        foamPoints.push(new THREE.Vector3(-9.5, 0.12, z));
      }
      for (let angle = 0; angle <= Math.PI; angle += Math.PI / 10) {
        const z = -93.0 - Math.sin(angle) * 2.5;
        const x = -9.5 + 19.0 * (angle / Math.PI);
        foamPoints.push(new THREE.Vector3(x, 0.12, z));
      }
      const foamCurve = new THREE.CatmullRomCurve3(foamPoints, true);
      const foamGeo = new THREE.TubeGeometry(foamCurve, 280, 0.65, 4, true);
      foamGeo.scale(1, 0.12, 1);
      const foamMat = new THREE.MeshBasicMaterial({ color: 0xaa94cc, transparent: true, opacity: 0.55 });
      foamMesh = new THREE.Mesh(foamGeo, foamMat);
      mapGroup.add(foamMesh);

      // 6C.3 Dark Pine Trees & Low-Poly Bushes on Cliffs - เพิ่มจำนวนต้นไม้ให้หนาแน่นยิ่งขึ้นสองเท่าตัว
      const pineColors = [0x272033, 0x1f1a29, 0x332a42];

      function createLighthouseTreeAt(tx, ty, tz) {
        const isClumpTree = Math.random() > 0.45; // สลับสุ่มปลูกระหว่างต้นสนและต้นไม้เป็นพุ่มสีม่วงยักษ์

        if (isClumpTree) {
          // สร้างต้นไม้พุ่มสีม่วงโค้งกิ่งเกลียวยักษ์ (Giant Ancient Clump Tree)
          const tree = new THREE.Group();
          const tMat = new THREE.MeshLambertMaterial({ color: 0x4a3225, flatShading: true }); // เปลือกไม้บิดโค้งสีน้ำตาล
          
          // ลำต้นหลักที่สูงใหญ่และกิ่งเกลียวสง่างาม
          const segs = [
            { h: 2.2, rB: 0.5, rT: 0.4, dx: 0, dy: 1.1, dz: 0, rZ: 0.1 },
            { h: 1.8, rB: 0.4, rT: 0.3, dx: 0.15, dy: 2.8, dz: -0.1, rZ: -0.15 },
            { h: 1.5, rB: 0.3, rT: 0.2, dx: -0.1, dy: 4.2, dz: 0.1, rZ: 0.2 }
          ];
          segs.forEach(s => {
            const m = new THREE.Mesh(new THREE.CylinderGeometry(s.rT, s.rB, s.h, 5), tMat);
            m.position.set(s.dx, s.dy, s.dz);
            m.rotation.z = s.rZ;
            m.castShadow = true;
            tree.add(m);
          });
          
          // รากไม้ยักษ์เกาะรากฐานมั่นคงแข็งแกร่ง
          const rGeo = new THREE.CylinderGeometry(0.08, 0.32, 1.6, 5);
          const r1 = new THREE.Mesh(rGeo, tMat); r1.position.set(0.4, 0.2, 0.4); r1.rotation.set(0.3, 0.4, 1.2); tree.add(r1);
          const r2 = new THREE.Mesh(rGeo, tMat); r2.position.set(-0.4, 0.2, -0.4); r2.rotation.set(-0.2, -0.3, -1.2); tree.add(r2);

          // พุ่มใบไม้สีม่วงยักษ์ 3 พุ่มกลมโตมโหฬาร
          const fMat = new THREE.MeshLambertMaterial({ color: 0x4a3a5e, flatShading: true });
          const clump1 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.0, 0), fMat); clump1.position.set(-0.3, 4.9, 0.2); clump1.castShadow = true;
          const clump2 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.6, 0), fMat); clump2.position.set(1.5, 4.3, -0.3); clump2.castShadow = true;
          const clump3 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4, 0), fMat); clump3.position.set(-1.7, 3.7, -0.2); clump3.castShadow = true;
          tree.add(clump1, clump2, clump3);

          tree.position.set(tx, ty - 0.1, tz);
          mapGroup.add(tree);
          ROCK_OBSTACLES.push({ x: tx, z: tz, radius: 1.8 });
        } else {
          // ต้นสนป่าเขาดั้งเดิม - ปรับสเกลให้สูงใหญ่สง่างามขึ้น 1.5 เท่า
          const tree = new THREE.Group();
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.42, 3.9, 5), new THREE.MeshLambertMaterial({ color: 0x3a2e2b }));
          trunk.position.y = 1.95;
          tree.add(trunk);

          const foliage = new THREE.Mesh(new THREE.ConeGeometry(1.8, 4.8, 5), new THREE.MeshLambertMaterial({ color: pineColors[Math.floor(Math.random() * 3)], flatShading: true }));
          foliage.position.y = 4.2;
          foliage.castShadow = true;
          tree.add(foliage);

          tree.position.set(tx, ty - 0.1, tz);
          mapGroup.add(tree);
          ROCK_OBSTACLES.push({ x: tx, z: tz, radius: 1.6 });
        }
      }

      for (let z = -84; z <= 84; z += 13) { // ปรับก้าวเป็น 13 เพื่อให้ต้นไม้ขนาบคู่ซ้ายขวาอย่างสมมาตร มีความหนาแน่นกำลังดีและจัดระเบียบสมดุลที่สุด
        if (z < -42 || (z > -18 && z < 15) || z > 30) {
          
          if (z < -50) {
            // จุดเริ่มต้น: กระจายต้นไม้ยักษ์ออกฝั่งซ้ายและขวาอย่างสมมาตรเพื่อให้ทางเดินหลักเปิดกว้างและโอ่อ่า
            // ฝั่งซ้าย
            const lx = -6.5 - Math.random() * 2.0;
            const lyL = getLighthouseTerrainHeight(lx, z);
            if (lyL > 0.5) {
              createLighthouseTreeAt(lx, lyL, z);
            }
            // ฝั่งขวา
            const rx = 6.5 + Math.random() * 2.0;
            const lyR = getLighthouseTerrainHeight(rx, z);
            if (lyR > 0.5) {
              createLighthouseTreeAt(rx, lyR, z);
            }
          } else {
            // ส่วนหน้าผาถัดไป: ปลูกต้นไม้ขนาบซ้ายและขวาพร้อมกันอย่างสมดุล (Symmetrical Balance) เพื่อไม่ให้ฝั่งใดฝั่งหนึ่งหนาแน่นจนเกินไป
            // ฝั่งซ้าย
            const lx = -5.5 - Math.random() * 1.5;
            const lyL = getLighthouseTerrainHeight(lx, z);
            if (lyL > 0.5) {
              createLighthouseTreeAt(lx, lyL, z);
            }
            // ฝั่งขวา
            const rx = 5.5 + Math.random() * 1.5;
            const lyR = getLighthouseTerrainHeight(rx, z);
            if (lyR > 0.5) {
              createLighthouseTreeAt(rx, lyR, z);
            }
          }
        }
      }

      // 6C.3B 3D Stone Pathway Slabs - สร้างแผ่นกระเบื้องหินปูทางเดินคดเคี้ยวให้ดูมีความสมจริง
      for (let sz = -90; sz <= 80; sz += 4.5) {
        if (sz < -42 || (sz > -18 && sz < 15) || sz > 30) {
          const sHeight = getLighthouseTerrainHeight(0, sz);
          if (sHeight > 0) {
            const slabGeo = new THREE.BoxGeometry(1.6, 0.08, 1.2);
            const slabMat = new THREE.MeshLambertMaterial({ color: 0x7a6f87, flatShading: true }); // แผ่นหินสีเทาสะพาน
            
            if (sz < -42) {
              // ทำทางเดินเป็นทางแยกซ้ายและขวาตรงจุดเริ่มต้นของด่านที่ 4 ให้สมบูรณ์แบบ!
              // แผ่นหินฝั่งซ้าย
              const slabL = new THREE.Mesh(slabGeo, slabMat);
              const offsetL = -2.8 + Math.sin(sz * 1.5) * 0.25;
              slabL.position.set(offsetL, sHeight + 0.04, sz);
              slabL.rotation.y = Math.sin(sz) * 0.15;
              slabL.rotation.x = Math.cos(sz) * 0.03;
              slabL.castShadow = true;
              slabL.receiveShadow = true;
              mapGroup.add(slabL);

              // แผ่นหินฝั่งขวา
              const slabR = new THREE.Mesh(slabGeo, slabMat);
              const offsetR = 2.8 + Math.sin(sz * 1.5) * 0.25;
              slabR.position.set(offsetR, sHeight + 0.04, sz);
              slabR.rotation.y = Math.sin(sz) * 0.15;
              slabR.rotation.x = Math.cos(sz) * 0.03;
              slabR.castShadow = true;
              slabR.receiveShadow = true;
              mapGroup.add(slabR);
            } else {
              // ทางเดินเดี่ยวปกติในโซนถัดไป
              const slab = new THREE.Mesh(slabGeo, slabMat);
              const offset = Math.sin(sz * 1.5) * 0.25;
              slab.position.set(offset, sHeight + 0.04, sz);
              slab.rotation.y = Math.sin(sz) * 0.15;
              slab.rotation.x = Math.cos(sz) * 0.03;
              slab.castShadow = true;
              slab.receiveShadow = true;
              mapGroup.add(slab);
            }
          }
        }
      }

      // 6C.3C Scatter several small low-poly ground shrub clumps of the same dark purple color as the tree leaves
      for (let i = 0; i < 22; i++) {
        const bz = -85 + Math.random() * 170;
        // Check if Z is on a playable cliff mound
        if (bz < -42 || (bz > -18 && bz < 15) || bz > 30) {
          const bx = (Math.random() > 0.5 ? 4.5 : -4.5) + Math.sin(bz) * 1.0;
          const by = getLighthouseTerrainHeight(bx, bz);
          if (by > 0.5) {
            const bushGroup = new THREE.Group();
            const fMat = new THREE.MeshLambertMaterial({ color: 0x4a3a5e, flatShading: true }); // exact same purple
            
            const p1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.38, 0), fMat); p1.position.set(0, 0.15, 0); p1.castShadow = true;
            const p2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), fMat); p2.position.set(0.22, 0.1, 0.15); p2.castShadow = true;
            const p3 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), fMat); p3.position.set(-0.2, 0.08, -0.18); p3.castShadow = true;
            
            bushGroup.add(p1, p2, p3);
            bushGroup.position.set(bx, by - 0.05, bz);
            mapGroup.add(bushGroup);
          }
        }
      }

      // 6C.4 POI 1: Stone Arch Bridge Railings (Z: -42 to -18) - สร้างกำแพงหินขอบสะพานให้โค้งลู่ตามแนวสะพานเพื่อไม่ให้มีช่องว่าง
      for (let bz = -42; bz <= -18; bz += 3) {
        const h = getLighthouseTerrainHeight(3.2, bz);
        
        // กำแพงฝั่งซ้าย
        const wallL = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.8, 3.2), new THREE.MeshLambertMaterial({ color: 0x3a3047, flatShading: true }));
        wallL.position.set(-3.2, h + 0.4, bz);
        wallL.castShadow = true;
        wallL.receiveShadow = true;
        mapGroup.add(wallL);

        // กำแพงฝั่งขวา
        const wallR = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.8, 3.2), new THREE.MeshLambertMaterial({ color: 0x3a3047, flatShading: true }));
        wallR.position.set(3.2, h + 0.4, bz);
        wallR.castShadow = true;
        wallR.receiveShadow = true;
        mapGroup.add(wallR);
      }

      ROCK_OBSTACLES.push({ x: -3.2, z: -30, radius: 0.8 });
      ROCK_OBSTACLES.push({ x: 3.2, z: -30, radius: 0.8 });

      // Wooden Plank Bridge (Z: 15 to 30) Handrails - ปรับปรุงราวไม้ให้ต่อเนื่อง ดูสวยงามและไม่ลอย
      const woodMat = new THREE.MeshLambertMaterial({ color: 0x452213, flatShading: true });
      const bzPoints = [15, 19, 23, 27, 30]; // ระบุพิกัด Z อย่างแม่นยำไม่ให้เกิดช่องว่างปลายสะพาน
      for (let i = 0; i < bzPoints.length; i++) {
        const bz = bzPoints[i];
        const t = (bz - 15) / 15;
        const h = 2.4 + t * 2.4;

        // Left post
        const postL = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.2, 0.15), woodMat);
        postL.position.set(-2.8, h + 0.5, bz);
        postL.castShadow = true;
        // Right post
        const postR = postL.clone();
        postR.position.x = 2.8;
        mapGroup.add(postL, postR);

        // ราวแนวนอนเชื่อมต่อแบบต่อเนื่อง (Horizontal Rail Connection)
        if (i < bzPoints.length - 1) {
          const nextBz = bzPoints[i + 1];
          const nextT = (nextBz - 15) / 15;
          const nextH = 2.4 + nextT * 2.4;
          const midH = (h + nextH) / 2;
          const distZ = nextBz - bz;
          const slope = (nextH - h) / distZ;
          const len = Math.hypot(distZ, nextH - h);

          const railL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, len), woodMat);
          railL.position.set(-2.8, midH + 1.0, bz + distZ / 2);
          railL.rotation.x = -Math.atan(slope);
          const railR = railL.clone();
          railR.position.x = 2.8;
          mapGroup.add(railL, railR);
        }

        ROCK_OBSTACLES.push({ x: -2.8, z: bz, radius: 0.65 });
        ROCK_OBSTACLES.push({ x: 2.8, z: bz, radius: 0.65 });
      }

      // 6C.5 POI 2: Majestic Cliff Lighthouse (Z: 42, X: -1.0) - ปรับปรุงโครงประภาคารสมจริงมากขึ้น
      const lx = MAP_CONFIG_LIGHTHOUSE.pois[1].x;
      const lz = MAP_CONFIG_LIGHTHOUSE.pois[1].z;
      const ly = getLighthouseTerrainHeight(lx, lz);

      const lighthouse = new THREE.Group();
      lighthouse.position.set(lx, ly, lz);

      const stoneMat = new THREE.MeshLambertMaterial({ color: 0x7a6f87, flatShading: true });
      const whiteMat = new THREE.MeshLambertMaterial({ color: 0xf1f5f9, flatShading: true }); // ปูนสีขาวประภาคาร
      const darkMat = new THREE.MeshLambertMaterial({ color: 0x1e293b, flatShading: true });  // ฐานระเบียงเหล็กดำ

      // 1. ฐานรากหินหนาด้านล่าง
      const basePlatform = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 1.2, 8), stoneMat);
      basePlatform.position.y = 0.6;
      basePlatform.castShadow = true;
      basePlatform.receiveShadow = true;
      lighthouse.add(basePlatform);

      // 2. ตัวหอคอยเรียวลาดสีขาว (Tapered White Tower)
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.3, 9.5, 8), whiteMat);
      tower.position.y = 5.95; // ซ้อนด้านบนฐาน
      tower.castShadow = true;
      tower.receiveShadow = true;
      lighthouse.add(tower);

      // ประดับหน้าต่างสีดำจิ๋วติดรอบตัวตึกโบราณ
      for (let wIdx = 0; wIdx < 3; wIdx++) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.35, 0.1), darkMat);
        win.position.set(0, 3.5 + wIdx * 2.2, 1.15 - wIdx * 0.1);
        win.rotation.y = 0;
        lighthouse.add(win);
      }

      // 3. ระเบียงชมวิวแผ่นกลมแกรนิตด้านบน
      const balcony = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.25, 8), darkMat);
      balcony.position.y = 10.825;
      lighthouse.add(balcony);

      // ราวกันตกหินรอบระเบียง
      const railMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.45, 8, 1, true), new THREE.MeshLambertMaterial({ color: 0x475569, wireframe: true }));
      railMesh.position.y = 11.15;
      lighthouse.add(railMesh);

      // 4. ห้องตะเกียงปล่อยแสง (Lantern Room) มีเสาและกระจกใส
      const room = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 1.6, 6, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff8e7, transparent: true, opacity: 0.85 }));
      room.position.y = 11.8;
      lighthouse.add(room);

      const dome = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.1, 6), new THREE.MeshLambertMaterial({ color: 0x1c1722, flatShading: true }));
      dome.position.y = 13.15;
      lighthouse.add(dome);

      // ยอดเสาเหล็กแหลมรับอัสนีบาต (Lightning Rod)
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.8, 4), darkMat);
      rod.position.y = 14.1;
      lighthouse.add(rod);

      // สร้างหัวโคมไฟหมุนรอบแกนตึกประภาคาร (Rotating Lantern Head)
      lanternHead = new THREE.Group();
      lanternHead.position.set(0, 11.8, 0);
      lighthouse.add(lanternHead);

      // ลำแสงประภาคารคู่อลังการ (Double-layered Cinematic Light Beam)
      // เลเยอร์ 1: แสงเรืองแสงสีเหลืองอ่อนฟุ้งนอก (Soft Additive Outer Glow)
      const outerBeamMat = new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
      });
      const outerBeam = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 0.12, 55.0, 12, 1, true), outerBeamMat);
      // เอียงลำแสงก้มลง 0.32 เรเดียน ชี้ไปที่กล่องสมบัติที่วางอยู่บนพื้นได้อย่างเป๊ะๆ
      outerBeam.rotateX(Math.PI / 2 + 0.28);
      outerBeam.position.set(0, -7.6, 26.4); // ยื่นลอยก้มลงไปด้านหน้าเฉียงหาพื้นกล่องสมบัติ
      lanternHead.add(outerBeam);

      // ไฟสปอตไลท์ส่องสว่างหมุนรอบ
      const lLight = new THREE.PointLight(0xfef08a, 2.5, 25);
      lLight.position.set(0, 0, 0);
      lanternHead.add(lLight);

      mapGroup.add(lighthouse);
      ROCK_OBSTACLES.push({ x: lx, z: lz, radius: 2.2 });

      // 6C.6 POI 3: Pirate Treasure Chest (Z: 75, X: -0.5) - หันหน้าอ้าบานฝามาหาตัวเรา (Z-) และแต่งลายสมบัติหรูหรา
      const cx = MAP_CONFIG_LIGHTHOUSE.pois[2].x;
      const cz = MAP_CONFIG_LIGHTHOUSE.pois[2].z;
      const cy = getLighthouseTerrainHeight(cx, cz);

      const chestGroup = new THREE.Group();
      chestGroup.position.set(cx, cy, cz);
      chestGroup.rotation.y = Math.PI; // หันหน้ากลับ 180 องศามารับหน้าทางเดินหาตัวผู้เล่นเด่นชัด!

      // หีบสมบัติทรงเฉียงมนหรูหรา
      const chestBase = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.8, 0.9), new THREE.MeshLambertMaterial({ color: 0x5a2e1c, flatShading: true }));
      chestBase.position.y = 0.4;
      chestBase.castShadow = true;
      chestGroup.add(chestBase);

      // ประดับคานเหล็กและลายทองรอบกล่องสมบัติ
      const bandMat = new THREE.MeshLambertMaterial({ color: 0xfacc15, flatShading: true }); // ทองสลัว
      for (let bIdx = 0; bIdx < 3; bIdx++) {
        const band = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.82, 0.92), bandMat);
        band.position.set(-0.6 + bIdx * 0.6, 0.4, 0);
        chestGroup.add(band);
      }

      // ฝากล่องอ้าออกสมจริง 45 องศา
      const chestLid = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.4, 0.94), new THREE.MeshLambertMaterial({ color: 0x4a2312, flatShading: true }));
      chestLid.position.set(0, 0.9, -0.32);
      chestLid.rotation.x = -Math.PI / 4;
      chestLid.castShadow = true;
      chestGroup.add(chestLid);

      // ประดับเส้นลายทองบนฝาหีบเช่นกัน
      for (let bIdx = 0; bIdx < 3; bIdx++) {
        const lBand = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.42, 0.96), bandMat);
        lBand.position.set(-0.6 + bIdx * 0.6, 0.9, -0.32);
        lBand.rotation.x = -Math.PI / 4;
        chestGroup.add(lBand);
      }

      // แม่กุญแจเหล็กทองหนาด้านหน้าหีบ
      const goldenLock = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.08), bandMat);
      goldenLock.position.set(0, 0.52, 0.46);
      chestGroup.add(goldenLock);

      // อัญมณีหลากสีสันส่องประกายข้างใน (ก้อนทอง และเพชรพลอยเขียวแดงเรืองรอง)
      const treasureColors = [0xfacc15, 0x10b981, 0xef4444, 0x3b82f6];
      for (let gIdx = 0; gIdx < 8; gIdx++) {
        const gemGeo = new THREE.DodecahedronGeometry(0.13 + Math.random() * 0.08, 0);
        const gemMat = new THREE.MeshBasicMaterial({ color: treasureColors[gIdx % 4] });
        const gem = new THREE.Mesh(gemGeo, gemMat);
        gem.position.set(-0.5 + Math.random() * 1.0, 0.65, -0.2 + Math.random() * 0.4);
        chestGroup.add(gem);
      }

      const goldLight = new THREE.PointLight(0xfacc15, 2.2, 8);
      goldLight.position.set(0, 0.8, 0);
      chestGroup.add(goldLight);

      mapGroup.add(chestGroup);
      ROCK_OBSTACLES.push({ x: cx, z: cz, radius: 1.3 });

      // Path lanterns
      const l1y = getLighthouseTerrainHeight(-2.2, -55);
      const l1 = new THREE.Group();
      l1.position.set(-2.2, l1y, -55);
      const post1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.8, 4), new THREE.MeshLambertMaterial({ color: 0x3a3047 }));
      post1.position.y = 0.9;
      const bulb1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      bulb1.position.y = 1.8;
      const pl1 = new THREE.PointLight(0xf97316, 2.0, 10);
      pl1.position.y = 1.8;
      l1.add(post1, bulb1, pl1);
      mapGroup.add(l1);

      const l2y = getLighthouseTerrainHeight(2.2, 20);
      const l2 = new THREE.Group();
      l2.position.set(2.2, l2y, 20);
      const post2 = post1.clone();
      const bulb2 = bulb1.clone();
      const pl2 = pl1.clone();
      l2.add(post2, bulb2, pl2);
      mapGroup.add(l2);
    }

    // ============================================================================
    // 7. CHARACTER BUILDER (Player & NPC)
    // ============================================================================
    function createHawaiianTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(0, 0, 128, 128);

      ctx.fillStyle = '#fef08a';
      for (let i = 0; i < 8; i++) {
        const cx = (i * 37 + 12) % 128;
        const cy = (i * 59 + 25) % 128;
        ctx.beginPath();
        for (let j = 0; j < 5; j++) {
          const angle = (j / 5) * Math.PI * 2;
          const rx = cx + Math.cos(angle) * 7;
          const ry = cy + Math.sin(angle) * 7;
          if (j === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 6; i++) {
        const cx = (i * 43 + 31) % 128;
        const cy = (i * 67 + 19) % 128;
        ctx.beginPath();
        ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      return tex;
    }

    function createHumanCharacter({ shirtColor = 0xffffff, pantsColor = 0x3b6998, hasWatch = true, isHawaiian = false, isBoy = false }) {
      const root = new THREE.Group();

      const skinMat = new THREE.MeshLambertMaterial({ color: 0xe0a882, flatShading: true });
      const hairMat = isBoy ? new THREE.MeshLambertMaterial({ color: 0x3e2723, flatShading: true }) : new THREE.MeshLambertMaterial({ color: 0x4e3524, flatShading: true });
      
      let shirtMat;
      if (isHawaiian) {
        shirtMat = new THREE.MeshLambertMaterial({ map: createHawaiianTexture(), flatShading: true });
      } else if (isBoy) {
        shirtMat = new THREE.MeshLambertMaterial({ color: 0x5c728e, flatShading: true }); // slate-blue sweater
      } else {
        shirtMat = new THREE.MeshLambertMaterial({ color: shirtColor, flatShading: true });
      }
      const pantsMat = isBoy ? new THREE.MeshLambertMaterial({ color: 0x212121, flatShading: true }) : new THREE.MeshLambertMaterial({ color: pantsColor, flatShading: true });

      // Head
      const headGroup = new THREE.Group();
      headGroup.position.y = isBoy ? 2.15 : 2.65;
      const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.56, 0.52), skinMat);
      headGroup.add(headMesh);

      // Messy boy hair
      const hairMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(isBoy ? 0.35 : 0.37, 0), hairMat);
      hairMesh.position.set(0, 0.12, -0.03);
      hairMesh.scale.set(1.05, 0.95, 1.1);
      headGroup.add(hairMesh);
      root.add(headGroup);

      // Torso (Shorter for the boy)
      const torsoH = isBoy ? 0.85 : 1.18;
      const torsoGeo = new THREE.CylinderGeometry(isBoy ? 0.35 : 0.46, isBoy ? 0.28 : 0.38, torsoH, 6);
      const torsoMesh = new THREE.Mesh(torsoGeo, shirtMat);
      torsoMesh.position.y = isBoy ? 1.35 : 1.75;
      torsoMesh.castShadow = true;
      root.add(torsoMesh);

      // Arms (Shorter for the boy)
      const leftArm = new THREE.Group();
      leftArm.position.set(isBoy ? -0.42 : -0.52, isBoy ? 1.72 : 2.22, 0);
      const sleeveL = new THREE.Mesh(new THREE.CylinderGeometry(isBoy ? 0.13 : 0.16, isBoy ? 0.11 : 0.15, isBoy ? 0.3 : 0.42, 5), shirtMat);
      sleeveL.position.y = isBoy ? -0.12 : -0.18;
      leftArm.add(sleeveL);
      const lowerArmL = new THREE.Mesh(new THREE.CylinderGeometry(isBoy ? 0.1 : 0.08, isBoy ? 0.08 : 0.11, isBoy ? 0.48 : 0.65, 5), skinMat);
      lowerArmL.position.y = isBoy ? -0.45 : -0.65;
      leftArm.add(lowerArmL);

      if (hasWatch && !isBoy) {
        const watch = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.09, 0.26), new THREE.MeshLambertMaterial({ color: 0xb0b8c4, flatShading: true }));
        watch.position.y = -0.88;
        leftArm.add(watch);
      }
      root.add(leftArm);

      const rightArm = new THREE.Group();
      rightArm.position.set(isBoy ? 0.42 : 0.52, isBoy ? 1.72 : 2.22, 0);
      const sleeveR = sleeveL.clone();
      const lowerArmR = lowerArmL.clone();
      rightArm.add(sleeveR, lowerArmR);
      root.add(rightArm);

      // Legs (Shorter for the boy)
      const leftLeg = new THREE.Group();
      leftLeg.position.set(isBoy ? -0.16 : -0.2, isBoy ? 0.95 : 1.15, 0);
      const legMeshL = new THREE.Mesh(new THREE.CylinderGeometry(isBoy ? 0.14 : 0.18, isBoy ? 0.11 : 0.14, isBoy ? 0.88 : 1.15, 6), pantsMat);
      legMeshL.position.y = isBoy ? -0.42 : -0.55;
      legMeshL.castShadow = true;
      leftLeg.add(legMeshL);
      root.add(leftLeg);

      const rightLeg = new THREE.Group();
      rightLeg.position.set(isBoy ? 0.16 : 0.2, isBoy ? 0.95 : 1.15, 0);
      const legMeshR = legMeshL.clone();
      rightLeg.add(legMeshR);
      root.add(rightLeg);

      if (isBoy) {
        root.scale.setScalar(0.65); // ย่อขนาดโมเดลเด็กน้อยให้ตัวเล็กน่ารักเป็นพิเศษ
      }

      return { root, leftArm, rightArm, leftLeg, rightLeg };
    }
  // ==========================================================================
  // PUBLIC API (added for the game integration)
  // ==========================================================================
  const MAP_ORDER = ['beach', 'forest', 'ruins', 'lighthouse']; // Chapter 1..4 = Map1..Map4
  const CONFIGS = { beach: MAP_CONFIG_BEACH, forest: MAP_CONFIG_FOREST, ruins: MAP_CONFIG_RUINS, lighthouse: MAP_CONFIG_LIGHTHOUSE };
  const SKY = { beach: 0x8ec5fc, forest: 0x150f1d, ruins: 0x111622, lighthouse: 0x1e122b };
  const Z_MIN = -88, Z_MAX = 86;
  let npc = null;

  function heightAt(id, x, z) {
    return id === 'beach' ? getTerrainHeight(x, z)
         : id === 'forest' ? getForestTerrainHeight(x, z)
         : id === 'ruins' ? getRuinsTerrainHeight(x, z)
         : getLighthouseTerrainHeight(x, z);
  }
  function boundsAt(id, z) {
    if (id === 'beach') return { minX: getLeftShorelineX(z) + 0.8, maxX: getShorelineX(z) - 0.5 };
    if (id === 'lighthouse') { const b = getLighthouseBounds(z); return { minX: b.minX, maxX: b.maxX }; }
    return { minX: getForestLeftShoreX(z) + 0.8, maxX: getForestRightShoreX(z) - 0.5 };
  }
  function disposeGroup(g) {
    g.traverse((o) => {
      if (o.geometry && o.geometry.dispose) o.geometry.dispose();
      const m = o.material;
      if (m) (Array.isArray(m) ? m : [m]).forEach((mm) => { if (mm.map && mm.map.dispose) mm.map.dispose(); if (mm.dispose) mm.dispose(); });
    });
  }

  function init(sceneRef) {
    scene = sceneRef;
    mapGroup = new THREE.Group();
    scene.add(mapGroup);
  }

  function load(id) {
    if (!CONFIGS[id]) id = 'beach';
    activeMapId = id;
    MAP_CONFIG = CONFIGS[id];
    ROCK_OBSTACLES = [];
    waterMesh = null; foamMesh = null; lanternHead = null; npc = null;
    while (mapGroup.children.length) {
      const c = mapGroup.children[0];
      mapGroup.remove(c);
      disposeGroup(c);
    }
    scene.background.setHex(SKY[id]);
    scene.fog.color.setHex(SKY[id]);

    if (id === 'beach') buildBeachMap();
    else if (id === 'forest') buildForestMap();
    else if (id === 'ruins') buildRuinsMap();
    else buildLighthouseMap();

    // NPC models that belong to each map (same rules as the original Map4 loadMap)
    const cfg = MAP_CONFIG;
    if (id === 'beach') {
      npc = createHumanCharacter({ shirtColor: 0xeae6df, pantsColor: 0x334155, hasWatch: false, isHawaiian: true });
      const p = cfg.pois[2];
      npc.root.position.set(p.x, getTerrainHeight(p.x, p.z), p.z);
      npc.root.rotation.y = Math.PI;
    } else if (id === 'ruins') {
      npc = createHumanCharacter({ shirtColor: 0x5c728e, pantsColor: 0x212121, hasWatch: false, isBoy: true });
      const p = cfg.pois[2];
      npc.root.position.set(p.x, getRuinsTerrainHeight(p.x, p.z), p.z);
      npc.root.rotation.y = Math.PI;
    } else if (id === 'lighthouse') {
      npc = createHumanCharacter({ shirtColor: 0xeae6df, pantsColor: 0x334155, hasWatch: false, isHawaiian: true });
      const p = cfg.pois[1];
      npc.root.position.set(p.x + 2.0, getLighthouseTerrainHeight(p.x + 2.0, p.z), p.z);
      npc.root.rotation.y = Math.PI;
    }
    if (npc) mapGroup.add(npc.root);

    return {
      id,
      config: cfg,
      start: { x: cfg.playerStart.x, z: cfg.playerStart.z },
      pois: cfg.pois,
      obstacles: ROCK_OBSTACLES,
      zMin: Z_MIN, zMax: Z_MAX,
      heightAt: (x, z) => heightAt(id, x, z),
      boundsAt: (z) => boundsAt(id, z)
    };
  }

  function update(t) {
    if (waterMesh) waterMesh.position.x = Math.sin(t * 1.8) * 0.55;
    if (foamMesh) {
      const k = 1.0 + Math.sin(t * 1.8) * 0.032;
      foamMesh.scale.set(k, 0.12, k);
    }
    if (activeMapId === 'lighthouse' && lanternHead) lanternHead.rotation.y = 0.015 + Math.sin(t * 1.2) * 0.035;
    if (npc && npc.leftArm) { // gentle idle sway so NPCs don't look frozen
      npc.leftArm.rotation.x = Math.sin(t * 1.4) * 0.06;
      npc.rightArm.rotation.x = -Math.sin(t * 1.4) * 0.06;
    }
  }

  return { init, load, update, order: MAP_ORDER, configs: CONFIGS };
}
