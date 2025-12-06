import { SocialNetwork, UserHandle } from "../types"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateProfile } from "../api/DevTreeAPI"
import { toast } from "sonner"

type HandleDataProps = {
    data: UserHandle
}
export default function HandleData({ data }: HandleDataProps) {
    const queryClient = useQueryClient()

    // Configurar mutate para actualizar el perfil
    const { mutate } = useMutation({
        mutationFn: updateProfile,
        onError: (error: any) => {
        toast.error(error.message)
        },
        onSuccess: () => {
        toast.success("Click registrado correctamente")
        },
    })


    const links: SocialNetwork[] = JSON.parse(data.links).filter((link: SocialNetwork) => link.enabled)

    const handleClick = (link: SocialNetwork) => {
        // Actualizar clicks en memoria
        const clicks = JSON.parse(data.clicks || "[]")
        const existing = clicks.find((c: any) => c.name === link.name)
        if (existing) {
        existing.count += 1
        } else {
        clicks.push({ name: link.name, count: 1 })
        }

        // Actualizar cache local de usuario
        queryClient.setQueryData(["user"], (prevData: UserHandle) => {
        return {
            ...prevData,
            clicks: JSON.stringify(clicks),
        }
        })

        // Enviar al backend
        mutate({
        ...data,
        clicks: JSON.stringify(clicks),
        } as any)

        // Abrir el link en nueva pestaña
        window.open(link.url, "_blank", "noopener,noreferrer")
    }

    return (
    <div className="space-y-6 text-white">
      <p className="text-5xl text-center font-black">{data.handle}</p>
      {data.image && (
        <img src={data.image} className="max-w-[250px] mx-auto" />
      )}
      <p className="text-lg text-center font-bold">{data.description}</p>

      <div className="mt-20 flex flex-col gap-6">
        {links.length ? (
          links.map((link) => (
            <button
              key={link.name}
              onClick={() => handleClick(link)}
              className="bg-white px-5 py-2 flex items-center gap-5 rounded-lg"
            >
              <img
                src={`/social/icon_${link.name}.svg`}
                alt="imagen red social"
                className="w-12"
              />
              <p className="text-black capitalize font-bold text-lg">
                Visita mi: {link.name}
              </p>
            </button>
          ))
        ) : (
          <p className="text-center">No hay enlaces en este perfil</p>
        )}
      </div>
    </div>
  )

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
