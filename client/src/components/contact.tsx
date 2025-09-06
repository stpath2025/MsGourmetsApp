import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { insertContactSchema, type InsertContact } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

export default function Contact() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: (data: InsertContact) => apiRequest("/api/contacts", "POST", data),
    onSuccess: () => {
      toast({
        title: "Message envoyé !",
        description: "Nous vous répondrons dans les plus brefs délais.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: "Une erreur s'est produite. Veuillez réessayer.",
        variant: "destructive",
      });
      console.error("Contact form error:", error);
    },
  });

  const onSubmit = (data: InsertContact) => {
    mutation.mutate(data);
  };

  return (
    <section id="contact" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Contactez-nous
          </h2>
          <p className="text-muted-foreground text-lg">
            Une question ? Une commande spéciale ? Nous sommes là pour vous !
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="font-serif text-xl font-semibold text-foreground mb-6">Informations</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3" data-testid="contact-address">
                <MapPin className="text-primary h-5 w-5" />
                <span className="text-muted-foreground">123 Rue des Gourmets, 75001 Paris</span>
              </div>
              <div className="flex items-center space-x-3" data-testid="contact-phone">
                <Phone className="text-primary h-5 w-5" />
                <span className="text-muted-foreground">+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center space-x-3" data-testid="contact-email">
                <Mail className="text-primary h-5 w-5" />
                <span className="text-muted-foreground">contact@msgourmets.fr</span>
              </div>
              <div className="flex items-center space-x-3" data-testid="contact-hours">
                <Clock className="text-primary h-5 w-5" />
                <span className="text-muted-foreground">Lun-Ven: 9h-18h, Sam: 10h-16h</span>
              </div>
            </div>
            
            <div className="mt-8">
              <h4 className="font-semibold text-foreground mb-4">Suivez-nous</h4>
              <div className="flex space-x-4">
                <Button
                  size="icon"
                  className="w-10 h-10 rounded-full"
                  data-testid="social-facebook"
                >
                  <span>f</span>
                </Button>
                <Button
                  size="icon"
                  className="w-10 h-10 rounded-full"
                  data-testid="social-instagram"
                >
                  <span>i</span>
                </Button>
                <Button
                  size="icon"
                  className="w-10 h-10 rounded-full"
                  data-testid="social-twitter"
                >
                  <span>t</span>
                </Button>
              </div>
            </div>
          </div>
          
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-serif text-xl">Envoyez-nous un message</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nom</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Votre nom" 
                            {...field} 
                            data-testid="input-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input 
                            type="email" 
                            placeholder="votre@email.com" 
                            {...field} 
                            data-testid="input-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            rows={4}
                            placeholder="Votre message..." 
                            {...field} 
                            data-testid="textarea-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={mutation.isPending}
                    data-testid="button-send-message"
                  >
                    {mutation.isPending ? "Envoi en cours..." : "Envoyer le message"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
