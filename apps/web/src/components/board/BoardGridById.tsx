import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useTranslation } from "react-i18next";
import { SquarePlus } from "lucide-react";


const BoardGridById = () => {
  const { t } = useTranslation("common", { keyPrefix: "BoardCardById" });


  const taskArray = [
    { id: 1, title: "todo" },
    { id: 2, title: "doing" },
    { id: 3, title: "done" },
  ];

  return (
    <div>
      {taskArray.map((task) => (
        <Card className="h-full w-1/4 p-2">
          <CardHeader>
            <CardTitle>{t(task.title)}</CardTitle>
            <SquarePlus />
          </CardHeader>
          <CardContent></CardContent>
        </Card>
      ))}
    </div>
  );
};

export default BoardGridById;
