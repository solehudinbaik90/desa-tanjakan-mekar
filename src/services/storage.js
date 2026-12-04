// Penyimpanan lokal (pengganti database/server pada situs asli)
// Semua data form (survei, buku tamu, masukan, poling) disimpan di localStorage.

const PREFIX = 'datagoe:'

export function read(key, fallback = null) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function write(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function push(key, item) {
  const list = read(key, [])
  list.push(item)
  write(key, list)
  return list
}
