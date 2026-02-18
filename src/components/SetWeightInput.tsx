import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors, spacing } from '../constants/theme';
import { useStore } from '../store/useStore';

interface Props {
  date: string;
  exerciseId: string;
  setNumber: number;
  reps: number;
}

export default function SetWeightInput({
  date,
  exerciseId,
  setNumber,
  reps,
}: Props) {
  const storeWeight = useStore((s) =>
    s.getWeight(date, exerciseId, setNumber),
  );
  const setWeight = useStore((s) => s.setWeight);
  const [value, setValue] = useState(storeWeight);

  // Sync if store changes externally (e.g., on hydration)
  useEffect(() => {
    setValue(storeWeight);
  }, [storeWeight]);

  const handleChange = (text: string) => {
    // Allow only numbers and a single decimal point
    const cleaned = text.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
    setValue(cleaned);
    setWeight(date, exerciseId, setNumber, cleaned);
  };

  return (
    <View style={styles.row}>
      <Text style={styles.label}>
        {setNumber}
        <Text style={styles.labelSecondary}>  ×{reps} повт.</Text>
      </Text>
      <View style={styles.inputWrap}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={handleChange}
          keyboardType="decimal-pad"
          placeholder="—"
          placeholderTextColor={colors.placeholder}
          returnKeyType="done"
          selectTextOnFocus
        />
        <Text style={styles.unit}>кг</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  label: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '500',
  },
  labelSecondary: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '400',
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 8,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    minWidth: 80,
  },
  input: {
    fontSize: 16,
    color: colors.text,
    textAlign: 'right',
    minWidth: 48,
    padding: 0,
  },
  unit: {
    fontSize: 14,
    color: colors.textSecondary,
    marginLeft: 4,
  },
});
