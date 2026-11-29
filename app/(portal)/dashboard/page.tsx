"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ItemCard } from "@/components/item-card";
import { ITENS_MOCK } from "@/lib/mock-data";

export default function DashboardPage() {
  const [busca, setBusca] = useState("");

  const itensDisponiveis = ITENS_MOCK.filter((item) => {
    if (item.status !== "DISPONIVEL") return false;
    const termo = busca.toLowerCase().trim();
    if (!termo) return true;

    return (
      item.titulo.toLowerCase().includes(termo) ||
      item.categoria.toLowerCase().includes(termo) ||
      item.localEncontrado.toLowerCase().includes(termo)
    );
  });

  return (
    <>
      <header className="flex h-16 shrink-0 items-center gap-3 border-b bg-background px-4">
        <SidebarTrigger className="-ml-1" />
        <div className="relative flex w-full max-w-md items-center">
          <Search className="pointer-events-none absolute left-2.5 size-4 text-muted-foreground" />
          <Input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por item, categoria ou local..."
            className="pl-8"
          />
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-6 p-6">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            Itens Encontrados
          </h1>
          <p className="text-sm text-muted-foreground">
            Objetos aguardando retirada na instituição.
          </p>
        </div>

        {itensDisponiveis.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed p-12 text-center">
            <p className="font-medium text-foreground">
              Nenhum item encontrado
            </p>
            <p className="text-sm text-muted-foreground">
              Tente buscar por outro termo ou verifique a aba de itens retirados.
            </p>
          </div>
        ) : (
          <div className="grid auto-rows-min gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {itensDisponiveis.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}