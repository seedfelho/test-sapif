"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { FotoItemInput } from "@/components/foto-item-input";
import { CATEGORIAS_MOCK, LOCAIS_RETIRADA_MOCK } from "@/lib/mock-data";

export default function NovoItemPage() {
  const router = useRouter();

  // Estado das Categorias + criação rápida
  const [categorias, setCategorias] = useState(CATEGORIAS_MOCK);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(
    CATEGORIAS_MOCK[0]?.nome ?? ""
  );
  const [criandoCategoria, setCriandoCategoria] = useState(false);
  const [novaCategoriaTexto, setNovaCategoriaTexto] = useState("");

  // Estado dos Locais de Retirada + criação rápida
  const [locais, setLocais] = useState(LOCAIS_RETIRADA_MOCK);
  const [localSelecionado, setLocalSelecionado] = useState(
    LOCAIS_RETIRADA_MOCK[0]?.nome ?? ""
  );
  const [criandoLocal, setCriandoLocal] = useState(false);
  const [novoLocalTexto, setNovoLocalTexto] = useState("");

  function handleConfirmarNovaCategoria() {
    const nome = novaCategoriaTexto.trim();
    if (!nome) return;
    setCategorias([...categorias, { id: `cat-${Date.now()}`, nome }]);
    setCategoriaSelecionada(nome);
    setNovaCategoriaTexto("");
    setCriandoCategoria(false);
  }

  function handleConfirmarNovoLocal() {
    const nome = novoLocalTexto.trim();
    if (!nome) return;
    setLocais([...locais, { id: `loc-${Date.now()}`, nome }]);
    setLocalSelecionado(nome);
    setNovoLocalTexto("");
    setCriandoLocal(false);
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

      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col p-4 sm:p-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-heading text-lg sm:text-xl">
              Cadastrar Item Encontrado
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="foto">Foto do Objeto</FieldLabel>
                  <FotoItemInput name="foto" required />
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="titulo">Nome do Objeto</FieldLabel>
                    <Input
                      id="titulo"
                      placeholder="Ex: Garrafa Térmica Azul"
                      className="h-9 text-base sm:text-sm"
                      required
                    />
                  </Field>

                  <Field>
                    <div className="flex items-center justify-between">
                      <FieldLabel htmlFor="categoria">Categoria</FieldLabel>
                      {!criandoCategoria && (
                        <button
                          type="button"
                          onClick={() => setCriandoCategoria(true)}
                          className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                        >
                          <Plus className="size-3" />
                          Nova
                        </button>
                      )}
                    </div>

                    {criandoCategoria ? (
                      <div className="flex gap-1.5">
                        <Input
                          value={novaCategoriaTexto}
                          onChange={(e) =>
                            setNovaCategoriaTexto(e.target.value)
                          }
                          placeholder="Nome da categoria..."
                          className="h-9 text-base sm:text-sm"
                          autoFocus
                        />
                        <Button
                          type="button"
                          size="icon"
                          className="h-9 w-9 shrink-0"
                          onClick={handleConfirmarNovaCategoria}
                          title="Salvar categoria"
                        >
                          <Check className="size-4" />
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          className="h-9 w-9 shrink-0"
                          onClick={() => setCriandoCategoria(false)}
                          title="Cancelar"
                        >
                          <X className="size-4" />
                        </Button>
                      </div>
                    ) : (
                      <select
                        id="categoria"
                        value={categoriaSelecionada}
                        onChange={(e) =>
                          setCategoriaSelecionada(e.target.value)
                        }
                        className="h-9 w-full rounded-lg border border-input bg-background px-2.5 text-base sm:text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        {categorias.map((cat) => (
                          <option key={cat.id} value={cat.nome}>
                            {cat.nome}
                          </option>
                        ))}
                      </select>
                    )}
                  </Field>
                </div>

                <Field>
                  <FieldLabel htmlFor="descricao">Descrição</FieldLabel>
                  <textarea
                    id="descricao"
                    rows={3}
                    placeholder="Cor, marca, detalhes que ajudem a identificar o dono..."
                    className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base sm:text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                    required
                  />
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="localEncontrado">
                      Onde foi encontrado
                    </FieldLabel>
                    <Input
                      id="localEncontrado"
                      placeholder="Ex: Bloco B - Sala 104"
                      className="h-9 text-base sm:text-sm"
                      required
                    />
                  </Field>

                  <Field>
                    <div className="flex items-center justify-between">
                      <FieldLabel htmlFor="localRetirada">
                        Local de guarda / retirada
                      </FieldLabel>
                      {!criandoLocal && (
                        <button
                          type="button"
                          onClick={() => setCriandoLocal(true)}
                          className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                        >
                          <Plus className="size-3" />
                          Novo
                        </button>
                      )}
                    </div>

                    {criandoLocal ? (
                      <div className="flex gap-1.5">
                        <Input
                          value={novoLocalTexto}
                          onChange={(e) => setNovoLocalTexto(e.target.value)}
                          placeholder="Nome do local..."
                          className="h-9 text-base sm:text-sm"
                          autoFocus
                        />
                        <Button
                          type="button"
                          size="icon"
                          className="h-9 w-9 shrink-0"
                          onClick={handleConfirmarNovoLocal}
                          title="Salvar local"
                        >
                          <Check className="size-4" />
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          className="h-9 w-9 shrink-0"
                          onClick={() => setCriandoLocal(false)}
                          title="Cancelar"
                        >
                          <X className="size-4" />
                        </Button>
                      </div>
                    ) : (
                      <select
                        id="localRetirada"
                        value={localSelecionado}
                        onChange={(e) => setLocalSelecionado(e.target.value)}
                        className="h-9 w-full rounded-lg border border-input bg-background px-2.5 text-base sm:text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        {locais.map((loc) => (
                          <option key={loc.id} value={loc.nome}>
                            {loc.nome}
                          </option>
                        ))}
                      </select>
                    )}
                  </Field>
                </div>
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
                  Salvar Item
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}