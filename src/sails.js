// Sails: square sails on yards, headsails/staysails on stays, spanker on gaff and boom.
// Each sail has a "set" value: 1 = set and drawing, 0 = furled.
import * as THREE from 'three';
import { mats } from './materials.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { deckY, railTop, halfBreadth } from './config.js';
import { reefDepth } from './sailing.js';

const _m = new THREE.Matrix4();
const _m2 = new THREE.Matrix4();
const _v = new THREE.Vector3();

// Transform a point from `from` object space into `to` object space (both under the same root).
export function xform(p, from, to, out = new THREE.Vector3()) {
  out.copy(p);
  from.localToWorld(out);
  return to.worldToLocal(out);
}

function sailGeometry(nu, nv) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nu * nv * 3), 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(nu * nv * 2), 2));
  const idx = [];
  for (let j = 0; j < nv - 1; j++) for (let i = 0; i < nu - 1; i++) {
    const a = j * nu + i, b = a + 1, c = a + nu, d = c + 1;
    idx.push(a, b, d, a, d, c);
  }
  g.setIndex(idx);
  return g;
}

const smooth = (t) => t * t * (3 - 2 * t);

// A sail furled on its yard: fat in the bunt, lumpy between the gaskets that hold it, with
// the gaskets themselves (axis along y, like a capsule).
export function furledSail(L, R) {
  const M = mats();
  const prof = [];
  const n = 60, gap = 1.35;
  for (let i = 0; i <= n; i++) {
    const y = -L / 2 + (i / n) * L, t = (2 * y) / L;
    const bunt = 0.5 + 0.5 * Math.pow(Math.max(0, 1 - t * t), 0.7);
    const lump = 0.9 + 0.1 * Math.abs(Math.sin((Math.PI * y) / gap));
    const end = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(t), 8)));
    prof.push(new THREE.Vector2(Math.max(0.001, R * bunt * lump * end), y));
  }
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.LatheGeometry(prof, 12), M.furl);
  body.castShadow = true;
  g.add(body);
  const rings = [];
  for (let y = gap * Math.ceil(-L / 2 / gap + 0.3); y < L / 2 - 0.3; y += gap) {
    const t = (2 * y) / L;
    const r = R * (0.5 + 0.5 * Math.pow(Math.max(0, 1 - t * t), 0.7)) * 0.9;
    rings.push(new THREE.TorusGeometry(r, 0.022, 4, 14).rotateX(Math.PI / 2).translate(0, y, 0));
  }
  if (rings.length) g.add(new THREE.Mesh(mergeGeometries(rings), M.rope));
  return g;
}

export class SquareSail {
  // foot: { yard } (clews at the yardarms of the yard below) or { drop } (course: metres below the yard)
  constructor(name, yard, foot, fullness) {
    const M = mats();
    this.name = name;
    this.yard = yard;
    this.foot = foot;
    this.fullness = fullness;
    // Upper sails are cut with a curved foot to clear the stays.
    this.roach = foot.yard ? 0.13 : 0.03;
    this.NU = 21; this.NV = 17;
    this.geo = sailGeometry(this.NU, this.NV);
    this.mesh = new THREE.Mesh(this.geo, M.canvas);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    yard.group.add(this.mesh);
    const fl = yard.L * 0.86;
    const fr = Math.min(0.38, 0.12 + yard.L * 0.009);
    this.furl = furledSail(fl, fr * 1.15);
    this.furl.rotation.x = Math.PI / 2;
    this.furl.position.set(0.12, yard.r + fr * 0.7, 0);
    yard.group.add(this.furl);
    this.set = -1;
  }

  // reefs: how many are taken in. The yard has been lowered to match (see applyYards), and the
  // part of the sail above the reef band is rolled up along it.
  update(set, wind, time, luff = 0, reefs = 0) {
    const NU = this.NU, NV = this.NV, y = this.yard;
    this.setNow = set;
    const rf = this.rf = this.reef ? reefDepth(this.mastName, reefs) : 0;
    const show = set > 0.015;
    this.mesh.visible = show;
    const fs = Math.max(1 - smooth(Math.min(1, set / 0.35)), rf ? 0.3 + 0.7 * rf : 0);
    this.furl.visible = fs > 0.02;
    this.furl.scale.set(Math.max(0.05, fs), 1, Math.max(0.05, fs));
    if (!show) return;

    const hw = y.L * 0.465;
    const H0 = new THREE.Vector3(0, -y.r, -hw), H1 = new THREE.Vector3(0, -y.r, hw);
    let F0, F1;
    if (this.foot.yard) {
      const ly = this.foot.yard;
      const lw = ly.L * 0.465;
      F0 = xform(new THREE.Vector3(0, ly.r, -lw), ly.group, y.group);
      F1 = xform(new THREE.Vector3(0, ly.r, lw), ly.group, y.group);
    } else {
      const d = this.foot.drop();
      F0 = new THREE.Vector3(0.6, -d, -hw * 0.74);
      F1 = new THREE.Vector3(0.6, -d, hw * 0.74);
    }
    const height = (F0.y + F1.y) / 2 * -1;
    this.height = Math.max(1, height);
    // The foot is hollowed enough to clear the top (or crosstrees) and the stay that starts there.
    const hollow = this.clearY ? Math.min(0.38, Math.max(this.roach, (this.clearY - y.group.position.y + height) / height)) : this.roach;
    const belly = this.fullness * wind * set ** 2.5 * (1 - 0.45 * Math.min(1, Math.abs(y.group.rotation.y) / 0.9)); // spilt as she is clewed up, and hauled flatter the sharper she is braced
    const pos = this.geo.attributes.position.array, uv = this.geo.attributes.uv.array;
    const ripple = Math.sin(time * 2.1 + y.L) * 0.04 * wind;
    for (let j = 0; j < NV; j++) {
      const v = j / (NV - 1);
      for (let i = 0; i < NU; i++) {
        const u = i / (NU - 1);
        const k = j * NU + i;
        const hx = H0.x + (H1.x - H0.x) * u, hy = H0.y + (H1.y - H0.y) * u, hz = H0.z + (H1.z - H0.z) * u;
        const roach = Math.sin(Math.PI * u) * hollow * height;
        const fx = F0.x + (F1.x - F0.x) * u, fy = F0.y + (F1.y - F0.y) * u + roach, fz = F0.z + (F1.z - F0.z) * u;
        const vv = v * set;
        let x = hx + (fx - hx) * vv;
        let py = hy + (fy - hy) * vv;
        let z = hz + (fz - hz) * vv;
        // Billow: zero at the head, deepest in the middle.
        const b = Math.sin(Math.PI * u) ** 0.75 * Math.sin(Math.PI * (0.03 + 0.8 * v)) ** 0.85;
        z -= (2 * u - 1) * Math.abs(H1.z - H0.z) * 0.022 * Math.sin(Math.PI * v) * set; // the leeches are drawn in a little by the pull of the belly
        x += belly * b * (1 + ripple * Math.sin(u * 9 + time * 3));
        // Gathering wrinkles while clewing up.
        x += (1 - set) * 0.25 * Math.sin(u * Math.PI * 14) * v * Math.sin(Math.PI * u);
        // ...and held forward in bights by the buntlines, clear of the sheets that come down behind.
        if (set < 1) x += (this.foot.yard || this.mastName !== 'fore' ? (this.foot.yard ? 0.48 : 0.6) : 0) * Math.sqrt(Math.sin(Math.PI * set)) * smooth(Math.min(1, v * (this.reef ? 1.15 : 4))) * (this.foot.yard ? smooth(Math.min(1, Math.hypot(Math.min(u, 1 - u), 1 - v) * 5)) : 1);
        // Tension wrinkles fanning in from the clews.
        for (const cu of [0, 1]) {
          const d = Math.hypot(u - cu, (v - 1) * 0.7);
          if (d < 0.35) x += belly * 0.06 * Math.sin(d * 45 + Math.atan2(v - 1, u - cu) * 6) * (1 - d / 0.35);
        }
        // Shivering when the wind is too far forward to fill her.
        if (luff > 0) x += luff * 0.3 * (0.5 + 0.5 * Math.sin(time * 9 + u * 7 + v * 4)) * Math.sin(Math.PI * u) * v;
        pos[k * 3] = x; pos[k * 3 + 1] = py; pos[k * 3 + 2] = z;
        uv[k * 2] = z / 2;
        uv[k * 2 + 1] = this.reef ? 1 - (rf + (1 - rf) * v) : py / 4;
      }
    }
    if (this.colliders?.length || this.stays?.length) this.drape(pos);
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.uv.needsUpdate = true;
    this.geo.computeVertexNormals();
  }

  // Canvas cannot pass behind the shrouds and backstays, nor through the stays ahead: each point is told how far forward it must
  // at least, and how far it may at most, be moved. Between those the cloth finds its own way, as evenly as it can (every point is
  // drawn to the middle of its neighbours), held at its yard and its clews: so it lies in one sweep, and not in a crease.
  drape(pos) {
    const { NU, NV } = this, toSpace = _m.copy(this.space.matrixWorld).invert().multiply(this.yard.group.matrixWorld), back = _m2.copy(toSpace).invert(), P = _v, n = NU * NV;
    this.moved ??= new Float32Array(n); this.least ??= new Float32Array(n); this.most ??= new Float32Array(n); const { moved: D, least, most } = this;
    const margin = 0.2 + (this.kind === 'topsail' ? 0.45 : 0.25) * this.setNow, yard = !!this.foot.yard, gathered = yard ? smooth(Math.min(1, this.setNow / 0.4)) : 1; // clewed up, the canvas lies along its yard
    let any = false;
    for (let k = 0; k < n; k++) {
      P.set(pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]).applyMatrix4(toSpace);
      const u = (k % NU) / (NU - 1), v = Math.floor(k / NU) / (NV - 1), free = smooth(Math.min(1, v * (yard ? 8 : 3.5))) * (yard ? smooth(Math.min(1, Math.hypot(Math.min(u, 1 - u), 1 - v) * 7)) : 1);
      let lo = -1e3, hi = 1e3;
      for (const [a, b] of this.colliders) {
        if (P.y < Math.min(a.y, b.y) || P.y > Math.max(a.y, b.y) || Math.sign(P.z) !== Math.sign(a.z)) continue;
        const t = (P.y - a.y) / (b.y - a.y), sx = a.x + (b.x - a.x) * t, off = Math.abs(P.z) - Math.abs(a.z + (b.z - a.z) * t);
        // Beyond the shrouds a yard braced sharp runs aft of them, and the canvas with it; but a course hangs forward of its shrouds
        // altogether, for they spread wider than its foot.
        const w = Math.max(0, 1 + (off < 0 ? off / 1.6 : yard ? -off / 2.2 : 0)); if (w <= 0) continue;
        const short = sx + margin - P.x; if (short > 0) lo = Math.max(lo, short * w * w * (3 - 2 * w));
      }
      for (const [a, b] of this.stays || []) {
        if (P.y < Math.min(a.y, b.y) || P.y > Math.max(a.y, b.y)) continue;
        const t = (P.y - a.y) / (b.y - a.y), over = P.x - (a.x + (b.x - a.x) * t - 0.3), w = 1 - Math.min(1, Math.abs(P.z - a.z - (b.z - a.z) * t) / 2.2);
        if (w > 0 && over > 0) hi = Math.min(hi, -over * w * w * (3 - 2 * w));
      }
      // Nor may it be pressed back into the mast behind it.
      for (const [a, b, r] of this.spars || []) if (P.y > a.y && P.y < b.y) { const short = a.x + (b.x - a.x) * (P.y - a.y) / (b.y - a.y) + r + 0.15 - P.x, w = 1 - Math.min(1, Math.max(0, Math.abs(P.z) - 0.5) / 1.2); if (w > 0) lo = Math.max(lo, short * w - 1e3 * (1 - w)); }
      least[k] = lo > -900 && lo <= 0 ? lo : lo > 0 ? lo * free : -1e3; most[k] = hi < 0 ? hi * free : 1e3; if (lo > 0 || hi < 0) any = true;
    }
    if (!any) { D.fill(0); return; }
    const even = yard || this.mastName !== 'fore' ? 0.2485 : 0.241; // (the fore course gives way more where it is touched, and keeps clear of the spritsail braces)
    D.fill(0); // (from the beginning each time, so that nothing hangs over from a moment ago)
    for (let turn = 0; turn < 48; turn++) for (let j = 1; j < NV; j++) for (let i = 0; i < NU; i++) {
      const k = j * NU + i; if (yard && j === NV - 1 && (i === 0 || i === NU - 1)) { D[k] = 0; continue; }
      const l = i ? D[k - 1] : D[k + 1], r = i < NU - 1 ? D[k + 1] : D[k - 1], up = D[k - NU], dn = j < NV - 1 ? D[k + NU] : D[k - NU];
      D[k] = Math.max(least[k], Math.min(most[k], D[k] + 1.55 * ((l + r + up + dn) * even - D[k])));
    }
    for (let k = NU; k < n; k++) if (Math.abs(D[k]) > 1e-4) { const d = D[k] * gathered; P.set(pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]).applyMatrix4(toSpace); P.x += d; P.applyMatrix4(back); pos[k * 3] = P.x; pos[k * 3 + 1] = P.y; pos[k * 3 + 2] = P.z; }
  }
}

// Triangular headsail / staysail in ship-body space.
export class StaySail {
  constructor(name, parent, tack, head, clew, fullness) {
    this.name = name;
    this.tack = tack; this.head = head; this.clew = clew;
    this.fullness = fullness;
    this.NU = 15; this.NV = 15;
    this.geo = sailGeometry(this.NU, this.NV);
    this.mesh = new THREE.Mesh(this.geo, mats().canvas);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    parent.add(this.mesh);
  }

  update(set, wind, time, side = 1) {
    this.mesh.visible = set > 0.015;
    if (!this.mesh.visible) return;
    const T = this.tack, Hd = T.clone().lerp(this.head, set);
    // Clew goes to whichever side is leeward.
    const clew = this.clew.clone();
    clew.z = Math.abs(clew.z) * side;
    const C = T.clone().lerp(clew, 0.15 + 0.85 * set);
    this.side = side;
    const n = new THREE.Vector3().subVectors(Hd, T).cross(new THREE.Vector3().subVectors(C, T)).normalize();
    if (n.z * side < 0) n.negate();
    const luff = Hd.distanceTo(T);
    const belly = this.fullness * wind * set * luff * 0.095, foot = C.distanceTo(T);
    const pos = this.geo.attributes.position.array, uv = this.geo.attributes.uv.array;
    const NU = this.NU, NV = this.NV;
    const p = new THREE.Vector3(), a = new THREE.Vector3();
    for (let j = 0; j < NV; j++) {
      const s = j / (NV - 1); // toward the head
      for (let i = 0; i < NU; i++) {
        const r = i / (NU - 1); // luff -> leech
        a.copy(T).lerp(C, r);
        p.copy(a).lerp(Hd, s);
        // Cut hollow in the leech and round in the foot, and fullest a third of the way back from the luff.
        p.addScaledVector(_v.subVectors(T, C).normalize(), foot * 0.045 * set * r * Math.sin(Math.PI * s)); p.y -= foot * 0.05 * set * Math.sin(Math.PI * r) * (1 - s) ** 3;
        const b = Math.sin(Math.PI * r ** 0.75) * Math.sin(Math.PI * Math.min(1, s * 0.86 + 0.12)) * (1 - s * 0.4);
        p.addScaledVector(n, belly * b * (1 + 0.03 * Math.sin(time * 3 + r * 8)));
        const k = j * NU + i;
        pos[k * 3] = p.x; pos[k * 3 + 1] = p.y; pos[k * 3 + 2] = p.z;
        uv[k * 2] = r * T.distanceTo(this.clew) / 2;
        uv[k * 2 + 1] = s * luff / 4;
      }
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.uv.needsUpdate = true;
    this.geo.computeVertexNormals();
  }
}

// Spanker: quadrilateral between gaff and boom, brailed in toward the mast when furled.
export class Spanker {
  constructor(mast, gaff, boom) {
    this.name = 'spanker';
    this.mast = mast; this.gaff = gaff; this.boom = boom;
    this.NU = 12; this.NV = 12;
    this.geo = sailGeometry(this.NU, this.NV);
    this.mesh = new THREE.Mesh(this.geo, mats().canvas);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    mast.group.add(this.mesh);
    const M = mats();
    this.brail = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 1, 4, 8), M.furl);
    this.brail.castShadow = true;
    mast.group.add(this.brail);
  }

  update(set, wind, time, side = 1) {
    const g = this.mast.group;
    const throat = xform(new THREE.Vector3(0.3, -0.15, 0), this.gaff.group, g);
    const peak = xform(new THREE.Vector3(this.gaff.L - 0.3, -0.15, 0), this.gaff.group, g);
    const tack = xform(new THREE.Vector3(0.3, 0.2, 0), this.boom.group, g);
    const clew = xform(new THREE.Vector3(this.boom.L - 2.0, 0.2, 0), this.boom.group, g);
    // Brailed sail bundle hangs along the mast.
    const bs = 1 - smooth(Math.min(1, set / 0.4));
    this.brail.visible = bs > 0.02;
    const mid = throat.clone().lerp(tack, 0.5).add(new THREE.Vector3(-0.5, 0, 0));
    this.brail.position.copy(mid);
    this.brail.scale.set(bs, (throat.y - tack.y - 0.7) / 1.7, bs);
    this.mesh.visible = set > 0.015;
    if (!this.mesh.visible) return;
    const n = new THREE.Vector3(0, 0, side);
    const pos = this.geo.attributes.position.array, uv = this.geo.attributes.uv.array;
    const NU = this.NU, NV = this.NV;
    const lo = new THREE.Vector3(), hi = new THREE.Vector3(), p = new THREE.Vector3();
    const belly = 1.4 * wind * set;
    for (let j = 0; j < NV; j++) {
      const v = j / (NV - 1);
      for (let i = 0; i < NU; i++) {
        const u = (i / (NU - 1)) * set;
        lo.copy(tack).lerp(clew, u);
        hi.copy(throat).lerp(peak, u);
        p.copy(lo).lerp(hi, v);
        const back = Math.min(1, u / Math.max(set, 0.01)), b = Math.sin(Math.PI * back ** 0.8) * Math.sin(Math.PI * (0.08 + 0.84 * v));
        p.x += 0.4 * set * back * Math.sin(Math.PI * v); // the leech is cut a little hollow
        p.addScaledVector(n, belly * b + (1 - set) * 0.2 * Math.sin(u * 30));
        const k = j * NU + i;
        pos[k * 3] = p.x; pos[k * 3 + 1] = p.y; pos[k * 3 + 2] = p.z;
        uv[k * 2] = p.x / 2;
        uv[k * 2 + 1] = p.y / 4;
      }
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.uv.needsUpdate = true;
    this.geo.computeVertexNormals();
  }
}

// Studding sail: set outboard of a square sail, between the yardarm above and the boom end
// of the yard below (or, for a lower studding sail, a boom swung out from the ship's side).
export class StunSail {
  constructor(name, yard, footYard, side, lower = null) {
    this.name = name;
    this.yard = yard; this.footYard = footYard; this.side = side; this.lower = lower;
    this.NU = 8; this.NV = 10;
    this.geo = sailGeometry(this.NU, this.NV);
    this.mesh = new THREE.Mesh(this.geo, mats().canvas);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    yard.group.add(this.mesh);
    // The small yard its head is bent to, which its halyard hoists by the middle.
    this.headYard = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 8).translate(0, 0.5, 0).rotateZ(-Math.PI / 2), mats().spar);
    this.headYard.castShadow = true; this.headYard.name = 'stunsail_yard';
    yard.group.add(this.headYard);
    if (lower) {
      // The lower studding-sail boom, swung out from the fore channels.
      this.boom = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 1, 8).translate(0, 0.5, 0).rotateZ(-Math.PI / 2), mats().spar);
      this.boom.castShadow = true;
      lower.parent.add(this.boom);
    }
  }

  update(set, wind, time) {
    const on = set > 0.02;
    this.mesh.visible = on;
    this.headYard.visible = on;
    if (this.boom) this.boom.visible = on;
    if (!on) return;
    const y = this.yard, sd = this.side;
    const L = y.L, inner = L * 0.465, boomEnd = L / 2 + 2.4 * y.mast.scale;
    const wHead = Math.min(boomEnd - inner + 0.6, L * 0.32);
    const H0 = new THREE.Vector3(0.25, -y.r, sd * inner);
    const H1 = new THREE.Vector3(0.25, -y.r, sd * (inner + wHead * set));
    const e0 = H0.clone().add(new THREE.Vector3(0, 0.05, -sd * 0.12)), e1 = H1.clone().add(new THREE.Vector3(0, 0.05, sd * 0.2));
    this.headYard.position.copy(e0); this.headYard.scale.set(e0.distanceTo(e1), 1, 1);
    this.headYard.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), e1.sub(e0).normalize());
    let F0, F1;
    if (this.footYard) {
      const fy = this.footYard;
      const fEnd = fy.L / 2 + 2.4 * fy.mast.scale;
      F0 = xform(new THREE.Vector3(0.25, fy.r, sd * fy.L * 0.465), fy.group, y.group);
      F1 = xform(new THREE.Vector3(0.25, fy.r, sd * (fy.L * 0.465 + (fEnd - fy.L * 0.465) * set)), fy.group, y.group);
    } else {
      // Lower studding sail: foot spread by the boom out from the side.
      const { root, dropTo, reach } = this.lower;
      const zIn = inner * 0.78 + 0.6;
      F0 = new THREE.Vector3(0.6, -dropTo(), sd * zIn);
      F1 = new THREE.Vector3(0.6, -dropTo(), sd * (zIn + reach * set));
      const a = xform(root.clone(), this.lower.parent, this.lower.parent);
      const b = xform(F1.clone(), y.group, this.lower.parent);
      this.boom.position.copy(a);
      this.boom.scale.set(a.distanceTo(b), 1, 1);
      this.boom.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), b.clone().sub(a).normalize());
    }
    const pos = this.geo.attributes.position.array, uv = this.geo.attributes.uv.array;
    const NU = this.NU, NV = this.NV;
    const p = new THREE.Vector3(), hi = new THREE.Vector3(), lo = new THREE.Vector3();
    for (let j = 0; j < NV; j++) {
      const v = j / (NV - 1);
      for (let i = 0; i < NU; i++) {
        const u = i / (NU - 1);
        hi.copy(H0).lerp(H1, u);
        lo.copy(F0).lerp(F1, u);
        p.copy(hi).lerp(lo, v);
        p.x += 1.6 * wind * set * Math.sin(Math.PI * u) * Math.sin(Math.PI * 0.88 * v); // (its head is laced to its yard)
        const k = j * NU + i;
        pos[k * 3] = p.x; pos[k * 3 + 1] = p.y; pos[k * 3 + 2] = p.z;
        uv[k * 2] = p.z / 2;
        uv[k * 2 + 1] = p.y / 4;
      }
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.uv.needsUpdate = true;
    this.geo.computeVertexNormals();
  }
}

// Build every sail for the rig.
export function buildSails(rig, body) {
  const sails = { square: [], stay: [], spanker: null };
  const full = { course: 2.3, topsail: 2.8, topgallant: 1.65, royal: 1.1 };
  for (const mast of Object.values(rig.masts)) {
    const Y = mast.yards;
    const add = (key, footYard) => {
      if (!Y[key]) return;
      if (!footYard && key !== 'course') return;
      const foot = footYard ? { yard: footYard } : {
        drop: () => {
          const yy = Y.course.group.position.y;
          return yy - (railTop(mast.x) + 2.2);
        },
      };
      const s = new SquareSail(`${mast.name}-${key}`, Y[key], foot, full[key] * mast.scale * (mast.name === 'fore' ? 0.85 : 1));
      s.mastName = mast.name; s.kind = key;
      if (key === 'topsail') s.clearY = mast.h.topY + 1.0;
      if (key === 'topgallant') s.clearY = mast.h.crossY + 0.4;
      if (key === 'royal') s.clearY = mast.h.tgHead + 0.4;
      if (key === 'topsail') { s.reef = true; s.mesh.material = mast.name === 'mizzen' ? mats().canvasReefMizzen : mats().canvasReef; }
      sails.square.push(s);
    };
    if (mast.name !== 'mizzen') add('course');
    add('topsail', Y.course);
    add('topgallant', Y.topsail);
    add('royal', Y.topgallant);
  }

  // Spritsail under the bowsprit.
  {
    const y = rig.spritYard;
    const s = new SquareSail('spritsail', y, { drop: () => 3.0 }, 0.8);
    s.kind = 'sprit';
    sails.square.push(s);
  }

  // Headsails & staysails (points in rig/body space).
  const fore = rig.masts.fore, main = rig.masts.main, miz = rig.masts.mizzen;
  rig.group.updateMatrixWorld(true);
  const stay = (name, tack, head, clew, f) => {
    const s = new StaySail(name, rig.group, tack, head, clew, f);
    s.kind = name;
    sails.stay.push(s);
  };
  const on = (name, t) => { const [a, b] = rig.stays[name]; return b.clone().lerp(a, t); }; // t up from the foot of the stay
  const V = (x, y, z) => new THREE.Vector3(x, y, z), qd = deckY('qd', 24);
  stay('foreTopmastStaysail', on('fore topmast stay', 0.04), on('fore topmast stay', 0.73), V(fore.x + 4.5, qd + 5.0, 1.8), 0.62);
  stay('jib', on('jib stay', 0.05), on('jib stay', 0.78), V(fore.x + 7.0, qd + 8.0, 4.0), 1.0);
  stay('flyingJib', on('flying jib stay', 0.04), on('flying jib stay', 0.62), V(fore.x + 10.5, qd + 13, 6.0), 0.9);
  stay('mainTopmastStaysail', on('main topmast stay', 0.14), on('main topmast stay', 0.85), V(main.x + 4.5, main.h.topY + 1.5, 0.6), 0.9);
  stay('mizzenStaysail', on('mizzen topmast stay', 0.2), on('mizzen topmast stay', 0.8), V(miz.x + 3, miz.h.topY + 0.5, 0.6), 0.8);

  sails.spanker = new Spanker(miz, rig.gaff, rig.boom);

  // Studding sails on the fore and main: topmast and topgallant both sides; lower on the fore.
  sails.stun = [];
  for (const mast of [fore, main]) {
    const Y = mast.yards;
    for (const side of [1, -1]) {
      const add = (kind, s) => { s.kind = kind; s.mastName = mast.name; sails.stun.push(s); };
      add('stunTop', new StunSail(`${mast.name}-topmast-stunsail`, Y.topsail, Y.course, side));
      add('stunTg', new StunSail(`${mast.name}-topgallant-stunsail`, Y.topgallant, Y.topsail, side));
      if (mast === fore) {
        const yc = deckY('upper', mast.x) + 1.95;
        add('stunLower', new StunSail(`fore-lower-stunsail`, Y.course, null, side, {
          parent: rig.group,
          root: new THREE.Vector3(mast.x + 0.5, yc + 0.4, side * (halfBreadth(mast.x + 0.5, yc) + 0.9)),
          dropTo: () => Y.course.group.position.y - (railTop(mast.x) + 1.4),
          reach: 7.5,
        }));
      }
    }
  }
  // Which sail each piece of canvas is, for the label mode.
  for (const s of [...sails.square, ...sails.stay, sails.spanker, ...sails.stun]) {
    s.mesh.userData.part = 'sail'; s.mesh.userData.sail = s.name;
    for (const m of [s.furl?.children[0], s.brail]) if (m) { m.userData.part = 'furledSail'; m.userData.sail = s.name; }
    if (s.furl?.children[1]) { s.furl.children[1].userData.part = 'gasket'; s.furl.children[1].userData.sail = s.name; }
    for (const m of [s.headYard, s.boom]) if (m?.isMesh) { m.userData.part = m === s.boom ? 'lowerStunBoom' : 'stunYard'; m.userData.sail = s.name; }
  }
  return sails;
}
