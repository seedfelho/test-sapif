"use client";

import { use } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ITENS_MOCK } from "@/lib/mock-data";

export default function RegistrarRetiradaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const item = ITENS_MOCK.find((i) => i.id === id);

  if (!item) {
    notFound();
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    router.push("/admin");
  }

  return (
    <>
      <header className="flex h-14 sm:h-16 shrink-0 items-center gap-3 border-b bg-background px-3 sm:px-4">
        <SidebarTrigger className="-ml-1" />
        <Button
          nativeButton={false}
          render={<Link href="/admin" />}
          variant="ghost"
          size="sm"
          className="gap-1.5"
        >
          <ArrowLeft className="size-4" />
          Voltar
        </Button>
      </header>

      <div className="mx-auto grid w-full max-w-4xl flex-1 gap-6 p-4 sm:p-6 md:grid-cols-5">
        <Card className="h-fit pt-0 md:col-span-2">
          <img
            src={item.imagemUrl}
            alt={item.titulo}
            className="aspect-video w-full object-cover"
          />
          <CardHeader>
            <CardTitle className="font-heading text-base">
              {item.titulo}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-1.5 text-xs text-muted-foreground">
            <p>{item.descricao}</p>
            <p className="pt-1 text-foreground">
              <strong>Encontrado em:</strong> {item.localEncontrado}
            </p>
          </CardContent>
        </Card>

        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle className="font-heading text-lg sm:text-xl">
              Dados de Quem Está Retirando
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="nomeRetirante">Nome Completo</FieldLabel>
                  <Input
                    id="nomeRetirante"
                    placeholder="Nome de quem está retirando o objeto"
                    className="h-9 text-base sm:text-sm"
                    required
                  />
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="documento">
                      CPF, RA ou Matrícula
                    </FieldLabel>
                    <Input
                      id="documento"
                      placeholder="Ex: 000.000.000-00"
                      className="h-9 text-base sm:text-sm"
                      required
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="telefone">
                      Telefone / WhatsApp
                    </FieldLabel>
                    <Input
                      id="telefone"
                      type="tel"
                      placeholder="(00) 00000-0000"
                      className="h-9 text-base sm:text-sm"
                      required
                    />
                  </Field>
                </div>

                <Field>
                  <FieldLabel htmlFor="vinculo">
                    Vínculo com a Instituição
                  </FieldLabel>
                  <select
                    id="vinculo"
                    defaultValue="Aluno"
                    className="h-9 w-full rounded-lg border border-input bg-background px-2.5 text-base sm:text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <option value="Aluno">Aluno</option>
                    <option value="Servidor">Servidor</option>
                    <option value="Terceirizado">Terceirizado</option>
                    <option value="Visitante">Visitante</option>
                  </select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="observacoes">
                    Observações (opcional)
                  </FieldLabel>
                  <textarea
                    id="observacoes"
                    rows={2}
                    placeholder="Ex: Descreveu corretamente o conteúdo interno do objeto."
                    className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base sm:text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  />
                </Field>
              </FieldGroup>

              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                <Button
                  nativeButton={false}
                  render={<Link href="/admin" />}
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  Cancelar
                </Button>
                <Button type="submit" className="w-full sm:w-auto">
                  Confirmar Retirada
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}