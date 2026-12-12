// hover-ok: mobile dedication card & modal pressables
import { memo, useState } from 'react';
import {
  Image,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useAppPalette } from '../hooks/useAppPalette';
import { solidColor } from '../theme/appPalette';
import { cardEdgeStyle } from '../theme/chrome';
import { RADIUS, SPACING } from '../theme/tokens';
import { TYPE } from '../theme/typography';

const GRANDPA_PHOTO = require('./images/grandpa.jpg');

const SONS = [
  { id: 'son1', name: 'محمد', photo: require('./images/son1.jpg') },
  { id: 'son2', name: 'مؤيد', photo: require('./images/son2.jpg') },
  { id: 'son3', name: 'محمود', photo: require('./images/son3.jpg') },
] as const;

const ORIGINAL_REPO_URL = 'https://github.com/MihrabHQ/Mihrab';
const FORK_REPO_URL = 'https://github.com/ameeralsomaeedaay-creator/Mihrab';

const DUAS = [
  {
    title: 'الدعاء النبوي المأثور للميت',
    text: '«اللَّهُمَّ اغْفِرْ لَهُمَا وَارْحَمْهُمَا، وَعَافِهِمَا وَاعْفُ عَنْهُمَا، وَأَكْرِمْ نُزُلَهُمَا، وَوَسِّعْ مُدْخَلَهُمَا، وَاغْسِلْهُمَا بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهِمَا مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ، وَأَبْدِلْهُمَا دَارًا خَيْرًا مِنْ دَارِهِمَا، وَأَهْلًا خَيْرًا مِنْ أَهْلِهِمَا، وَأَدْخِلْهُمَا الْجَنَّةَ، وَأَعِذْهُمَا مِنْ عَذَابِ الْقَبْرِ وَعَذَابِ النَّارِ».',
  },
  {
    title: 'دعاء الشهادة والرحمة والمغفرة',
    text: '«اللَّهُمَّ تَقَبَّلْ عبدك رضا هاشم محمد فِي الشُّهَدَاءِ، وَاغْفِرْ لأمتك رفعة حواس محمد وَارْحَمْهَا، وَارْفَعْ دَرَجَتَهُمَا فِي الْمَهْدِيِّينَ، وَاخْلُفْهُمَا فِي عَقِبِهِمَا فِي الْغَابِرِينَ، وَافْسَحْ لَهُمَا فِي قَبْرَيْهِمَا وَنَوِّرْ لَهُمَا فِيهِمَا، وَاجْمَعْهُمَا فِي فَسِيحِ جِنَانِكَ مَعَ النَّبِيِّينَ وَالصِّدِّيقِينَ وَالشُّهَدَاءِ وَالصَّالِحِينَ وَحَسُنَ أُولَئِكَ رَفِيقًا».',
  },
  {
    title: 'دعاء للأبناء والذرية',
    text: '«اللَّهُمَّ بَارِكْ فِي أَبْنَائِهِمَا وَذُرِّيَّتِهِمَا، وَاجْعَلْهُمْ وَلَدًا صَالِحًا يَدْعُو لَهُمَا، وَارْزُقْنَا جَمِيعًا حُسْنَ الْخَاتِمَةِ».',
  },
] as const;

function DedicationContent() {
  const { palette } = useAppPalette();
  const dividerColor = solidColor(palette, 'border');

  return (
    <View style={styles.contentWrap}>
      <Text style={[styles.badgeTitle, { color: palette.accentSolid }]}>
        صدقة جارية
      </Text>

      <Text style={[styles.subHeader, { color: palette.muted }]}>
        عن روح الشهيد بإذن الله تعالى
      </Text>
      <Text style={[styles.mainName, { color: palette.text }]}>
        رضا هاشم محمد
      </Text>
      <Text style={[styles.yearNote, { color: palette.muted }]}>
        (استُشهد عام ١٩٨٣م)
      </Text>

      <Text
        style={[
          styles.subHeader,
          { color: palette.muted, marginTop: SPACING.sm },
        ]}>
        وعقيلته الفاضلة رحمها الله
      </Text>
      <Text style={[styles.wifeName, { color: palette.text }]}>
        رفعة حواس محمد
      </Text>

      <View
        style={[
          styles.grandpaFrame,
          { borderColor: palette.accentSolid, backgroundColor: dividerColor },
        ]}>
        <Image
          source={GRANDPA_PHOTO}
          style={styles.grandpaPhoto}
          resizeMode="cover"
          accessibilityLabel="صورة الشهيد بإذن الله رضا هاشم محمد"
        />
      </View>

      <View style={[styles.sectionLine, { backgroundColor: dividerColor }]} />
      <Text style={[styles.sectionTitle, { color: palette.muted }]}>
        النبذة والإهداء
      </Text>

      <Text style={[styles.bodyText, { color: palette.text }]}>
        رحل جدّنا رضا هاشم محمد شهيداً بإذن الله عام ١٩٨٣م، ولحقت به عقيلته
        الكريمة رفعة حواس محمد رحمها الله وغفر لها، وبقي أثرهما الطيب وسيرتهما
        العطرة حيّةً في قلوب أبنائهما وأحفادهما.
      </Text>

      <Text style={[styles.bodyText, { color: palette.text }]}>
        أُعدّ هذا التطبيق صدقةً جاريةً عن روحهما؛ سائلين الله أن يتقبل جدّنا في
        الشهداء، وأن يرحم جدّتنا ويغفر لها، وأن يجعل كل صلاةٍ وتلاوةٍ وذكرٍ
        ودعاءٍ في هذا التطبيق نوراً لهما في قبريهما ورفعةً في درجاتهما.
      </Text>

      <Text style={[styles.dedicatorText, { color: palette.accent }]}>
        أُهدي هذا العمل من حفيدهما: أمير محمد
      </Text>
      <Text style={[styles.sonsIntro, { color: palette.muted }]}>
        وأبنائهما البررة الذين يسألونكم الدعاء لهما:
      </Text>

      <View style={styles.sonsRow}>
        {SONS.map(son => (
          <View key={son.id} style={styles.sonItem}>
            <Image
              source={son.photo}
              style={[styles.sonPhoto, { borderColor: dividerColor }]}
              resizeMode="cover"
              accessibilityLabel={son.name}
            />
            <Text style={[styles.sonName, { color: palette.text }]}>
              {son.name}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function DuasAndLicenseSection() {
  const { palette } = useAppPalette();
  const dividerColor = solidColor(palette, 'border');

  return (
    <View style={styles.duasSection}>
      {DUAS.map(dua => (
        <View
          key={dua.title}
          style={[
            styles.duaBox,
            { borderColor: dividerColor, backgroundColor: palette.card },
          ]}>
          <Text style={[styles.duaTitle, { color: palette.accentSolid }]}>
            {dua.title}
          </Text>
          <Text style={[styles.duaText, { color: palette.text }]}>
            {dua.text}
          </Text>
        </View>
      ))}

      <View style={[styles.sectionLine, { backgroundColor: dividerColor }]} />
      <Text style={[styles.licenseText, { color: palette.muted }]}>
        هذا التطبيق نسخة معدّلة من تطبيق «محراب» مفتوح المصدر (رخصة AGPL-3.0).
      </Text>
      <View style={styles.linksRow}>
        <Pressable
          accessibilityRole="link"
          onPress={() => {
            void Linking.openURL(ORIGINAL_REPO_URL);
          }}
          style={({ pressed }) => [pressed && styles.pressed]}>
          <Text style={[styles.linkText, { color: palette.accent }]}>
            المشروع الأصلي
          </Text>
        </Pressable>
        <Text style={[styles.linkDot, { color: palette.muted }]}>·</Text>
        <Pressable
          accessibilityRole="link"
          onPress={() => {
            void Linking.openURL(FORK_REPO_URL);
          }}
          style={({ pressed }) => [pressed && styles.pressed]}>
          <Text style={[styles.linkText, { color: palette.accent }]}>
            الكود المعدّل
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

export const DedicationDuasModal = memo(function DedicationDuasModal({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  const { palette } = useAppPalette();
  const modalBg = solidColor(palette, 'bg');

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.modalBackdrop}>
        <View
          style={[
            styles.modalSheet,
            { backgroundColor: modalBg, ...cardEdgeStyle(palette) },
          ]}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.modalScroll}>
            <Text style={[styles.modalHeading, { color: palette.accentSolid }]}>
              أدعية مأثورة لهما
            </Text>
            <Text style={[styles.modalSubheading, { color: palette.muted }]}>
              للشهيد بإذن الله رضا هاشم محمد وعقيلته رحمها الله رفعة حواس محمد
            </Text>
            <DuasAndLicenseSection />
          </ScrollView>
          <Pressable
            accessibilityRole="button"
            onPress={onClose}
            style={({ pressed }) => [
              styles.closeButton,
              { backgroundColor: palette.accentSolid },
              pressed && styles.pressed,
            ]}>
            <Text style={styles.closeButtonText}>إغلاق</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
});

export const DedicationFullModal = memo(function DedicationFullModal({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  const { palette } = useAppPalette();
  const modalBg = solidColor(palette, 'bg');

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.modalBackdrop}>
        <View
          style={[
            styles.modalSheet,
            { backgroundColor: modalBg, ...cardEdgeStyle(palette) },
          ]}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.modalScroll}>
            <DedicationContent />
            <DuasAndLicenseSection />
          </ScrollView>
          <Pressable
            accessibilityRole="button"
            onPress={onClose}
            style={({ pressed }) => [
              styles.closeButton,
              { backgroundColor: palette.accentSolid },
              pressed && styles.pressed,
            ]}>
            <Text style={styles.closeButtonText}>إغلاق</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
});

export const DedicationCard = memo(function DedicationCard({
  spaced = false,
}: {
  spaced?: boolean;
}) {
  const { palette } = useAppPalette();
  const [duasOpen, setDuasOpen] = useState(false);
  const dividerColor = solidColor(palette, 'border');

  return (
    <View
      style={[
        styles.outerCard,
        { backgroundColor: palette.card, ...cardEdgeStyle(palette) },
        spaced && styles.spacedCard,
      ]}>
      <DedicationContent />
      <View style={[styles.cardDivider, { backgroundColor: dividerColor }]} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="الأدعية المأثورة لهما"
        onPress={() => setDuasOpen(true)}
        style={({ pressed }) => [
          styles.duasButton,
          pressed && styles.pressed,
        ]}>
        <Text style={[styles.duasButtonText, { color: palette.accentSolid }]}>
          الأدعية المأثورة لهما · اضغط للقراءة
        </Text>
        <Text style={[styles.duasChevron, { color: palette.accentSolid }]}>
          ‹
        </Text>
      </Pressable>
      <DedicationDuasModal
        visible={duasOpen}
        onClose={() => setDuasOpen(false)}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  outerCard: {
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
  },
  spacedCard: {
    marginTop: SPACING.md,
  },
  contentWrap: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
    alignItems: 'center',
  },
  badgeTitle: {
    fontSize: TYPE.title2.fontSize,
    fontWeight: '700',
    textAlign: 'center',
    writingDirection: 'rtl',
    marginBottom: SPACING.xs,
  },
  subHeader: {
    fontSize: TYPE.callout.fontSize,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  mainName: {
    fontSize: TYPE.title2.fontSize,
    fontWeight: '700',
    textAlign: 'center',
    writingDirection: 'rtl',
    marginTop: 2,
  },
  yearNote: {
    fontSize: TYPE.footnote.fontSize,
    textAlign: 'center',
    writingDirection: 'rtl',
    marginTop: 2,
  },
  wifeName: {
    fontSize: TYPE.body.fontSize,
    fontWeight: '600',
    textAlign: 'center',
    writingDirection: 'rtl',
    marginTop: 2,
  },
  grandpaFrame: {
    marginTop: SPACING.md,
    width: 116,
    height: 116,
    borderRadius: 58,
    borderWidth: 2,
    overflow: 'hidden',
  },
  grandpaPhoto: {
    width: '100%',
    height: '100%',
  },
  sectionLine: {
    width: '100%',
    height: StyleSheet.hairlineWidth,
    marginVertical: SPACING.md,
  },
  sectionTitle: {
    fontSize: TYPE.label.fontSize,
    fontWeight: '600',
    textAlign: 'center',
    writingDirection: 'rtl',
    marginBottom: SPACING.sm,
  },
  bodyText: {
    fontSize: TYPE.callout.fontSize,
    lineHeight: 24,
    textAlign: 'center',
    writingDirection: 'rtl',
    marginBottom: SPACING.sm,
  },
  dedicatorText: {
    fontSize: TYPE.callout.fontSize,
    fontWeight: '600',
    textAlign: 'center',
    writingDirection: 'rtl',
    marginTop: SPACING.xs,
  },
  sonsIntro: {
    fontSize: TYPE.footnote.fontSize,
    textAlign: 'center',
    writingDirection: 'rtl',
    marginTop: SPACING.xs,
    marginBottom: SPACING.md,
  },
  sonsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: SPACING.lg,
    width: '100%',
  },
  sonItem: {
    alignItems: 'center',
    width: 82,
  },
  sonPhoto: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 1,
  },
  sonName: {
    fontSize: TYPE.callout.fontSize,
    fontWeight: '600',
    textAlign: 'center',
    writingDirection: 'rtl',
    marginTop: SPACING.xs,
  },
  cardDivider: {
    width: '100%',
    height: StyleSheet.hairlineWidth,
  },
  duasButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  duasButtonText: {
    flex: 1,
    fontSize: TYPE.callout.fontSize,
    fontWeight: '600',
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  duasChevron: {
    fontSize: TYPE.title2.fontSize,
    marginStart: SPACING.sm,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
  },
  modalSheet: {
    maxHeight: '88%',
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
  },
  modalScroll: {
    padding: SPACING.lg,
  },
  modalHeading: {
    fontSize: TYPE.title2.fontSize,
    fontWeight: '700',
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  modalSubheading: {
    fontSize: TYPE.footnote.fontSize,
    textAlign: 'center',
    writingDirection: 'rtl',
    marginTop: SPACING.xs,
    marginBottom: SPACING.md,
  },
  duasSection: {
    gap: SPACING.md,
  },
  duaBox: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
  },
  duaTitle: {
    fontSize: TYPE.callout.fontSize,
    fontWeight: '600',
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: SPACING.xs,
  },
  duaText: {
    fontSize: TYPE.callout.fontSize,
    lineHeight: 25,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  licenseText: {
    fontSize: TYPE.label.fontSize,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  linksRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  linkText: {
    fontSize: TYPE.label.fontSize,
    fontWeight: '500',
  },
  linkDot: {
    fontSize: TYPE.label.fontSize,
  },
  closeButton: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    marginTop: SPACING.xs,
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#ffffff', // tokens-ok-line: white text on solid accent button
    fontSize: TYPE.body.fontSize,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.65,
  },
});
