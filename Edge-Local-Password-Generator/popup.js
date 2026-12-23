const $ = (id) => document.getElementById(id);

const CHARSETS = {
  upper: "ABCDEFGHJKLMNPQRSTUVWXYZ",
  lower: "abcdefghijkmnopqrstuvwxyz",
  number: "23456789"
};

// Rejection sampling avoids modulo bias. The source is Web Crypto.
function randomIndex(max) {
  const range = 0x100000000;
  const limit = Math.floor(range / max) * max;
  const value = new Uint32Array(1);
  do {
    crypto.getRandomValues(value);
  } while (value[0] >= limit);
  return value[0] % max;
}

function randomChar(chars) {
  return chars[randomIndex(chars.length)];
}

function secureShuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function getSelectedSets() {
  const sets = [];
  for (const key of Object.keys(CHARSETS)) {
    if ($(key).checked) sets.push(CHARSETS[key]);
  }
  if ($("symbol").checked) {
    const symbols = [...new Set([...$("symbols").value])].join("");
    if (!symbols) throw new Error("已勾选特殊字符，请至少填写一个符号。");
    sets.push(symbols);
  }
  return sets;
}

function estimateStrength(password, sets) {
  const poolSize = sets.reduce((sum, set) => sum + set.length, 0);
  const bits = password.length * Math.log2(Math.max(poolSize, 1));
  let label = "较弱";
  let width = 25;
  if (bits >= 100) { label = "很强"; width = 100; }
  else if (bits >= 75) { label = "强"; width = 78; }
  else if (bits >= 50) { label = "中等"; width = 53; }
  $("strengthText").textContent = label;
  $("strengthBar").style.width = `${width}%`;
  // This is a rough entropy estimate, not a guarantee of password safety.
}

function generate() {
  const length = Number($("length").value);
  if (!Number.isInteger(length) || length < 8 || length > 128) {
    $("status").textContent = "密码长度必须是 8–128 之间的整数。";
    return;
  }

  let sets;
  try {
    sets = getSelectedSets();
  } catch (error) {
    $("status").textContent = error.message;
    return;
  }

  if (sets.length === 0) {
    $("status").textContent = "请至少选择一种字符类型。";
    return;
  }
  if (length < sets.length) {
    $("status").textContent = `长度至少需要 ${sets.length} 位，才能覆盖每种已选字符。`;
    return;
  }

  const pool = [...new Set(sets.join(""))].join("");
  const chars = sets.map(randomChar);
  while (chars.length < length) chars.push(randomChar(pool));
  const password = secureShuffle(chars).join("");

  $("password").value = password;
  $("password").type = "password";
  $("toggleVisibility").textContent = "◉";
  estimateStrength(password, sets);
  $("status").textContent = "已生成；关闭扩展窗口后密码不会被保存。";
}

async function copyPassword() {
  if (!$("password").value) generate();
  const value = $("password").value;
  if (!value) return;

  try {
    await navigator.clipboard.writeText(value);
    $("status").textContent = "已复制。请注意剪贴板可能被其他应用读取。";
  } catch {
    $("password").focus();
    $("password").select();
    $("status").textContent = "自动复制不可用，请按 Ctrl+C 复制。";
  }
}

$("generate").addEventListener("click", generate);
$("copy").addEventListener("click", copyPassword);
$("toggleVisibility").addEventListener("click", () => {
  const showing = $("password").type === "text";
  $("password").type = showing ? "password" : "text";
  $("toggleVisibility").textContent = showing ? "◉" : "◎";
});
$("length").addEventListener("input", () => setLength($("length").value));
$("length").addEventListener("change", () => generate());
$("lengthRange").addEventListener("input", () => {
  setLength($("lengthRange").value);
  generate();
});
for (const id of ["upper", "lower", "number", "symbol", "symbols"]) {
  $(id).addEventListener("change", generate);
}
$("symbols").addEventListener("input", () => {
  if ($("symbol").checked) generate();
});

generate();function setLength(value) {
  const parsed = Number(value);
  const next = Number.isFinite(parsed) ? Math.round(parsed) : 8;
  const clamped = Math.max(8, Math.min(128, next));
  $("length").value = clamped;
  $("lengthRange").value = clamped;
  return clamped;
}

