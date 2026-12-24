import * as THREE from 'three';

const rawCoords = [
  [5.96502,50.444251],[5.963419,50.446033],[5.963402,50.446113],[5.963473,50.446184],
  [5.963621,50.446217],[5.963786,50.446188],[5.964313,50.446019],[5.965592,50.445628],
  [5.966207,50.445387],[5.966847,50.445085],[5.967421,50.444779],[5.967876,50.444463],
  [5.970321,50.442606],[5.970493,50.442502],[5.970788,50.442385],[5.971315,50.442168],
  [5.971546,50.442022],[5.971741,50.441824],[5.971866,50.441644],[5.971949,50.441442],
  [5.97202,50.441069],[5.972061,50.440937],[5.972132,50.440815],[5.972268,50.440655],
  [5.973476,50.439424],[5.974245,50.438642],[5.974458,50.43835],[5.974594,50.438133],
  [5.974754,50.437784],[5.975719,50.435639],[5.977199,50.432382],[5.977542,50.431599],
  [5.97756,50.431472],[5.977524,50.431331],[5.977406,50.431218],[5.977234,50.431123],
  [5.977015,50.431048],[5.976885,50.430968],[5.976796,50.430874],[5.976725,50.430732],
  [5.976737,50.430591],[5.977033,50.429747],[5.977027,50.429601],[5.97698,50.429469],
  [5.97682,50.429323],[5.97663,50.429224],[5.973257,50.427739],[5.973044,50.427682],
  [5.972831,50.427678],[5.972606,50.42772],[5.972422,50.427805],[5.972292,50.427927],
  [5.972239,50.42805],[5.972227,50.428182],[5.972292,50.428305],[5.97241,50.428432],
  [5.972582,50.428521],[5.974056,50.429101],[5.974216,50.429205],[5.974304,50.429309],
  [5.97434,50.429431],[5.974322,50.429582],[5.973712,50.430723],[5.973523,50.431189],
  [5.973091,50.432627],[5.972878,50.433452],[5.972831,50.433593],[5.972724,50.433744],
  [5.972582,50.433867],[5.972369,50.433999],[5.972132,50.434098],[5.971872,50.434164],
  [5.971599,50.434192],[5.970717,50.43423],[5.97038,50.434206],[5.970072,50.43415],
  [5.969759,50.434065],[5.969504,50.433956],[5.969208,50.433782],[5.969019,50.433608],
  [5.968812,50.433358],[5.967977,50.432028],[5.967231,50.430845],[5.967071,50.430661],
  [5.966882,50.430534],[5.966622,50.43044],[5.966361,50.430393],[5.966119,50.430388],
  [5.965876,50.430421],[5.965669,50.430482],[5.965325,50.430624],[5.9651,50.430685],
  [5.964828,50.430713],[5.964556,50.430694],[5.964307,50.430643],[5.964094,50.430548],
  [5.963958,50.43044],[5.963792,50.430294],[5.962425,50.428927],[5.962289,50.428847],
  [5.962123,50.42879],[5.961922,50.428762],[5.961697,50.428771],[5.961502,50.428828],
  [5.960578,50.429257],[5.960034,50.429511],[5.959898,50.429624],[5.959756,50.429761],
  [5.959673,50.429893],[5.959614,50.430049],[5.959602,50.430209],[5.959643,50.430402],
  [5.959738,50.430567],[5.959862,50.430779],[5.960046,50.4311],[5.960365,50.431463],
  [5.960715,50.431779],[5.961247,50.43216],[5.962135,50.432712],[5.962656,50.432971],
  [5.9631,50.433136],[5.965385,50.433895],[5.965716,50.434027],[5.96603,50.434183],
  [5.96632,50.434357],[5.966568,50.434546],[5.966799,50.434744],[5.967107,50.435106],
  [5.967356,50.435455],[5.967924,50.436261],[5.968024,50.436436],[5.968084,50.436624],
  [5.968095,50.43686],[5.968036,50.437072],[5.967699,50.437624],[5.967332,50.438232],
  [5.966888,50.438991],[5.966775,50.439273],[5.966669,50.439608],[5.966604,50.439919],
  [5.966562,50.440183],[5.966432,50.441404],[5.966456,50.441484],[5.966533,50.441541],
  [5.966651,50.44156],[5.966852,50.441541],[5.96706,50.441541],[5.967202,50.44156],
  [5.967296,50.441626],[5.96732,50.441701],[5.967261,50.4418],[5.966533,50.442559]
];

const elevationProfile = [
  [0.00, 44], [0.06, 52], [0.15, 24], [0.19, 48], [0.35, 98],
  [0.38, 102.2], [0.48, 72], [0.58, 34], [0.68, 14], [0.76, 0],
  [0.88, 19], [0.96, 38], [1.00, 44]
];

// 緩衝區：[起始t, 結束t, 左寬m, 右寬m, 左材質, 右材質] (0草皮, 1條紋柏油, 2碎石砂池)
const runoffZones = [
  [0.032, 0.066, 22, 12, 2, 0], // T1 La Source
  [0.135, 0.205, 22, 18, 1, 1], // Eau Rouge / Raidillon
  [0.175, 0.212, 24, 14, 2, 1], // Raidillon 坡頂碎石
  [0.330, 0.378, 22, 18, 2, 2], // Les Combes / Malmedy
  [0.420, 0.465, 24, 12, 2, 0], // Bruxelles / Rivage
  [0.530, 0.585, 13, 25, 0, 2], // Pouhon
  [0.630, 0.675, 21, 16, 2, 1], // Fagnes
  [0.695, 0.740, 22, 13, 2, 0], // Stavelot
  [0.815, 0.865, 13, 23, 0, 2], // Blanchimont
  [0.938, 0.947, 14.5, 12, 1, 0] // Bus Stop T18 外側緩衝區（收窄平順過渡，不突兀凸出、不延伸至起跑直道）
];

// 賽道專屬設定（換賽道只需新增對應 .js 並改這裡）
const trackConfig = {
  name: 'Spa-Francorchamps',
  // S1 / S2 分界點（Kemmel 直道末端、Stavelot 出彎後）
  sectors: [0.315, 0.745],
  // 2026 直線模式（Straight Mode）5 個區域 [起始t, 結束t]
  straightZones: [
    [0.000, 0.022], // 區域 1：起跑直線後半（至 T1 前）
    [0.062, 0.122], // 區域 2：出 T1 La Source 下坡至 Eau Rouge 前
    [0.185, 0.315], // 區域 3：Kemmel 大直線
    [0.735, 0.830], // 區域 4：出 Stavelot 至 Blanchimont 前
    [0.880, 0.938], // 區域 5：過 Blanchimont 至 Bus Stop 前
    [0.975, 1.000]  // 區域 1：出 Bus Stop 至終點線前半
  ],
  road: {
    totalWidth: 16.6, // 14m 柏油 + 兩側 1.3m 路緣石
    kerbStart: 6.9,
    roadEdge: 8.3,
    tileLength: 20
  },
  theme: {
    skyColor: 0x6ba7e5,
    fogColor: 0xb8d4eb,
    kerbA: '#dc2626',
    kerbB: '#facc15',
    grassColor: 0x467330,
    forestColor: 0x2d5022,
    ridgeColor: 0x557d3b,
    runoffGrass: 0x436f2e,
    runoffAsphalt: 0x3f454f,
    runoffStripA: 0xdc2626,
    runoffStripB: 0xeab308,
    runoffGravel: 0xc2b6a0,
    treePalette: [0x1f4d26, 0x2a5f2e, 0x183d20, 0x356e34]
  },
  terrain: {
    size: 3400,
    baseRise: 26,
    waveAmp1: 28,
    waveAmp2: 12,
    waveAmp3: 5,
    hasTrees: true
  },
  // P 房位置（完全對齊獨立維修道中心線外側）
  pitBuilding: { sCenter: 0.455, side: 1, length: 175, gapFromEdge: 0.7 },
  // 獨立座標系維修道設定（對照真實空拍圖：從 Bus Stop T19 出口右側筆直分岔，不繞大耳朵）
  pitLane: {
    side: 1,
    width: 13.0,
    speedLimitKmh: 80,
    // 主賽道右側護欄開門區間（與維修道外牆精準交會於 0.05m 內，絕不橫切進站口或留缺口）
    entryOpenStartT: 0.9613,
    entryOpenEndT: 0.0222,
    exitOpenStartT: 0.0458,
    exitOpenEndT: 0.0642,
    // 主賽道移除右側紅黃路緣石的無縫匯流區間
    entryMergeT: [0.9525, 0.9625],
    exitMergeT: [0.056, 0.074],
    // 沿獨立維修道進度 s (0~1) 的關鍵節點
    keyS: {
      outerWallStart: 0.0795,
      outerWallEnd: 0.9247,
      innerWallStart: 0.130,
      innerWallEnd: 0.855,
      limitStart: 0.215,
      bldgStart: 0.335,
      boxCenter: 0.475,
      bldgEnd: 0.576,
      limitEnd: 0.755
    }
  },
  // 20 個交錯發車格設定（P1 位於起跑線後方 14m 左側）
  grid: {
    count: 20,
    startBackM: 14,
    spacingM: 8,
    latOffset: 3.1,
    poleSide: -1
  },
  // 整圈官方看台清單（side: -1 左側, 1 右側）
  grandstands: [
    { name: 'Gold 1 Pit',       t: 0.992, side: -1, length: 85, extra: 9 },
    { name: 'Gold 9',           t: 0.024, side: -1, length: 65, extra: 9 },
    { name: 'Gold 6 Chicane',   t: 0.932, side: -1, length: 45, extra: 14 },
    { name: 'Gold 8 La Source', t: 0.048, side: -1, length: 48, extra: 10 },
    { name: 'Gold 7 La Source', t: 0.068, side: -1, length: 65, extra: 10 },
    { name: 'Silver 1 / GP2',   t: 0.098, side: -1, length: 75, extra: 10 },
    { name: 'Silver 2 FanZone', t: 0.128, side: -1, length: 65, extra: 10 },
    { name: 'Gold 3/4 EauRouge',t: 0.158, side: -1, length: 80, extra: 11 },
    { name: 'Gold 5 EauRouge',  t: 0.155, side: 1,  length: 60, extra: 10 },
    { name: 'Silver 7 Combes',  t: 0.345, side: -1, length: 55, extra: 11 },
    { name: 'Combes 1-4',       t: 0.435, side: -1, length: 95, extra: 11 },
    { name: 'Silver 4',         t: 0.468, side: -1, length: 50, extra: 11 },
    { name: 'Speed Corner',     t: 0.505, side: -1, length: 60, extra: 10 },
    { name: 'Silver 3 Pouhon',  t: 0.565, side: 1,  length: 65, extra: 11 },
    { name: 'Verstappen/S5-6',  t: 0.625, side: -1, length: 85, extra: 10 },
    { name: '17/27 Stavelot',   t: 0.725, side: -1, length: 60, extra: 11 }
  ],
  gantries: [],
  noTreeZones: [
    { tMin: 0.0, tMax: 0.10, side: 1 },
    { tMin: 0.94, tMax: 1.0, side: 1 }
  ]
};

function getElevation(t) {
  for (let i = 0; i < elevationProfile.length - 1; i++) {
    const [t0, h0] = elevationProfile[i];
    const [t1, h1] = elevationProfile[i + 1];
    if (t >= t0 && t <= t1) {
      const s = (1 - Math.cos(((t - t0) / (t1 - t0)) * Math.PI)) / 2;
      return h0 + (h1 - h0) * s;
    }
  }
  return elevationProfile[0][1];
}

export function buildTrackData() {
  const centerLon = 5.96858, centerLat = 50.43695;
  const latScale = 111320;
  const lonScale = 111320 * Math.cos(centerLat * Math.PI / 180);

  const flatPoints = rawCoords.map(([lon, lat]) => ({
    x: (lon - centerLon) * lonScale,
    z: -(lat - centerLat) * latScale
  }));

  let totalDist = 0;
  const dists = [0];
  for (let i = 1; i < flatPoints.length; i++) {
    totalDist += Math.hypot(flatPoints[i].x - flatPoints[i - 1].x, flatPoints[i].z - flatPoints[i - 1].z);
    dists.push(totalDist);
  }

  const points3D = flatPoints.map((p, i) => new THREE.Vector3(p.x, getElevation(dists[i] / totalDist), p.z));
  const curve = new THREE.CatmullRomCurve3(points3D, true, 'centripetal');

  const rawSamples = 20000;
  const rawPts = new Array(rawSamples + 1);
  const cumDist = new Float64Array(rawSamples + 1);
  rawPts[0] = curve.getPoint(0);
  cumDist[0] = 0;
  for (let i = 1; i <= rawSamples; i++) {
    const p = curve.getPoint(i / rawSamples);
    rawPts[i] = p;
    cumDist[i] = cumDist[i - 1] + p.distanceTo(rawPts[i - 1]);
  }
  const totalCurveLen = cumDist[rawSamples];

  const lutSize = 4000;
  const ds = totalCurveLen / lutSize;
  const lutPos = new Array(lutSize);
  let ptr = 0;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;

  for (let k = 0; k < lutSize; k++) {
    const targetD = (k / lutSize) * totalCurveLen;
    while (ptr < rawSamples - 1 && cumDist[ptr + 1] < targetD) ptr++;
    const segLen = cumDist[ptr + 1] - cumDist[ptr] || 1e-6;
    const frac = (targetD - cumDist[ptr]) / segLen;
    const pos = new THREE.Vector3().lerpVectors(rawPts[ptr], rawPts[ptr + 1], frac);
    lutPos[k] = pos;
    if (pos.x < minX) minX = pos.x; if (pos.x > maxX) maxX = pos.x;
    if (pos.y < minY) minY = pos.y; if (pos.y > maxY) maxY = pos.y;
    if (pos.z < minZ) minZ = pos.z; if (pos.z > maxZ) maxZ = pos.z;
  }

  const bounds = {
    minX, maxX, minY, maxY, minZ, maxZ,
    centerX: (minX + maxX) * 0.5,
    centerY: (minY + maxY) * 0.5,
    centerZ: (minZ + maxZ) * 0.5,
    span: Math.max(maxX - minX, maxZ - minZ)
  };

  const lutTan = new Array(lutSize);
  const lutRight = new Array(lutSize);
  const upVec = new THREE.Vector3(0, 1, 0);
  for (let k = 0; k < lutSize; k++) {
    const prev = lutPos[(k - 1 + lutSize) % lutSize];
    const next = lutPos[(k + 1) % lutSize];
    const tan = new THREE.Vector3().subVectors(next, prev).normalize();
    lutTan[k] = tan;
    lutRight[k] = new THREE.Vector3().crossVectors(tan, upVec).normalize();
  }

  // 純幾何曲率（帶方向：正右彎、負左彎），不綁定任何車輛物理
  const lutSignedKappa = new Float32Array(lutSize);
  const win = 9;
  for (let k = 0; k < lutSize; k++) {
    const tA = lutTan[(k - win + lutSize) % lutSize];
    const tB = lutTan[(k + win) % lutSize];
    const rK = lutRight[k];
    const lenA = Math.hypot(tA.x, tA.z) || 1;
    const lenB = Math.hypot(tB.x, tB.z) || 1;
    const nax = tA.x / lenA, naz = tA.z / lenA;
    const nbx = tB.x / lenB, nbz = tB.z / lenB;
    const dot = Math.max(-1, Math.min(1, nax * nbx + naz * nbz));
    const kappa = Math.acos(dot) / (2 * win * ds);
    const turnRight = (nbx - nax) * rK.x + (nbz - naz) * rK.z;
    lutSignedKappa[k] = (turnRight >= 0 ? 1 : -1) * kappa;
  }

  const baseWall = 12.2;
  const rawLeftWall = new Float32Array(lutSize).fill(baseWall);
  const rawRightWall = new Float32Array(lutSize).fill(baseWall);
  const lutLeftSurf = new Uint8Array(lutSize);
  const lutRightSurf = new Uint8Array(lutSize);

  for (let k = 0; k < lutSize; k++) {
    const t = k / lutSize;
    const sk = lutSignedKappa[k];
    const extra = Math.min(8.5, Math.abs(sk) * 750);
    if (sk > 0.002) rawLeftWall[k] = Math.max(rawLeftWall[k], baseWall + extra);
    if (sk < -0.002) rawRightWall[k] = Math.max(rawRightWall[k], baseWall + extra);

    for (const [t0, t1, lW, rW, lS, rS] of runoffZones) {
      if (t >= t0 && t <= t1) {
        rawLeftWall[k] = Math.max(rawLeftWall[k], lW);
        rawRightWall[k] = Math.max(rawRightWall[k], rW);
        if (lS > lutLeftSurf[k]) lutLeftSurf[k] = lS;
        if (rS > lutRightSurf[k]) lutRightSurf[k] = rS;
      }
    }
  }

  const lutLeftWall = new Float32Array(lutSize);
  const lutRightWall = new Float32Array(lutSize);
  const smR = 26;
  for (let k = 0; k < lutSize; k++) {
    let sumL = 0, sumR = 0;
    for (let j = -smR; j <= smR; j++) {
      const idx = (k + j + lutSize) % lutSize;
      sumL += rawLeftWall[idx]; sumR += rawRightWall[idx];
    }
    lutLeftWall[k] = sumL / (smR * 2 + 1);
    lutRightWall[k] = sumR / (smR * 2 + 1);
  }

  // 急彎內側護欄防折疊修正：當彎內半徑小於護欄距離時自動貼近 9.4m，消除 La Source 與 Bus Stop 內側穿模打結
  for (let k = 0; k < lutSize; k++) {
    const sk = lutSignedKappa[k];
    const absK = Math.abs(sk);
    if (absK > 0.04) {
      const safeInner = Math.max(9.4, 0.78 / absK);
      if (sk > 0) lutRightWall[k] = Math.min(lutRightWall[k], safeInner);
      else lutLeftWall[k] = Math.min(lutLeftWall[k], safeInner);
    }
  }

  const adaptiveIndices = [0];
  let lastIdx = 0, accumAngle = 0;
  for (let k = 1; k < lutSize; k++) {
    const tk = k / lutSize;
    const inSeam = (tk >= 0.958 && tk <= 0.965) || (tk >= 0.018 && tk <= 0.026)
      || (tk >= 0.042 && tk <= 0.050) || (tk >= 0.060 && tk <= 0.069);
    accumAngle += Math.acos(Math.max(-1, Math.min(1, lutTan[k - 1].dot(lutTan[k]))));
    const distSince = (k - lastIdx) * ds;
    if (inSeam || distSince >= 16 || (accumAngle >= 0.022 && distSince >= 3.0)) {
      adaptiveIndices.push(k); lastIdx = k; accumAngle = 0;
    }
  }
  adaptiveIndices.push(0);

  // 獨立座標系維修道 LUT（含 1 號彎內側 18m 真圓弧與平滑進出口漸縮寬度）
  function buildIndependentPitLut() {
    const tPt = (t, off) => {
      const idx = Math.floor((((t % 1) + 1) % 1) * lutSize) % lutSize;
      const p = lutPos[idx], r = lutRight[idx];
      return new THREE.Vector3(p.x + r.x * off, p.y, p.z + r.z * off);
    };

    // 用幾何切線與 18m 內切圓弧算出 1 號彎內側最順暢的出站彎道（不壓縮、不折角、不切主賽道）
    const pSfA = tPt(0.986, 16.8), pSfB = tPt(0.020, 16.8);
    const u1 = new THREE.Vector3(pSfB.x - pSfA.x, 0, pSfB.z - pSfA.z).normalize();
    const pDhA = tPt(0.046, 16.5), pDhB = tPt(0.062, 16.5);
    const u2 = new THREE.Vector3(pDhB.x - pDhA.x, 0, pDhB.z - pDhA.z).normalize();

    const P1 = tPt(0.015, 16.8), P2 = tPt(0.050, 16.5);
    const det = u1.x * (-u2.z) - u1.z * (-u2.x);
    const sInter = ((P2.x - P1.x) * (-u2.z) - (P2.z - P1.z) * (-u2.x)) / det;
    const V = new THREE.Vector3(P1.x + u1.x * sInter, 0, P1.z + u1.z * sInter);

    const cos2th = Math.max(-1, Math.min(1, (-u1.x) * u2.x + (-u1.z) * u2.z));
    const th = Math.acos(cos2th) * 0.5;
    const R = 18.0;
    const distVT = R / Math.tan(th);
    const T1 = new THREE.Vector3(V.x - u1.x * distVT, 0, V.z - u1.z * distVT);
    const T2 = new THREE.Vector3(V.x + u2.x * distVT, 0, V.z + u2.z * distVT);
    const bis = new THREE.Vector3(-u1.x + u2.x, 0, -u1.z + u2.z).normalize();
    const C = new THREE.Vector3(V.x + bis.x * (R / Math.sin(th)), 0, V.z + bis.z * (R / Math.sin(th)));

    const nearestY = (x, z) => {
      let bestD2 = Infinity, bestY = 44;
      for (let k = 0; k < lutSize; k += 4) {
        const dx = lutPos[k].x - x, dz = lutPos[k].z - z;
        const d2 = dx * dx + dz * dz;
        if (d2 < bestD2) { bestD2 = d2; bestY = lutPos[k].y; }
      }
      return bestY;
    };
    const yT1 = nearestY(T1.x, T1.z);
    const yT2 = nearestY(T2.x, T2.z);

    const a1 = Math.atan2(T1.z - C.z, T1.x - C.x);
    const a2 = Math.atan2(T2.z - C.z, T2.x - C.x);
    let da = a2 - a1;
    while (da > Math.PI) da -= Math.PI * 2;
    while (da < -Math.PI) da += Math.PI * 2;

    const arcPts = [0.0, 0.25, 0.5, 0.75, 1.0].map((f) => {
      const ang = a1 + da * f;
      return new THREE.Vector3(C.x + R * Math.cos(ang), yT1 + (yT2 - yT1) * f, C.z + R * Math.sin(ang));
    });

    // [pos3D, leftHalfW, rightHalfW]：從 T19 出口右側筆直平滑分岔進入維修道（對齊真實空拍圖）
    const ctrlSpec = [
      [tPt(0.9535,  6.5), 2.0, 0.15],
      [tPt(0.9595,  9.2), 2.5, 2.40],
      [tPt(0.9665, 13.0), 3.2, 4.00],
      [tPt(0.9745, 16.5), 5.8, 6.40],
      [tPt(0.985, 16.8), 6.5, 6.50],
      [tPt(0.002, 16.8), 6.5, 6.50],
      [tPt(0.014, 16.8), 6.5, 6.50],
      [arcPts[0],        4.0, 4.00],
      [arcPts[1],        3.8, 3.80],
      [arcPts[2],        3.8, 3.80],
      [arcPts[3],        3.8, 3.80],
      [arcPts[4],        3.8, 3.80],
      [tPt(0.056, 13.5), 3.4, 3.40],
      [tPt(0.064,  9.5), 2.6, 2.20],
      [tPt(0.072,  6.5), 2.2, 0.15]
    ];

    const ctrlPos = ctrlSpec.map(c => c[0]);
    const pCurve = new THREE.CatmullRomCurve3(ctrlPos, false, 'centripetal');
    const denseN = 1200;
    const densePts = pCurve.getPoints(denseN);
    const pCum = new Float64Array(denseN + 1);
    for (let i = 1; i <= denseN; i++) pCum[i] = pCum[i - 1] + densePts[i].distanceTo(densePts[i - 1]);
    const pitLen = pCum[denseN];

    const N = 240;
    const pitPos = new Array(N);
    let ptrP = 0;
    for (let i = 0; i < N; i++) {
      const td = (i / (N - 1)) * pitLen;
      while (ptrP < denseN - 1 && pCum[ptrP + 1] < td) ptrP++;
      const seg = pCum[ptrP + 1] - pCum[ptrP] || 1e-6;
      const frac = (td - pCum[ptrP]) / seg;
      pitPos[i] = new THREE.Vector3().lerpVectors(densePts[ptrP], densePts[ptrP + 1], frac);
    }

    const pitTan = new Array(N);
    const pitRight = new Array(N);
    for (let i = 0; i < N; i++) {
      const pA = pitPos[Math.max(0, i - 1)];
      const pB = pitPos[Math.min(N - 1, i + 1)];
      const t = new THREE.Vector3().subVectors(pB, pA).normalize();
      pitTan[i] = t;
      pitRight[i] = new THREE.Vector3().crossVectors(t, upVec).normalize();
    }

    const ancS = ctrlPos.map((cp) => {
      let bestI = 0, bestD2 = Infinity;
      for (let i = 0; i < N; i++) {
        const d2 = pitPos[i].distanceToSquared(cp);
        if (d2 < bestD2) { bestD2 = d2; bestI = i; }
      }
      return bestI / (N - 1);
    });

    const pitLeftW = new Float32Array(N);
    const pitRightW = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const s = i / (N - 1);
      let seg = 0;
      while (seg < ancS.length - 2 && ancS[seg + 1] < s) seg++;
      const span = Math.max(1e-5, ancS[seg + 1] - ancS[seg]);
      const u = Math.max(0, Math.min(1, (s - ancS[seg]) / span));
      const sm = u * u * (3 - 2 * u);
      pitLeftW[i] = ctrlSpec[seg][1] + (ctrlSpec[seg + 1][1] - ctrlSpec[seg][1]) * sm;
      pitRightW[i] = ctrlSpec[seg][2] + (ctrlSpec[seg + 1][2] - ctrlSpec[seg][2]) * sm;
    }

    function samplePit(s, outPos, outTan, outRight) {
      const w = Math.max(0, Math.min(1, s));
      const f = w * (N - 1);
      const i0 = Math.min(N - 2, Math.floor(f));
      const i1 = i0 + 1;
      const frac = f - i0;
      if (outPos) outPos.lerpVectors(pitPos[i0], pitPos[i1], frac);
      if (outTan) outTan.lerpVectors(pitTan[i0], pitTan[i1], frac).normalize();
      if (outRight) outRight.lerpVectors(pitRight[i0], pitRight[i1], frac).normalize();
      return {
        leftW: pitLeftW[i0] + (pitLeftW[i1] - pitLeftW[i0]) * frac,
        rightW: pitRightW[i0] + (pitRightW[i1] - pitRightW[i0]) * frac
      };
    }

    return { size: N, length: pitLen, pos: pitPos, tan: pitTan, right: pitRight, leftW: pitLeftW, rightW: pitRightW, samplePit };
  }

  const pitLut = buildIndependentPitLut();
  const pitLanePts = pitLut.pos;

  function sampleTrack(t, outPos, outTan, outRight) {
    const w = ((t % 1) + 1) % 1;
    const fIdx = w * lutSize;
    const i0 = Math.floor(fIdx) % lutSize;
    const i1 = (i0 + 1) % lutSize;
    const frac = fIdx - Math.floor(fIdx);
    outPos.lerpVectors(lutPos[i0], lutPos[i1], frac);
    if (outTan) outTan.lerpVectors(lutTan[i0], lutTan[i1], frac).normalize();
    if (outRight) outRight.lerpVectors(lutRight[i0], lutRight[i1], frac).normalize();
  }

  function sampleSignedKappa(t) {
    const w = ((t % 1) + 1) % 1;
    const fIdx = w * lutSize;
    const i0 = Math.floor(fIdx) % lutSize;
    const i1 = (i0 + 1) % lutSize;
    return lutSignedKappa[i0] + (lutSignedKappa[i1] - lutSignedKappa[i0]) * (fIdx - Math.floor(fIdx));
  }

  function sampleWall(t, sideSign) {
    const w = ((t % 1) + 1) % 1;
    const idx = Math.floor(w * lutSize) % lutSize;
    const arr = sideSign < 0 ? lutLeftWall : lutRightWall;
    const surf = sideSign < 0 ? lutLeftSurf[idx] : lutRightSurf[idx];
    return { limit: arr[idx] - 1.1, surface: surf };
  }

  return {
    config: trackConfig,
    pitLanePts,
    pitLut,
    bounds,
    totalCurveLen,
    lutSize,
    ds,
    lutPos,
    lutTan,
    lutRight,
    lutSignedKappa,
    lutLeftWall,
    lutRightWall,
    lutLeftSurf,
    lutRightSurf,
    adaptiveIndices,
    sampleTrack,
    sampleSignedKappa,
    sampleWall
  };
}