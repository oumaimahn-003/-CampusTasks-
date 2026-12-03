import { useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Tache = { id: number; titre: string; faite: boolean };

function CarteTache({
  tache,
  onChanger,
  onSupprimer,
}: {
  tache: Tache;
  onChanger: (id: number) => void;
  onSupprimer: (id: number) => void;
}) {
  return (
    <View style={styles.carte}>
      <Text style={styles.titreCarte}>{tache.titre}</Text>
      <Text style={tache.faite ? styles.terminee : styles.attente}>
        {tache.faite ? 'Terminée' : 'À faire'}
      </Text>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Changer : ${tache.titre}`}
          onPress={() => onChanger(tache.id)}
          style={styles.boutonClair}
        >
          <Text style={styles.texteClair}>Changer</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Supprimer : ${tache.titre}`}
          onPress={() => onSupprimer(tache.id)}
          style={styles.boutonClair}
        >
          <Text style={styles.texteClair}>Supprimer</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function App() {
  const [saisie, setSaisie] = useState('');
  const [message, setMessage] = useState('');
  const [taches, setTaches] = useState<Tache[]>([
    { id: 1, titre: 'Lire le cours', faite: false },
    { id: 2, titre: 'Installer Expo', faite: true },
  ]);

  const restantes = taches.filter((t) => !t.faite).length;

  function ajouter() {
    const titre = saisie.trim();
    if (titre.length === 0) {
      setMessage('Saisissez une tâche avant de valider.');
      return;
    }
    setTaches((avant) => {
      const id = avant.reduce((max, t) => Math.max(max, t.id), 0) + 1;
      return [...avant, { id, titre, faite: false }];
    });
    setSaisie('');
    setMessage('Tâche ajoutée.');
  }

  function changer(id: number) {
    setTaches((avant) =>
      avant.map((t) => (t.id === id ? { ...t, faite: !t.faite } : t)),
    );
    setMessage('Statut mis à jour.');
  }

  function supprimer(id: number) {
    setTaches((avant) => avant.filter((t) => t.id !== id));
    setMessage('Tâche supprimée.');
  }

  return (
    <View style={styles.conteneur}>
      <FlatList
        data={taches}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <CarteTache tache={item} onChanger={changer} onSupprimer={supprimer} />
        )}
        ListHeaderComponent={
          <View>
            <Text style={styles.titre}>CampusTasks+</Text>
            <Text style={styles.sousTitre}>Mes tâches universitaires</Text>

            <TextInput
              value={saisie}
              onChangeText={setSaisie}
              placeholder="Nouvelle tâche..."
              style={styles.champ}
            />

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Ajouter une tâche"
              onPress={ajouter}
              style={styles.bouton}
            >
              <Text style={styles.texteBouton}>Ajouter</Text>
            </Pressable>

            <Text style={styles.compteur}>
              Restantes : {restantes} / {taches.length}
            </Text>

            {message !== '' && <Text style={styles.message}>{message}</Text>}
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.vide}>Aucune tâche pour le moment.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  conteneur: { flex: 1, backgroundColor: '#eef3fb', paddingTop: 60, paddingHorizontal: 20 },
  titre: { fontSize: 24, fontWeight: 'bold', color: '#fff', backgroundColor: '#0a2f73',
     textAlign: 'center', paddingVertical: 12, borderRadius: 10 },
  sousTitre: { textAlign: 'center', color: '#4a5a75', marginVertical: 10 },
  champ: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#c9d6ea', borderRadius: 8,
     padding: 12, marginBottom: 10 },
  bouton: { backgroundColor: '#0a2f73', padding: 14, borderRadius: 8, alignItems: 'center' },
  texteBouton: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  compteur: { textAlign: 'center', fontWeight: 'bold', fontSize: 16, marginVertical: 12 },
  message: { textAlign: 'center', color: '#b04a1c', marginBottom: 10 },
  carte: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#c9d6ea', borderRadius: 10,
     padding: 12, marginBottom: 10 },
  titreCarte: { fontSize: 16, fontWeight: 'bold', color: '#1a2b45' },
  attente: { color: '#4a5a75', marginVertical: 4 },
  terminee: { color: '#2f8a4c', marginVertical: 4 },
  actions: { flexDirection: 'row', gap: 8 },
  boutonClair: { backgroundColor: '#dbe6f7', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  texteClair: { color: '#0a2f73', fontWeight: '600' },
  vide: { textAlign: 'center', color: '#4a5a75', fontStyle: 'italic', marginTop: 20 },
});