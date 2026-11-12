// Public-domain Scan the World/SMK scan. Geometry reduction and veil generated here.
// No Paligan geometry, animation data or shaders are used.
import fs from "node:fs";
import * as T from "three";
import { MeshBVH, acceleratedRaycast } from "three-mesh-bvh";

const source = fs.readFileSync("qa/source/david-scan.glb");
const jsonLength = source.readUInt32LE(12);
const doc = JSON.parse(source.subarray(20, 20 + jsonLength));
const bin = source.subarray(28 + jsonLength);
function accessor(i) {
  const a = doc.accessors[i],
    v = doc.bufferViews[a.bufferView];
  const offset = (v.byteOffset || 0) + (a.byteOffset || 0);
  return a.componentType === 5123
    ? new Uint16Array(bin.buffer, bin.byteOffset + offset, a.count)
    : new Float32Array(bin.buffer, bin.byteOffset + offset, a.count * 3);
}
function reduce(cell, cutoff, head = false) {
  const cells = new Map(),
    vertices = [],
    normals = [],
    samples = [],
    faces = [];
  for (const p of doc.meshes[0].primitives) {
    const pos = accessor(p.attributes.POSITION),
      normal = accessor(p.attributes.NORMAL),
      ids = accessor(p.indices);
    const remap = new Int32Array(pos.length / 3).fill(-1);
    for (let i = 0; i < pos.length; i += 3) {
      // Original scan is Z up, 395 mm high.
      const x = (pos[i] - 82.3) / 100;
      const y = pos[i + 2] / 100;
      const z = -(pos[i + 1] - 57) / 100;
      if (y < cutoff || (head && x > 0.25 && y < 3.6)) continue;
      const key = [x, y, z].map((v) => Math.round(v / cell)).join(",");
      let id = cells.get(key);
      if (id === undefined) {
        id = vertices.length / 3;
        cells.set(key, id);
        vertices.push(0, 0, 0);
        normals.push(0, 0, 0);
        samples.push(0);
      }
      const j = id * 3;
      vertices[j] += x;
      vertices[j + 1] += y;
      vertices[j + 2] += z;
      normals[j] += normal[i];
      normals[j + 1] += normal[i + 2];
      normals[j + 2] -= normal[i + 1];
      samples[id]++;
      remap[i / 3] = id;
    }
    for (let i = 0; i < ids.length; i += 3) {
      const a = remap[ids[i]],
        b = remap[ids[i + 1]],
        c = remap[ids[i + 2]];
      if (a >= 0 && b >= 0 && c >= 0 && a !== b && a !== c && b !== c)
        faces.push(a, b, c);
    }
  }
  for (let i = 0; i < samples.length; i++) {
    const j = i * 3;
    for (let axis = 0; axis < 3; axis++) vertices[j + axis] /= samples[i];
    const length = Math.hypot(normals[j], normals[j + 1], normals[j + 2]);
    if (length)
      for (let axis = 0; axis < 3; axis++) normals[j + axis] /= length;
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  g.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
  g.setIndex(faces);
  return g;
}
function write(name, geometry) {
  const p = geometry.getAttribute("position").array,
    n = geometry.getAttribute("normal").array;
  const i = geometry.index.array;
  const header = Buffer.alloc(8);
  header.writeUInt32LE(p.length / 3);
  header.writeUInt32LE(i.length, 4);
  const out = Buffer.concat([
    header,
    Buffer.from(p.buffer),
    Buffer.from(n.buffer),
    Buffer.from(i.buffer),
  ]);
  fs.writeFileSync(`public/models/${name}.bin`, out);
  console.log(name, p.length / 3, i.length / 3, out.length);
}
const full = reduce(0.009, 0.1);
write("david-body", full);
const bust = reduce(0.0028, 3.12, true);
bust.computeBoundingBox();
console.log("bust bounds", bust.boundingBox);
// Center on the head rather than the raised hand at the side of the scan.
bust.translate(0.12, -3.53, 0);
bust.scale(3.4, 3.4, 3.4);

function faceSamples(segments, min, max, focus) {
  // Concentrate vertices near the face and let the broad folds use larger cells.
  return Float32Array.from({ length: segments + 1 }, (_, i) => {
    const t = (i / segments) * 2 - 1;
    const extent = t < 0 ? focus - min : max - focus;
    return focus + extent * t * (0.38 + 0.62 * t * t);
  });
}

function veil(base, angle, name, width, height, offsetY, faceStartsAt) {
  const g = base.clone().rotateY(angle);
  g.boundsTree = new MeshBVH(g);
  const mesh = new T.Mesh(g, new T.MeshBasicMaterial({ side: T.DoubleSide }));
  mesh.raycast = acceleratedRaycast;
  mesh.updateMatrixWorld();
  const ray = new T.Raycaster();
  ray.firstHitOnly = true;
  const cols = 256,
    rows = 254;
  const stride = cols + 1;
  let field = new Float32Array((cols + 1) * (rows + 1));
  const contact = new Uint8Array(field.length);
  const scannedNormals = new Float32Array(field.length * 3);
  const clearance = new Float32Array(field.length).fill(Infinity);
  const interior = new Float32Array(field.length);
  g.computeBoundingBox();
  const faceY = (g.boundingBox.max.y + faceStartsAt) / 2;
  const sculpture = g.getAttribute("position");
  let faceX = 0,
    faceVertices = 0;
  for (let i = 0; i < sculpture.count; i++) {
    if (sculpture.getY(i) > faceY) {
      faceX += sculpture.getX(i);
      faceVertices++;
    }
  }
  faceX /= Math.max(1, faceVertices);
  const gridX = faceSamples(cols, -width / 2, width / 2, faceX);
  const gridY = faceSamples(
    rows,
    offsetY - height / 2,
    offsetY + height / 2,
    faceY,
  ).reverse();
  const rayOrigin = new T.Vector3();
  const rayDirection = new T.Vector3(0, 0, -1);
  for (let y = 0; y <= rows; y++)
    for (let x = 0; x <= cols; x++) {
      ray.set(rayOrigin.set(gridX[x], gridY[y], 10), rayDirection);
      const hit = ray.intersectObject(mesh)[0],
        index = y * (cols + 1) + x;
      field[index] = hit ? hit.point.z + 0.07 : -0.55;
      contact[index] = hit ? 1 : 0;
      if (hit) {
        clearance[index] = 0;
        interior[index] = Infinity;
        hit.normal?.toArray(scannedNormals, index * 3);
      }
    }
  // Bridge tiny holes and isolated spikes from the scan before shaping the cloth.
  for (let y = 1; y < rows; y++) {
    for (let x = 1; x < cols; x++) {
      const i = y * stride + x;
      const adjacent = [i - 1, i + 1, i - stride, i + stride];
      if (!adjacent.every((j) => contact[j])) continue;
      const heights = adjacent.map((j) => field[j]);
      const low = Math.min(...heights),
        high = Math.max(...heights);
      if (high - low > 0.16) continue;
      if (contact[i] && field[i] >= low - 0.08 && field[i] <= high + 0.08)
        continue;
      field[i] = heights.reduce((sum, height) => sum + height, 0) / 4;
      contact[i] = 1;
      clearance[i] = 0;
      interior[i] = Infinity;
      for (let axis = 0; axis < 3; axis++) {
        scannedNormals[i * 3 + axis] =
          adjacent.reduce((sum, j) => sum + scannedNormals[j * 3 + axis], 0) /
          4;
      }
    }
  }
  // Spread loose folds gradually away from the contact edge.
  const dx = gridX.slice(1).map((x, i) => x - gridX[i]);
  const dy = gridY.slice(0, -1).map((y, i) => y - gridY[i + 1]);
  for (const distance of [clearance, interior]) {
    for (let y = 0; y <= rows; y++) {
      for (let x = 0; x <= cols; x++) {
        const i = y * stride + x;
        if (x > 0)
          distance[i] = Math.min(distance[i], distance[i - 1] + dx[x - 1]);
        if (y > 0)
          distance[i] = Math.min(distance[i], distance[i - stride] + dy[y - 1]);
      }
    }
    for (let y = rows; y >= 0; y--) {
      for (let x = cols; x >= 0; x--) {
        const i = y * stride + x;
        if (x < cols)
          distance[i] = Math.min(distance[i], distance[i + 1] + dx[x]);
        if (y < rows)
          distance[i] = Math.min(distance[i], distance[i + stride] + dy[y]);
      }
    }
  }
  const weights = new Float32Array(field.length * 4);
  const detail = new Float32Array(field.length);
  for (let y = 1; y < rows; y++) {
    for (let x = 1; x < cols; x++) {
      const i = y * stride + x;
      const left = dx[x - 1],
        right = dx[x];
      const top = dy[y - 1],
        bottom = dy[y];
      const wx = 1 / (left + right),
        wy = 1 / (top + bottom);
      const total = wx / left + wx / right + wy / top + wy / bottom;
      weights.set(
        [
          wx / left / total,
          wx / right / total,
          wy / top / total,
          wy / bottom / total,
        ],
        i * 4,
      );
      detail[i] =
        T.MathUtils.smoothstep(interior[i], 0.055, 0.18) *
        T.MathUtils.smoothstep(
          gridY[y],
          faceStartsAt - 0.12,
          faceStartsAt + 0.12,
        );
    }
  }
  function neighborMean(i) {
    const j = i * 4;
    return (
      field[i - 1] * weights[j] +
      field[i + 1] * weights[j + 1] +
      field[i - stride] * weights[j + 2] +
      field[i + stride] * weights[j + 3]
    );
  }
  // Tension spreads out from contact with the sculpture into the hanging sheet.
  // Keep the face as a collision constraint while relaxing the surrounding fabric.
  for (let pass = 0; pass < 1350; pass++) {
    const next = field.slice();
    for (let y = 1; y < rows; y++)
      for (let x = 1; x < cols; x++) {
        const i = y * (cols + 1) + x;
        if (!contact[i]) next[i] = neighborMean(i);
      }
    field = next;
  }
  // The cheek, eyelids, nose and lips keep the scanned contours. Relax the
  // larger loose areas further to avoid a hard edge around the sculpture.
  for (let pass = 0; pass < 26; pass++) {
    const next = field.slice();
    for (let y = 1; y < rows; y++)
      for (let x = 1; x < cols; x++) {
        const i = y * (cols + 1) + x;
        const relaxation = T.MathUtils.lerp(
          pass < 12 ? 0.68 : 0.14,
          0.48,
          detail[i],
        );
        next[i] = T.MathUtils.lerp(field[i], neighborMean(i), relaxation);
      }
    field = next;
  }
  const cloth = new T.PlaneGeometry(width, height, cols, rows);
  const positions = cloth.getAttribute("position");
  for (let i = 0; i < positions.count; i++) {
    const x = gridX[i % stride],
      y = gridY[Math.floor(i / stride)];
    // Broad tension folds fall away from the crown, outside the contact surface.
    const outside = T.MathUtils.smoothstep(clearance[i], 0.08, 0.52);
    const folds =
      Math.sin(x * 3.8 + y * 1.2) * 0.08 + Math.sin(x * 7.2 - y * 0.7) * 0.025;
    positions.setXYZ(i, x, y, field[i] + outside * folds);
  }
  cloth.computeVertexNormals();
  const normals = cloth.getAttribute("normal");
  const clothNormals = normals.clone();
  const veilNormal = new T.Vector3(),
    scanNormal = new T.Vector3(),
    filtered = new T.Vector3(),
    neighbor = new T.Vector3();
  // Average the scan's fine normal variations over the folds of the fabric.
  // The measured nose, jaw and brow still set the surface position.
  let faceNormals = scannedNormals;
  const hairline = T.MathUtils.lerp(faceStartsAt, g.boundingBox.max.y, 0.64);
  for (let pass = 0; pass < 24; pass++) {
    const next = faceNormals.slice();
    for (let i = stride; i < faceNormals.length / 3 - stride; i++) {
      if (detail[i] === 0) continue;
      if (pass >= 14 && gridY[Math.floor(i / stride)] < hairline) continue;
      scanNormal.fromArray(faceNormals, i * 3).normalize();
      if (!scanNormal.lengthSq()) continue;
      filtered.copy(scanNormal).multiplyScalar(1.4);
      for (const j of [i - 1, i + 1, i - stride, i + stride]) {
        if (!contact[j] || Math.abs(field[i] - field[j]) > 0.12) continue;
        neighbor.fromArray(faceNormals, j * 3).normalize();
        if (scanNormal.dot(neighbor) > 0.2) filtered.add(neighbor);
      }
      filtered.normalize().toArray(next, i * 3);
    }
    faceNormals = next;
  }
  for (let y = 1; y < rows; y++) {
    for (let x = 1; x < cols; x++) {
      const i = y * stride + x;
      veilNormal.fromBufferAttribute(clothNormals, i);
      if (detail[i] > 0) {
        scanNormal.fromArray(faceNormals, i * 3).normalize();
        if (scanNormal.lengthSq()) {
          veilNormal.lerp(scanNormal, detail[i] * 0.7).normalize();
        }
      } else if (clearance[i] > 0 && clearance[i] < 0.55) {
        // Soften row-to-row transitions in the loose fabric next to the silhouette.
        filtered.copy(veilNormal).multiplyScalar(2);
        for (const j of [i - 1, i + 1, i - stride, i + stride]) {
          if (!contact[j])
            filtered.add(neighbor.fromBufferAttribute(clothNormals, j));
        }
        veilNormal.lerp(filtered.normalize(), 0.55).normalize();
      }
      normals.setXYZ(i, veilNormal.x, veilNormal.y, veilNormal.z);
    }
  }
  write(name, cloth);
}
veil(bust, -0.75, "veil-head", 5.8, 5.8, 0.3, -0.24);
veil(bust, -0.24, "veil-head-left", 5.8, 5.8, 0.3, -0.24);
veil(bust, -1.0, "veil-head-right", 5.8, 5.8, 0.3, -0.24);
const body = full.clone().translate(0, -2.9, 0).scale(1.4, 1.4, 1.4);
veil(body, -0.08, "veil-body", 7.2, 8, -0.2, 0.7);
