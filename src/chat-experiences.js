// Kinh nghiệm dùng riêng cho chat, do quản trị viên nhập hoặc duyệt.
import { SPECIES } from "./catalog.js";
import { clip, newId } from "./http/common.js";
import { store } from "./store.js";
import { chatRedactor } from "./chat-privacy.js";

const KIND = "chat-experiences";
const statuses = ["draft", "approved", "hidden"];
const normalize = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
  .replace(/đ/g, "d").replace(/[^a-z0-9]+/g, " ").trim();
const stopWords = new Set("ai anh ba ban ben bi ca can cho co cua da dang de em gi hay hoi khi khong la lam loai minh mot nao neu nen nhu nuoi qua roi sau the thi tom toi trong truoc ve voi".split(" "));
const words = (s) => new Set(s.split(" ").filter((w) => w.length > 1 && !stopWords.has(w)));

export const listChatExperiences = () => store.list(KIND);

export async function saveChatExperience(id, input, admin) {
  const original = id ? await store.get(KIND, id) : null;
  if (id && !original) return { status: 404, error: "Không tìm thấy kinh nghiệm." };
  const merged = { ...original, ...input };
  const status = merged.status ?? "draft";
  if (!statuses.includes(status)) return { status: 400, error: "Trạng thái kinh nghiệm không hợp lệ." };

  const sourceChatId = original?.sourceChatId || (!id ? clip(input?.sourceChatId, 80) : "");
  const source = sourceChatId ? await store.get("ai-chats", sourceChatId) : null;
  if (!id && sourceChatId && !source) return { status: 404, error: "Không tìm thấy câu trả lời AI gốc." };
  if (source?.off_topic === true) {
    return { status: 403, error: "Câu hỏi ngoài phạm vi không được dùng làm kinh nghiệm." };
  }
  if (!id && source && source.consentVersion !== 1) {
    return { status: 403, error: "Cuộc trò chuyện này chưa được đồng ý dùng làm kinh nghiệm." };
  }
  const author = source?.userId ? await store.get("users", source.userId) : null;
  const redact = chatRedactor(author?.name);
  const question = clip(redact(merged.question), 1000);
  const answer = clip(redact(merged.answer), 2000);
  const species = typeof merged.species === "string" && Object.hasOwn(SPECIES, merged.species) ? merged.species : "";
  const tags = [...new Set((Array.isArray(merged.tags) ? merged.tags : [])
    .map((tag) => clip(redact(tag), 80)).filter((tag) => normalize(tag)))].slice(0, 8);
  if (question.length < 2 || answer.length < 2 || !species) {
    return { status: 400, error: "Nhập câu hỏi mẫu, câu trả lời chuẩn và chọn loài nuôi." };
  }

  const updatedAt = new Date().toISOString();
  const value = { question, answer, species, tags, status, updatedAt };
  if (status === "approved") {
    value.approvedAt = updatedAt;
    value.approvedBy = admin.id || "quản trị chính";
  }
  if (original) {
    const saved = await store.update(KIND, id, (item) => Object.assign(item, value));
    if (!saved) return { status: 404, error: "Không tìm thấy kinh nghiệm." };
    return { id };
  }

  const newItem = { ...value, id: newId(), createdAt: updatedAt, ...(sourceChatId ? { sourceChatId } : {}) };
  await store.add(KIND, newItem);
  return { id: newItem.id };
}

export async function relatedChatExperiences({ species, message, disease }) {
  if (!Object.hasOwn(SPECIES, species)) return "";
  const query = normalize(`${message} ${disease || ""}`);
  if (!query) return "";
  const keywords = words(query);
  const contains = (phrase) => ` ${query} `.includes(` ${phrase} `);
  const candidates = await store.find(KIND, { species, status: "approved" });
  const ranked = candidates.filter((item) => item.approvedAt && item.approvedBy).map((item) => {
    const sampleWords = words(normalize(item.question));
    const matchedWords = [...keywords].filter((word) => sampleWords.has(word)).length;
    const matchedTags = item.tags.map(normalize).filter((tag) => tag && contains(tag)).length;
    return { item, score: matchedTags * 4 + (matchedWords >= 2 ? matchedWords : 0) };
  }).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score);
  return ranked.slice(0, 5).map(({ item }) =>
    `- Câu hỏi mẫu: ${item.question.slice(0, 350)}\n  Câu trả lời chuẩn: ${item.answer.slice(0, 700)}`
  ).join("\n");
}
