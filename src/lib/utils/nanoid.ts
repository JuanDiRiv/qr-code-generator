export function nanoid(size = 10) {
  const chars = "0123456789abcdefghijklmnopqrstuvwxyz";
  let out = "";
  for (let i = 0; i < size; i++)
    out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}
