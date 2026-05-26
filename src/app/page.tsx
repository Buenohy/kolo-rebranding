import { CardDesc } from '@/components/card-description';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-background font-sans dark:bg-background">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between px-14 py-12 bg-background dark:bg-background sm:items-start">
        <div className="flex gap-10">
          <div>
            <h1 className="text-2xl">Investing without the</h1>
            <span className="text-primary text-2xl">noise.</span>
            <div>
              <Button className="mt-5" size="lg">
                Access
              </Button>
            </div>
          </div>
          <div>
            <Card className="w-full max-w-lg">
              <CardHeader>
                <CardTitle>Kolo</CardTitle>
                <CardDescription>THIS WEEK</CardDescription>
                <CardDescription>
                  Three names worth a closer look, and a quiet update on yours.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2.5">
                <div className="flex items-center gap-3.5 bg-muted rounded-lg p-3.5">
                  <div>
                    <Badge variant="default">Turnaround</Badge>
                  </div>
                  <div>
                    <h3>Porsche</h3>
                    <h4>New CEO, electrification mistake behind them</h4>
                  </div>
                  <div>
                    <ArrowRight />
                  </div>
                </div>
                <div className="flex items-center gap-3.5 bg-muted rounded-lg p-3.5">
                  <div>
                    <Badge variant="destructive">Reversal</Badge>
                  </div>
                  <div>
                    <h3>Figma</h3>
                    <h4>Growing more than the market expected</h4>
                  </div>
                  <div>
                    <ArrowRight />
                  </div>
                </div>
                <div className="flex items-center gap-3.5 bg-muted rounded-lg p-3.5">
                  <div>
                    <Badge variant="destructive">Breakout</Badge>
                  </div>
                  <div>
                    <h3>Atlassian</h3>
                    <h4>Market surprised, sticky Jira, Rovo ARR growing 2x</h4>
                  </div>
                  <div>
                    <ArrowRight />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex-col gap-2"></CardFooter>
            </Card>
          </div>
        </div>
        <div className="flex gap-9 bg-muted">
          <CardDesc />
          <CardDesc />
          <CardDesc />
        </div>
        <div className="flex flex-col gap-3.5">
          <p>And the other half of the problem</p>
          <h2>A sharp synthesis. Not a flood of data.</h2>
          <p>
            Most platforms throw charts, ratios and headlines at you and call it
            research. Kolo does the reading first — then writes back the few
            things that actually matter, in plain English.
          </p>
        </div>
      </main>
    </div>
  );
}
