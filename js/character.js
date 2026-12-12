/* Forgotten Island — character.js
 * Character model taken unchanged from character.html (ReferenceCharacterRig3D: female + male, Stylized faceted, skinned rig).
 */
// ============================================================================
// REFERENCE CHARACTER RIG 3D — FRESH BUILD (Three.js r128)
// Proportions & Art Style matched closely to female.jpeg & male.jpeg:
// - ~6-head stylized character proportions, ground contact at y = 0.000
// - 17-bone THREE.Skeleton + GPU SkinnedMesh (`skinning: true` on all skinned mats)
// - Smooth-shaded sculpted 3D head + 1024x1024 Reference-matched Face Painter
// - Stylized Faceted (flatShading: true) hair, clothes, and limbs
// - Walk Cycle, Jog/Run, Idle, Reference A-Pose + 6 Expressions + 6 Hand Poses
// ============================================================================

class ReferenceCharacterRig3D {
  constructor(gender = 'female') {
    this.gender = gender; // 'female' | 'male'
    this.root = new THREE.Group();
    this.bones = [];
    this.boneMap = {};
    this.fingerJoints = { L: {}, R: {} };
    this.skinnedMaterials = {};
    this.staticMaterials = {};
    this.skinnedMeshes = [];
    this.skeleton = null;
    this.skeletonHelper = null;

    this.animMode = 'walk';
    this.walkSpeed = 1.0;
    this.strideScale = 1.0;
    this.armSwingScale = 1.0;
    this.clockTime = 0;
    this.currentExpression = 'neutral';
    this.currentHandPose = 'relaxed';

    this.blinkTimer = 2.8;
    this.blinkPhase = 0;
    this.lastBlinkVal = 0;

    // 1024x1024 Face Canvas
    this.faceCanvas = document.createElement('canvas');
    this.faceCanvas.width = 1024;
    this.faceCanvas.height = 1024;
    this.faceCtx = this.faceCanvas.getContext('2d');
    this.faceTexture = new THREE.CanvasTexture(this.faceCanvas);
    this.faceTexture.encoding = THREE.sRGBEncoding;
    this.faceTexture.anisotropy = 4;

    this.initMaterials();
    this.buildSkeleton();
    this.buildSkinnedBody();
    this.buildHeadAssembly();
    this.buildHands();
    this.buildSneakers();

    this.paintFace('neutral', 0);
    this.setHandPose('relaxed');
  }

  initMaterials() {
    const isF = this.gender === 'female';
    const skinHex = isF ? 0xecbc9c : 0xe3af8d;

    // --- A. SKINNED MATERIALS (skinning: true, flatShading: true for Stylized Faceted Ref Look) ---
    this.skinnedMaterials.skin = new THREE.MeshStandardMaterial({
      color: skinHex, roughness: 0.64, metalness: 0.0, flatShading: true, skinning: true
    });
    this.skinnedMaterials.blackTop = new THREE.MeshStandardMaterial({
      color: 0x22252b, roughness: 0.78, metalness: 0.04, flatShading: true, skinning: true
    });
    this.skinnedMaterials.blackPants = new THREE.MeshStandardMaterial({
      color: 0x1d2026, roughness: 0.76, metalness: 0.05, flatShading: true, skinning: true
    });
    this.skinnedMaterials.whiteTee = new THREE.MeshStandardMaterial({
      color: 0xf3f5f8, roughness: 0.84, metalness: 0.01, flatShading: true, skinning: true
    });
    this.skinnedMaterials.blueJeans = new THREE.MeshStandardMaterial({
      color: 0x355e8c, roughness: 0.80, metalness: 0.03, flatShading: true, skinning: true
    });
    this.skinnedMaterials.jeansCuff = new THREE.MeshStandardMaterial({
      color: 0x7fa0c4, roughness: 0.84, metalness: 0.02, flatShading: true, skinning: true
    });

    // --- B. STATIC MATERIALS (skinning: false, attached directly to bones) ---
    // ใบหน้าใช้ flatShading: true (เหลี่ยมนิดๆ เข้ากับทั้งตัวตามภาพ Ref)
    this.staticMaterials.face = new THREE.MeshStandardMaterial({
      map: this.faceTexture, roughness: 0.64, metalness: 0.0, flatShading: true, skinning: false
    });
    this.staticMaterials.skin = new THREE.MeshStandardMaterial({
      color: skinHex, roughness: 0.64, metalness: 0.0, flatShading: true, skinning: false
    });
    // สีผมน้ำตาลช็อกโกแลตเข้มตรงตามภาพ Reference (ไม่ซีดจาง)
    this.staticMaterials.hairMain = new THREE.MeshStandardMaterial({
      color: isF ? 0x422619 : 0x3b2216, roughness: 0.66, metalness: 0.04, flatShading: true, skinning: false
    });
    this.staticMaterials.hairDeep = new THREE.MeshStandardMaterial({
      color: isF ? 0x341d12 : 0x2e1910, roughness: 0.72, metalness: 0.03, flatShading: true, skinning: false
    });
    this.staticMaterials.hairWarm = new THREE.MeshStandardMaterial({
      color: isF ? 0x4f2f20 : 0x472a1c, roughness: 0.62, metalness: 0.05, flatShading: true, skinning: false
    });
    this.staticMaterials.seamDetail = new THREE.MeshStandardMaterial({
      color: isF ? 0x121418 : 0x244263, roughness: 0.84, flatShading: true, skinning: false
    });
    this.staticMaterials.shoeWhite = new THREE.MeshStandardMaterial({
      color: 0xf5f7fa, roughness: 0.48, metalness: 0.03, flatShading: true, skinning: false
    });
    this.staticMaterials.shoeSole = new THREE.MeshStandardMaterial({
      color: 0xe3e7ee, roughness: 0.60, metalness: 0.02, flatShading: true, skinning: false
    });
    this.staticMaterials.glassesMetal = new THREE.MeshStandardMaterial({
      color: 0x8e96a3, roughness: 0.22, metalness: 0.88, flatShading: false, skinning: false
    });
    this.staticMaterials.glassesLens = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe, transparent: true, opacity: 0.12, roughness: 0.06, metalness: 0.12, side: THREE.DoubleSide, skinning: false
    });
    this.staticMaterials.watchBand = new THREE.MeshStandardMaterial({
      color: 0xe3e7ed, roughness: 0.46, metalness: 0.08, flatShading: true, skinning: false
    });
    this.staticMaterials.watchBezel = new THREE.MeshStandardMaterial({
      color: 0xf8fafc, roughness: 0.26, metalness: 0.55, flatShading: true, skinning: false
    });
  }

  // ==========================================================================
  // 1. 17-BONE HUMANOID SKELETON (Exact Ground Contact y = 0.000)
  // ==========================================================================
  buildSkeleton() {
    const isF = this.gender === 'female';
    const addBone = (name, parent, x, y, z) => {
      const b = new THREE.Bone();
      b.name = name;
      b.position.set(x, y, z);
      if (parent) parent.add(b);
      else this.root.add(b);
      this.boneMap[name] = b;
      this.bones.push(b);
      return b;
    };

    // Total height ~1.66m (Female) / ~1.72m (Male) -> ~5.9-6.1 heads proportion
    const hips      = addBone('hips',      null,      0, 0.94, 0);
    const spine     = addBone('spine',     hips,      0, 0.08, 0);        // 1.02
    const chest     = addBone('chest',     spine,     0, 0.09, 0);        // 1.11
    const neck      = addBone('neck',      chest,     0, isF ? 0.245 : 0.270, 0); // 1.355 / 1.380
    const head      = addBone('head',      neck,      0, 0.068, 0);       // 1.423 / 1.448

    const shX = isF ? 0.168 : 0.198;
    const shY = isF ? 0.205 : 0.228;
    const shoulderL = addBone('shoulderL', chest,     shX,  shY, 0);
    const elbowL    = addBone('elbowL',    shoulderL, 0,   -0.215, 0);
    const wristL    = addBone('wristL',    elbowL,    0,   -0.205, 0);

    const shoulderR = addBone('shoulderR', chest,    -shX,  shY, 0);
    const elbowR    = addBone('elbowR',    shoulderR, 0,   -0.215, 0);
    const wristR    = addBone('wristR',    elbowR,    0,   -0.205, 0);

    const hipX = isF ? 0.080 : 0.083;
    const thighL    = addBone('thighL',    hips,      hipX, -0.08, 0);    // 0.86
    const kneeL     = addBone('kneeL',     thighL,    0,    -0.40, 0);    // 0.46
    const ankleL    = addBone('ankleL',    kneeL,     0,    -0.39, 0);    // 0.07 (sole bottom = 0.00)

    const thighR    = addBone('thighR',    hips,     -hipX, -0.08, 0);
    const kneeR     = addBone('kneeR',     thighR,    0,    -0.40, 0);
    const ankleR    = addBone('ankleR',    kneeR,     0,    -0.39, 0);

    this.root.updateMatrixWorld(true);
    this.skeleton = new THREE.Skeleton(this.bones);

    this.skeletonHelper = new THREE.SkeletonHelper(hips);
    this.skeletonHelper.visible = false;
    this.root.add(this.skeletonHelper);
  }

  boneIndex(name) {
    return this.bones.indexOf(this.boneMap[name]);
  }

  createLoftedSkinnedMesh(rings, radialSegs, mat, weightFn, capBottom = false, capTop = false) {
    const positions = [];
    const uvs = [];
    const indices = [];
    const skinIndices = [];
    const skinWeights = [];

    const pushWeights = (x, y, z, rIdx) => {
      const wList = weightFn(x, y, z, rIdx);
      let sum = 0;
      const idx4 = [0, 0, 0, 0];
      const w4 = [0, 0, 0, 0];
      for (let k = 0; k < Math.min(4, wList.length); k++) {
        idx4[k] = wList[k][0];
        w4[k] = Math.max(0, wList[k][1]);
        sum += w4[k];
      }
      if (sum <= 1e-6) { w4[0] = 1; sum = 1; }
      for (let k = 0; k < 4; k++) w4[k] /= sum;
      skinIndices.push(...idx4);
      skinWeights.push(...w4);
    };

    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      const vCoord = r / (rings.length - 1);
      for (let s = 0; s <= radialSegs; s++) {
        const uCoord = s / radialSegs;
        const ang = uCoord * Math.PI * 2;
        const cx = Math.sin(ang);
        const cz = Math.cos(ang);

        let x = (ring.xOff || 0) + cx * ring.rx;
        let z = (ring.zOff || 0) + cz * ring.rz;
        let y = ring.y;

        if (ring.deform) {
          const d = ring.deform(x, y, z, ang, cx, cz);
          x = d[0]; y = d[1]; z = d[2];
        }

        positions.push(x, y, z);
        uvs.push(uCoord, vCoord);
        pushWeights(x, y, z, r);
      }
    }

    const stride = radialSegs + 1;
    for (let r = 0; r < rings.length - 1; r++) {
      for (let s = 0; s < radialSegs; s++) {
        const a = r * stride + s;
        const b = a + 1;
        const c = (r + 1) * stride + s;
        const d = c + 1;
        indices.push(a, b, c);
        indices.push(b, d, c);
      }
    }

    if (capBottom) {
      const r0 = rings[0];
      const centerIdx = positions.length / 3;
      const cx = r0.xOff || 0, cy = r0.y, cz = r0.zOff || 0;
      positions.push(cx, cy, cz);
      uvs.push(0.5, 0);
      pushWeights(cx, cy, cz, 0);
      for (let s = 0; s < radialSegs; s++) indices.push(centerIdx, s + 1, s);
    }

    if (capTop) {
      const rLast = rings[rings.length - 1];
      const baseOff = (rings.length - 1) * stride;
      const centerIdx = positions.length / 3;
      const cx = rLast.xOff || 0, cy = rLast.y, cz = rLast.zOff || 0;
      positions.push(cx, cy, cz);
      uvs.push(0.5, 1);
      pushWeights(cx, cy, cz, rings.length - 1);
      for (let s = 0; s < radialSegs; s++) indices.push(centerIdx, baseOff + s, baseOff + s + 1);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
    geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));
    geo.computeVertexNormals();

    const mesh = new THREE.SkinnedMesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    this.root.add(mesh);
    mesh.bind(this.skeleton, new THREE.Matrix4());
    this.skinnedMeshes.push(mesh);
    return mesh;
  }

  // ==========================================================================
  // 2. REFERENCE-MATCHED SKINNED BODY & CLOTHING
  // ==========================================================================
  buildSkinnedBody() {
    const isF = this.gender === 'female';
    const bHips  = this.boneIndex('hips');
    const bSpine = this.boneIndex('spine');
    const bChest = this.boneIndex('chest');
    const bNeck  = this.boneIndex('neck');
    const bHead  = this.boneIndex('head');

    const torsoWeight = (x, y) => {
      if (y < 0.98) return [[bHips, 1]];
      if (y < 1.10) {
        const t = (y - 0.98) / 0.12;
        return [[bHips, 1 - t], [bSpine, t]];
      }
      if (y < 1.21) {
        const t = (y - 1.10) / 0.11;
        return [[bSpine, 1 - t], [bChest, t]];
      }
      const nBase = isF ? 1.34 : 1.37;
      const nTop = isF ? 1.43 : 1.46;
      if (y < nBase) return [[bChest, 1]];
      if (y < nTop) {
        const t = Math.min(1, (y - nBase) / (nTop - nBase));
        return [[bChest, 1 - t * 0.85], [bNeck, t * 0.85]];
      }
      return [[bNeck, 0.55], [bHead, 0.45]];
    };

    // 2A. คอและช่วงไหปลาร้า
    const nY = isF ? 1.325 : 1.355;
    this.createLoftedSkinnedMesh([
      { y: nY,        rx: isF ? 0.084 : 0.094, rz: isF ? 0.066 : 0.074 },
      { y: nY + 0.04, rx: isF ? 0.054 : 0.062, rz: isF ? 0.052 : 0.058 },
      { y: nY + 0.09, rx: isF ? 0.045 : 0.052, rz: isF ? 0.045 : 0.052 },
      { y: nY + 0.13, rx: isF ? 0.047 : 0.054, rz: isF ? 0.047 : 0.054 }
    ], 10, this.skinnedMaterials.skin, torsoWeight, false, true);

    // 2B. เสื้อ (Female Black Crop Top + Midriff | Male White Crew-Neck T-Shirt)
    if (isF) {
      // ช่วงเอวโชว์ผิว (Midriff)
      this.createLoftedSkinnedMesh([
        { y: 1.00, rx: 0.118, rz: 0.086 },
        { y: 1.05, rx: 0.113, rz: 0.082 },
        { y: 1.11, rx: 0.114, rz: 0.083 },
        { y: 1.14, rx: 0.117, rz: 0.085 }
      ], 12, this.skinnedMaterials.skin, torsoWeight);

      const bust = (amt) => (x, y, z, ang, cx, cz) => {
        let nz = z;
        if (cz > 0) nz += amt * Math.pow(cz, 1.3) * (1 - 0.15 * Math.exp(-Math.pow(cx / 0.26, 2)));
        return [x, y, nz];
      };
      this.createLoftedSkinnedMesh([
        { y: 1.125, rx: 0.119, rz: 0.086 },
        { y: 1.170, rx: 0.126, rz: 0.090, deform: bust(0.018) },
        { y: 1.225, rx: 0.142, rz: 0.094, deform: bust(0.036) },
        { y: 1.285, rx: 0.158, rz: 0.094, deform: bust(0.022) },
        { y: 1.335, rx: 0.160, rz: 0.086, deform: bust(0.008) },
        { y: 1.362, rx: 0.104, rz: 0.070 },
        { y: 1.368, rx: 0.068, rz: 0.058 }
      ], 12, this.skinnedMaterials.blackTop, torsoWeight, true, false);
    } else {
      // เสื้อยืดสีขาวทรงตรงหลวมกำลังดีตามภาพ male.jpeg
      this.createLoftedSkinnedMesh([
        { y: 0.965, rx: 0.162, rz: 0.118 },
        { y: 1.035, rx: 0.158, rz: 0.115 },
        { y: 1.120, rx: 0.158, rz: 0.114 },
        { y: 1.210, rx: 0.170, rz: 0.117 },
        { y: 1.295, rx: 0.184, rz: 0.114 },
        { y: 1.358, rx: 0.186, rz: 0.102 },
        { y: 1.392, rx: 0.116, rz: 0.080 },
        { y: 1.398, rx: 0.074, rz: 0.066 }
      ], 12, this.skinnedMaterials.whiteTee, torsoWeight, true, false);
    }

    // 2C. สะโพกและขอบกางเกง
    const pantsMat = isF ? this.skinnedMaterials.blackPants : this.skinnedMaterials.blueJeans;
    const butt = (amt) => (x, y, z, ang, cx, cz) => {
      let nz = z;
      if (cz < 0) nz -= amt * Math.pow(-cz, 1.3);
      return [x, y, nz];
    };
    const pelvisRings = isF ? [
      { y: 0.790, rx: 0.154, rz: 0.108, deform: butt(0.018) },
      { y: 0.855, rx: 0.158, rz: 0.112, deform: butt(0.024) },
      { y: 0.925, rx: 0.150, rz: 0.106, deform: butt(0.014) },
      { y: 0.978, rx: 0.132, rz: 0.095 },
      { y: 1.030, rx: 0.122, rz: 0.089 }
    ] : [
      { y: 0.790, rx: 0.155, rz: 0.109, deform: butt(0.010) },
      { y: 0.858, rx: 0.156, rz: 0.111, deform: butt(0.012) },
      { y: 0.930, rx: 0.152, rz: 0.109 },
      { y: 0.990, rx: 0.148, rz: 0.106 }
    ];
    this.createLoftedSkinnedMesh(pelvisRings, 12, pantsMat, () => [[bHips, 1]], true, true);

    // รายละเอียดขอบกางเกง (หูเข็มขัด สาบซิป กระเป๋าหลัง)
    const hipsBone = this.boneMap.hips;
    if (isF) {
      [-0.46, 0.46, -1.65, 1.65, Math.PI - 0.42, Math.PI + 0.42].forEach(ang => {
        const loop = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.050, 0.010), this.staticMaterials.seamDetail);
        loop.position.set(Math.sin(ang) * 0.125, 0.062, Math.cos(ang) * 0.092);
        loop.rotation.y = ang;
        hipsBone.add(loop);
      });
    }
    const fly = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.118, 0.008), this.staticMaterials.seamDetail);
    fly.position.set(0, -0.020, isF ? 0.106 : 0.109);
    hipsBone.add(fly);

    [-0.056, 0.056].forEach(xOff => {
      const pocket = new THREE.Mesh(
        isF ? new THREE.BoxGeometry(0.052, 0.009, 0.008) : new THREE.BoxGeometry(0.064, 0.068, 0.010),
        this.staticMaterials.seamDetail
      );
      pocket.position.set(xOff, isF ? -0.010 : -0.040, isF ? -0.118 : -0.114);
      pocket.rotation.y = xOff > 0 ? -0.18 : 0.18;
      hipsBone.add(pocket);
    });

    // 2D. แขนซ้าย-ขวา (Skinned Sleeves + Arms)
    ['L', 'R'].forEach(side => {
      const s = side === 'L' ? 1 : -1;
      const bSh = this.boneIndex('shoulder' + side);
      const bEl = this.boneIndex('elbow' + side);
      const bWr = this.boneIndex('wrist' + side);

      const shPos = new THREE.Vector3();
      const elPos = new THREE.Vector3();
      const wrPos = new THREE.Vector3();
      this.boneMap['shoulder' + side].getWorldPosition(shPos);
      this.boneMap['elbow' + side].getWorldPosition(elPos);
      this.boneMap['wrist' + side].getWorldPosition(wrPos);

      const armWeight = (x, y) => {
        if (y > shPos.y - 0.02) {
          const t = Math.min(1, (y - (shPos.y - 0.02)) / 0.06);
          return [[bSh, 1 - t * 0.45], [bChest, t * 0.45]];
        }
        if (y > elPos.y + 0.04) return [[bSh, 1]];
        if (y > elPos.y - 0.04) {
          const t = (elPos.y + 0.04 - y) / 0.08;
          return [[bSh, 1 - t], [bEl, t]];
        }
        if (y > wrPos.y + 0.02) return [[bEl, 1]];
        return [[bEl, 0.5], [bWr, 0.5]];
      };

      const sleeveMat = isF ? this.skinnedMaterials.blackTop : this.skinnedMaterials.whiteTee;
      const slLen = isF ? 0.112 : 0.142;
      const slR = isF ? 0.048 : 0.059;
      this.createLoftedSkinnedMesh([
        { y: shPos.y - slLen,         rx: slR * 0.96, rz: slR * 0.96, xOff: shPos.x + s * 0.006 },
        { y: shPos.y - slLen * 0.50,  rx: slR * 0.99, rz: slR * 0.99, xOff: shPos.x + s * 0.002 },
        { y: shPos.y + 0.005,         rx: slR * 1.04, rz: slR * 1.00, xOff: shPos.x - s * 0.008 },
        { y: shPos.y + 0.036,         rx: slR * 0.85, rz: slR * 0.80, xOff: shPos.x - s * 0.026 }
      ], 10, sleeveMat, armWeight, true, true);

      const rUp = isF ? 0.036 : 0.044;
      const rEl = isF ? 0.031 : 0.037;
      const rWr = isF ? 0.023 : 0.027;
      this.createLoftedSkinnedMesh([
        { y: wrPos.y - 0.005,        rx: rWr,        rz: rWr * 0.88, xOff: wrPos.x },
        { y: wrPos.y + 0.072,        rx: rWr * 1.15, rz: rWr * 1.08, xOff: wrPos.x },
        { y: elPos.y - 0.035,        rx: rEl * 1.02, rz: rEl * 0.98, xOff: elPos.x },
        { y: elPos.y,                rx: rEl,        rz: rEl * 0.96, xOff: elPos.x },
        { y: elPos.y + 0.042,        rx: rEl * 1.04, rz: rEl * 1.02, xOff: elPos.x },
        { y: shPos.y - slLen + 0.03, rx: rUp,        rz: rUp,        xOff: shPos.x }
      ], 10, this.skinnedMaterials.skin, armWeight, true, true);
    });

    // 2E. ขาซ้าย-ขวา (Female Black Flare Pants | Male Blue Jeans + Rolled Light-Blue Cuffs)
    ['L', 'R'].forEach(side => {
      const bTh = this.boneIndex('thigh' + side);
      const bKn = this.boneIndex('knee' + side);
      const bAn = this.boneIndex('ankle' + side);

      const thPos = new THREE.Vector3();
      const knPos = new THREE.Vector3();
      const anPos = new THREE.Vector3();
      this.boneMap['thigh' + side].getWorldPosition(thPos);
      this.boneMap['knee' + side].getWorldPosition(knPos);
      this.boneMap['ankle' + side].getWorldPosition(anPos);

      const legWeight = (x, y) => {
        if (y > thPos.y - 0.02) {
          const t = Math.min(1, (y - (thPos.y - 0.02)) / 0.08);
          return [[bTh, 1 - t * 0.65], [bHips, t * 0.65]];
        }
        if (y > knPos.y + 0.055) return [[bTh, 1]];
        if (y > knPos.y - 0.055) {
          const t = (knPos.y + 0.055 - y) / 0.11;
          return [[bTh, 1 - t], [bKn, t]];
        }
        if (y > anPos.y + 0.02) return [[bKn, 1]];
        return [[bKn, 0.85], [bAn, 0.15]];
      };

      const legRings = isF ? [
        { y: anPos.y + 0.010, rx: 0.088, rz: 0.094, xOff: anPos.x },
        { y: anPos.y + 0.125, rx: 0.075, rz: 0.080, xOff: anPos.x },
        { y: knPos.y - 0.050, rx: 0.064, rz: 0.069, xOff: knPos.x },
        { y: knPos.y,         rx: 0.065, rz: 0.069, xOff: knPos.x },
        { y: knPos.y + 0.060, rx: 0.069, rz: 0.073, xOff: knPos.x },
        { y: thPos.y - 0.140, rx: 0.075, rz: 0.079, xOff: thPos.x },
        { y: thPos.y + 0.025, rx: 0.082, rz: 0.086, xOff: thPos.x }
      ] : [
        { y: anPos.y + 0.045, rx: 0.056, rz: 0.060, xOff: anPos.x },
        { y: anPos.y + 0.155, rx: 0.060, rz: 0.064, xOff: anPos.x },
        { y: knPos.y - 0.050, rx: 0.064, rz: 0.068, xOff: knPos.x },
        { y: knPos.y,         rx: 0.065, rz: 0.069, xOff: knPos.x },
        { y: knPos.y + 0.060, rx: 0.069, rz: 0.073, xOff: knPos.x },
        { y: thPos.y - 0.140, rx: 0.075, rz: 0.079, xOff: thPos.x },
        { y: thPos.y + 0.025, rx: 0.082, rz: 0.085, xOff: thPos.x }
      ];
      this.createLoftedSkinnedMesh(legRings, 10, pantsMat, legWeight, true, false);

      if (!isF) {
        this.createLoftedSkinnedMesh([
          { y: anPos.y + 0.005, rx: 0.062, rz: 0.066, xOff: anPos.x },
          { y: anPos.y + 0.027, rx: 0.063, rz: 0.067, xOff: anPos.x },
          { y: anPos.y + 0.050, rx: 0.062, rz: 0.066, xOff: anPos.x }
        ], 10, this.skinnedMaterials.jeansCuff, () => [[bKn, 0.92], [bAn, 0.08]], true, true);
      }
    });
  }

  // ==========================================================================
  // 3. SCULPTED FACETED 3D HEAD (เข้ากับทั้งตัว) + CUTE BIG-EYED FACE PAINTER
  // ==========================================================================
  buildHeadAssembly() {
    const headBone = this.boneMap.head;
    const isF = this.gender === 'female';

    // ใช้ความละเอียด 18x14 เพื่อให้ใบหน้ามีความเหลี่ยมนิดๆ สวยสะอาดเข้ากับทั้งตัวเหมือนภาพ Ref
    const headRadius = isF ? 0.138 : 0.140;
    const headGeo = new THREE.SphereGeometry(headRadius, 18, 14);
    const pos = headGeo.attributes.position;
    const uv = headGeo.attributes.uv;
    const centerY = 0.128;

    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      y *= isF ? 1.11 : 1.15;
      x *= isF ? 0.96 : 0.95;
      z *= 0.96;

      // โครงกรามและคางเรียวละมุน (หญิงคางน่ารัก ชายกรามชัดขึ้น)
      if (y < 0) {
        const jt = Math.min(1, Math.abs(y) / 0.158);
        const jawTaper = isF ? 0.34 : 0.24;
        x *= (1 - jawTaper * Math.pow(jt, 1.32));
        if (z > 0) z *= (1 - 0.08 * jt);
        if (jt > 0.68 && z > 0) z += (jt - 0.68) * (isF ? 0.014 : 0.020);
      }

      // โหนกแก้มอิ่มน่ารัก
      if (z > 0.04 && y > -0.068 && y < 0.015) {
        const cw = Math.max(0, 1 - Math.abs(Math.abs(x) - 0.058) / 0.050) *
                   Math.max(0, 1 - Math.abs(y + 0.022) / 0.048);
        z += cw * (isF ? 0.013 : 0.008);
      }

      // เบ้าตาเรียบรับดวงตาโต
      if (z > 0.06 && y > -0.012 && y < 0.046) {
        const sw = Math.max(0, 1 - Math.abs(Math.abs(x) - 0.047) / 0.040) *
                   Math.max(0, 1 - Math.abs(y - 0.010) / 0.030);
        z -= sw * 0.005;
      }

      // สันจมูกและปลายจมูก 3D ชัดเจน
      if (z > 0.075 && Math.abs(x) < 0.028 && y > -0.048 && y < 0.024) {
        const nx = Math.cos((Math.abs(x) / 0.028) * Math.PI * 0.5);
        const bridge = Math.max(0, 1 - Math.abs(y + 0.012) / 0.035);
        const tip = Math.max(0, 1 - Math.hypot(x / 0.018, (y + 0.024) / 0.016));
        z += nx * bridge * (isF ? 0.012 : 0.016) + tip * (isF ? 0.018 : 0.020);
      }

      // เนินริมฝีปาก 3D
      if (z > 0.075 && Math.abs(x) < 0.038 && y > -0.084 && y < -0.040) {
        const lx = Math.cos((Math.abs(x) / 0.038) * Math.PI * 0.5);
        const ly = Math.max(0, 1 - Math.abs(y + 0.060) / 0.019);
        z += lx * ly * 0.009;
      }

      const fy = y + centerY;
      pos.setXYZ(i, x, fy, z);

      // Front-Planar UV Mapping
      const u = Math.max(0.02, Math.min(0.98, 0.5 + x / 0.39));
      let v = Math.max(0.02, Math.min(0.98, 0.5 + (fy - centerY) / 0.32));
      if (z < -0.01) v = 0.97;
      uv.setXY(i, u, v);
    }
    headGeo.computeVertexNormals();

    const headMesh = new THREE.Mesh(headGeo, this.staticMaterials.face);
    headMesh.castShadow = true;
    headMesh.receiveShadow = true;
    headBone.add(headMesh);

    // ใบหู 3D ซ้าย-ขวา (ไม่มีต่างหูตรงตามทั้ง 2 ภาพ)
    [-1, 1].forEach(side => {
      const earGeo = new THREE.SphereGeometry(0.025, 8, 6);
      earGeo.scale(0.45, 1.18, 0.72);
      const ear = new THREE.Mesh(earGeo, this.staticMaterials.skin);
      ear.position.set(side * 0.125, 0.116, -0.006);
      ear.rotation.z = side * -0.14;
      ear.rotation.y = side * -0.22;
      ear.castShadow = true;
      headBone.add(ear);
    });

    if (isF) {
      this.buildFemaleHair(headBone);
    } else {
      this.buildMaleHair(headBone);
      this.buildGlasses(headBone);
    }
  }

  // วาดใบหน้า 1024x1024 ให้ตาโต น่ารัก และสีผิวอบอุ่นตรงกับภาพ Reference
  paintFace(expName, blink = 0) {
    const ctx = this.faceCtx;
    const W = 1024, H = 1024;
    const isF = this.gender === 'female';
    const cx = 512;

    // ผิวโทนพีชอบอุ่นสุขภาพดี (ไม่ซีดขาว)
    ctx.fillStyle = isF ? '#f0bfa0' : '#e6b18f';
    ctx.fillRect(0, 0, W, H);

    // แสงนุ่มตรงหน้าผากและแก้ม
    const skinGlow = ctx.createRadialGradient(cx, 480, 30, cx, 520, 320);
    skinGlow.addColorStop(0, 'rgba(255, 238, 224, 0.30)');
    skinGlow.addColorStop(1, 'rgba(255, 238, 224, 0)');
    ctx.fillStyle = skinGlow;
    ctx.fillRect(0, 0, W, H);

    // เงากรอบหน้าและคางเพิ่มมิติ
    const jawShade = ctx.createRadialGradient(cx, 855, 10, cx, 855, 150);
    jawShade.addColorStop(0, 'rgba(166, 94, 66, 0.24)');
    jawShade.addColorStop(1, 'rgba(166, 94, 66, 0)');
    ctx.fillStyle = jawShade;
    ctx.fillRect(0, 0, W, H);

    // แก้มอมชมพูระเรื่อน่ารัก
    const blushA = isF ? 0.42 : 0.22;
    [-162, 162].forEach(dx => {
      const b = ctx.createRadialGradient(cx + dx, 598, 10, cx + dx, 598, 86);
      b.addColorStop(0, `rgba(232, 118, 104, ${blushA})`);
      b.addColorStop(1, 'rgba(232, 118, 104, 0)');
      ctx.fillStyle = b;
      ctx.beginPath();
      ctx.arc(cx + dx, 598, 88, 0, Math.PI * 2);
      ctx.fill();
    });

    // เงาสันจมูก 2 ข้าง + เงาใต้ปลายจมูกให้จมูกดูมีมิติชัดเจนเหมือนภาพ Ref
    [-19, 19].forEach(nx => {
      const ns = ctx.createRadialGradient(cx + nx, 558, 2, cx + nx, 558, 34);
      ns.addColorStop(0, 'rgba(176, 106, 78, 0.22)');
      ns.addColorStop(1, 'rgba(176, 106, 78, 0)');
      ctx.fillStyle = ns;
      ctx.beginPath();
      ctx.arc(cx + nx, 558, 36, 0, Math.PI * 2);
      ctx.fill();
    });

    const nShadow = ctx.createRadialGradient(cx, 616, 4, cx, 616, 36);
    nShadow.addColorStop(0, 'rgba(160, 88, 62, 0.40)');
    nShadow.addColorStop(1, 'rgba(160, 88, 62, 0)');
    ctx.fillStyle = nShadow;
    ctx.beginPath();
    ctx.arc(cx, 616, 38, 0, Math.PI * 2);
    ctx.fill();

    // ไฮไลต์ปลายจมูก
    const nHi = ctx.createRadialGradient(cx, 586, 2, cx, 586, 18);
    nHi.addColorStop(0, 'rgba(255, 244, 234, 0.48)');
    nHi.addColorStop(1, 'rgba(255, 244, 234, 0)');
    ctx.fillStyle = nHi;
    ctx.beginPath();
    ctx.arc(cx, 586, 20, 0, Math.PI * 2);
    ctx.fill();

    // ดวงตาโต น่ารัก มีชีวิตชีวาทั้ง 2 ข้าง
    const eyeY = 496;
    const eyeXOff = 120;
    const isHappyClosed = (expName === 'laugh') || blink > 0.78;
    const eyeOpenScale = isHappyClosed ? 0 : (1 - blink * 0.92);

    [-1, 1].forEach(side => {
      const ex = cx + side * eyeXOff;
      ctx.save();
      ctx.translate(ex, eyeY);

      if (isHappyClosed) {
        ctx.strokeStyle = '#241108';
        ctx.lineWidth = isF ? 13 : 11;
        ctx.lineCap = 'round';
        ctx.beginPath();
        if (expName === 'laugh') {
          ctx.moveTo(-54, 12);
          ctx.quadraticCurveTo(0, -36, 54, 12);
        } else {
          ctx.moveTo(-50, 2);
          ctx.quadraticCurveTo(0, 16, 50, 2);
        }
        ctx.stroke();

        ctx.strokeStyle = 'rgba(155, 88, 62, 0.38)';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(-42, -18);
        ctx.quadraticCurveTo(0, -44, 42, -18);
        ctx.stroke();
      } else {
        // ดวงตาใหญ่กลมโตขึ้น ~35% ตามภาพ Ref
        const hScale = (expName === 'surprised' ? 1.18 : expName === 'angry' ? 0.84 : 1.0) * eyeOpenScale;
        const ew = isF ? 64 : 56;
        const eh = (isF ? 44 : 34) * hScale;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(-ew, 4);
        ctx.bezierCurveTo(-ew * 0.55, -eh * 1.18, ew * 0.55, -eh * 1.18, ew, 2);
        ctx.bezierCurveTo(ew * 0.52, eh * 0.94, -ew * 0.52, eh * 0.94, -ew, 4);
        ctx.closePath();
        ctx.clip();

        // ตาขาวไล่เงาเปลือกตาบน
        const scGrad = ctx.createLinearGradient(0, -eh, 0, eh);
        scGrad.addColorStop(0, '#d2d8e2');
        scGrad.addColorStop(0.28, '#ffffff');
        scGrad.addColorStop(1, '#f8fafc');
        ctx.fillStyle = scGrad;
        ctx.fillRect(-ew - 6, -eh - 6, ew * 2 + 12, eh * 2 + 12);

        // ม่านตาใหญ่สีน้ำตาลช็อกโกแลตอุ่น (เต็มกรอบตาน่ารักเหมือนภาพ Ref)
        const ir = isF ? 39 : 31;
        const iy = expName === 'surprised' ? 3 : 0;
        const irisGrad = ctx.createRadialGradient(0, iy + 12, 5, 0, iy, ir);
        irisGrad.addColorStop(0, '#7c4b2c');
        irisGrad.addColorStop(0.50, '#462513');
        irisGrad.addColorStop(0.86, '#261208');
        irisGrad.addColorStop(1, '#140804');
        ctx.fillStyle = irisGrad;
        ctx.beginPath();
        ctx.arc(0, iy, ir, 0, Math.PI * 2);
        ctx.fill();

        // รูม่านตา
        const pr = expName === 'surprised' ? 14 : (isF ? 19 : 16);
        ctx.fillStyle = '#0e0602';
        ctx.beginPath();
        ctx.arc(0, iy - 1, pr, 0, Math.PI * 2);
        ctx.fill();

        // ประกายตาหลักสดใส + ประกายตารอง
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-13, iy - 13, isF ? 9.5 : 7.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.beginPath();
        ctx.arc(12, iy + 12, isF ? 4.2 : 3.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // ขนตาบนโค้งคมเข้มและมีหางตาน่ารัก
        ctx.strokeStyle = '#1f0e06';
        ctx.lineWidth = isF ? 13 : 9.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-ew - (side < 0 ? 8 : 0), 4);
        ctx.bezierCurveTo(-ew * 0.55, -eh * 1.22, ew * 0.55, -eh * 1.22, ew + (side > 0 ? 8 : 0), 2);
        ctx.stroke();

        // ขอบตาล่าง
        ctx.strokeStyle = 'rgba(110, 58, 38, 0.40)';
        ctx.lineWidth = 3.6;
        ctx.beginPath();
        ctx.moveTo(-ew * 0.72, eh * 0.52);
        ctx.quadraticCurveTo(0, eh * 0.95, ew * 0.72, eh * 0.52);
        ctx.stroke();

        // ชั้นตาสองชั้นละมุน
        ctx.strokeStyle = 'rgba(148, 84, 58, 0.52)';
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.moveTo(-ew * 0.80, -eh * 0.88 - 8);
        ctx.quadraticCurveTo(0, -eh * 1.38 - 11, ew * 0.80, -eh * 0.88 - 8);
        ctx.stroke();
      }
      ctx.restore();
    });

    // คิ้ว (จัดตำแหน่งเหนือกรอบแว่นผู้ชายชัดเจน และโค้งละมุนสำหรับผู้หญิง)
    [-1, 1].forEach(side => {
      const bx = cx + side * 122;
      let by = isF ? 404 : 398;
      let rot = 0;

      if (expName === 'surprised') { by -= 26; rot = 0; }
      else if (expName === 'smile' || expName === 'grin' || expName === 'laugh') { by -= 10; rot = side * -0.05; }
      else if (expName === 'sad') { by -= 4; rot = side * 0.25; }
      else if (expName === 'angry') { by += 16; rot = side * -0.32; }

      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(rot);
      ctx.fillStyle = isF ? '#44281a' : '#28150b';
      ctx.beginPath();
      if (isF) {
        ctx.moveTo(-58 * side, 5);
        ctx.quadraticCurveTo(0, -18, 60 * side, 7);
        ctx.quadraticCurveTo(0, 2, -58 * side, 19);
      } else {
        ctx.moveTo(-62 * side, 0);
        ctx.quadraticCurveTo(0, -22, 62 * side, 6);
        ctx.quadraticCurveTo(0, 10, -62 * side, 26);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });

    // เงาใต้ริมฝีปากล่างเพิ่มความอิ่ม
    const underLip = ctx.createRadialGradient(cx, 742, 4, cx, 742, 44);
    underLip.addColorStop(0, 'rgba(162, 92, 68, 0.24)');
    underLip.addColorStop(1, 'rgba(162, 92, 68, 0)');
    ctx.fillStyle = underLip;
    ctx.beginPath();
    ctx.arc(cx, 742, 46, 0, Math.PI * 2);
    ctx.fill();

    // ปากทั้ง 6 อารมณ์ (อิ่มสวยและน่ารักขึ้นตามภาพ Ref)
    const my = 708;
    ctx.save();
    ctx.translate(cx, my);

    const lipColor = isF ? '#d65d4f' : '#c4745d';
    const lipDark = isF ? '#a83c32' : '#944d3c';

    if (expName === 'neutral') {
      ctx.fillStyle = lipColor;
      ctx.globalAlpha = isF ? 0.86 : 0.52;
      ctx.beginPath();
      ctx.moveTo(-56, -2);
      ctx.quadraticCurveTo(-18, -18, 0, -8);
      ctx.quadraticCurveTo(18, -18, 56, -2);
      ctx.quadraticCurveTo(0, 28, -56, -2);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.strokeStyle = lipDark;
      ctx.lineWidth = 5.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-58, -3);
      ctx.quadraticCurveTo(0, 12, 58, -3);
      ctx.stroke();

      if (isF) {
        ctx.fillStyle = 'rgba(255, 232, 226, 0.45)';
        ctx.beginPath();
        ctx.ellipse(0, 13, 18, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (expName === 'smile') {
      ctx.fillStyle = lipColor;
      ctx.globalAlpha = isF ? 0.88 : 0.56;
      ctx.beginPath();
      ctx.moveTo(-66, -13);
      ctx.quadraticCurveTo(0, -4, 66, -13);
      ctx.quadraticCurveTo(0, 34, -66, -13);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.strokeStyle = lipDark;
      ctx.lineWidth = 5.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-68, -14);
      ctx.quadraticCurveTo(0, 19, 68, -14);
      ctx.stroke();
    } else if (expName === 'laugh' || expName === 'grin') {
      const w = expName === 'laugh' ? 72 : 66;
      const h = expName === 'laugh' ? 58 : 48;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-w, -10);
      ctx.quadraticCurveTo(0, -2, w, -10);
      ctx.bezierCurveTo(w * 0.92, h, -w * 0.92, h, -w, -10);
      ctx.closePath();
      ctx.fillStyle = '#6c1f24';
      ctx.fill();
      ctx.clip();

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-w, -12, w * 2, 26);

      ctx.fillStyle = '#e06c75';
      ctx.beginPath();
      ctx.arc(0, h + 4, 40, Math.PI, 0);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = lipColor;
      ctx.lineWidth = 7.5;
      ctx.beginPath();
      ctx.moveTo(-w, -10);
      ctx.quadraticCurveTo(0, -2, w, -10);
      ctx.bezierCurveTo(w * 0.92, h, -w * 0.92, h, -w, -10);
      ctx.closePath();
      ctx.stroke();
    } else if (expName === 'surprised') {
      ctx.fillStyle = '#641c21';
      ctx.beginPath();
      ctx.ellipse(0, 12, 29, 36, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#d96c74';
      ctx.beginPath();
      ctx.ellipse(0, 32, 18, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = lipColor;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.ellipse(0, 12, 29, 36, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (expName === 'sad' || expName === 'angry') {
      ctx.strokeStyle = lipDark;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-46, 16);
      ctx.quadraticCurveTo(0, -8, 46, 16);
      ctx.stroke();

      ctx.fillStyle = lipColor;
      ctx.globalAlpha = 0.52;
      ctx.beginPath();
      ctx.moveTo(-42, 15);
      ctx.quadraticCurveTo(0, -12, 42, 15);
      ctx.quadraticCurveTo(0, 6, -42, 15);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    ctx.restore();
    this.faceTexture.needsUpdate = true;
  }

  // ==========================================================================
  // 4. SEAMLESS CONTINUOUS SCULPTED HAIR (ไล่ระดับเชื่อมติดกันทั้งหัว ไม่มีตุ่มนูน/ไม่แหว่ง)
  // ==========================================================================
  // ปอยผมเรียวไล่ระดับทั้งโคนและปลาย (โคนซ่อนเนียนในกะโหลก ไม่มีขอบเหลี่ยมโผล่)
  createSculptedHairLock(points, wStart, wEnd, thick, mat, segs = 10) {
    const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(p[0], p[1], p[2])));
    const positions = [];
    const indices = [];
    const cross = 6;

    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const pt = curve.getPointAt(t);
      const T = curve.getTangentAt(t).normalize();
      const out = new THREE.Vector3(pt.x, 0, pt.z);
      if (out.lengthSq() < 1e-4) out.set(0, 0, 1);
      else out.normalize();

      const W = new THREE.Vector3().crossVectors(T, out);
      if (W.lengthSq() < 1e-4) W.set(1, 0, 0);
      else W.normalize();
      const D = new THREE.Vector3().crossVectors(W, T).normalize();

      // โคนผม (t < 0.22) ไล่ระดับจากบางเข้าหาหนาอย่างนุ่มนวล, ปลายผม (t > 0.72) สอบแหลม
      const rootEase = t < 0.22 ? (0.18 + 0.82 * Math.sin((t / 0.22) * Math.PI * 0.5)) : 1.0;
      const tipTaper = t > 0.72 ? Math.max(0.05, Math.cos(((t - 0.72) / 0.28) * Math.PI * 0.5)) : 1.0;
      const w = (wStart * (1 - t) + wEnd * t) * rootEase * tipTaper;
      const th = thick * (1 - t * 0.42) * rootEase * tipTaper;

      for (let j = 0; j < cross; j++) {
        const ang = (j / cross) * Math.PI * 2;
        const cw = Math.cos(ang) * w;
        const cd = Math.sin(ang) * th;
        positions.push(
          pt.x + W.x * cw + D.x * cd,
          pt.y + W.y * cw + D.y * cd,
          pt.z + W.z * cw + D.z * cd
        );
      }
    }

    for (let i = 0; i < segs; i++) {
      for (let j = 0; j < cross; j++) {
        const a = i * cross + j;
        const b = i * cross + ((j + 1) % cross);
        const c = (i + 1) * cross + j;
        const d = (i + 1) * cross + ((j + 1) % cross);
        indices.push(a, c, b);
        indices.push(b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  // สร้างกะโหลกผมและมวลผมด้านข้าง-ด้านหลังเป็นแผ่นเดียวกันต่อเนื่องตั้งแต่กลางกระหม่อม (ไม่มีขั้นบันได/ไม่แหว่ง)
  buildContinuousHairShell(isFemale) {
    const uSegs = 20; // รอบศีรษะ
    const vSegs = isFemale ? 14 : 11; // จากยอดกระหม่อม (v=0) ลงถึงชายผม/ท้ายทอย (v=1)
    const positions = [];
    const indices = [];

    const crownY = isFemale ? 0.294 : 0.296;
    const crownZ = -0.008;

    for (let iv = 0; iv <= vSegs; iv++) {
      const v = iv / vSegs; // 0 = กลางกระหม่อม, 1 = ชายผมล่างสุด
      for (let iu = 0; iu <= uSegs; iu++) {
        const ang = (iu / uSegs) * Math.PI * 2; // 0 = หน้า (+Z), PI/2 = ซ้าย (+X), PI = หลัง (-Z)
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang); // +1 หน้า, -1 หลัง
        const backWeight = Math.max(0, -cosA); // 0 หน้า, 1 หลัง
        const frontWeight = Math.max(0, cosA);
        const sideWeight = Math.abs(sinA);

        let x, y, z;

        if (isFemale) {
          // ชายผมหญิง: ด้านหน้าหยุดที่แนวหน้าผากเหนือคิ้ว (y=0.196), ด้านข้าง-หลังยาวต่อเนื่องถึงกลางหลัง (y=-0.185)
          const backFactor = Math.pow(Math.max(0, 1 - frontWeight * 1.35), 1.25);
          const targetEndY = 0.196 * (1 - backFactor) + (-0.175 - backWeight * 0.035) * backFactor;

          if (v <= 0.40) {
            // ช่วงครึ่งบนโอบกะโหลกอย่างต่อเนื่องจากกลางกระหม่อมถึงแนวหน้าผาก (y = 0.217)
            const t = v / 0.40;
            const phi = t * Math.PI * 0.34;
            const rx = 0.150 * Math.sin(phi);
            const rz = 0.150 * Math.sin(phi);
            const partDip = Math.exp(-Math.pow(sinA / 0.18, 2)) * 0.007 * Math.sin(phi);
            y = 0.145 + 0.150 * Math.cos(phi) - partDip;
            x = sinA * rx;
            z = crownZ + cosA * rz;
          } else {
            // ช่วงล่างไหลต่อจากกะโหลกลงมาเป็นลอนคลื่นประบ่าและทรง V ด้านหลังอย่างไร้รอยต่อ
            const t = (v - 0.40) / 0.60;
            const startY = 0.145 + 0.150 * Math.cos(Math.PI * 0.34);
            const startR = 0.150 * Math.sin(Math.PI * 0.34);
            y = startY + (targetEndY - startY) * t;

            // ค่อยๆ ขยายโอบรอบศีรษะแล้วพลิ้วเป็นลอน S-wave ตามความยาว
            const expand = Math.sin(Math.min(1, t * 2.2) * Math.PI * 0.5);
            const baseR = startR + (0.152 - startR) * expand;
            const wave = Math.sin(t * Math.PI * 2.0) * 0.015 * backFactor;
            const vTaper = (t > 0.65 && backWeight > 0.2) ? (1 - (t - 0.65) * 0.56 * backWeight) : 1.0;
            const radX = (baseR + sideWeight * 0.012 * Math.sin(t * Math.PI) + wave * 0.5) * vTaper;
            const radZ = (baseR + backWeight * 0.010 * Math.sin(t * Math.PI) + wave);

            x = sinA * radX;
            z = crownZ + cosA * radZ;
          }
        } else {
          // ชายผมผู้ชาย: ต่อเนื่องตั้งแต่ยอดกระหม่อมลงถึงท้ายทอยเต็มศีรษะ (y = 0.032 ด้านหลัง!)
          // โค้งเปิดใบหูด้านข้างอย่างสมจริง ไม่ตัดแหว่งครึ่งหัว!
          const earArch = Math.exp(-Math.pow((Math.abs(ang - Math.PI * 0.52)) / 0.28, 2)) +
                          Math.exp(-Math.pow((Math.abs(ang - Math.PI * 1.48)) / 0.28, 2));
          let endY;
          if (cosA > 0.45) {
            // หน้าผาก (เชื่อมเข้ากับหน้าม้าซอย)
            endY = 0.195 + (cosA - 0.45) * 0.018;
          } else {
            // ด้านข้างโค้งหลบหู แล้วไล่ลงลึกปิดท้ายทอยด้านหลังจนถึงต้นคอ
            endY = 0.032 + frontWeight * 0.095 + earArch * 0.088;
          }

          // สร้างรูปทรงโค้งมนหุ้มศีรษะต่อเนื่องตั้งแต่ยอดกระหม่อมถึงท้ายทอย
          const thetaMax = Math.acos(Math.max(-0.92, Math.min(0.95, (endY - 0.135) / 0.160)));
          const theta = v * thetaMax;
          const sinT = Math.sin(theta);
          const cosT = Math.cos(theta);

          // วอลลุ่มด้านบนเล็กน้อยและเรียวแนบต้นคอตรงท้ายทอย (Tapered Nape)
          const napeTaper = (v > 0.65 && backWeight > 0.25) ? (1 - (v - 0.65) * 0.48 * backWeight) : 1.0;
          const topLift = cosT > 0.35 ? (cosT - 0.35) * 0.018 : 0;
          const rx = 0.148 * napeTaper;
          const rz = 0.147 * napeTaper;

          x = sinA * sinT * rx;
          y = 0.135 + cosT * 0.156 + topLift;
          z = crownZ + cosA * sinT * rz;
        }

        positions.push(x, y, z);
      }
    }

    const stride = uSegs + 1;
    for (let iv = 0; iv < vSegs; iv++) {
      for (let iu = 0; iu < uSegs; iu++) {
        const a = iv * stride + iu;
        const b = a + 1;
        const c = (iv + 1) * stride + iu;
        const d = c + 1;
        indices.push(a, c, b);
        indices.push(b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const mat = this.staticMaterials.hairMain.clone();
    mat.side = THREE.DoubleSide;
    this.staticMaterials.hairShell = mat;
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  buildFemaleHair(headBone) {
    const hair = new THREE.Group();
    headBone.add(hair);

    // 1. มวลผมหลักต่อเนื่องชิ้นเดียวตั้งแต่กลางกระหม่อมถึงปลายผมด้านหลัง (ไร้รอยต่อ/ไม่มีขั้น)
    hair.add(this.buildContinuousHairShell(true));

    // 2. หน้าม้าซอยโค้ง (โคนฝังเนียนในกะโหลก ไล่ระดับลงมาจรดเหนือคิ้วอย่างเป็นธรรมชาติ)
    const bangs = [
      { pts: [[-0.088, 0.255, 0.045], [-0.094, 0.205, 0.104], [-0.088, 0.158, 0.118]], w1: 0.025, w2: 0.012, m: this.staticMaterials.hairMain },
      { pts: [[-0.064, 0.268, 0.056], [-0.066, 0.214, 0.120], [-0.058, 0.168, 0.130]], w1: 0.023, w2: 0.010, m: this.staticMaterials.hairWarm },
      { pts: [[-0.038, 0.274, 0.064], [-0.040, 0.220, 0.128], [-0.034, 0.175, 0.135]], w1: 0.021, w2: 0.009, m: this.staticMaterials.hairMain },
      { pts: [[-0.014, 0.276, 0.068], [-0.014, 0.222, 0.131], [-0.010, 0.180, 0.136]], w1: 0.017, w2: 0.007, m: this.staticMaterials.hairDeep },
      { pts: [[ 0.012, 0.276, 0.068], [ 0.013, 0.222, 0.131], [ 0.014, 0.181, 0.136]], w1: 0.017, w2: 0.007, m: this.staticMaterials.hairMain },
      { pts: [[ 0.038, 0.274, 0.064], [ 0.039, 0.220, 0.128], [ 0.034, 0.175, 0.135]], w1: 0.021, w2: 0.009, m: this.staticMaterials.hairWarm },
      { pts: [[ 0.064, 0.268, 0.056], [ 0.066, 0.214, 0.120], [ 0.058, 0.168, 0.130]], w1: 0.023, w2: 0.010, m: this.staticMaterials.hairMain },
      { pts: [[ 0.088, 0.255, 0.045], [ 0.094, 0.205, 0.104], [ 0.088, 0.158, 0.118]], w1: 0.025, w2: 0.012, m: this.staticMaterials.hairDeep }
    ];
    bangs.forEach(b => hair.add(this.createSculptedHairLock(b.pts, b.w1, b.w2, 0.011, b.m, 8)));

    // 3. ปอยผมลอนคลื่นกรอบหน้าพาดไหล่ซ้าย-ขวา (โคนฝังเนียนในขมับ ไล่ระดับลงเป็นลอน S-Wave)
    [-1, 1].forEach(s => {
      hair.add(this.createSculptedHairLock([
        [s * 0.102, 0.240,  0.032],
        [s * 0.138, 0.146,  0.064],
        [s * 0.128, 0.068,  0.058],
        [s * 0.154, -0.008, 0.070],
        [s * 0.138, -0.088, 0.062],
        [s * 0.160, -0.156, 0.052]
      ], 0.032, 0.016, 0.019, this.staticMaterials.hairMain, 12));

      hair.add(this.createSculptedHairLock([
        [s * 0.118, 0.232, -0.008],
        [s * 0.154, 0.128,  0.010],
        [s * 0.144, 0.042, -0.004],
        [s * 0.166, -0.042, 0.010],
        [s * 0.150, -0.126, 0.002],
        [s * 0.168, -0.184, -0.008]
      ], 0.036, 0.017, 0.021, this.staticMaterials.hairDeep, 12));
    });
  }

  buildMaleHair(headBone) {
    const hair = new THREE.Group();
    headBone.add(hair);

    // 1. มวลผมชายต่อเนื่องชิ้นเดียวเต็มศีรษะตั้งแต่กระหม่อมถึงท้ายทอย (ไม่แหว่ง/ไม่ตัดครึ่ง/ไม่มีตุ่มนูน!)
    hair.add(this.buildContinuousHairShell(false));

    // 2. หน้าม้าซอยปัดเหนือคิ้ว (โคนฝังเนียนในกะโหลก เปิดช่องหน้าผากเล็กน้อยตรงกลางตาม male.jpeg)
    const bangs = [
      { pts: [[-0.088, 0.252, 0.045], [-0.094, 0.206, 0.104], [-0.088, 0.168, 0.118]], w1: 0.023, w2: 0.009, m: this.staticMaterials.hairMain },
      { pts: [[-0.060, 0.268, 0.056], [-0.062, 0.218, 0.119], [-0.054, 0.178, 0.130]], w1: 0.023, w2: 0.009, m: this.staticMaterials.hairWarm },
      { pts: [[-0.028, 0.276, 0.064], [-0.026, 0.226, 0.126], [-0.020, 0.188, 0.134]], w1: 0.021, w2: 0.008, m: this.staticMaterials.hairMain },
      { pts: [[ 0.022, 0.276, 0.064], [ 0.020, 0.225, 0.127], [ 0.016, 0.186, 0.135]], w1: 0.022, w2: 0.008, m: this.staticMaterials.hairDeep },
      { pts: [[ 0.056, 0.268, 0.056], [ 0.058, 0.218, 0.120], [ 0.052, 0.178, 0.130]], w1: 0.023, w2: 0.009, m: this.staticMaterials.hairMain },
      { pts: [[ 0.088, 0.252, 0.045], [ 0.094, 0.206, 0.104], [ 0.086, 0.168, 0.118]], w1: 0.023, w2: 0.009, m: this.staticMaterials.hairWarm }
    ];
    bangs.forEach(b => hair.add(this.createSculptedHairLock(b.pts, b.w1, b.w2, 0.011, b.m, 7)));

    // 3. จอนผมสั้นเรียวหน้าหู (โคนซ่อนเนียนในขมับ)
    [-1, 1].forEach(s => {
      hair.add(this.createSculptedHairLock([
        [s * 0.116, 0.195, 0.028],
        [s * 0.124, 0.152, 0.032],
        [s * 0.120, 0.116, 0.024]
      ], 0.014, 0.005, 0.007, this.staticMaterials.hairDeep, 5));
    });
  }

  buildGlasses(headBone) {
    const g = new THREE.Group();
    g.position.set(0, 0.128, 0.141);
    headBone.add(g);

    [-1, 1].forEach(s => {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.0022, 10, 28), this.staticMaterials.glassesMetal);
      rim.scale.set(1.06, 0.90, 1);
      rim.position.set(s * 0.048, 0, 0);
      g.add(rim);

      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.033, 24), this.staticMaterials.glassesLens);
      lens.scale.set(1.06, 0.90, 1);
      lens.position.set(s * 0.048, 0, 0);
      g.add(lens);

      const temple = new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.144, 6), this.staticMaterials.glassesMetal);
      temple.rotation.x = Math.PI / 2;
      temple.rotation.z = s * 0.16;
      temple.position.set(s * 0.088, 0.005, -0.068);
      g.add(temple);
    });

    const bridgeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.015, 0.003, 0),
      new THREE.Vector3(0, 0.006, 0.002),
      new THREE.Vector3(0.015, 0.003, 0)
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(bridgeCurve, 8, 0.0018, 6, false), this.staticMaterials.glassesMetal));
  }

  // ==========================================================================
  // 5. ARTICULATED HANDS + MALE LEFT WRISTWATCH
  // ==========================================================================
  buildHands() {
    const isF = this.gender === 'female';

    ['L', 'R'].forEach(side => {
      const s = side === 'L' ? 1 : -1;
      const wrist = this.boneMap['wrist' + side];

      if (!isF && side === 'L') {
        const wGroup = new THREE.Group();
        wGroup.position.set(0, 0.020, 0);
        wrist.add(wGroup);

        const band = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 0.016, 10), this.staticMaterials.watchBand);
        wGroup.add(band);

        const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.007, 10), this.staticMaterials.watchBezel);
        bezel.rotation.z = Math.PI / 2;
        bezel.position.set(s * 0.028, 0, 0.002);
        wGroup.add(bezel);
      }

      const palmGeo = new THREE.SphereGeometry(0.030, 10, 8);
      palmGeo.scale(0.45, 1.05, 0.92);
      const palm = new THREE.Mesh(palmGeo, this.staticMaterials.skin);
      palm.position.set(0, -0.028, 0.004);
      palm.castShadow = true;
      wrist.add(palm);

      const makeSeg = (r1, r2, len) => {
        const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, len, 6), this.staticMaterials.skin);
        m.position.y = -len / 2;
        m.castShadow = true;
        return m;
      };

      const thumbBase = new THREE.Group();
      thumbBase.position.set(s * 0.006, -0.022, 0.024);
      wrist.add(thumbBase);
      thumbBase.add(makeSeg(0.0078, 0.0066, 0.024));

      const thumbTip = new THREE.Group();
      thumbTip.position.set(0, -0.024, 0);
      thumbBase.add(thumbTip);
      thumbTip.add(makeSeg(0.0066, 0.0048, 0.020));

      this.fingerJoints[side] = { thumbBase, thumbTip };

      [
        { name: 'index',  z:  0.017, l1: 0.026, l2: 0.021, r: 0.0062 },
        { name: 'middle', z:  0.006, l1: 0.029, l2: 0.023, r: 0.0065 },
        { name: 'ring',   z: -0.006, l1: 0.026, l2: 0.021, r: 0.0060 },
        { name: 'pinky',  z: -0.017, l1: 0.021, l2: 0.017, r: 0.0052 }
      ].forEach(f => {
        const fBase = new THREE.Group();
        fBase.position.set(0, -0.054, f.z);
        wrist.add(fBase);
        fBase.add(makeSeg(f.r, f.r * 0.86, f.l1));

        const fMid = new THREE.Group();
        fMid.position.set(0, -f.l1, 0);
        fBase.add(fMid);
        fMid.add(makeSeg(f.r * 0.86, f.r * 0.65, f.l2));

        this.fingerJoints[side][f.name + 'Base'] = fBase;
        this.fingerJoints[side][f.name + 'Mid'] = fMid;
      });
    });
  }

  // ==========================================================================
  // 6. WHITE SNEAKERS (Exact Floor Contact: ankle y = 0.07 -> sole bottom = 0.00)
  // ==========================================================================
  buildSneakers() {
    ['L', 'R'].forEach(side => {
      const ankle = this.boneMap['ankle' + side];
      const shoe = new THREE.Group();
      ankle.add(shoe);

      const upperGeo = new THREE.SphereGeometry(0.056, 12, 10);
      upperGeo.scale(0.84, 0.56, 1.78);
      const uPos = upperGeo.attributes.position;
      for (let i = 0; i < uPos.count; i++) {
        if (uPos.getY(i) < -0.018) uPos.setY(i, -0.018);
      }
      upperGeo.computeVertexNormals();
      const upper = new THREE.Mesh(upperGeo, this.staticMaterials.shoeWhite);
      upper.position.set(0, -0.032, 0.038);
      upper.castShadow = true;
      upper.receiveShadow = true;
      shoe.add(upper);

      // พื้นรองเท้าหนา 0.024 -> กลางอยู่ที่ -0.058 -> ก้นรองเท้าแตะ y = 0.07 - 0.070 = 0.000 พอดี!
      const soleGeo = new THREE.CylinderGeometry(0.050, 0.052, 0.024, 12);
      soleGeo.scale(0.95, 1, 2.02);
      const sole = new THREE.Mesh(soleGeo, this.staticMaterials.shoeSole);
      sole.position.set(0, -0.058, 0.038);
      sole.castShadow = true;
      sole.receiveShadow = true;
      shoe.add(sole);

      [0.044, 0.066, 0.088].forEach(zl => {
        const lace = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.006, 0.008), this.staticMaterials.shoeWhite);
        lace.position.set(0, -0.005, zl);
        shoe.add(lace);
      });
    });
  }

  // ==========================================================================
  // 7. EXPRESSIONS, HAND POSES & ANIMATION ENGINE
  // ==========================================================================
  setExpression(expName) {
    this.currentExpression = expName;
    this.paintFace(expName, 0);
  }

  setHandPose(poseName) {
    this.currentHandPose = poseName;
    ['L', 'R'].forEach(side => {
      const s = side === 'L' ? 1 : -1;
      const fg = this.fingerJoints[side];
      const names = ['index', 'middle', 'ring', 'pinky'];

      fg.thumbBase.rotation.set(0, 0, 0);
      fg.thumbTip.rotation.set(0, 0, 0);
      names.forEach(n => {
        fg[n + 'Base'].rotation.set(0, 0, 0);
        fg[n + 'Mid'].rotation.set(0, 0, 0);
      });

      if (poseName === 'relaxed') {
        fg.thumbBase.rotation.z = s * -0.25;
        fg.thumbBase.rotation.x = 0.2;
        names.forEach((n, idx) => {
          const curl = 0.22 + idx * 0.06;
          fg[n + 'Base'].rotation.z = s * -curl;
          fg[n + 'Mid'].rotation.z = s * -(curl * 1.1);
        });
      } else if (poseName === 'open') {
        fg.thumbBase.rotation.x = 0.55;
        fg.thumbBase.rotation.z = s * 0.35;
        const spreads = [0.22, 0.06, -0.08, -0.24];
        names.forEach((n, idx) => { fg[n + 'Base'].rotation.x = spreads[idx]; });
      } else if (poseName === 'fist') {
        fg.thumbBase.rotation.z = s * -0.85;
        fg.thumbBase.rotation.x = -0.35;
        fg.thumbTip.rotation.z = s * -0.7;
        names.forEach(n => {
          fg[n + 'Base'].rotation.z = s * -1.45;
          fg[n + 'Mid'].rotation.z = s * -1.55;
        });
      } else if (poseName === 'point') {
        fg.thumbBase.rotation.z = s * -0.75;
        names.forEach(n => {
          if (n !== 'index') {
            fg[n + 'Base'].rotation.z = s * -1.4;
            fg[n + 'Mid'].rotation.z = s * -1.5;
          }
        });
      } else if (poseName === 'thumb') {
        fg.thumbBase.rotation.x = 0.85;
        fg.thumbBase.rotation.z = s * 0.45;
        names.forEach(n => {
          fg[n + 'Base'].rotation.z = s * -1.45;
          fg[n + 'Mid'].rotation.z = s * -1.55;
        });
      } else if (poseName === 'flat') {
        fg.thumbBase.rotation.x = 0.15;
      }
    });
  }

  updateBlink(dt) {
    if (this.currentExpression === 'laugh') return;
    this.blinkTimer -= dt;
    let blinkVal = 0;
    if (this.blinkTimer <= 0) {
      this.blinkPhase += dt * 11.5;
      if (this.blinkPhase >= Math.PI) {
        this.blinkPhase = 0;
        this.blinkTimer = 2.4 + Math.random() * 2.8;
        blinkVal = 0;
      } else {
        blinkVal = Math.sin(this.blinkPhase);
      }
    }
    if (Math.abs(blinkVal - this.lastBlinkVal) > 0.04) {
      this.lastBlinkVal = blinkVal;
      this.paintFace(this.currentExpression, blinkVal);
    }
  }

  updateAnimation(dt) {
    this.updateBlink(dt);
    this.clockTime += dt * this.walkSpeed;
    const j = this.boneMap;

    if (this.animMode === 'ref') {
      // ท่ายืน A-Pose ธรรมชาติตรงตามภาพ female.jpeg / male.jpeg (แขนกางออกเล็กน้อย ~7 องศา)
      j.hips.position.set(0, 0.94, 0);
      j.hips.rotation.set(0, 0, 0);
      j.spine.rotation.set(0, 0, 0);
      j.chest.rotation.set(0, 0, 0);
      j.neck.rotation.set(0, 0, 0);
      j.head.rotation.set(0, 0, 0);

      j.shoulderL.rotation.set(0, 0, 0.12);
      j.shoulderR.rotation.set(0, 0, -0.12);
      j.elbowL.rotation.set(-0.08, 0, -0.05);
      j.elbowR.rotation.set(-0.08, 0, 0.05);

      j.thighL.rotation.set(0, 0, 0.02);
      j.thighR.rotation.set(0, 0, -0.02);
      j.kneeL.rotation.set(0, 0, 0);
      j.kneeR.rotation.set(0, 0, 0);
      j.ankleL.rotation.set(0, 0, 0);
      j.ankleR.rotation.set(0, 0, 0);
      return;
    }

    if (this.animMode === 'idle') {
      const t = this.clockTime * 2.2;
      j.hips.position.set(0, 0.94 + Math.sin(t) * 0.006, 0);
      j.hips.rotation.set(0, Math.sin(t * 0.5) * 0.03, Math.cos(t * 0.5) * 0.015);
      j.spine.rotation.set(0, 0, 0);
      j.chest.rotation.set(Math.sin(t) * 0.02, -Math.sin(t * 0.5) * 0.02, 0);
      j.head.rotation.set(Math.sin(t - 0.5) * 0.025, Math.sin(t * 0.35) * 0.05, 0);

      j.shoulderL.rotation.set(Math.sin(t) * 0.03, 0, 0.11 + Math.sin(t) * 0.015);
      j.shoulderR.rotation.set(-Math.sin(t) * 0.03, 0, -0.11 - Math.sin(t) * 0.015);
      j.elbowL.rotation.set(-0.14, 0, -0.04);
      j.elbowR.rotation.set(-0.14, 0, 0.04);

      j.thighL.rotation.set(0, 0, 0.015);
      j.thighR.rotation.set(0, 0, -0.015);
      j.kneeL.rotation.set(0.03, 0, 0);
      j.kneeR.rotation.set(0.03, 0, 0);
      j.ankleL.rotation.set(0, 0, 0);
      j.ankleR.rotation.set(0, 0, 0);
      return;
    }

    const isRun = this.animMode === 'run';
    const freq = isRun ? 7.2 : 4.6;
    const phase = this.clockTime * freq;
    const stride = this.strideScale * (isRun ? 1.35 : 1.0);
    const armSwing = this.armSwingScale * (isRun ? 1.4 : 1.0);

    const bounceAmp = (isRun ? 0.040 : 0.020) * stride;
    const hipY = 0.94 - Math.abs(Math.cos(phase)) * bounceAmp + (isRun ? 0.014 : 0);
    const hipSwayX = Math.sin(phase) * 0.016 * stride;
    j.hips.position.set(hipSwayX, hipY, 0);

    j.hips.rotation.y = Math.sin(phase) * 0.11 * stride;
    j.hips.rotation.z = Math.cos(phase) * 0.042 * stride;
    j.hips.rotation.x = isRun ? 0.08 : 0.02;

    j.spine.rotation.y = -Math.sin(phase) * 0.06 * stride;
    j.chest.rotation.y = -Math.sin(phase) * 0.10 * armSwing;
    j.chest.rotation.z = -Math.cos(phase) * 0.032 * stride;
    j.chest.rotation.x = (isRun ? 0.06 : 0.015) + Math.sin(phase * 2) * 0.014;

    j.head.rotation.y = Math.sin(phase) * 0.05 * stride;
    j.head.rotation.x = -j.chest.rotation.x * 0.6 + Math.cos(phase * 2) * 0.016;

    const legAngleAmp = (isRun ? 0.68 : 0.46) * stride;
    const kneeFlexMax = (isRun ? 1.22 : 0.80) * stride;

    [
      { thigh: j.thighL, knee: j.kneeL, ankle: j.ankleL, p: phase, sign: 1 },
      { thigh: j.thighR, knee: j.kneeR, ankle: j.ankleR, p: phase + Math.PI, sign: -1 }
    ].forEach(leg => {
      const sinP = Math.sin(leg.p);
      const cosP = Math.cos(leg.p);
      leg.thigh.rotation.x = -sinP * legAngleAmp;
      leg.thigh.rotation.z = leg.sign * 0.015;

      const swingKnee = Math.max(0, -cosP) * kneeFlexMax;
      const contactCushion = Math.max(0, sinP) * 0.12 * stride;
      leg.knee.rotation.x = swingKnee + contactCushion;
      leg.ankle.rotation.x = sinP * 0.22 * stride - (swingKnee * 0.32);
    });

    const armAngleAmp = (isRun ? 0.56 : 0.35) * armSwing;
    [
      { sh: j.shoulderL, el: j.elbowL, p: phase + Math.PI, sideSign: 1 },
      { sh: j.shoulderR, el: j.elbowR, p: phase, sideSign: -1 }
    ].forEach(arm => {
      const sinP = Math.sin(arm.p);
      arm.sh.rotation.x = -sinP * armAngleAmp;
      arm.sh.rotation.z = arm.sideSign * 0.08;

      const baseElbow = isRun ? -0.82 : -0.20;
      const dynamicFlex = Math.max(0, sinP) * (isRun ? -0.45 : -0.34) * armSwing;
      arm.el.rotation.set(baseElbow + dynamicFlex, 0, 0);
    });
  }
}
