import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { UpcomingWorkoutsScreenProps } from '../navigation/AppNavigator';
import { useStore } from '../store/useStore';
import { EXERCISES } from '../constants/data';
import { colors, spacing, radius, containerStyle } from '../constants/theme';
import { getUpcomingDays } from '../utils/date';

export default function UpcomingWorkoutsScreen({}: UpcomingWorkoutsScreenProps) {
  const program = useStore((s) => s.program);
  const upcomingDays = getUpcomingDays(14);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={containerStyle}>
          {upcomingDays.map(({ date, weekday, label, isToday }) => {
            const workoutDay = program?.days.find((d) => d.weekday === weekday);
            const hasWorkout = !!workoutDay && workoutDay.exercises.length > 0;

            return (
              <View
                key={date}
                style={[
                  styles.dayRow,
                  isToday && styles.dayRowToday,
                ]}
              >
                {/* Date column */}
                <View style={styles.dateCol}>
                  {isToday && (
                    <Text style={styles.todayLabel}>Сегодня</Text>
                  )}
                  <Text
                    style={[
                      styles.dateDayName,
                      isToday && styles.dateDayNameToday,
                      !hasWorkout && styles.dateDayNameRest,
                    ]}
                  >
                    {label}
                  </Text>
                  <Text style={styles.dateStr}>{formatDate(date)}</Text>
                </View>

                {/* Workout column */}
                <View style={styles.workoutCol}>
                  {hasWorkout ? (
                    <>
                      <View style={styles.indicator} />
                      <View style={styles.workoutInfo}>
                        {workoutDay!.exercises.map((we, i) => {
                          const ex = EXERCISES.find((e) => e.id === we.exerciseId);
                          return (
                            <Text key={i} style={styles.exerciseItem}>
                              {ex?.name ?? ''}{' '}
                              <Text style={styles.exerciseMeta}>
                                {we.sets}×{we.reps}
                              </Text>
                            </Text>
                          );
                        })}
                      </View>
                    </>
                  ) : (
                    <Text style={styles.restText}>Отдых</Text>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function formatDate(dateStr: string): string {
  const [, month, day] = dateStr.split('-');
  const monthNames = [
    'янв', 'фев', 'мар', 'апр', 'май', 'июн',
    'июл', 'авг', 'сен', 'окт', 'ноя', 'дек',
  ];
  const m = parseInt(month, 10);
  const d = parseInt(day, 10);
  return `${d} ${monthNames[m - 1]}`;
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

  dayRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.xs,
  },
  dayRowToday: {
    borderWidth: 1,
    borderColor: colors.primary,
  },

  dateCol: {
    width: 96,
    marginRight: spacing.md,
  },
  todayLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  dateDayName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  dateDayNameToday: {
    color: colors.primary,
  },
  dateDayNameRest: {
    color: colors.textSecondary,
    fontWeight: '400',
  },
  dateStr: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },

  workoutCol: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  indicator: {
    width: 3,
    backgroundColor: colors.success,
    borderRadius: 2,
    marginRight: spacing.sm,
    alignSelf: 'stretch',
    minHeight: 16,
  },
  workoutInfo: {
    flex: 1,
  },
  exerciseItem: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 2,
    lineHeight: 20,
  },
  exerciseMeta: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '400',
  },
  restText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
});
