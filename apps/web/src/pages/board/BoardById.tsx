// pages/BoardGridById.tsx
import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
// import { randomUUID } from 'crypto';
import { ColumnCard } from "@/components/board/ColumnCard";
import { cn } from "@/lib/utils";

type Status = 'todo' | 'doing' | 'done';
type Task = { title: string; status: Status; createdAt: string };

const BoardById = () => {
  const { t } = useTranslation("common", { keyPrefix: "BoardCardId" });

  // seed de départ (tu remplaceras par une query API plus tard)
  const [tasks, setTasks] = useState<Task[]>([
    { title: "Appliquer l’asynchrone", status: 'todo', createdAt: new Date().toISOString() },
    {  title: "Se poser la question de la durée de vie…", status: 'doing', createdAt: new Date().toISOString() },
    { title: "Mettre en place un environnement Web…", status: 'done', createdAt: new Date().toISOString() },
  ]);

  // helpers pour filtrer par colonne
  const byStatus = (s: Status) => useMemo(
    () => tasks.filter(t => t.status === s).map(({ id, title }) => ({ id, title })), 
    [tasks]
  );

  const addTask = (status: Status, title: string) => {
    setTasks(prev => [
      { title, status, createdAt: new Date().toISOString() },
      ...prev,
    ]);
    // plus tard: call mutation createTask({ boardId, title, status }) puis invalidate
  };

//   const deleteTask = (id: string) => {
//     setTasks(prev => prev.filter(t => t.id !== id));
//     // plus tard: mutation deleteTask(id) puis invalidate
//   };

  return (
    <div className="mt-10 grid gap-22 px-3 grid-cols-1 md:grid-cols-3 border-2 w-full ">
      <ColumnCard
        title={t("todo")}   // ex: "To Do"
        status="todo"
        tasks={byStatus('todo')}
        onAdd={addTask}
        // onDelete={deleteTask}
        className="border-todo border-3"
      />
      <ColumnCard
        title={t("doing")}
        status="doing"
        tasks={byStatus('doing')}
        onAdd={addTask}
        // onDelete={deleteTask}
        className="border-doing border-3"

      />
      <ColumnCard
        title={t("done")}
        status="done"
        tasks={byStatus('done')}
        onAdd={addTask}
        // onDelete={deleteTask}
                className="border-success border-3"

      />
    </div>
  );
};

export default BoardById;
