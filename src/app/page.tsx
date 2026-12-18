import { Sparkles } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-gradient-to-b from-background to-muted px-4 py-10 sm:px-6 sm:py-16">
      <Card className="w-full max-w-md rounded-2xl">
        <CardContent className="flex flex-col items-center gap-4 p-6 text-center sm:gap-5 sm:p-10">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary"
            aria-hidden="true"
          >
            <Sparkles className="h-5 w-5" />
          </span>
          <h1 className="text-balance text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
            이 사이트 모바일 피클로 만들었다
          </h1>
        </CardContent>
      </Card>
    </main>
  );
}
