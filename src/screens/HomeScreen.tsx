import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HomeScreenProps } from '../navigation/AppNavigator';
import { useStore } from '../store/useStore';
import { EXERCISES } from '../constants/data';
import { colors, spacing, radius, containerStyle } from '../constants/theme';
import {
  getTodayWeekday,
  todayString,
  weekdayFullName,
} from '../utils/date';
import SetWeightInput from '../components/SetWeightInput';

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const hasHydrated = useStore((s) => s._hasHydrated);
  const program = useStore((s) => s.program);

  if (!hasHydrated) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (!program) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <View style={[styles.emptyContainer, containerStyle]}>
          <Text style={styles.emptyTitle}>Нет программы</Text>
          <Text style={styles.emptySubtitle}>
            Создайте программу тренировок, чтобы начать
          </Text>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() =>
              navigation.navigate('ProgramEditor', { mode: 'create' })
            }
            activeOpacity={0.8}
          >
            <Text style={styles.primaryBtnText}>Создать программу</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const todayWeekday = getTodayWeekday();
  const todayDate = todayString();
  const todayDayName = weekdayFullName(todayWeekday);
  const todayWorkout = program.days.find((d) => d.weekday === todayWeekday);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={containerStyle}>
          {/* Today header */}
          <Text style={styles.sectionLabel}>Сегодня</Text>
          <Text style={styles.dayTitle}>{todayDayName}</Text>

          {todayWorkout ? (
            <>
              {todayWorkout.exercises.map((we, exIdx) => {
                const exercise = EXERCISES.find((e) => e.id === we.exerciseId);
                if (!exercise) return null;
                return (
                  <View key={`${we.exerciseId}-${exIdx}`} style={styles.exerciseCard}>
                    <Text style={styles.exerciseName}>{exercise.name}</Text>
                    <Text style={styles.exerciseMeta}>
                      {we.sets} подх. × {we.reps} повт.
                    </Text>
                    <View style={styles.setsContainer}>
                      {Array.from({ length: we.sets }, (_, i) => i + 1).map(
                        (setNum) => (
                          <SetWeightInput
                            key={setNum}
                            date={todayDate}
                            exerciseId={we.exerciseId}
                            setNumber={setNum}
                            reps={we.reps}
                          />
                        ),
                      )}
                    </View>
                  </View>
                );
              })}
            </>
          ) : (
            <View style={styles.noWorkoutCard}>
              <Text style={styles.noWorkoutText}>Сегодня нет тренировки</Text>
            </View>
          )}

          {/* Action buttons */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={() => navigation.navigate('UpcomingWorkouts')}
              activeOpacity={0.8}
            >
              <Text style={styles.secondaryBtnText}>
                Ближайшие тренировки
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.secondaryBtn, styles.outlineBtn]}
              onPress={() =>
                navigation.navigate('ProgramEditor', { mode: 'edit' })
              }
              activeOpacity={0.8}
            >
              <Text style={styles.outlineBtnText}>Изменить программу</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
  },

  // Empty state
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 22,
  },

  // Section labels
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  dayTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.md,
  },

  // Exercise card
  exerciseCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  exerciseName: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  exerciseMeta: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  setsContainer: {
    marginTop: 4,
  },

  // No workout
  noWorkoutCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  noWorkoutText: {
    fontSize: 16,
    color: colors.textSecondary,
  },

  // Buttons
  actions: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 14,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  secondaryBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },
  outlineBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  },
  outlineBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textSecondary,
  },
});
