import React, { useState, useEffect } from "react";

const CheckIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const FlameIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2c-4 4-4 8-4 12 0 2.21 1.79 4 4 4s4-1.79 4-4c0-4 0-8-4-12z" />
  </svg>
);

const TrophyIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
    <path d="M4 22h16"></path>
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
  </svg>
);

const TrendingUpIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="17 6 23 6 23 12"></polyline>
  </svg>
);

const ShareIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="18" cy="5" r="3"></circle>
    <circle cx="6" cy="12" r="3"></circle>
    <circle cx="18" cy="19" r="3"></circle>
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
  </svg>
);

const CrownIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M2 19h20v2H2v-2zm0-7l5-3 3 4 4-6 3 4 5-3v8H2v-4z" />
  </svg>
);

export default function StrongApp() {
  const [habits, setHabits] = useState([
    {
      id: 1,
      name: "💪 Workout",
      streak: 0,
      checkedToday: false,
      color: "linear-gradient(135deg, #f97316 0%, #dc2626 100%)",
    },
    {
      id: 2,
      name: "📚 Read 30min",
      streak: 0,
      checkedToday: false,
      color: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
    },
    {
      id: 3,
      name: "🧘 Meditate",
      streak: 0,
      checkedToday: false,
      color: "linear-gradient(135deg, #10b981 0%, #14b8a6 100%)",
    },
    {
      id: 4,
      name: "💧 Drink 2L water",
      streak: 0,
      checkedToday: false,
      color: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
    },
    {
      id: 5,
      name: "😴 Sleep 8h",
      streak: 0,
      checkedToday: false,
      color: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
    },
  ]);

  const [totalStreak, setTotalStreak] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    const total = habits.reduce((sum, h) => sum + h.streak, 0);
    setTotalStreak(total);
  }, [habits]);

  const toggleHabit = (id) => {
    setHabits(
      habits.map((h) => {
        if (h.id === id && !h.checkedToday) {
          const newStreak = h.streak + 1;
          if (newStreak % 7 === 0) {
            setShowCelebration(true);
            setTimeout(() => setShowCelebration(false), 2000);
          }
          return { ...h, checkedToday: true, streak: newStreak };
        }
        return h;
      })
    );
  };

  const shareToFarcaster = () => {
    const completedToday = habits.filter((h) => h.checkedToday).length;
    const message = `💪 Strong today! ${completedToday}/${habits.length} habits completed\n🔥 Total streak: ${totalStreak} days\n\nJoin me on Strong by @jilcrypto!`;
    alert(`🎉 Ready to share on Farcaster:\n\n"${message}"`);
  };

  const styles = {
    container: {
      minHeight: "100vh",
      background:
        "linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%)",
      color: "white",
      padding: "2rem",
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    celebration: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "6rem",
      pointerEvents: "none",
      zIndex: 50,
      animation: "bounce 1s ease-in-out infinite",
    },
    maxWidth: {
      maxWidth: "1000px",
      margin: "0 auto",
    },
    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "2rem",
      flexWrap: "wrap",
      gap: "1rem",
    },
    title: {
      fontSize: "3rem",
      fontWeight: "900",
      background:
        "linear-gradient(135deg, #fbbf24 0%, #f97316 50%, #dc2626 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      marginBottom: "0.5rem",
    },
    subtitle: {
      color: "#9ca3af",
      marginTop: "0.25rem",
    },
    premiumButton: {
      padding: "0.75rem 1.5rem",
      borderRadius: "9999px",
      fontWeight: "700",
      border: "none",
      cursor: "pointer",
      transition: "all 0.2s",
      background: isPremium
        ? "linear-gradient(135deg, #fbbf24 0%, #f97316 100%)"
        : "rgba(255,255,255,0.1)",
      color: isPremium ? "black" : "white",
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
    },
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "1rem",
      marginBottom: "2rem",
    },
    statCard: {
      background: "rgba(255,255,255,0.1)",
      backdropFilter: "blur(10px)",
      borderRadius: "1rem",
      padding: "1.5rem",
      border: "1px solid rgba(255,255,255,0.2)",
    },
    statHeader: {
      display: "flex",
      alignItems: "center",
      gap: "0.75rem",
      marginBottom: "0.5rem",
    },
    statValue: {
      fontSize: "2.5rem",
      fontWeight: "700",
    },
    statLabel: {
      fontSize: "0.875rem",
      color: "#9ca3af",
      marginTop: "0.25rem",
    },
    habitsContainer: {
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
      marginBottom: "2rem",
    },
    habitCard: {
      borderRadius: "1rem",
      padding: "1.5rem",
      cursor: "pointer",
      transition: "all 0.2s",
    },
    habitContent: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },
    habitLeft: {
      display: "flex",
      alignItems: "center",
      gap: "1rem",
    },
    habitIcon: {
      width: "3rem",
      height: "3rem",
      borderRadius: "9999px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "all 0.3s",
    },
    habitName: {
      fontSize: "1.25rem",
      fontWeight: "700",
    },
    habitStreakBadge: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      marginTop: "0.25rem",
      fontSize: "0.875rem",
      fontWeight: "600",
    },
    premiumTeaser: {
      background:
        "linear-gradient(135deg, rgba(251,191,36,0.2) 0%, rgba(249,115,22,0.2) 100%)",
      backdropFilter: "blur(10px)",
      borderRadius: "1rem",
      padding: "1.5rem",
      border: "2px solid rgba(251,191,36,0.3)",
      marginBottom: "2rem",
    },
    premiumContent: {
      display: "flex",
      gap: "1rem",
    },
    premiumTitle: {
      fontSize: "1.25rem",
      fontWeight: "700",
      marginBottom: "0.5rem",
    },
    premiumList: {
      listStyle: "none",
      padding: 0,
      marginTop: "0.5rem",
      marginBottom: "1rem",
      color: "#d1d5db",
    },
    premiumListItem: {
      marginBottom: "0.5rem",
    },
    premiumCTA: {
      background: "linear-gradient(135deg, #fbbf24 0%, #f97316 100%)",
      color: "black",
      padding: "0.75rem 1.5rem",
      borderRadius: "9999px",
      fontWeight: "700",
      border: "none",
      cursor: "pointer",
      transition: "transform 0.2s",
      marginTop: "1rem",
    },
    shareButton: {
      width: "100%",
      background: "linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)",
      padding: "1.5rem",
      borderRadius: "1rem",
      fontWeight: "700",
      fontSize: "1.25rem",
      border: "none",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "0.75rem",
      color: "white",
      transition: "transform 0.2s",
    },
    footer: {
      marginTop: "3rem",
      textAlign: "center",
      color: "#6b7280",
      fontSize: "0.875rem",
    },
  };

  return (
    <div style={styles.container}>
      {showCelebration && <div style={styles.celebration}>🎉</div>}

      <div style={styles.maxWidth}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>STRONG</h1>
            <p style={styles.subtitle}>Build unstoppable habits</p>
          </div>
          <button
            style={styles.premiumButton}
            onClick={() => setIsPremium(!isPremium)}
            onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
          >
            {isPremium ? (
              <>
                <CrownIcon /> Premium
              </>
            ) : (
              "Go Premium - $4.99/mo"
            )}
          </button>
        </div>

        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statHeader}>
              <FlameIcon />
              <span style={{ color: "#9ca3af" }}>Total Streak</span>
            </div>
            <div style={styles.statValue}>{totalStreak}</div>
            <div style={styles.statLabel}>days strong</div>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statHeader}>
              <TrophyIcon />
              <span style={{ color: "#9ca3af" }}>Today</span>
            </div>
            <div style={styles.statValue}>
              {habits.filter((h) => h.checkedToday).length}/{habits.length}
            </div>
            <div style={styles.statLabel}>habits completed</div>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statHeader}>
              <TrendingUpIcon />
              <span style={{ color: "#9ca3af" }}>Progress</span>
            </div>
            <div style={styles.statValue}>
              {Math.round(
                (habits.filter((h) => h.checkedToday).length / habits.length) *
                  100
              )}
              %
            </div>
            <div style={styles.statLabel}>completion rate</div>
          </div>
        </div>

        <div style={styles.habitsContainer}>
          {habits.map((habit) => (
            <div
              key={habit.id}
              style={{
                ...styles.habitCard,
                background: habit.color,
                opacity: habit.checkedToday ? 0.75 : 1,
                transform: "scale(1)",
              }}
              onClick={() => toggleHabit(habit.id)}
              onMouseEnter={(e) =>
                !habit.checkedToday &&
                (e.currentTarget.style.transform = "scale(1.02)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <div style={styles.habitContent}>
                <div style={styles.habitLeft}>
                  <div
                    style={{
                      ...styles.habitIcon,
                      background: habit.checkedToday
                        ? "white"
                        : "rgba(255,255,255,0.2)",
                      color: habit.checkedToday ? "#10b981" : "white",
                      transform: habit.checkedToday ? "scale(1.1)" : "scale(1)",
                    }}
                  >
                    {habit.checkedToday ? (
                      <CheckIcon />
                    ) : (
                      <span style={{ fontSize: "1.5rem" }}>
                        {habit.name.split(" ")[0]}
                      </span>
                    )}
                  </div>
                  <div>
                    <div style={styles.habitName}>{habit.name}</div>
                    <div style={styles.habitStreakBadge}>
                      <FlameIcon />
                      <span>{habit.streak} day streak</span>
                    </div>
                  </div>
                </div>
                {habit.checkedToday && (
                  <div
                    style={{
                      color: "rgba(255,255,255,0.8)",
                      fontWeight: "600",
                    }}
                  >
                    ✓ Done!
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {!isPremium && (
          <div style={styles.premiumTeaser}>
            <div style={styles.premiumContent}>
              <CrownIcon />
              <div style={{ flex: 1 }}>
                <h3 style={styles.premiumTitle}>Unlock Premium Features</h3>
                <ul style={styles.premiumList}>
                  <li style={styles.premiumListItem}>
                    ✨ Create unlimited custom habits
                  </li>
                  <li style={styles.premiumListItem}>
                    🏆 Join community challenges with cash prizes
                  </li>
                  <li style={styles.premiumListItem}>
                    📊 Advanced analytics & insights
                  </li>
                  <li style={styles.premiumListItem}>
                    🎨 Custom themes & badges
                  </li>
                  <li style={styles.premiumListItem}>
                    💰 Earn rewards for consistency
                  </li>
                </ul>
                <button
                  style={styles.premiumCTA}
                  onMouseEnter={(e) =>
                    (e.target.style.transform = "scale(1.05)")
                  }
                  onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                >
                  Start Free Trial - $4.99/mo
                </button>
              </div>
            </div>
          </div>
        )}

        <button
          style={styles.shareButton}
          onClick={shareToFarcaster}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.02)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        >
          <ShareIcon />
          Share to Farcaster
        </button>

        <div style={styles.footer}>
          <p>Built on Base 🔵 • Powered by Strong Community</p>
          <p style={{ marginTop: "0.5rem" }}>
            💪 Stay Strong. Stay Consistent. Earn Rewards.
          </p>
          <p style={{ marginTop: "0.5rem" }}>Created by @jilcrypto</p>
        </div>
      </div>
    </div>
  );
}
