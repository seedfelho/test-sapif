import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ItemAchado } from "@/types/sapif";

interface ItemCardProps {
  item: ItemAchado;
}

export function ItemCard({ item }: ItemCardProps) {
  const isRetirado = item.status === "RETIRADO";

  return (
    <Card className="flex w-full flex-col justify-between overflow-hidden pt-0 transition-shadow hover:shadow-md">
      <div>
        <div className="relative aspect-video w-full overflow-hidden bg-muted">
          <img
            src={item.imagemUrl}
            alt={item.titulo}
            className="h-full w-full object-cover"
          />
          <Badge
            variant={isRetirado ? "secondary" : "default"}
            className="absolute top-2.5 right-2.5 shadow-xs"
          >
            {isRetirado ? "Retirado" : item.categoria}
          </Badge>
        </div>

        <CardContent className="flex flex-col gap-2 pt-4">
          <h2 className="line-clamp-1 font-heading text-base font-semibold text-foreground">
            {item.titulo}
          </h2>
          <div className="flex flex-col gap-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5 shrink-0 text-primary" />
              <span className="truncate">{item.localEncontrado}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="size-3.5 shrink-0 text-primary" />
              <span>
                {new Date(`${item.dataEncontrado}T12:00:00`).toLocaleDateString(
                  "pt-BR"
                )}
              </span>
            </span>
          </div>
        </CardContent>
      </div>

      <CardFooter className="border-t-0 bg-transparent pt-2">
        <Button
          nativeButton={false}
          render={<Link href={`/item/${item.id}`} />}
          variant={isRetirado ? "outline" : "default"}
          className="h-9 w-full font-medium"
        >
          Mais Informações
        </Button>
      </CardFooter>
    </Card>
  );
}