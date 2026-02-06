import { motion } from 'framer-motion'
import { Star, Shield, Award, Clock } from 'lucide-react'

const features = [
    {
        icon: Star,
        title: "5-Star Rated",
        description: "Consistent top-quality service reviews."
    },
    {
        icon: Shield,
        title: "Fully Insured",
        description: "Peace of mind for your property."
    },
    {
        icon: Award,
        title: "Eco-Friendly",
        description: "Safe products for pets & kids."
    },
    {
        icon: Clock,
        title: "Reliable",
        description: "Always on time, every time."
    }
]

export function Trust() {
    return (
        <section id="trust" className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-slate-50 transition-colors"
                        >
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-lg text-slate-900 mb-2">{feature.title}</h3>
                            <p className="text-sm text-slate-500">{feature.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
