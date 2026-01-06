"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const NewsletterCard = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription logic here
    console.log("Subscribing email:", email);
  };

  return (
    <div className="bg-primary/10 rounded-2xl p-8 space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold">Never Miss An Episode</h2>
        <p className="text-muted-foreground text-lg">
          Get notified when new episodes drop
        </p>
      </div>

      <form onSubmit={handleSubscribe} className="space-y-4">
        <Input
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-12 bg-background"
          required
        />
        <Button type="submit" className="w-full h-12 text-base gap-2" size="lg">
          <Mail className="h-5 w-5" />
          Subscribe
        </Button>
      </form>

      <p className="text-sm text-muted-foreground text-center">
        Unsubscribe anytime
      </p>
    </div>
  );
};
