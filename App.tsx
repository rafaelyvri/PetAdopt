import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
  Dimensions,
} from 'react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;

// ─── DADOS JSON ───────────────────────────────────────────────────
const PETS: Pet[] = [
  {
    id: '1',
    name: 'Bolinha',
    breed: 'Vira-lata Caramelo',
    age: '2 anos',
    category: 'dog',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80',
    location: 'São Paulo, SP',
    adopted: false,
  },
  {
    id: '2',
    name: 'Mia',
    breed: 'Siamês',
    age: '1 ano',
    category: 'cat',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80',
    location: 'Campinas, SP',
    adopted: false,
  },
  {
    id: '3',
    name: 'Pipo',
    breed: 'Calopsita',
    age: '8 meses',
    category: 'bird',
    image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&q=80',
    location: 'Guarulhos, SP',
    adopted: false,
  },
  {
    id: '4',
    name: 'Thor',
    breed: 'Labrador',
    age: '3 anos',
    category: 'dog',
    image: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=400&q=80',
    location: 'Santo André, SP',
    adopted: false,
  },
  {
    id: '5',
    name: 'Mel',
    breed: 'Golden Retriever',
    age: '4 anos',
    category: 'dog',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80',
    location: 'Osasco, SP',
    adopted: false,
  },
  {
    id: '6',
    name: 'Nina',
    breed: 'Persa',
    age: '2 anos',
    category: 'cat',
    image: 'https://images.unsplash.com/photo-1518791841217-8f162f1912da?w=400&q=80',
    location: 'Barueri, SP',
    adopted: false,
  },
  {
    id: '7',
    name: 'Léo',
    breed: 'Poodle',
    age: '1 ano',
    category: 'dog',
    image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&q=80',
    location: 'Mauá, SP',
    adopted: false,
  },
  {
    id: '8',
    name: 'Kiwi',
    breed: 'Periquito',
    age: '6 meses',
    category: 'bird',
    image: 'https://images.unsplash.com/photo-1612024782955-49fae79e42bb?w=400&q=80',
    location: 'São Bernardo, SP',
    adopted: false,
  },
];

const CATEGORIES = [
  { id: 'all',  label: 'Todos',     emoji: '🐾' },
  { id: 'dog',  label: 'Cachorros', emoji: '🐶' },
  { id: 'cat',  label: 'Gatos',     emoji: '🐱' },
  { id: 'bird', label: 'Aves',      emoji: '🐦' },
];

// ─── TIPOS ────────────────────────────────────────────────────────
type Pet = {
  id: string;
  name: string;
  breed: string;
  age: string;
  category: string;
  image: string;
  location: string;
  adopted: boolean;
};

// ─── CARD ─────────────────────────────────────────────────────────
function PetCard({ item, onAdopt }: { item: Pet; onAdopt: (id: string) => void }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />

      {/* Badge status */}
      <View style={[styles.badge, item.adopted ? styles.badgeAdopted : styles.badgeAvailable]}>
        <Text style={[styles.badgeText, item.adopted ? styles.badgeTextAdopted : styles.badgeTextAvailable]}>
          {item.adopted ? '✓ Adotado' : 'Disponível'}
        </Text>
      </View>

      <View style={styles.cardBody}>
        {/* Nome e idade */}
        <View style={styles.cardRow}>
          <Text style={styles.petName}>{item.name}</Text>
          <View style={styles.ageTag}>
            <Text style={styles.ageText}>{item.age}</Text>
          </View>
        </View>

        {/* Raça */}
        <Text style={styles.petBreed}>{item.breed}</Text>

        {/* Rodapé */}
        <View style={styles.cardRow}>
          <Text style={styles.petLocation}>📍 {item.location}</Text>
          {item.adopted ? (
            <View style={styles.adoptedBtn}>
              <Text style={styles.adoptedBtnText}>Adotado 🐾</Text>
            </View>
          ) : (
            <TouchableOpacity style={styles.adoptBtn} onPress={() => onAdopt(item.id)}>
              <Text style={styles.adoptBtnText}>Adotar</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

// ─── APP PRINCIPAL ────────────────────────────────────────────────
export default function App() {
  const [pets, setPets] = useState<Pet[]>(PETS);
  const [activeCategory, setActiveCategory] = useState('all');
  const [adoptedCount, setAdoptedCount] = useState(0);

  const filteredPets = activeCategory === 'all'
    ? pets
    : pets.filter(p => p.category === activeCategory);

  function handleAdopt(id: string) {
    Alert.alert(
      '🐾 Confirmar adoção',
      'Tem certeza que deseja adotar este pet?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Adotar!',
          onPress: () => {
            setPets(prev => prev.map(p => p.id === id ? { ...p, adopted: true } : p));
            setAdoptedCount(prev => prev + 1);
          },
        },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF8F0" />

      {/* Tela inteira em ScrollView vertical */}
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>

        {/* ── TOPBAR ── */}
        <View style={styles.topbar}>
          <View>
            <Text style={styles.greeting}>Olá, Ana 👋</Text>
            <Text style={styles.appName}>petAdopt</Text>
          </View>
          <TouchableOpacity style={styles.notifBtn}>
            <Text style={{ fontSize: 20 }}>🔔</Text>
          </TouchableOpacity>
        </View>

        {/* ── PERFIL ── */}
        <View style={styles.profileCard}>
          <View style={styles.profileRow}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' }}
              style={styles.avatar}
            />
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Ana Clara</Text>
              <Text style={styles.profileEmail}>ana.clara@email.com</Text>
            </View>
            <TouchableOpacity style={styles.editBtn}>
              <Text style={{ fontSize: 14 }}>✏️</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Favoritos</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{adoptedCount}</Text>
              <Text style={styles.statLabel}>Adotados</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>7</Text>
              <Text style={styles.statLabel}>Visitas</Text>
            </View>
          </View>
        </View>

        {/* ── CATEGORIAS (ScrollView horizontal) ── */}
        <Text style={styles.sectionTitle}>Categorias</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.catScroll}
          contentContainerStyle={styles.catScrollContent}
        >
          {CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat.id}
              style={[styles.catCard, activeCategory === cat.id && styles.catCardActive]}
              onPress={() => setActiveCategory(cat.id)}
              activeOpacity={0.8}
            >
              <Text style={styles.catEmoji}>{cat.emoji}</Text>
              <Text style={[styles.catLabel, activeCategory === cat.id && styles.catLabelActive]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ── LISTA DE PETS (FlatList) ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Para adoção</Text>
          <Text style={styles.sectionCount}>{filteredPets.length} pets</Text>
        </View>

        <FlatList
          data={filteredPets}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <PetCard item={item} onAdopt={handleAdopt} />}
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32 }}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={{ fontSize: 40 }}>🐾</Text>
              <Text style={styles.emptyText}>Nenhum pet nessa categoria</Text>
            </View>
          }
        />

      </ScrollView>
    </SafeAreaView>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  scroll: {
    flex: 1,
  },

  // Topbar
  topbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  greeting: {
    fontSize: 13,
    color: '#888780',
  },
  appName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    letterSpacing: -0.5,
  },
  notifBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
  },

  // Perfil
  profileCard: {
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    borderColor: '#FAEEDA',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 14,
  },
  profileName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 3,
  },
  profileEmail: {
    fontSize: 13,
    color: '#888780',
  },
  editBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF8F0',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 0.5,
    borderTopColor: '#F1EFE8',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  statLabel: {
    fontSize: 12,
    color: '#888780',
    marginTop: 2,
  },
  statDivider: {
    width: 0.5,
    backgroundColor: '#D3D1C7',
  },

  // Seções
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
    marginTop: 8,
  },
  sectionCount: {
    fontSize: 13,
    color: '#888780',
  },

  // Categorias scroll
  catScroll: {
    marginBottom: 20,
  },
  catScrollContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  catCard: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#D3D1C7',
    width: 95,
  },
  catCardActive: {
    backgroundColor: '#1A1A1A',
    borderColor: '#1A1A1A',
  },
  catEmoji: {
    fontSize: 28,
    marginBottom: 6,
  },
  catLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5F5E5A',
  },
  catLabelActive: {
    color: '#FFFFFF',
  },

  // Card
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 190,
    resizeMode: 'cover',
  },
  badge: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  badgeAvailable: {
    backgroundColor: '#EAF3DE',
  },
  badgeAdopted: {
    backgroundColor: '#EEEDFE',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  badgeTextAvailable: {
    color: '#27500A',
  },
  badgeTextAdopted: {
    color: '#3C3489',
  },
  cardBody: {
    padding: 16,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  petName: {
    fontSize: 19,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  ageTag: {
    backgroundColor: '#F1EFE8',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  ageText: {
    fontSize: 12,
    color: '#888780',
    fontWeight: '500',
  },
  petBreed: {
    fontSize: 13,
    color: '#5F5E5A',
    marginTop: 4,
    marginBottom: 14,
  },
  petLocation: {
    fontSize: 12,
    color: '#888780',
    flex: 1,
  },
  adoptBtn: {
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 999,
  },
  adoptBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  adoptedBtn: {
    backgroundColor: '#EEEDFE',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
  },
  adoptedBtnText: {
    color: '#3C3489',
    fontSize: 12,
    fontWeight: '600',
  },

  // Empty
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 14,
    color: '#888780',
    marginTop: 12,
  },
});
