// components/TaskItem.tsx
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Play, CornerDownLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { TaskStatus } from "@trello/dtos";

type Props = {
  task: { id: string; title: string };
  onDelete?: (id: string) => void;
  className: string;
  status: TaskStatus
};

export function TaskItem({ task, onDelete, className,status }: Props) {

    if(status === 'todo'){
        className='bg-todo'
    }else if( status==='doing'){
        className ='bg-doing'
    }else className = 'bg-success'
    
  return (
    <Card className={cn("p-3 bg-white/10 text-xl flex flex-row items-start justify-between", className)}>
     <h1 className="text-sm leading-snug">{task.title}</h1>
      <div className="flex items-center gap-2">
        <Button
          size="icon"
          variant="ghost"
          className="[&>svg]:!size-4"
          title="Move left"
        >
          <CornerDownLeft />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          className="[&>svg]:!size-4"
          title="Start / Move"
        >
          <Play />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          className="[&>svg]:!size-4"
          title="Delete"
          onClick={() => onDelete?.(task.id)}
        >
          <Trash2 />
        </Button>
      </div>
    </Card>
  );
}
