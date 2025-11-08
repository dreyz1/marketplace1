import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useMarketplaceStore } from '@/store/marketplaceStore';
import { useToast } from '@/components/ui/use-toast';
import { DollarSign, Download, Loader2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function AdminDashboard() {
  const [withdrawDialogOpen, setWithdrawDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { accumulatedFees, setAccumulatedFees, wallet } = useMarketplaceStore();
  const { toast } = useToast();

  // Mock admin address - in production, this would be checked against actual admin addresses
  const isAdmin = wallet.connected;

  const handleWithdraw = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: 'Fees Withdrawn Successfully!',
      description: `${accumulatedFees.toFixed(2)} SUI has been transferred to your wallet`,
    });
    
    setAccumulatedFees(0);
    setLoading(false);
    setWithdrawDialogOpen(false);
  };

  if (!isAdmin) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center text-muted-foreground">
            <p>Admin access required</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Admin Dashboard
          </CardTitle>
          <CardDescription>
            Manage marketplace fees and settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-6 border">
            <p className="text-sm text-muted-foreground mb-2">Accumulated Fees</p>
            <p className="text-4xl font-bold mb-4">{accumulatedFees.toFixed(2)} SUI</p>
            <Button
              onClick={() => setWithdrawDialogOpen(true)}
              disabled={accumulatedFees === 0}
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Withdraw Fees
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <p className="text-sm text-muted-foreground">Fee Percentage</p>
              <p className="text-2xl font-semibold mt-1">2%</p>
            </div>
            <div className="border rounded-lg p-4">
              <p className="text-sm text-muted-foreground">Admin Address</p>
              <p className="text-sm font-mono mt-1">
                {wallet.address?.slice(0, 8)}...{wallet.address?.slice(-6)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={withdrawDialogOpen} onOpenChange={setWithdrawDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Withdraw Fees</AlertDialogTitle>
            <AlertDialogDescription>
              Withdraw {accumulatedFees.toFixed(2)} SUI in accumulated marketplace fees to your admin wallet?
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          <AlertDialogFooter>
            <Button variant="outline" onClick={() => setWithdrawDialogOpen(false)} disabled={loading}>
              Cancel
            </Button>
            <Button onClick={handleWithdraw} disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Confirm Withdrawal
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
