
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { Card, CardContent } from "@/components/ui/card";

export default function Pricing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-6">Pricing</h1>
        <Card>
          <CardContent className="p-6 prose dark:prose-invert max-w-none">
            <p>Pricing information coming soon.</p>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
