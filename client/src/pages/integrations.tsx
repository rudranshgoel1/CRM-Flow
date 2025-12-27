import { Layout } from "@/components/layout";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const integrations = [
  {
    name: "WhatsApp Cloud API",
    description: "Connect your WhatsApp Business Account to send and receive messages.",
    connected: true,
    logo: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
  },
  {
    name: "HubSpot",
    description: "Sync contacts and deals with your HubSpot CRM automatically.",
    connected: false,
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/15/HubSpot_Logo.svg"
  },
  {
    name: "Salesforce",
    description: "Enterprise CRM integration for large teams and complex workflows.",
    connected: false,
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg"
  },
  {
    name: "Zapier",
    description: "Connect with 5000+ apps using automated workflows.",
    connected: false,
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Zapier_logo.svg"
  }
];

export default function Integrations() {
  return (
    <Layout>
      <div className="p-8 max-w-7xl mx-auto">
        <PageHeader 
          title="Integrations" 
          description="Connect your favorite tools to streamline your workflow."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map((item) => (
            <Card key={item.name} className="flex flex-col border-slate-200">
              <CardHeader>
                <div className="w-12 h-12 mb-4 rounded-xl bg-slate-50 flex items-center justify-center p-2 border border-slate-100">
                  <img src={item.logo} alt={item.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{item.name}</CardTitle>
                  {item.connected && <Badge variant="secondary" className="bg-green-100 text-green-700">Active</Badge>}
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-sm">
                  {item.description}
                </CardDescription>
              </CardContent>
              <CardFooter className="pt-0">
                <Button 
                  className="w-full" 
                  variant={item.connected ? "outline" : "default"}
                >
                  {item.connected ? "Manage" : "Connect"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
