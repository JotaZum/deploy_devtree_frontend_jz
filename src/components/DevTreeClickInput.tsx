import { DevTreeClick } from "../types";

type DevTreeClickProps = {
  item: DevTreeClick;
};

export default function DevTreeClickInput({ item }: DevTreeClickProps) {
  return (
    <div className="bg-white shadow-sm p-5 flex items-center rounded-lg gap-3">
      {/* Icono de la red social */}
      <div
        className="w-12 h-12 bg-cover"
        style={{ backgroundImage: `url('/social/icon_${item.name}.svg')` }}
      ></div>

      {/* Nombre de la red */}
      <span className="flex-1 font-medium capitalize">{item.name}</span>

      {/* Contador de clics */}
      <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-lg text-sm font-semibold">
        {item.count} Visitas
      </span>
    </div>
  );
}
