import { Pressable, StyleSheet, Text, View } from "react-native";

// Rendered by the notes list, one per note.
export function NoteRow({ title, onOpen, onShare, onArchive }: { title: string; onOpen: () => void; onShare: () => void; onArchive: () => void }) {
  return (
    <View style={styles.row}>
      <Pressable style={styles.main} accessibilityRole="button" onPress={onOpen}>
        <Text style={styles.title}>{title}</Text>
      </Pressable>
      <Pressable style={styles.action} accessibilityRole="button" accessibilityLabel="Share note" onPress={onShare}>
        <Text style={styles.glyph}>↗</Text>
      </Pressable>
      <Pressable style={styles.action} accessibilityRole="button" accessibilityLabel="Archive note" onPress={onArchive}>
        <Text style={styles.glyph}>⌫</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", minHeight: 56, paddingHorizontal: 16, backgroundColor: "#ffffff" },
  main: { flex: 1, minHeight: 56, justifyContent: "center" },
  title: { fontSize: 16, color: "#1a1a1a" },
  action: { width: 28, height: 28, marginLeft: 4, alignItems: "center", justifyContent: "center" },
  glyph: { fontSize: 18, color: "#1a1a1a" },
});
