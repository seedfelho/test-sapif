"use client";

import { useState } from "react";
import { MapPin, Plus, Tag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { CATEGORIAS_MOCK, LOCAIS_RETIRADA_MOCK } from "@/lib/mock-data";
import { CategoriaItem, LocalRetirada } from "@/types/sapif";

export default function CategoriasLocaisPage() {
  const [categorias, setCategorias] =
    useState<CategoriaItem[]>(CATEGORIAS_MOCK);
  const [novaCategoria, setNovaCategoria] = useState("");

  const [locais, setLocais] = useState<LocalRetirada[]>(LOCAIS_RETIRADA_MOCK);
  const [novoLocal, setNovoLocal] = useState("");
  const [descricaoLocal, setDescricaoLocal] = useState("");

  function handleAdicionarCategoria(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nomeLimpo = novaCategoria.trim();
    if (!nomeLimpo) return;

    setCategorias([
      ...categorias,
      { id: `cat-${Date.now()}`, nome: nomeLimpo },
    ]);
    setNovaCategoria("");
  }

  function handleRemoverCategoria(id: string) {
    setCategorias(categorias.filter((c) => c.id !== id));
  }

  function handleAdicionarLocal(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nomeLimpo = novoLocal.trim();
    if (!nomeLimpo) return;

    setLocais([
      ...locais,
      {
        id: `loc-${Date.now()}`,
        nome: nomeLimpo,
        descricao: descricaoLocal.trim() || undefined,
      },
    ]);
    setNovoLocal("");
    setDescricaoLocal("");
  }

  function handleRemoverLocal(id: string) {
    setLocais(locais.filter((l) => l.id !== id));
  }

  return (
    <>
      <header className="flex h-14 sm:h-16 shrink-0 items-center gap-3 border-b bg-background px-3 sm:px-4">
        <SidebarTrigger className="-ml-1" />
        <span className="text-sm font-medium text-muted-foreground">
          Categorias e Locais
        </span>
      </header>

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 p-4 sm:p-6">
        <div>
          <h1 className="font-heading text-xl sm:text-2xl font-bold tracking-tight">
            Categorias e Locais de Retirada
          </h1>
          <p className="text-sm text-muted-foreground">
            Cadastre as opções que aparecerão no formulário de registro de
            itens.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Bloco 1: Categorias de Itens */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-lg">
                <Tag className="size-5 text-primary" />
                Categorias de Objetos
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <form
                onSubmit={handleAdicionarCategoria}
                className="flex flex-col gap-2 sm:flex-row"
              >
                <Input
                  value={novaCategoria}
                  onChange={(e) => setNovaCategoria(e.target.value)}
                  placeholder="Ex: Chaves, Eletrônicos, Livros..."
                  className="h-9 text-base sm:text-sm"
                  required
                />
                <Button
                  type="submit"
                  className="h-9 w-full shrink-0 gap-1.5 sm:w-auto"
                >
                  <Plus className="size-4" />
                  Adicionar
                </Button>
              </form>

              <ul className="divide-y rounded-lg border">
                {categorias.map((cat) => (
                  <li
                    key={cat.id}
                    className="flex items-center justify-between px-3 py-2.5 text-sm"
                  >
                    <span className="font-medium text-foreground">
                      {cat.nome}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => handleRemoverCategoria(cat.id)}
                      className="text-muted-foreground hover:text-destructive"
                      aria-label={`Remover ${cat.nome}`}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Bloco 2: Locais de Guarda / Retirada */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-lg">
                <MapPin className="size-5 text-primary" />
                Locais de Guarda / Retirada
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <form
                onSubmit={handleAdicionarLocal}
                className="flex flex-col gap-2.5"
              >
                <Input
                  value={novoLocal}
                  onChange={(e) => setNovoLocal(e.target.value)}
                  placeholder="Nome do local (Ex: Guarita Bloco B)"
                  className="h-9 text-base sm:text-sm"
                  required
                />
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Input
                    value={descricaoLocal}
                    onChange={(e) => setDescricaoLocal(e.target.value)}
                    placeholder="Referência opcional (Ex: Térreo)"
                    className="h-9 text-base sm:text-sm"
                  />
                  <Button
                    type="submit"
                    className="h-9 w-full shrink-0 gap-1.5 sm:w-auto"
                  >
                    <Plus className="size-4" />
                    Adicionar
                  </Button>
                </div>
              </form>

              <ul className="divide-y rounded-lg border">
                {locais.map((loc) => (
                  <li
                    key={loc.id}
                    className="flex items-center justify-between gap-2 px-3 py-2.5 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-foreground">
                        {loc.nome}
                      </p>
                      {loc.descricao && (
                        <p className="truncate text-xs text-muted-foreground">
                          {loc.descricao}
                        </p>
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => handleRemoverLocal(loc.id)}
                      className="shrink-0 text-muted-foreground hover:text-destructive"
                      aria-label={`Remover ${loc.nome}`}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}