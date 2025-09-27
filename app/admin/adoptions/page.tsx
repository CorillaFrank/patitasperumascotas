import { prisma } from "@/lib/prisma";
import { saveFileFromForm } from "@/lib/upload";
import type { Pet, FollowUp, FollowUpPhoto } from "@prisma/client";

export const dynamic = "force-dynamic";

type FollowUpWith = FollowUp & { pet: Pet; photos: FollowUpPhoto[] };

async function getData(): Promise<{ pets: Pet[]; followUps: FollowUpWith[] }> {
  const pets = await prisma.pet.findMany({ orderBy: { name: "asc" } });
  const followUps = await prisma.followUp.findMany({
    orderBy: { createdAt: "desc" },
    include: { pet: true, photos: true },
  });
  return { pets, followUps };
}

async function addFollowUp(formData: FormData) {
  "use server";
  const petId = String(formData.get("petId"));
  const adopterName = String(formData.get("adopterName") || "");
  const notes = String(formData.get("notes") || "");
  const files = (formData.getAll("photos") as File[]).filter(
    (f) => f && f.size > 0
  );

  const fu = await prisma.followUp.create({
    data: { petId, adopterName, notes },
  });
  for (const file of files) {
    const url = await saveFileFromForm(file);
    await prisma.followUpPhoto.create({ data: { url, followUpId: fu.id } });
  }
}

export default async function AdoptionsPage() {
  const { pets, followUps } = await getData();

  return (
    <div className="grid gap-8">
      <form
        action={addFollowUp}
        className="grid gap-3 bg-white p-4 rounded-xl shadow"
      >
        {/* ...select + inputs... */}
      </form>

      <ul className="grid gap-4">
        {followUps.map((f: FollowUpWith) => (
          <li key={f.id} className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold">
              {f.pet.name} — {f.adopterName}
            </h3>
            {f.notes && (
              <p className="text-sm text-slate-700 my-2">{f.notes}</p>
            )}
            <div className="grid grid-cols-3 gap-2">
              {f.photos.map((ph: FollowUpPhoto) => (
                <img
                  key={ph.id}
                  src={ph.url}
                  alt=""
                  className="rounded-lg aspect-video object-cover"
                />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
