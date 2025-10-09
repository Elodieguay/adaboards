import React, { useState } from "react";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { Check, Pen, Trash2, X } from "lucide-react";
import { updateBoard } from "@/api/board";
import { useDeleteBoard, useUpdateBoard } from "@/hooks/board/query";
import { Input } from "../ui/input";
import { formatDistanceToNow } from "date-fns";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { useMe } from "@/hooks/auth/query";

export type Collaborator = {
  id: string;
  name: string;
};

export type BoardCardProps = {
  id: string;
  titleBoard: string;
  createdAt: string;
  collaborator?: Collaborator[];
};
const boardCard = ({ titleBoard, createdAt, id }: BoardCardProps) => {
  const { data, isError } = useMe();
  const { mutateAsync: boardUpdate, isPending } = useUpdateBoard();
  const { mutate: deleteBoard, isPending: isDeleting } = useDeleteBoard();
  const { t } = useTranslation("common", { keyPrefix: "BoardCard" });
  const [editing, setEditing] = useState(false);
  const [localTitle, setLocalTitle] = useState(titleBoard || "My Board");
  const navigate = useNavigate();
  const removeCard = () => {
    deleteBoard(id);
  };
  const editedDate = formatDistanceToNow(new Date(createdAt), {
    addSuffix: true,
  });

  const startEdit = () => {
    setLocalTitle(titleBoard || "My Board");
    setEditing(true);
  };
  const cancelEdit = () => {
    setLocalTitle(titleBoard || "Untitled board");
    setEditing(false);
  };

  const saveEdit = async () => {
    const newTitle = localTitle.trim();
    if (!newTitle || newTitle === titleBoard) {
      setEditing(false);
      return;
    }
    await boardUpdate({ id, updateOneBoard: { title: newTitle } });
    setEditing(false);
    setLocalTitle(newTitle);
  };

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter") {
      e.currentTarget.blur();
    } else if (e.key === "Escape") {
      cancelEdit();
    }
  };

  // Fake data si pas de collaborateurs
  const collabs = [
    { id: "c1", name: "Ada Lovelace" },
    { id: "c2", name: "A. Turing" },
  ];
  return (
    <Card
      onClick={() => navigate(id)}
      className="w-1/3 rounded-2xl border-4 border-muted-bg bg-gray-800"
    >
      <CardHeader>
        <div>
          {editing ? (
            <div className="flex items-center text-light justify-between">
              <Input
                value={localTitle}
                onChange={(e) => setLocalTitle(e.target.value)}
                onKeyDown={onKeyDown}
                onBlur={saveEdit}
                className=" bg-transparent text-light font-bold border-none !text-2xl"
                autoFocus
                disabled={isPending}
              />
              <div className="flex gap-3">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={saveEdit}
                  disabled={isPending}
                >
                  <Check className="w-8 h-9" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={cancelEdit}
                  disabled={isPending}
                >
                  <X className="w-8 h-9" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex items-center text-light justify-between">
              <CardTitle className="text-3xl font-bold text-light">
                {localTitle}
              </CardTitle>
              <div className="flex gap-3">
                <Button size="icon" variant="ghost" onClick={startEdit}>
                  <Pen className="w-8 h-9" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={removeCard}
                  disabled={isDeleting}
                >
                  <Trash2 className="w-8 h-9" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </CardHeader>
      <CardDescription className="text-mutedgray text-xl px-6">
        {t("edited")}
        {editedDate}
      </CardDescription>
      <CardFooter className="flex gap-4">
        {collabs.map((user) => (
          <Badge
            variant={"default"}
            key={user.id}
            className="py-1.5 px-6 text-[1rem] text-gray-800 bg-white"
          >
            {user.name}
          </Badge>
        ))}
      </CardFooter>
    </Card>
  );
};

export default boardCard;
