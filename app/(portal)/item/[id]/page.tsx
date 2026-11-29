import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, MapPin, Tag, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ITENS_MOCK } from "@/lib/mock-data";

export default async function ItemDetalhesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = ITENS_MOCK.find((i) => i.id === id);

  if (!item) {
    notFound();
  }

  const isRetirado = item.status === "RETIRADO";

  return (
    <>
      <header className="flex h-16 shrink-0 items-center gap-3 border-b bg-background px-4">
        <SidebarTrigger className="-ml-1" />
        <Button
          nativeButton={false}
          render={<Link href="/dashboard" />}
          variant="ghost"
          size="sm"
          className="gap-1.5"
        >
          <ArrowLeft className="size-4" />
          Voltar para a lista
        </Button>
      </header>

      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center p-6">
        <div className="grid gap-8 rounded-2xl border bg-card p-6 shadow-xs md:grid-cols-2">
          <div className="overflow-hidden rounded-xl bg-muted">
            <img
              src={item.imagemUrl}
              alt={item.titulo}
              className="aspect-video h-full w-full object-cover"
            />
          </div>

          <section className="flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Badge variant={isRetirado ? "secondary" : "default"}>
                  {isRetirado ? "Item já retirado" : "Disponível para retirada"}
                </Badge>
                <Badge variant="outline" className="gap-1">
                  <Tag className="size-3" />
                  {item.categoria}
                </Badge>
              </div>

              <h1 className="font-heading text-2xl font-bold text-foreground">
                {item.titulo}
              </h1>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.descricao}
              </p>

              <div className="mt-2 flex flex-col gap-2.5 rounded-lg bg-muted/60 p-3.5 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="size-4 text-primary" />
                  <span>
                    <strong>Encontrado em:</strong> {item.localEncontrado}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="size-4 text-primary" />
                  <span>
                    <strong>Data do registro:</strong>{" "}
                    {new Date(
                      `${item.dataEncontrado}T12:00:00`
                    ).toLocaleDateString("pt-BR")}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="size-4 text-primary" />
                  <span>
                    <strong>Local de guarda:</strong> {item.localRetirada}
                  </span>
                </div>
              </div>
            </div>

            {!isRetirado && (
              <Button
                nativeButton={false}
                render={<Link href="/onde-retirar" />}
                size="lg"
                className="w-full font-semibold"
              >
                Onde Retirar
              </Button>
            )}
          </section>
        </div>
      </div>
    </>
  );
}