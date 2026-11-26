import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as WebBrowser from 'expo-web-browser';
import { Heading } from './heading';
import { GOVERNMENT_DISCLAIMER, OFFICIAL_SOURCES, OFFICIAL_SOURCES_NOTE } from '@/utils/legal';
import { colors } from '@/utils/theme';

/** Links to the official government sources, with the "not a government app" disclaimer. */
export function OfficialSources({card = true}: {card?: boolean}) {
  return <View style={card ? styles.card : styles.plain}>
    <View style={styles.inline}><Ionicons name="shield-checkmark-outline" size={18} color={colors.primary}/><Heading>Official sources</Heading></View>
    <Text style={styles.text}>{OFFICIAL_SOURCES_NOTE}</Text>
    {OFFICIAL_SOURCES.map(source => <Pressable key={source.url} accessibilityRole="link" accessibilityLabel={`${source.label}, ${source.url}`}
      onPress={() => void WebBrowser.openBrowserAsync(source.url)} style={({pressed}) => [styles.link, pressed && {opacity: .7}]}>
      <Ionicons name="open-outline" size={16} color={colors.primary}/>
      <View style={styles.copy}><Text style={styles.label}>{source.label}</Text><Text style={styles.url}>{source.url.replace('https://', '')}</Text></View>
    </Pressable>)}
    <Text style={styles.disclaimer}>{GOVERNMENT_DISCLAIMER}</Text>
  </View>;
}
const styles = StyleSheet.create({
  card: {padding: 16, gap: 10, borderRadius: 20, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card},
  plain: {gap: 10},
  inline: {flexDirection: 'row', alignItems: 'center', gap: 8},
  text: {fontSize: 12, lineHeight: 19, color: colors.muted},
  link: {minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6},
  copy: {flex: 1, minWidth: 0, gap: 2},
  label: {fontSize: 13, lineHeight: 20, fontWeight: '600', color: colors.ink},
  url: {fontSize: 12, lineHeight: 18, color: colors.primary},
  disclaimer: {fontSize: 11, lineHeight: 18, color: colors.muted},
});
