import { motion } from 'framer-motion'
import { Check, Sparkles, Building2, Home } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'

const services = [
    {
        title: "Residential Cleaning",
        description: "Deep cleaning for apartments, houses, and condos. We make your home sparkle from top to bottom.",
        icon: Home,
        features: ["Deep Deep Cleaning", "Move-in/Move-out", "Weekly/Bi-weekly", "Eco-friendly options"]
    },
    {
        title: "Commercial Services",
        description: "Professional office cleaning to keep your workplace productive, safe, and impressive to clients.",
        icon: Building2,
        features: ["Office Buildings", "Retail Stores", "Medical Facilities", "Post-construction"]
    },
    {
        title: "Specialty Cleaning",
        description: "Targeted cleaning services for carpets, windows, upholstery, and more difficult areas.",
        icon: Sparkles,
        features: ["Carpet Cleaning", "Window Washing", "Pressure Washing", "Upholstery Care"]
    }
]

export function Services() {
    return (
        <section id="services" className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 md:px-6">
                <SectionHeading
                    title="Our Premium Services"
                    subtitle="What We Offer"
                />

                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            whileHover={{ y: -10 }}
                        >
                            <Card className="h-full border-dashed border-2 hover:border-blue-200 transition-colors duration-300">
                                <CardHeader>
                                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                                        <service.icon className="w-6 h-6" />
                                    </div>
                                    <CardTitle>{service.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-slate-600 mb-6">{service.description}</p>
                                    <ul className="space-y-3 mb-8">
                                        {service.features.map((feature, i) => (
                                            <li key={i} className="flex items-center gap-2 text-sm text-slate-700">
                                                <Check className="w-4 h-4 text-green-500" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <Button variant="outline" className="w-full">
                                        Learn More
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
