import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { socialclick } from "../data/social";
import { User, DevTreeClick } from "../types";
import DevTreeClickInput from "../components/DevTreeClickInput";

export default function ClickView() {
  const [clickStats, setClickStats] = useState<DevTreeClick[]>(socialclick);

  const queryClient = useQueryClient();
  const user: User = queryClient.getQueryData(["user"])!;

  useEffect(() => {
    // user.clicks es un string JSON, igual que user.links
    const userClicks: DevTreeClick[] = JSON.parse(user.clicks);

    const updatedData = socialclick.map((item) => {
      const userClick = userClicks.find((click) => click.name === item.name);
      if (userClick) {
        return { ...item, count: userClick.count };
      }
      return item;
    });

    setClickStats(updatedData);
  }, [user]);

  return (
    <div className="space-y-3 p-6">
      <h1 className="text-white text-xl font-bold mb-4">
        Estadísticas de Visitas
      </h1>
      <div className="space-y-5 bg-white/20 p-5 rounded-xl backdrop-blur-sm">
        {clickStats.map((item) => (
          <DevTreeClickInput key={item.name} item={item} />
        ))}
      </div>
    </div>
  );
}
