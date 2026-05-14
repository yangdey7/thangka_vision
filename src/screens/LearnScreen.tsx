import { Search } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { InfoCard } from '../components/InfoCard';
import { Screen } from '../components/Screen';
import { learningArticles } from '../data/learningContent';
import { useAppColors } from '../hooks/useAppColors';
import { searchThangkas } from '../services/metadataService';

export function LearnScreen() {
  const colors = useAppColors();
  const [query, setQuery] = useState('');
  const glossary = useMemo(() => searchThangkas(query), [query]);

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text }]}>Learning</Text>
      <Text style={[styles.subtitle, { color: colors.textMuted }]}>
        Beginner-friendly notes for museum visits, class study, and respectful viewing.
      </Text>

      {learningArticles.map((article) => (
        <InfoCard key={article.id} title={article.title}>
          <Text style={[styles.summary, { color: colors.text }]}>{article.summary}</Text>
          <Text style={[styles.copy, { color: colors.textMuted }]}>{article.body}</Text>
        </InfoCard>
      ))}

      <InfoCard title="Searchable Glossary">
        <View style={[styles.search, { backgroundColor: colors.surfaceMuted, borderColor: colors.border }]}>
          <Search color={colors.textMuted} size={18} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search figure, symbol, or tradition"
            placeholderTextColor={colors.textMuted}
            style={[styles.input, { color: colors.text }]}
          />
        </View>
        {glossary.map((item) => (
          <View key={item.id} style={[styles.glossaryItem, { borderColor: colors.border }]}>
            <Text style={[styles.glossaryTitle, { color: colors.text }]}>{item.name}</Text>
            <Text style={[styles.copy, { color: colors.textMuted }]}>{item.description}</Text>
          </View>
        ))}
      </InfoCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontWeight: '900',
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 23,
  },
  summary: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '800',
  },
  copy: {
    fontSize: 14,
    lineHeight: 21,
  },
  search: {
    minHeight: 48,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
  },
  glossaryItem: {
    borderTopWidth: 1,
    paddingTop: 12,
    gap: 5,
  },
  glossaryTitle: {
    fontSize: 16,
    fontWeight: '900',
  },
});
