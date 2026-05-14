import { useState } from "react";
import { Confetti } from "@/components/Confetti";
import { HabitForm } from "@/components/HabitForm";
import { Layout } from "@/components/Layout";
import { Modal } from "@/components/ui/modal";
import { useHabits } from "@/hooks/useHabits";
import { Dashboard } from "@/pages/Dashboard";
import { Habits } from "@/pages/Habits";
import { Settings } from "@/pages/Settings";
import { Statistics } from "@/pages/Statistics";
import type { Habit, HabitInput, Page } from "@/types";

export default function App() {
  const habitStore = useHabits();
  const [page, setPage] = useState<Page>("dashboard");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  function openAddModal() {
    setEditingHabit(null);
    setModalOpen(true);
  }

  function openEditModal(habit: Habit) {
    setEditingHabit(habit);
    setModalOpen(true);
  }

  function submitHabit(input: HabitInput) {
    if (editingHabit) {
      habitStore.updateHabit(editingHabit.id, input);
    } else {
      habitStore.addHabit(input);
    }
    setModalOpen(false);
    setEditingHabit(null);
  }

  const sharedPageProps = {
    habits: habitStore.habits,
    history: habitStore.history,
    notes: habitStore.notes,
    onToggle: habitStore.toggleHabit,
    onEdit: openEditModal,
    onDelete: habitStore.deleteHabit,
    onAdd: openAddModal,
    onSetNote: habitStore.setNote,
  };

  return (
    <>
      <Layout page={page} onPageChange={setPage} onAddHabit={openAddModal} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}>
        {page === "dashboard" ? <Dashboard {...sharedPageProps} quoteIndex={habitStore.settings.quoteIndex} /> : null}
        {page === "habits" ? <Habits {...sharedPageProps} /> : null}
        {page === "statistics" ? <Statistics habits={habitStore.habits} history={habitStore.history} /> : null}
        {page === "settings" ? (
          <Settings
            darkMode={habitStore.settings.darkMode}
            onToggleDarkMode={habitStore.toggleDarkMode}
            onReset={habitStore.resetDemoData}
            notificationsEnabled={habitStore.settings.notificationsEnabled}
            onToggleNotifications={habitStore.toggleNotifications}
            onSetReminderForAll={habitStore.setReminderForAll}
            habits={habitStore.habits}
            history={habitStore.history}
            notes={habitStore.notes}
          />
        ) : null}
      </Layout>

      <Modal open={modalOpen} title={editingHabit ? "Edit habit" : "Add habit"} onClose={() => setModalOpen(false)}>
        <HabitForm habit={editingHabit} onSubmit={submitHabit} onCancel={() => setModalOpen(false)} />
      </Modal>

      <Confetti active={habitStore.completedAllPulse} />
    </>
  );
}
