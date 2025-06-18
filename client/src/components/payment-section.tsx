import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function PaymentSection() {
  const handleStripePayment = () => {
    // TODO: Implement Stripe payment integration
    console.log("Stripe payment clicked");
  };

  const handleCryptoPayment = () => {
    // TODO: Implement crypto payment via Dynamic.xyz
    console.log("Crypto payment clicked");
  };

  const features = [
    "Priority scheduling",
    "Advanced AI responses",
    "Full knowledge base access"
  ];

  const cryptoFeatures = [
    "Same features as monthly",
    "Smart contract integration",
    "Decentralized identity"
  ];

  return (
    <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl border border-primary/20 p-8">
      <CardHeader className="pb-6">
        <CardTitle className="text-2xl font-semibold text-slate-900">Premium Features</CardTitle>
        <p className="text-slate-600">Unlock advanced scheduling, priority support, and exclusive content access.</p>
      </CardHeader>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border border-slate-200">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Monthly Access</h3>
            <div className="text-3xl font-bold text-primary mb-4">
              $29<span className="text-lg text-slate-500">/month</span>
            </div>
            
            <ul className="space-y-2 text-sm text-slate-600 mb-6">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-accent" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            
            <Button 
              onClick={handleStripePayment}
              className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Subscribe with Card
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
              {cryptoFeatures.map((feature, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-accent" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            
            <Button 
              onClick={handleCryptoPayment}
              className="w-full bg-accent text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              Pay with Crypto
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
