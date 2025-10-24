// Wrapper para LocalStorage
const KEY = 'projeto-spa-itens';

export const store = {
  all() {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  },
  add(item) {
    const data = store.all();
    data.push({ id: crypto.randomUUID(), createdAt: Date.now(), ...item });
    localStorage.setItem(KEY, JSON.stringify(data));
  },
  remove(id) {
    const data = store.all().filter(x => x.id !== id);
    localStorage.setItem(KEY, JSON.stringify(data));
  },
  clear() {
    localStorage.removeItem(KEY);
  },
  count() {
    return store.all().length;
  }
};
