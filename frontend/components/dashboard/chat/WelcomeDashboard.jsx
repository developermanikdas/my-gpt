"use client";

import styles from "./welcomeDashboard.module.css";

const suggestions = [
  {
    title: "Write a thank-you note",
    subtitle: "to our babysitter",
    prompt: "Write a thoughtful thank-you note to our babysitter for taking great care of our kids.",
  },
  {
    title: "Plan a trip",
    subtitle: "to see the northern lights",
    prompt: "Help me plan a 5-day itinerary to see the Northern Lights, including best spots and gear.",
  },
  {
    title: "Suggest fun activities",
    subtitle: "for a family of four",
    prompt: "Suggest fun, budget-friendly weekend activities for a family of four with two kids.",
  },
  {
    title: "Explain superconductors",
    subtitle: "like I'm five years old",
    prompt: "Explain how superconductors work like I am 5 years old.",
  },
];

export default function WelcomeDashboard({ setUserInput }) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {/* Greeting Section */}
        <div className={styles.greetingSection}>
          <h1 className={styles.title}>How can I help you today?</h1>
          <p className={styles.subtitle}>Pick a prompt below or start typing a message.</p>
        </div>

        {/* Suggestion Cards */}
        <div className={styles.suggestionsGrid}>
          {suggestions.map((item, index) => (
            <button
              key={index}
              className={styles.suggestionCard}
              onClick={() => setUserInput(item.prompt)}
            >
              <div className={styles.cardTitle}>{item.title}</div>
              <div className={styles.cardSubtitle}>{item.subtitle}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
