import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  Platform,
} from 'react-native';
import { colors, radius, spacing, MAX_CONTENT_WIDTH } from '../constants/theme';
import { EXERCISES } from '../constants/data';

interface Props {
  visible: boolean;
  onSelect: (exerciseId: string) => void;
  onClose: () => void;
  /** IDs to exclude (already added in this day) */
  excludedIds?: string[];
}

export default function ExercisePickerModal({
  visible,
  onSelect,
  onClose,
  excludedIds = [],
}: Props) {
  const available = EXERCISES.filter((e) => !excludedIds.includes(e.id));

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <SafeAreaView style={styles.sheet}>
          <View style={styles.inner}>
            {/* Handle bar */}
            <View style={styles.handle} />

            <View style={styles.header}>
              <Text style={styles.title}>Выберите упражнение</Text>
              <TouchableOpacity onPress={onClose} hitSlop={12}>
                <Text style={styles.closeBtn}>Закрыть</Text>
              </TouchableOpacity>
            </View>

            {available.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                  Все упражнения добавлены
                </Text>
              </View>
            ) : (
              <FlatList
                data={available}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.list}
                renderItem={({ item, index }) => (
                  <TouchableOpacity
                    style={[
                      styles.item,
                      index < available.length - 1 && styles.itemBorder,
                    ]}
                    onPress={() => {
                      onSelect(item.id);
                      onClose();
                    }}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.itemText}>{item.name}</Text>
                    <Text style={styles.chevron}>›</Text>
                  </TouchableOpacity>
                )}
              />
            )}
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    ...(Platform.OS === 'web' ? { maxWidth: MAX_CONTENT_WIDTH, alignSelf: 'center', width: '100%' } : {}),
  },
  inner: {
    flex: 1,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    alignSelf: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
  },
  closeBtn: {
    fontSize: 15,
    color: colors.primary,
  },
  list: {
    paddingBottom: spacing.xl,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 16,
  },
  itemBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  itemText: {
    fontSize: 16,
    color: colors.text,
  },
  chevron: {
    fontSize: 22,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
  },
  emptyContainer: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 15,
  },
});
