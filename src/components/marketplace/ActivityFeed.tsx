import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useMarketplaceStore } from '@/store/marketplaceStore';
import { Badge } from '@/components/ui/badge';
import { Activity, ShoppingBag, Tag, Send, Flame, Edit, X } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function ActivityFeed() {
  const { activities } = useMarketplaceStore();

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'mint':
        return <Activity className="h-4 w-4" />;
      case 'list':
        return <Tag className="h-4 w-4" />;
      case 'sale':
        return <ShoppingBag className="h-4 w-4" />;
      case 'transfer':
        return <Send className="h-4 w-4" />;
      case 'burn':
        return <Flame className="h-4 w-4" />;
      case 'cancel':
        return <X className="h-4 w-4" />;
      case 'update':
        return <Edit className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'mint':
        return 'bg-blue-500';
      case 'list':
        return 'bg-green-500';
      case 'sale':
        return 'bg-purple-500';
      case 'transfer':
        return 'bg-yellow-500';
      case 'burn':
        return 'bg-red-500';
      case 'cancel':
        return 'bg-gray-500';
      case 'update':
        return 'bg-cyan-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getActivityDescription = (activity: any) => {
    switch (activity.type) {
      case 'mint':
        return `${activity.nftName} was minted`;
      case 'list':
        return `${activity.nftName} listed for ${activity.price} SUI`;
      case 'sale':
        return `${activity.nftName} sold for ${activity.price} SUI`;
      case 'transfer':
        return `${activity.nftName} transferred`;
      case 'burn':
        return `${activity.nftName} was burned`;
      case 'cancel':
        return `${activity.nftName} listing cancelled`;
      case 'update':
        return `${activity.nftName} description updated`;
      default:
        return 'Activity occurred';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          {activities.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              No activity yet
            </div>
          ) : (
            <div className="space-y-4">
              {activities.map((activity) => (
                <div key={activity.id} className="flex gap-3">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full ${getActivityColor(activity.type)} flex items-center justify-center text-white`}>
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">
                      {getActivityDescription(activity)}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs font-mono">
                        {activity.txHash.slice(0, 8)}...
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
