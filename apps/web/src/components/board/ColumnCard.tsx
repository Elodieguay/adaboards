// components/ColumnCard.tsx
import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SquarePlus, Check, X } from "lucide-react";
import { TaskItem } from "./TaskItem";
import { cn } from "@/lib/utils";

type Props = {
  title: string;            
  status: 'todo'|'doing'|'done';
  tasks: { id: string; title: string }[];
  onAdd: (status: Props["status"], title: string) => void;
  // onDelete: (id: string) => void;
  className: string
};

export function ColumnCard({ title, status, tasks, onAdd, className }: Props) {
  const [adding, setAdding] = useState(false);
  const [value, setValue] = useState("");

  const startAdd = () => { setValue(""); setAdding(true); };
  const cancelAdd = () => { setAdding(false); setValue(""); };
  const confirmAdd = () => {
    const t = value.trim();
    if (!t) return;
    onAdd(status, t);
    setAdding(false);
    setValue("");
  };

  return (
    <Card className={cn("rounded-2xl border-white/15 bg-white/5 w-full h-full", className)}>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-light text-2xl font-bold">{title}</CardTitle>
        <Button size="icon" variant="ghost" onClick={startAdd} className="[&>svg]:!size-5">
          <SquarePlus />
        </Button>
      </CardHeader>

      <CardContent className="space-y-3">
        {adding && (
          <div className="flex items-center gap-2">
            <Input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Task title…"
              className="bg-white/10 text-light border-white/20"
              onKeyDown={(e) => {
                if (e.key === 'Enter') confirmAdd();
                if (e.key === 'Escape') cancelAdd();
              }}
              autoFocus
            />
            <Button size="icon" onClick={confirmAdd} className="[&>svg]:!size-4"><Check /></Button>
            <Button size="icon" variant="outline" onClick={cancelAdd} className="[&>svg]:!size-4"><X /></Button>
          </div>
        )}

        <div className="flex flex-col gap-3">
          {tasks.map(t => (
            <TaskItem key={t.id} task={t} className={className} status={status}/>
          ))}
          {tasks.length === 0 && !adding && (
            <div className="text-xs text-white/50">No task yet…</div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
