import { useEffect, useState } from "react";    
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Loader2, Wrench, ExternalLink, Search, Palette, Image,
    FileText, Code, TrendingUp, BarChart, Settings, Zap,
    Bot, Sparkles, MessageSquare, Globe
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Tool {
    id: string;
    title: string;
    description: string | null;
    icon: string | null;
    url: string | null;
    category: string | null;
    active: boolean | null;
    display_order: number | null;
}

const iconMap: Record<string, any> = {
    Search,
    Palette,
    Image,
    FileText,
    Code,
    TrendingUp,
    BarChart,
    Settings,
    Zap,
    Bot,
    Sparkles,
    MessageSquare,
    Globe,
    Wrench
};

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
    "SEO Tools": { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
    "Design Tools": { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
    "Optimization": { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
    "Analytics": { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200" },
    "Development": { bg: "bg-pink-50", text: "text-pink-700", border: "border-pink-200" },
    "default": { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200" }
};

const Domain = () => {
    const [tools, setTools] = useState<Tool[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState<string>("all");

    useEffect(() => {
        fetchTools();

        const channel = supabase
            .channel('tools-changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'tools' }, () => {
                fetchTools();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    const fetchTools = async () => {
        try {
            const { data, error } = await supabase
                .from('tools')
                .select('*')
                .eq('active', true)
                .order('display_order', { ascending: true });

            if (error) throw error;
            setTools(data || []);
        } catch (error) {
            console.error('Error fetching tools:', error);
            toast.error('Failed to load tools');
        } finally {
            setLoading(false);
        }
    };

    const categories = ["all", ...Array.from(new Set(tools.map(t => t.category).filter(Boolean)))];
    const filteredTools = selectedCategory === "all"
        ? tools
        : tools.filter(t => t.category === selectedCategory);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-hero pattern-dots flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="min-h-screen font-outfit">
            {/* Hero Section */}
            <section className="bg-gradient-hero pattern-dots py-16 md:py-24 px-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-mesh"></div>
                <div className="container mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-6 shadow-card animate-fade-in">
                        <Globe className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-primary">Domain Registration & Setup</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-poppins animate-fade-in" style={{ animationDelay: '0.1s' }}>
                        {/* Everything You  */}
                        <span className="text-gradient"> Domain </span> Support
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        From domain selection to setup, we help you establish your online presence
                    </p>
                </div>
            </section>
            {/* Domain Offers */}
            <section className=" pb-12 pt-4 px-4 bg-white pattern-grid relative">
                <div className="container mx-auto max-w-6xl relative z-10">
                    <h2 className="text-3xl font-bold mb-6 text-primary-foreground font-poppins text-center">Available Domains</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { name: 'vnroyalfoods.com', price: '₹3000/year', url: '/contact' },
                            { name: 'heykakinada.com', price: '₹4000/year', url: '/contact' },
                            { name: 'heykakinada.in', price: '₹2000/year', url: '/contact' },
                            { name: 'visionhub.in', price: '₹2000/year', url: '/contact' },
                            { name: 'heykakinada.in', price: '₹2000/year', url: '/contact' },
                            { name: 'vedhasoftwaresolutions.com', price: '₹3000/year', url: '/contact' },
                            { name: 'dineempire.com', price: '₹3000/year', url: '/contact' },
                            { name: 'masterspathway.com', price: '₹4000/year', url: '/contact' },
                            { name: 'leelavathidesigner.com', price: '₹4000/year', url: '/contact' },
                            { name: 'featurefilmfactory.in', price: '₹2000/year', url: '/contact' },
                            { name: 'futurefinancialfreedom.info', price: '₹2000/year', url: '/contact' },



                        ].map((domain) => (
                            <Card key={domain.name} className="p-6 glass-card border-2 border-primary/10 hover:border-primary/30 hover:shadow-card-hover transition-all">
                                <h3 className="text-lg font-bold mb-2 font-poppins">{domain.name}</h3>
                                <p className="text-muted-foreground mb-4">{domain.price}</p>
                                <a href={domain.url} className="block">
                                    <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-card">
                                        Contact Us
                                    </Button>
                                </a>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>



            {/* CTA Section */}
            <section className="py-16 px-4 bg-gradient-to-r from-primary via-secondary to-primary relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, white 2%, transparent 0%)', backgroundSize: '50px 50px' }}></div>
                </div>
                <div className="container mx-auto text-center relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 font-poppins text-primary-foreground">
                        Need a Business Domain?
                    </h2>
                    <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
                        Get the right domain setup for your brand, business, or startup
                    </p>
                    <a href="/contact">
                    <Button size="lg" variant="secondary" className="font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                        Contact Us
                    </Button>
                    </a>
                </div>
            </section>
        </div>
    );
};

export default Domain;