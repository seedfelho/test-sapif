import { Clock, FileCheck2, MapPin } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function OndeRetirarPage() {
  return (
    <>
      <header className="flex h-16 shrink-0 items-center gap-3 border-b bg-background px-4">
        <SidebarTrigger className="-ml-1" />
      </header>

      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 p-6">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            Onde e Como Retirar
          </h1>
          <p className="text-sm text-muted-foreground">
            Confira o local de atendimento e os requisitos para resgatar seu
            objeto.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <MapPin className="size-5" />
                Local de Atendimento
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Recepção / Guarita Principal ou Coordenação de Turno (conforme
              indicado na página de detalhes do item).
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <Clock className="size-5" />
                Horário de Funcionamento
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Segunda a Sexta-feira, das 07h30 às 22h00, durante o período
              letivo.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <FileCheck2 className="size-5" />
                O que Apresentar
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Documento oficial com foto (ou carteirinha estudantil/crachá) e
              descrição detalhada das características do item.
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}