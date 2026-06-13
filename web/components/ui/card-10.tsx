import { Card, CardContent } from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';

type CardTab = {
  content: string;
  label: string;
  value: 'overview' | 'activity' | 'files';
};

const tabs: readonly CardTab[] = [
  {
    label: 'Overview',
    value: 'overview',
    content:
      'Review the current project summary, key milestones, and the latest notes from the team before moving into detailed updates.',
  },
  {
    label: 'Activity',
    value: 'activity',
    content:
      'See the most recent edits, comments, and status changes so you can quickly understand what moved forward this week.',
  },
  {
    label: 'Files',
    value: 'files',
    content:
      'Browse shared assets, working drafts, and final exports collected for the project in one organized place. Share your files seamlessly with the team.',
  },
] as const;

const Card10 = () => {
  return (
    <Card className="border-border w-full bg-surface shadow-sm py-3">
      <CardContent className="px-2">
        <Tabs defaultValue={tabs[0].value} className="w-full">
          <TabsList className="w-full justify-start gap-1 bg-transparent shadow-none border-b border-border rounded-none px-2 pb-2">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="text-secondary data-[state=active]:border-border data-[state=active]:bg-elevated data-[state=active]:text-primary h-9 rounded-md border border-transparent bg-transparent px-3 text-xs font-medium cursor-pointer transition-all hover:text-primary"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className="pt-2 px-2">
              <p className="text-secondary text-sm leading-6">
                {tab.content}
              </p>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default Card10;
