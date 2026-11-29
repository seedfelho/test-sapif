"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  CheckCircle2,
  MapPin,
  Calendar,
  UserCheck,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ITENS_MOCK, RETIRADAS_MOCK } from "@/lib/mock-data";

export default function AdminDashboardPage() {
  const [busca, setBusca] = useState("");
  const [aba, setAba] = useState<"DISPONIVEL" | "RETIRADO">("DISPONIVEL");

  const itensFiltrados = ITENS_MOCK.filter((item) => {
    if (item.status !== aba) return false;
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
      <header className="flex h-14 sm:h-16 shrink-0 items-center justify-between gap-2 border-b bg-background px-3 sm:px-4">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="-ml-1" />
          <span className="font-heading text-sm font-semibold sm:hidden">
            Painel Admin
          </span>
        </div>

        <Button
          nativeButton={false}
          render={<Link href="/admin/novo-item" />}
          className="h-9 gap-1.5 font-medium"
        >
          <Plus className="size-4" />
          <span>Cadastrar Item</span>
        </Button>
      </header>

      <div className="flex flex-1 flex-col gap-5 p-4 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h1 className="font-heading text-xl sm:text-2xl font-bold tracking-tight">
              Gerenciamento de Itens
            </h1>
            <p className="text-sm text-muted-foreground">
              Cadastre objetos encontrados ou registre a devolução ao dono.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1 sm:flex">
            <button
              type="button"
              onClick={() => setAba("DISPONIVEL")}
              className={`rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                aba === "DISPONIVEL"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Aguardando Retirada
            </button>
            <button
              type="button"
              onClick={() => setAba("RETIRADO")}
              className={`rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                aba === "RETIRADO"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Já Retirados
            </button>
          </div>
        </div>

        <div className="relative flex w-full max-w-md items-center">
          <Search className="pointer-events-none absolute left-2.5 size-4 text-muted-foreground" />
          <Input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Filtrar por nome, categoria ou local..."
            className="h-9 pl-8 text-base sm:text-sm"
          />
        </div>

        <div className="flex flex-col gap-3">
          {itensFiltrados.map((item) => {
            const retirada = RETIRADAS_MOCK.find((r) => r.itemId === item.id);

            return (
              <Card key={item.id} className="py-3">
                <CardContent className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
                    <img
                      src={item.imagemUrl}
                      alt={item.titulo}
                      className="size-16 sm:size-18 shrink-0 rounded-lg bg-muted object-cover"
                    />
                    <div className="flex min-w-0 flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-heading font-semibold text-foreground">
                          {item.titulo}
                        </span>
                        <Badge variant="outline">{item.categoria}</Badge>
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="size-3.5 shrink-0 text-primary" />
                          {item.localEncontrado}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="size-3.5 shrink-0 text-primary" />
                          {new Date(
                            `${item.dataEncontrado}T12:00:00`
                          ).toLocaleDateString("pt-BR")}
                        </span>
                      </div>

                      {retirada && (
                        <div className="mt-1 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-4 gap-y-1 rounded-md bg-muted/70 px-2.5 py-1.5 text-xs text-foreground">
                          <span className="flex items-center gap-1 font-medium">
                            <UserCheck className="size-3.5 shrink-0 text-primary" />
                            Retirado por: {retirada.nomeRetirante} ({retirada.vinculo} — Doc: {retirada.documento})
                          </span>
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <Phone className="size-3 shrink-0 text-primary" />
                            {retirada.telefone}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {item.status === "DISPONIVEL" && (
                    <Button
                      nativeButton={false}
                      render={<Link href={`/admin/retirada/${item.id}`} />}
                      variant="outline"
                      className="h-9 w-full shrink-0 gap-1.5 border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground sm:w-auto"
                    >
                      <CheckCircle2 className="size-4" />
                      Registrar Retirada
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </>
  );
}