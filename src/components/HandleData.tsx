import { SocialNetwork, UserHandle } from "../types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProfile } from "../api/DevTreeAPI";
import { toast } from "sonner";

type HandleDataProps = {
  data: UserHandle;
};
export default function HandleData({ data }: HandleDataProps) {
  const queryClient = useQueryClient();

  // Configurar mutate para actualizar el perfil
  const { mutate } = useMutation({
    mutationFn: updateProfile,
    onError: (error: any) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      toast.success("Click registrado correctamente");
    },
  });

  const links: SocialNetwork[] = JSON.parse(data.links).filter(
    (link: SocialNetwork) => link.enabled
  );

  const handleClick = (link: SocialNetwork) => {
    // Actualizar clicks en memoria
    const clicks = JSON.parse(data.clicks || "[]");
    const existing = clicks.find((c: any) => c.name === link.name);
    if (existing) {
      existing.count += 1;
    } else {
      clicks.push({ name: link.name, count: 1 });
    }

    // Actualizar cache local de usuario
    queryClient.setQueryData(["user"], (prevData: UserHandle) => {
      return {
        ...prevData,
        clicks: JSON.stringify(clicks),
      };
    });

    // Enviar al backend
    mutate({
      ...data,
      clicks: JSON.stringify(clicks),
    } as any);

    // Abrir el link en nueva pestaña
    window.open(link.url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-8 text-white max-w-md w-full mx-auto backdrop-blur-md bg-white/10 p-8 rounded-2xl shadow-xl border border-white/20">
      {/* Nombre */}
      <p className="text-4xl md:text-5xl text-center font-extrabold tracking-wide drop-shadow-lg">
        {data.handle}
      </p>

      {/* Imagen de perfil */}
      {data.image && (
        <img
          src={data.image}
          className="w-60 h-60 object-cover rounded-xl mx-auto shadow-lg border-4 border-white/20"
        />
      )}

      {/* Descripción */}
      <p className="text-lg text-center font-medium text-white/90">
        {data.description}
      </p>

      {/* Links */}
      <div className="mt-10 flex flex-col gap-5">
        {links.length ? (
          links.map((link) => (
            <button
              key={link.name}
              onClick={() => handleClick(link)}
              className="flex items-center gap-4 px-5 py-4 rounded-xl bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-md shadow-md hover:shadow-xl transition-all duration-300"
            >
              <img
                src={`/social/icon_${link.name}.svg`}
                alt="imagen red social"
                className="w-10"
              />
              <p className="text-white capitalize font-semibold text-lg drop-shadow">
                Visita mi {link.name}
              </p>
            </button>
          ))
        ) : (
          <p className="text-center text-white/70 italic">
            No hay enlaces en este perfil
          </p>
        )}
      </div>
    </div>
  );

  // return (
  //     <div className="space-y-6 text-white">
  //         <p className="text-5xl text-center font-black">{data.handle}</p>
  //         {data.image && <img src={data.image} className="max-w-[250px] mx-auto" />}

  //         <p className="text-lg text-center font-bold">{data.description}</p>
  //         <div className="mt-20 flex flex-col gap-6">
  //             {links.length ?
  //                 links.map(link => (
  //                     <a
  //                         key={link.name}
  //                         className="bg-white px-5 py-2 flex items-center gap-5 rounded-lg"
  //                         href={link.url}
  //                         target="_blank"
  //                         rel="noreferrer noopener"
  //                     >
  //                         <img src={`/social/icon_${link.name}.svg`} alt="imagen red social" className="w-12" />
  //                         <p className="text-black capitalize font-bold text-lg">Visita mi: {link.name}</p>
  //                     </a>
  //                 ))
  //             : <p className="text-center">No hay enlaces en este perfil</p>}
  //         </div>

  //     </div>
  // )
}
