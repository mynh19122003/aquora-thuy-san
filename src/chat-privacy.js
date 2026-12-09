// Lọc thông tin liên hệ trước khi đưa văn bản chat vào lời nhắc.
const phone = /(?<![\p{L}\d])(?:\+?84[\s.()-]*\d|0[\s.()-]*[35789])(?:[\s.()-]*\d){8}(?!\d)/gu;
const selfIntroduction = /(?:tên (?:tôi|em|mình|anh|chị) là|họ (?:và )?tên\s*:)\s*[^\n,.!?;:]{1,80}/giu;
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const unaccent = (value) => value.normalize("NFD").replace(/\p{M}/gu, "").replace(/[đĐ]/g, (c) => c === "Đ" ? "D" : "d");

export function chatRedactor(name) {
  const normalized = String(name || "").normalize("NFC").trim();
  const names = [...new Set([normalized, unaccent(normalized)])].filter(Boolean);
  const pattern = names.map((n) => n.split(/\s+/).map(escapeRegex).join("\\s+")).join("|");
  const knownName = pattern ? new RegExp(`(?<![\\p{L}\\p{M}])(?:${pattern})(?![\\p{L}\\p{M}])`, "giu") : null;
  return (text) => {
    const filtered = String(text || "").normalize("NFC")
      .replace(phone, "[số điện thoại đã ẩn]")
      .replace(selfIntroduction, "[tên đã ẩn]");
    return knownName ? filtered.replace(knownName, "[tên đã ẩn]") : filtered;
  };
}
