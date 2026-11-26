// Ghi file .zip thẳng ra luồng (stream) không cần thư viện ngoài. Ảnh JPEG đã nén sẵn nên lưu "store" (không nén
// lại), ghi từng file một nên bộ nhớ không phình dù kho có nhiều ảnh. Tên file UTF-8 (mở được trên Windows / macOS).
import { crc32 } from "node:zlib";

const dosTime = (d) => ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)) & 0xffff;
const dosDate = (d) => (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xffff;

/**
 * Tạo trình ghi zip trên [out] (có write(buffer) trả Promise hoặc boolean, và end()).
 * Dùng: const z = zipWriter(res); await z.add("a/b.jpg", buffer); …; await z.finish();
 */
export function zipWriter(out) {
  const central = [];
  let offset = 0;
  const write = (buf) =>
    new Promise((resolve, reject) => {
      offset += buf.length;
      const ok = out.write(buf, (err) => (err ? reject(err) : undefined));
      if (ok === false && out.once) out.once("drain", resolve);
      else resolve();
    });
  return {
    async add(name, data, date = new Date()) {
      const nameBuf = Buffer.from(name, "utf8");
      const crc = crc32(data) >>> 0;
      const h = Buffer.alloc(30);
      h.writeUInt32LE(0x04034b50, 0);
      h.writeUInt16LE(20, 4); // phiên bản cần để giải nén
      h.writeUInt16LE(0x0800, 6); // tên file UTF-8
      h.writeUInt16LE(0, 8); // lưu nguyên, không nén
      h.writeUInt16LE(dosTime(date), 10);
      h.writeUInt16LE(dosDate(date), 12);
      h.writeUInt32LE(crc, 14);
      h.writeUInt32LE(data.length, 18);
      h.writeUInt32LE(data.length, 22);
      h.writeUInt16LE(nameBuf.length, 26);
      h.writeUInt16LE(0, 28);
      const at = offset;
      await write(Buffer.concat([h, nameBuf]));
      await write(data);
      central.push({ nameBuf, crc, size: data.length, at, date });
    },
    async finish() {
      const start = offset;
      for (const e of central) {
        const c = Buffer.alloc(46);
        c.writeUInt32LE(0x02014b50, 0);
        c.writeUInt16LE(20, 4);
        c.writeUInt16LE(20, 6);
        c.writeUInt16LE(0x0800, 8);
        c.writeUInt16LE(0, 10);
        c.writeUInt16LE(dosTime(e.date), 12);
        c.writeUInt16LE(dosDate(e.date), 14);
        c.writeUInt32LE(e.crc, 16);
        c.writeUInt32LE(e.size, 20);
        c.writeUInt32LE(e.size, 24);
        c.writeUInt16LE(e.nameBuf.length, 28);
        c.writeUInt32LE(e.at, 42);
        await write(Buffer.concat([c, e.nameBuf]));
      }
      const end = Buffer.alloc(22);
      end.writeUInt32LE(0x06054b50, 0);
      end.writeUInt16LE(central.length, 8);
      end.writeUInt16LE(central.length, 10);
      end.writeUInt32LE(offset - start, 12);
      end.writeUInt32LE(start, 16);
      await write(end);
      out.end();
    },
  };
}
