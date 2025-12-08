<<<<<<< HEAD
import { useQueryClient } from "@tanstack/react-query";

export default function AdminNavigation() {
  const queryClient = useQueryClient();

  const logout = () => {
    localStorage.removeItem("AUTH_TOKEN");
    queryClient.invalidateQueries({ queryKey: ["user"] });
  };
  return (
    <button
      className=" bg-gradient-to-r from-red-500 to-red-600 
      hover:from-red-600 hover:to-red-700
      text-white uppercase font-bold text-sm
      px-4 py-2 rounded-xl shadow-md 
      hover:shadow-lg transition-all duration-200
      cursor-pointer"
      onClick={logout}
    >
      Cerrar Sesión
    </button>
  );
=======
import { useQueryClient } from '@tanstack/react-query'

export default function AdminNavigation() {
    const queryClient = useQueryClient()

    const logout = () => {
        localStorage.removeItem('AUTH_TOKEN')
        queryClient.invalidateQueries({queryKey: ['user']})
    }
    return (
        <button
            className=" bg-lime-500 p-2 text-slate-800 uppercase font-black text-xs rounded-lg cursor-pointer"
            onClick={logout}
        >
            Cerrar Sesión
        </button>
    )
>>>>>>> 19a984da5234d504c54608f544c5a023a12d83d1
}
