import { useBoards } from "@/hooks/board/query";
import BoardCard from "./BoardCard";

const BoardGrid = () => {
  const { data: boards } = useBoards();
  return (
    <div className="flex flex-wrap gap-6">
      {boards?.map((board) => (
        <BoardCard
          key={board.id}
          id={board.id}
          titleBoard={board?.title}
          createdAt={board.createdAt}
        />
      ))}
    </div>
  );
};

export default BoardGrid;
