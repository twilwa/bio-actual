import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface PaymentIntentResponse {
  clientSecret: string;
  paymentIntentId: string;
  amount: number;
  currency: string;
  paymentMethod: string;
}

export function PaymentSection() {
  const { toast } = useToast();

  const createPaymentMutation = useMutation({
    mutationFn: async ({ amount, currency, paymentMethod }: {
      amount: number;
      currency: string;
      paymentMethod: 'card' | 'crypto';
    }) => {
      const response = await apiRequest("POST", "/api/payments/create-intent", {
        amount,
        currency,
        paymentMethod,
      });
      return response.json() as Promise<PaymentIntentResponse>;
    },
    onSuccess: (data) => {
      toast({
        title: "Payment Initiated",
        description: `Payment of ${data.amount} ${data.currency} initiated successfully`,
      });
    },
    onError: (error) => {
      toast({
        title: "Payment Error",
        description: "Failed to initiate payment",
        variant: "destructive",
      });
    },
  });

  const handlePayment = (paymentMethod: 'card' | 'crypto') => {
    const amount = paymentMethod === 'card' ? 29 : 0.02;
    const currency = paymentMethod === 'card' ? 'USD' : 'ETH';
    
    createPaymentMutation.mutate({ amount, currency, paymentMethod });
  };

  return (
    <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl border border-primary/20 p-8">
      <h2 className="text-2xl font-semibold text-slate-900 mb-4">Premium Features</h2>
      <p className="text-slate-600 mb-6">
        Unlock advanced scheduling, priority support, and exclusive content access.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border border-slate-200">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Monthly Access</h3>
            <div className="text-3xl font-bold text-primary mb-4">
              $29<span className="text-lg text-slate-500">/month</span>
            </div>
            <ul className="space-y-2 text-sm text-slate-600 mb-6">
              <li className="flex items-center space-x-2">
                <i className="fas fa-check text-accent"></i>
                <span>Priority scheduling</span>
              </li>
              <li className="flex items-center space-x-2">
                <i className="fas fa-check text-accent"></i>
                <span>Advanced AI responses</span>
              </li>
              <li className="flex items-center space-x-2">
                <i className="fas fa-check text-accent"></i>
                <span>Full knowledge base access</span>
              </li>
            </ul>
            <Button 
              className="w-full bg-primary text-white hover:bg-blue-700"
              onClick={() => handlePayment('card')}
              disabled={createPaymentMutation.isPending}
            >
              {createPaymentMutation.isPending ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Processing...
                </>
              ) : (
                "Subscribe with Card"
              )}
            </Button>
          </CardContent>
        </Card>
        
        <Card className="border border-slate-200">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Crypto Payment</h3>
            <div className="text-3xl font-bold text-accent mb-4">
              0.02<span className="text-lg text-slate-500"> ETH</span>
            </div>
            <ul className="space-y-2 text-sm text-slate-600 mb-6">
              <li className="flex items-center space-x-2">
                <i className="fas fa-check text-accent"></i>
                <span>Same features as monthly</span>
              </li>
              <li className="flex items-center space-x-2">
                <i className="fas fa-check text-accent"></i>
                <span>Smart contract integration</span>
              </li>
              <li className="flex items-center space-x-2">
                <i className="fas fa-check text-accent"></i>
                <span>Decentralized identity</span>
              </li>
            </ul>
            <Button 
              className="w-full bg-accent text-white hover:bg-green-700"
              onClick={() => handlePayment('crypto')}
              disabled={createPaymentMutation.isPending}
            >
              {createPaymentMutation.isPending ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Processing...
                </>
              ) : (
                "Pay with Crypto"
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
