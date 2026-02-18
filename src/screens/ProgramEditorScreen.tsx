import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ProgramEditorScreenProps } from '../navigation/AppNavigator';
import { useStore } from '../store/useStore';
import { EXERCISES, WEEKDAYS } from '../constants/data';
import { colors, spacing, radius, containerStyle } from '../constants/theme';
import { WorkoutExercise } from '../models/types';
import ExercisePickerModal from '../components/ExercisePickerModal';

/** Local state shape: map from weekday id to exercise list */
type DayMap = Record<number, WorkoutExercise[]>;

export default function ProgramEditorScreen({
  navigation,
  route,
}: ProgramEditorScreenProps) {
  const { mode } = route.params;
  const existingProgram = useStore((s) => s.program);
  const setProgram = useStore((s) => s.setProgram);

  // Initialize state from existing program when editing
  const initSelectedDays = (): number[] => {
    if (mode === 'edit' && existingProgram) {
      return existingProgram.days.map((d) => d.weekday);
    }
    return [];
  };

  const initDayMap = (): DayMap => {
    if (mode === 'edit' && existingProgram) {
      const map: DayMap = {};
      existingProgram.days.forEach((d) => {
        map[d.weekday] = d.exercises.map((e) => ({ ...e }));
      });
      return map;
    }
    return {};
  };

  const [selectedDays, setSelectedDays] = useState<number[]>(initSelectedDays);
  const [dayMap, setDayMap] = useState<DayMap>(initDayMap);
  const [pickerVisible, setPickerVisible] = useState(false);
  const [pickerTargetDay, setPickerTargetDay] = useState<number | null>(null);

  // Toggle day selection
  const toggleDay = (weekday: number) => {
    setSelectedDays((prev) => {
      if (prev.includes(weekday)) {
        return prev.filter((d) => d !== weekday);
      }
      return [...prev, weekday];
    });
    // Init empty exercise list if not exists
    setDayMap((prev) => {
      if (!prev[weekday]) {
        return { ...prev, [weekday]: [] };
      }
      return prev;
    });
  };

  // Open exercise picker for a specific day
  const openPicker = (weekday: number) => {
    setPickerTargetDay(weekday);
    setPickerVisible(true);
  };

  // Add exercise to a day
  const addExercise = useCallback(
    (exerciseId: string) => {
      if (pickerTargetDay === null) return;
      setDayMap((prev) => ({
        ...prev,
        [pickerTargetDay]: [
          ...(prev[pickerTargetDay] ?? []),
          { exerciseId, sets: 3, reps: 10 },
        ],
      }));
    },
    [pickerTargetDay],
  );

  // Remove exercise from a day
  const removeExercise = (weekday: number, index: number) => {
    setDayMap((prev) => ({
      ...prev,
      [weekday]: prev[weekday].filter((_, i) => i !== index),
    }));
  };

  // Update sets or reps for an exercise
  const updateExercise = (
    weekday: number,
    index: number,
    field: 'sets' | 'reps',
    rawValue: string,
  ) => {
    const parsed = parseInt(rawValue, 10);
    const value = isNaN(parsed) ? 0 : Math.max(1, Math.min(99, parsed));
    setDayMap((prev) => {
      const updated = [...prev[weekday]];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, [weekday]: updated };
    });
  };

  const handleSave = () => {
    if (selectedDays.length === 0) {
      Alert.alert('Выберите дни', 'Выберите хотя бы один день тренировки.');
      return;
    }

    const invalidDay = selectedDays.find(
      (d) => !dayMap[d] || dayMap[d].length === 0,
    );
    if (invalidDay !== undefined) {
      const dayName = WEEKDAYS.find((w) => w.id === invalidDay)?.full ?? '';
      Alert.alert(
        'Нет упражнений',
        `Добавьте хотя бы одно упражнение в ${dayName}.`,
      );
      return;
    }

    const days = WEEKDAYS.filter((w) => selectedDays.includes(w.id)).map(
      (w) => ({
        weekday: w.id,
        exercises: dayMap[w.id] ?? [],
      }),
    );

    setProgram({ days });
    navigation.navigate('Home');
  };

  const sortedDays = WEEKDAYS; // Mon → Sun order

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={containerStyle}>
          <Text style={styles.hint}>
            Выберите дни тренировок и добавьте упражнения
          </Text>

          {sortedDays.map((weekday) => {
            const isSelected = selectedDays.includes(weekday.id);
            const exercises = dayMap[weekday.id] ?? [];

            return (
              <View key={weekday.id} style={styles.dayBlock}>
                {/* Day toggle row */}
                <TouchableOpacity
                  style={[
                    styles.dayHeader,
                    isSelected && styles.dayHeaderSelected,
                  ]}
                  onPress={() => toggleDay(weekday.id)}
                  activeOpacity={0.8}
                >
                  <View style={[styles.checkbox, isSelected && styles.checkboxChecked]}>
                    {isSelected && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                  <Text
                    style={[
                      styles.dayName,
                      isSelected && styles.dayNameSelected,
                    ]}
                  >
                    {weekday.full}
                  </Text>
                  {isSelected && exercises.length > 0 && (
                    <Text style={styles.exerciseCount}>
                      {exercises.length} упр.
                    </Text>
                  )}
                </TouchableOpacity>

                {/* Exercises for this day */}
                {isSelected && (
                  <View style={styles.dayBody}>
                    {exercises.map((we, idx) => {
                      const ex = EXERCISES.find((e) => e.id === we.exerciseId);
                      return (
                        <View key={`${we.exerciseId}-${idx}`} style={styles.exerciseRow}>
                          <View style={styles.exerciseInfo}>
                            <Text style={styles.exerciseName} numberOfLines={1}>
                              {ex?.name ?? ''}
                            </Text>
                            <View style={styles.exerciseControls}>
                              <View style={styles.field}>
                                <Text style={styles.fieldLabel}>Подходы</Text>
                                <TextInput
                                  style={styles.numberInput}
                                  value={String(we.sets)}
                                  onChangeText={(v) =>
                                    updateExercise(weekday.id, idx, 'sets', v)
                                  }
                                  keyboardType="number-pad"
                                  selectTextOnFocus
                                  maxLength={2}
                                />
                              </View>
                              <View style={styles.fieldSpacer} />
                              <View style={styles.field}>
                                <Text style={styles.fieldLabel}>Повторений</Text>
                                <TextInput
                                  style={styles.numberInput}
                                  value={String(we.reps)}
                                  onChangeText={(v) =>
                                    updateExercise(weekday.id, idx, 'reps', v)
                                  }
                                  keyboardType="number-pad"
                                  selectTextOnFocus
                                  maxLength={2}
                                />
                              </View>
                            </View>
                          </View>
                          <TouchableOpacity
                            onPress={() => removeExercise(weekday.id, idx)}
                            hitSlop={12}
                            style={styles.removeBtn}
                          >
                            <Text style={styles.removeBtnText}>✕</Text>
                          </TouchableOpacity>
                        </View>
                      );
                    })}

                    <TouchableOpacity
                      style={styles.addExerciseBtn}
                      onPress={() => openPicker(weekday.id)}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.addExerciseBtnText}>
                        + Добавить упражнение
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          })}

          <TouchableOpacity
            style={styles.saveBtn}
            onPress={handleSave}
            activeOpacity={0.8}
          >
            <Text style={styles.saveBtnText}>Сохранить программу</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <ExercisePickerModal
        visible={pickerVisible}
        onSelect={addExercise}
        onClose={() => setPickerVisible(false)}
        excludedIds={
          pickerTargetDay !== null
            ? (dayMap[pickerTargetDay] ?? []).map((e) => e.exerciseId)
            : []
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scroll: { flex: 1 },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  hint: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    lineHeight: 20,
  },

  // Day block
  dayBlock: {
    marginBottom: spacing.sm,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  dayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  dayHeaderSelected: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginRight: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkmark: {
    fontSize: 13,
    color: '#fff',
    fontWeight: '700',
  },
  dayName: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.textSecondary,
    flex: 1,
  },
  dayNameSelected: {
    color: colors.text,
    fontWeight: '600',
  },
  exerciseCount: {
    fontSize: 13,
    color: colors.textSecondary,
  },

  // Day body (exercises)
  dayBody: {
    padding: spacing.sm,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.sm,
    padding: spacing.sm,
    marginBottom: spacing.xs,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  exerciseControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  field: {
    alignItems: 'center',
  },
  fieldLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  numberInput: {
    backgroundColor: colors.inputBg,
    borderRadius: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    fontSize: 16,
    color: colors.text,
    textAlign: 'center',
    minWidth: 52,
  },
  fieldSpacer: {
    width: spacing.sm,
  },
  removeBtn: {
    padding: spacing.xs,
    marginLeft: spacing.sm,
    marginTop: 2,
  },
  removeBtnText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  addExerciseBtn: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  addExerciseBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
  },

  // Save
  saveBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  saveBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
});
