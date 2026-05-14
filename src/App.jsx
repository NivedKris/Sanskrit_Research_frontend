import React, { useEffect, useMemo, useRef, useState } from "react";
import { Route, Routes } from "react-router-dom";
import LoadingScreen from "./components/LoadingScreen.jsx";
import AuthGate from "./components/AuthGate.jsx";
import WelcomeScreen from "./components/WelcomeScreen.jsx";
import MobileHeader from "./components/MobileHeader.jsx";
import MobileOverview from "./components/MobileOverview.jsx";
import TierSelector from "./components/TierSelector.jsx";
import TierList from "./components/TierList.jsx";
import StoryOverlay from "./components/StoryOverlay.jsx";
import NotesPage from "./pages/NotesPage.jsx";
import { topics } from "./data/topics.js";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import styles from "./App.module.css";

function PortalPage() {
  const [view, setView] = useState("overview");
  const [activeTier, setActiveTier] = useState("all");
  const [expandedId, setExpandedId] = useState(null);
  const [commentsVersion, setCommentsVersion] = useState(0);
  const [showStory, setShowStory] = useState(false);

  const visibleTopics = useMemo(() => {
    if (activeTier === "all") {
      return topics;
    }
    return topics.filter((topic) => topic.tier === activeTier);
  }, [activeTier]);

  const refreshComments = () => {
    setCommentsVersion((version) => version + 1);
  };

  useEffect(() => {
    if (view !== "overview") {
      return;
    }

    const alreadyShown = sessionStorage.getItem("srp_story_shown");
    if (!alreadyShown) {
      setShowStory(true);
      sessionStorage.setItem("srp_story_shown", "true");
    }
  }, [view]);

  const handleSelectTier = (tier) => {
    setActiveTier(tier);
    setExpandedId(null);
    setView("list");
  };

  const handleToggle = (topicId) => {
    setExpandedId((current) => (current === topicId ? null : topicId));
  };

  const handleJumpTo = (topicId) => {
    const section = document.getElementById(`card-${topicId}`);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className={styles.page}>
      <MobileHeader />
      {showStory && <StoryOverlay onDone={() => setShowStory(false)} />}
      <div className={styles.mobileShell}>
        {view === "overview" && (
          <MobileOverview
            onChooseTier={() => setView("tiers")}
            onShowNotes={() => (window.location.href = "/notes")}
          />
        )}
        {view === "tiers" && (
          <TierSelector onSelect={handleSelectTier} onBack={() => setView("overview")} />
        )}
        {view === "list" && (
          <TierList
            tier={activeTier}
            topics={visibleTopics.map((topic) => ({
              ...topic,
              id: topic.id,
              anchorId: `card-${topic.id}`
            }))}
            onBack={() => setView("tiers")}
            onJumpTo={handleJumpTo}
            expandedId={expandedId}
            onToggle={handleToggle}
            onCommentsChange={refreshComments}
            commentsVersion={commentsVersion}
          />
        )}
      </div>
    </div>
  );
}

function AppContent() {
  const { user, ready } = useAuth();
  const [showWelcome, setShowWelcome] = useState(false);
  const prevUser = useRef(null);

  useEffect(() => {
    if (!ready) {
      return;
    }

    if (user && prevUser.current?.uid !== user.uid) {
      prevUser.current = user;
      const alreadyShown = sessionStorage.getItem("srp_welcome_shown");
      if (!alreadyShown) {
        setShowWelcome(true);
        sessionStorage.setItem("srp_welcome_shown", "true");
      }
    }

    if (!user) {
      prevUser.current = null;
      sessionStorage.removeItem("srp_welcome_shown");
    }
  }, [ready, user]);

  if (!ready) {
    return <div className={styles.authLoading}>Loading...</div>;
  }

  return (
    <>
      <LoadingScreen />
      {user && showWelcome && (
        <WelcomeScreen
          name={user.displayName || user.email || "Scholar"}
          onDone={() => setShowWelcome(false)}
        />
      )}
      <Routes>
        <Route path="/" element={user ? <PortalPage /> : <AuthGate />} />
        <Route path="/notes" element={user ? <NotesPage /> : <AuthGate />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
