import { Button } from "@/components/ui/button";
import { useMe } from "@/hooks/auth/query";
import { Trans, useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import Skeleton from "./Skeleton";
import { useCreateBoard } from "@/hooks/board/query";
import BoardGrid from "@/components/board/BoardGrid";

const Dashboard = () => {
  const { id } = useParams<{ id: string }>();
  const { data: me, isLoading, isError } = useMe();
  const { mutate: createBoard, isPending } = useCreateBoard();

  if (isLoading) return <Skeleton />;

  const { t } = useTranslation("common", {
    keyPrefix: "Board",
  });
  const addBoard = () => {
    createBoard(
      {
        title: "My Board",
      }
    );
  };
  return (
    <div className="w-full self-start mx-auto mt-8 space-y-16">
      <div className="flex justify-between">
        <h1 className="font-fancy text-4xl text-light">
          <Trans
            t={t}
            i18nKey="title"
            values={{ fullname: me?.fullname ?? "" }}
            components={{
              span: <span className="text-velvet" />,
            }}
          />
        </h1>
        <Button
          onClick={addBoard}
          disabled={isPending}
          className="bg-velvet text-xl font-bold "
        >
          {t("addButton")}
        </Button>
      </div>
      <BoardGrid />
    </div>
  );
};

export default Dashboard;
