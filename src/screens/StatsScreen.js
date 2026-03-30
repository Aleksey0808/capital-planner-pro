// src/screens/StatsScreen.js
import React, { useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from "react-native";
import colors from "../utils/colors";
import { SafeAreaView } from "react-native-safe-area-context";
import LinearGradient from "react-native-linear-gradient";
import { useAppContext } from "../context/AppContext";
import { format } from "date-fns";

const parsePlannerDate = (value) => {
  if (!value || typeof value !== "string") return null;

  const parts = value
    .trim()
    .replaceAll("/", ".")
    .replaceAll("-", ".")
    .split(".")
    .map(Number);

  if (parts.length !== 3 || parts.some((num) => Number.isNaN(num))) return null;

  let day;
  let month;
  let year;

  if (String(parts[0]).length === 4) {
    [year, month, day] = parts;
  } else {
    [day, month, year] = parts;
  }

  if (!day || !month || !year) return null;

  const date = new Date(year, month - 1, day);
  if (Number.isNaN(date.getTime())) return null;

  return date;
};

const normalizeDate = (date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const StatsScreen = () => {
  const { planners } = useAppContext();

  const stats = useMemo(() => {
    const total = planners.length;
    const completed = planners.filter((item) => item.status).length;
    const active = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    const today = normalizeDate(new Date());
    const pending = planners.filter((item) => !item.status);

    const overdue = pending.filter((item) => {
      const date = parsePlannerDate(item.date);
      return date ? normalizeDate(date) < today : false;
    });

    const upcoming = pending.filter((item) => {
      const date = parsePlannerDate(item.date);
      return date ? normalizeDate(date) >= today : false;
    });

    const nextPlanner = [...upcoming].sort((a, b) => {
      const aDate = parsePlannerDate(a.date);
      const bDate = parsePlannerDate(b.date);
      if (!aDate || !bDate) return 0;
      return aDate.getTime() - bDate.getTime();
    })[0];

    return {
      total,
      completed,
      active,
      completionRate,
      overdue: overdue.length,
      upcoming: upcoming.length,
      nextPlanner,
    };
  }, [planners]);

  const progressWidth =
    stats.total === 0 ? "0%" : `${Math.max(8, stats.completionRate)}%`;
  const todayText = format(new Date(), "dd MMM yyyy");

  return (
    <LinearGradient
      colors={[colors.bg, "#0D0D0D", colors.bg2]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.blobTop} />
      <View style={styles.blobBottom} />
      <SafeAreaView style={styles.safe}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <Text style={styles.kicker}>Performance Board</Text>
          <Text style={styles.title}>Statistics</Text>
          <Text style={styles.date}>{todayText}</Text>

          <View style={styles.hero}>
            <Text style={styles.heroLabel}>Completed Tasks</Text>
            <Text style={styles.heroValue}>{stats.completionRate}%</Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: progressWidth }]} />
            </View>
            <Text style={styles.heroHint}>
              {stats.completed} of {stats.total} planners are done
            </Text>
          </View>

          <View style={styles.grid}>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Total</Text>
              <Text style={styles.metricValue}>{stats.total}</Text>
            </View>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Active</Text>
              <Text style={styles.metricValue}>{stats.active}</Text>
            </View>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Upcoming</Text>
              <Text style={styles.metricValue}>{stats.upcoming}</Text>
            </View>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Overdue</Text>
              <Text style={[styles.metricValue, styles.overdueValue]}>
                {stats.overdue}
              </Text>
            </View>
          </View>

          <View style={styles.nextCard}>
            <Text style={styles.nextTitle}>Next Focus</Text>
            {stats.nextPlanner ? (
              <>
                <Text style={styles.nextName}>{stats.nextPlanner.name}</Text>
                <Text style={styles.nextDate}>
                  Deadline: {stats.nextPlanner.date}
                </Text>
              </>
            ) : (
              <Text style={styles.emptyText}>
                No upcoming planners. Create one from the Home screen.
              </Text>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  safe: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 28,
  },
  blobTop: {
    position: "absolute",
    top: -100,
    right: -40,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#B0B32533",
  },
  blobBottom: {
    position: "absolute",
    bottom: -130,
    left: -50,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#3A8F5A22",
  },
  kicker: {
    color: colors.primary,
    fontSize: 13,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: colors.text,
    marginTop: 4,
  },
  date: {
    color: "#D2E8DC",
    fontSize: 14,
    marginTop: 6,
    marginBottom: 18,
  },
  hero: {
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#B0B32544",
    backgroundColor: "#1B1B1BCC",
    padding: 18,
    shadowColor: colors.black,
    shadowOpacity: 0.18,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  heroLabel: {
    color: "#D9E4DE",
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 0.9,
  },
  heroValue: {
    color: colors.white,
    fontSize: 40,
    fontWeight: "800",
    marginTop: 8,
    marginBottom: 12,
  },
  progressTrack: {
    height: 12,
    borderRadius: 10,
    backgroundColor: "#FFFFFF26",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 10,
    backgroundColor: colors.primary,
  },
  heroHint: {
    marginTop: 10,
    color: "#DBEFE5",
    fontSize: 13,
  },
  grid: {
    marginTop: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10,
  },
  metricCard: {
    width: "48%",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#FFFFFF22",
    backgroundColor: "#222222C7",
  },
  metricLabel: {
    color: "#C4D7CD",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  metricValue: {
    color: colors.white,
    fontSize: 28,
    fontWeight: "700",
    marginTop: 8,
  },
  overdueValue: {
    color: colors.danger,
  },
  nextCard: {
    marginTop: 16,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#1E5E44",
    backgroundColor: "#0A2118CC",
  },
  nextTitle: {
    color: "#CBE6D9",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  nextName: {
    marginTop: 8,
    color: colors.white,
    fontSize: 22,
    fontWeight: "700",
  },
  nextDate: {
    marginTop: 4,
    color: "#B8DCCE",
    fontSize: 15,
  },
  emptyText: {
    marginTop: 8,
    color: "#B8DCCE",
    fontSize: 15,
  },
});

export default StatsScreen;
