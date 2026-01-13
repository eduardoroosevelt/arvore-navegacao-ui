import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PlaceholderPageProps {
  label: string;
  route: string;
}

export function PlaceholderPage({ label, route }: PlaceholderPageProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Rota ativa: <span className="font-medium text-foreground">{route}</span>
        </p>
      </CardContent>
    </Card>
  );
}
