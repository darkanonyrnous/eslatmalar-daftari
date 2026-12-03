import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from './config';

const COLOR = '#4F46E5';
const Tab = createBottomTabNavigator();

// Token xotirada saqlanadi — har bir so'rovga qo'shib yuboriladi.
let authToken = null;
// Token yaroqsiz bo'lsa (401) — App ni chiqish holatiga o'tkazuvchi callback.
let onUnauthorized = null;

// ---------- API bilan ishlash (fetch) ----------
async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (authToken) headers.Authorization = `Bearer ${authToken}`;

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });

  // Token eskirgan/yaroqsiz — foydalanuvchini chiqaramiz.
  if (res.status === 401) {
    if (onUnauthorized) onUnauthorized();
    throw new Error('Qaytadan kiring');
  }
  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Server xatosi');
  return data;
}

// ---------- Ekran 1: eslatmalar ro'yxati ----------
function NotesScreen({ notes, tags, loading, error, search, setSearch, activeTag, setActiveTag, onDelete, onEdit, onReload }) {
  return (
    <View style={styles.screen}>
      <TextInput
        style={styles.input}
        placeholder="Qidirish (sarlavha yoki matn)..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Teg bo'yicha filtr tugmalari */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
        <Pressable
          style={[styles.chip, activeTag === '' && styles.chipActive]}
          onPress={() => setActiveTag('')}
        >
          <Text style={[styles.chipText, activeTag === '' && styles.chipTextActive]}>Hammasi</Text>
        </Pressable>
        {tags.map((tag) => (
          <Pressable
            key={tag.id}
            style={[styles.chip, activeTag === tag.name && styles.chipActive]}
            onPress={() => setActiveTag(tag.name)}
          >
            <Text style={[styles.chipText, activeTag === tag.name && styles.chipTextActive]}>
              #{tag.name}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {loading && <ActivityIndicator color={COLOR} style={{ marginTop: 20 }} />}
      {error ? (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
          <Pressable style={styles.button} onPress={onReload}>
            <Text style={styles.buttonText}>Qayta urinish</Text>
          </Pressable>
        </View>
      ) : null}

      {!loading && !error && notes.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.empty}>Eslatma topilmadi.</Text>
        </View>
      ) : null}

      <FlatList
        contentContainerStyle={styles.list}
        data={notes}
        keyExtractor={(note) => String(note.id)}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => onEdit(item)}>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              {item.body ? <Text style={styles.cardBody}>{item.body}</Text> : null}
              <View style={styles.cardTags}>
                {item.tags.map((t) => (
                  <Text key={t.id} style={styles.tag}>
                    #{t.name}
                  </Text>
                ))}
              </View>
            </View>
            <Pressable hitSlop={10} onPress={() => onDelete(item)}>
              <Ionicons name="trash-outline" size={22} color="#DC2626" />
            </Pressable>
          </Pressable>
        )}
      />
    </View>
  );
}

// ---------- Ekran 2: yangi eslatma ----------
function AddScreen({ onAdd, navigation }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tagsText, setTagsText] = useState('');

  async function save() {
    if (!title.trim()) {
      Alert.alert('Sarlavha majburiy');
      return;
    }
    const tags = tagsText.split(',').map((t) => t.trim()).filter(Boolean);
    try {
      await onAdd({ title: title.trim(), body: body.trim(), tags });
      setTitle('');
      setBody('');
      setTagsText('');
      navigation.navigate('Eslatmalar');
    } catch (e) {
      Alert.alert('Xatolik', e.message);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.form}>
      <Text style={styles.label}>Sarlavha</Text>
      <TextInput
        style={styles.input}
        placeholder="Masalan: Hisobotni yakunlash"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Matn</Text>
      <TextInput
        style={[styles.input, styles.textarea]}
        placeholder="Eslatma matni..."
        value={body}
        onChangeText={setBody}
        multiline
      />

      <Text style={styles.label}>Teglar (vergul bilan ajrating)</Text>
      <TextInput
        style={styles.input}
        placeholder="ish, o'qish, shaxsiy"
        value={tagsText}
        onChangeText={setTagsText}
      />

      <Pressable style={styles.button} onPress={save}>
        <Ionicons name="save-outline" size={20} color="#fff" />
        <Text style={styles.buttonText}>Saqlash</Text>
      </Pressable>
    </ScrollView>
  );
}

// ---------- Ekran 3: teglar ----------
function TagsScreen({ tags, onAddTag, onDeleteTag }) {
  const [name, setName] = useState('');

  async function add() {
    if (!name.trim()) return;
    try {
      await onAddTag(name.trim());
      setName('');
    } catch (e) {
      Alert.alert('Xatolik', e.message);
    }
  }

  return (
    <View style={styles.screen}>
      <View style={styles.row}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Yangi teg nomi"
          value={name}
          onChangeText={setName}
        />
        <Pressable style={styles.smallButton} onPress={add}>
          <Text style={styles.buttonText}>Qo'shish</Text>
        </Pressable>
      </View>

      <FlatList
        contentContainerStyle={styles.list}
        data={tags}
        keyExtractor={(tag) => String(tag.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>#{item.name}</Text>
              <Text style={styles.cardBody}>{item._count?.notes ?? 0} ta eslatma</Text>
            </View>
            <Pressable hitSlop={10} onPress={() => onDeleteTag(item)}>
              <Ionicons name="trash-outline" size={22} color="#DC2626" />
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

// ---------- Tahrirlash oynasi (Modal) ----------
function EditModal({ note, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tagsText, setTagsText] = useState('');

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setBody(note.body || '');
      setTagsText(note.tags.map((t) => t.name).join(', '));
    }
  }, [note]);

  async function save() {
    if (!title.trim()) {
      Alert.alert('Sarlavha majburiy');
      return;
    }
    const tags = tagsText.split(',').map((t) => t.trim()).filter(Boolean);
    try {
      await onSave(note.id, { title: title.trim(), body: body.trim(), tags });
      onClose();
    } catch (e) {
      Alert.alert('Xatolik', e.message);
    }
  }

  return (
    <Modal visible={!!note} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.modalBg}>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Eslatmani tahrirlash</Text>

          <Text style={styles.label}>Sarlavha</Text>
          <TextInput style={styles.input} value={title} onChangeText={setTitle} />

          <Text style={styles.label}>Matn</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            value={body}
            onChangeText={setBody}
            multiline
          />

          <Text style={styles.label}>Teglar</Text>
          <TextInput style={styles.input} value={tagsText} onChangeText={setTagsText} />

          <View style={styles.modalActions}>
            <Pressable style={[styles.button, styles.buttonLight, { flex: 1 }]} onPress={onClose}>
              <Text style={[styles.buttonText, { color: '#374151' }]}>Bekor</Text>
            </Pressable>
            <Pressable style={[styles.button, { flex: 1 }]} onPress={save}>
              <Text style={styles.buttonText}>Saqlash</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

// ---------- Kirish / Ro'yxatdan o'tish ekrani ----------
function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isLogin = mode === 'login';

  async function submit() {
    setError('');
    if (!email.trim() || !password) {
      setError('Email va parolni kiriting');
      return;
    }
    if (!isLogin && !name.trim()) {
      setError('Ismni kiriting');
      return;
    }
    setLoading(true);
    try {
      const path = isLogin ? '/api/auth/login' : '/api/auth/register';
      const body = isLogin
        ? { email: email.trim(), password }
        : { name: name.trim(), email: email.trim(), password };
      const data = await api(path, { method: 'POST', body: JSON.stringify(body) });
      await onAuth(data.token, data.user);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.authWrap}>
      <Text style={styles.authLogo}>📒</Text>
      <Text style={styles.authAppTitle}>Eslatmalar daftari</Text>
      <Text style={styles.authSubtitle}>{isLogin ? 'Hisobingizga kiring' : "Yangi hisob yarating"}</Text>

      {error ? <Text style={styles.authError}>{error}</Text> : null}

      {!isLogin && (
        <>
          <Text style={styles.label}>Ism</Text>
          <TextInput style={styles.input} placeholder="Ismingiz" value={name} onChangeText={setName} />
        </>
      )}

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="siz@example.com"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Parol</Text>
      <TextInput
        style={styles.input}
        placeholder={isLogin ? '••••••' : 'Kamida 6 ta belgi'}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Pressable style={styles.button} onPress={submit} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>{isLogin ? 'Kirish' : "Ro'yxatdan o'tish"}</Text>
        )}
      </Pressable>

      <Pressable onPress={() => { setMode(isLogin ? 'register' : 'login'); setError(''); }}>
        <Text style={styles.authSwitch}>
          {isLogin ? "Hisobingiz yo'qmi? Ro'yxatdan o'ting" : 'Hisobingiz bormi? Kiring'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

// ---------- Asosiy ilova ----------
export default function App() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(true); // saqlangan tokenni tekshirish
  const [notes, setNotes] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('');
  const [editing, setEditing] = useState(null); // tahrirlanayotgan eslatma

  // Teglarni yuklash
  async function loadTags() {
    try {
      const data = await api('/api/tags');
      setTags(data);
    } catch {
      // teglar yuklanmasa ham ilova ishlaydi
    }
  }

  // Eslatmalarni yuklash (teg + qidiruv bo'yicha). Oflayn kesh ham yangilanadi.
  async function loadNotes() {
    setLoading(true);
    setError('');
    try {
      const query = [];
      if (activeTag) query.push(`tag=${encodeURIComponent(activeTag)}`);
      if (search) query.push(`search=${encodeURIComponent(search)}`);
      const qs = query.length ? `?${query.join('&')}` : '';
      const data = await api(`/api/notes${qs}`);
      setNotes(data);
      // Filtrsiz holatni keyingi ochilish uchun saqlaymiz
      if (!activeTag && !search) {
        await AsyncStorage.setItem('notes', JSON.stringify(data));
      }
    } catch (e) {
      // Serverga ulanib bo'lmasa — oxirgi saqlangan ro'yxatni ko'rsatamiz
      const saved = await AsyncStorage.getItem('notes');
      if (saved) {
        setNotes(JSON.parse(saved));
        setError('Internet/server yo\'q — oxirgi saqlangan ro\'yxat ko\'rsatilmoqda.');
      } else {
        setError(`Serverga ulanib bo'lmadi. config.js dagi API_URL ni tekshiring.`);
      }
    } finally {
      setLoading(false);
    }
  }

  // Chiqish: tokenni o'chiramiz, keshni tozalaymiz (boshqa foydalanuvchi ko'rmasligi uchun).
  async function logout() {
    authToken = null;
    await AsyncStorage.multiRemove(['token', 'notes']);
    setToken(null);
    setUser(null);
    setNotes([]);
    setTags([]);
    setActiveTag('');
    setSearch('');
  }

  // Kirish/ro'yxatdan o'tish muvaffaqiyatli bo'lganda.
  async function handleAuth(newToken, newUser) {
    authToken = newToken;
    await AsyncStorage.setItem('token', newToken);
    setUser(newUser);
    setToken(newToken);
  }

  // Ilova ochilganda — saqlangan tokenni tekshiramiz (avtomatik kirish).
  useEffect(() => {
    onUnauthorized = () => { logout(); };
    (async () => {
      const saved = await AsyncStorage.getItem('token');
      if (saved) {
        authToken = saved;
        setToken(saved);
        try {
          const me = await api('/api/auth/profile');
          setUser(me);
        } catch {
          await logout();
        }
      }
      setBooting(false);
    })();
    return () => { onUnauthorized = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Kirgandan so'ng teglar + oflayn kesh
  useEffect(() => {
    if (!token) return;
    (async () => {
      const saved = await AsyncStorage.getItem('notes');
      if (saved) setNotes(JSON.parse(saved));
      loadTags();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // Teg yoki qidiruv o'zgarsa — qayta yuklaymiz (faqat kirgan bo'lsa)
  useEffect(() => {
    if (!token) return;
    loadNotes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTag, search, token]);

  // Eslatma qo'shish
  async function addNote(data) {
    await api('/api/notes', { method: 'POST', body: JSON.stringify(data) });
    await loadNotes();
    await loadTags();
  }

  // Eslatmani yangilash
  async function updateNote(id, data) {
    await api(`/api/notes/${id}`, { method: 'PATCH', body: JSON.stringify(data) });
    await loadNotes();
    await loadTags();
  }

  // Eslatmani o'chirish
  function deleteNote(note) {
    Alert.alert('O\'chirish', `"${note.title}" o'chirilsinmi?`, [
      { text: 'Bekor', style: 'cancel' },
      {
        text: 'O\'chirish',
        style: 'destructive',
        onPress: async () => {
          await api(`/api/notes/${note.id}`, { method: 'DELETE' });
          await loadNotes();
          await loadTags();
        },
      },
    ]);
  }

  // Teg qo'shish / o'chirish
  async function addTag(name) {
    await api('/api/tags', { method: 'POST', body: JSON.stringify({ name }) });
    await loadTags();
  }

  function deleteTag(tag) {
    Alert.alert('O\'chirish', `#${tag.name} o'chirilsinmi?`, [
      { text: 'Bekor', style: 'cancel' },
      {
        text: 'O\'chirish',
        style: 'destructive',
        onPress: async () => {
          await api(`/api/tags/${tag.id}`, { method: 'DELETE' });
          await loadTags();
          await loadNotes();
        },
      },
    ]);
  }

  // Yuklanmoqda (saqlangan token tekshirilmoqda)
  if (booting) {
    return (
      <View style={[styles.screen, styles.center, { flex: 1 }]}>
        <ActivityIndicator color={COLOR} size="large" />
      </View>
    );
  }

  // Kirmagan — login/registr ekrani
  if (!token) {
    return <AuthScreen onAuth={handleAuth} />;
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerTitleAlign: 'center',
          tabBarActiveTintColor: COLOR,
          tabBarIcon: ({ color, size }) => {
            const icons = { Eslatmalar: 'list', Yangi: 'add-circle', Teglar: 'pricetags' };
            return <Ionicons name={icons[route.name]} size={size} color={color} />;
          },
          headerRight: () => (
            <Pressable hitSlop={10} onPress={logout} style={{ marginRight: 16 }}>
              <Ionicons name="log-out-outline" size={24} color={COLOR} />
            </Pressable>
          ),
        })}
      >
        <Tab.Screen name="Eslatmalar">
          {() => (
            <NotesScreen
              notes={notes}
              tags={tags}
              loading={loading}
              error={error}
              search={search}
              setSearch={setSearch}
              activeTag={activeTag}
              setActiveTag={setActiveTag}
              onDelete={deleteNote}
              onEdit={setEditing}
              onReload={loadNotes}
            />
          )}
        </Tab.Screen>
        <Tab.Screen name="Yangi">
          {({ navigation }) => <AddScreen onAdd={addNote} navigation={navigation} />}
        </Tab.Screen>
        <Tab.Screen name="Teglar">
          {() => <TagsScreen tags={tags} onAddTag={addTag} onDeleteTag={deleteTag} />}
        </Tab.Screen>
      </Tab.Navigator>

      {/* Tahrirlash oynasi */}
      <EditModal note={editing} onClose={() => setEditing(null)} onSave={updateNote} />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f1f5f9', padding: 12 },
  center: { alignItems: 'center', justifyContent: 'center', padding: 24 },
  empty: { color: '#6B7280' },
  error: { color: '#DC2626', textAlign: 'center', marginBottom: 10 },

  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 8,
  },
  textarea: { height: 90, textAlignVertical: 'top' },

  chips: { flexGrow: 0, marginBottom: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#fff',
    marginRight: 8,
    height: 38,
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: COLOR, borderColor: COLOR },
  chipText: { color: '#374151' },
  chipTextActive: { color: '#fff' },

  list: { paddingBottom: 24 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardText: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '600' },
  cardBody: { color: '#4B5563', marginTop: 2 },
  cardTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 6 },
  tag: { color: COLOR, backgroundColor: '#EEF2FF', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, fontSize: 13, overflow: 'hidden' },

  form: { padding: 16, gap: 4 },
  label: { fontWeight: '600', marginTop: 8, marginBottom: 2 },

  row: { flexDirection: 'row', gap: 8, alignItems: 'flex-start' },

  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLOR,
    borderRadius: 10,
    padding: 14,
    marginTop: 12,
  },
  buttonLight: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#E5E7EB' },
  smallButton: {
    backgroundColor: COLOR,
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: 'center',
    height: 48,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: '#f1f5f9', padding: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  modalTitle: { fontSize: 18, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  modalActions: { flexDirection: 'row', gap: 10 },

  // Kirish / ro'yxatdan o'tish
  authWrap: { flexGrow: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f1f5f9' },
  authLogo: { fontSize: 48, textAlign: 'center' },
  authAppTitle: { fontSize: 24, fontWeight: '700', textAlign: 'center', marginTop: 8 },
  authSubtitle: { color: '#6B7280', textAlign: 'center', marginTop: 4, marginBottom: 20 },
  authError: { color: '#DC2626', backgroundColor: '#FEE2E2', padding: 10, borderRadius: 8, marginBottom: 12, textAlign: 'center' },
  authSwitch: { color: COLOR, textAlign: 'center', marginTop: 16, fontWeight: '600' },
});
