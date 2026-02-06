import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionHeading } from '../components/SectionHeading'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
    {
        id: 1,
        name: "Sarah Johnson",
        role: "Homeowner",
        content: "The best cleaning service I've ever used! They were punctual, professional, and left my house looking immaculate. Highly recommended!",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
    },
    {
        id: 2,
        name: "Michael Chen",
        role: "Office Manager",
        content: "We hired Sparkly Clean for our corporate office, and the difference is night and day. The team is efficient and very detailed.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    {
        id: 3,
        name: "Emily Davis",
        role: "Real Estate Agent",
        content: "I use them for all my listing deep cleans. They help me sell homes faster by making them look brand new.",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
    }
]

export function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0)

    const next = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }

    const prev = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    }

    return (
        <section id="reviews" className="py-20 bg-slate-900 text-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative">
                <SectionHeading
                    title="What Our Clients Say"
                    subtitle="Testimonials"
                    className="text-white"
                />

                {/* Background decorative elements */}
                <div className="absolute top-1/2 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 -z-10" />
                <div className="absolute top-1/2 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 -z-10" />

                <div className="max-w-4xl mx-auto relative mt-12">
                    <div className="relative h-[300px] flex items-center justify-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.4 }}
                                className="text-center px-8"
                            >
                                <Quote className="w-12 h-12 text-blue-400 mx-auto mb-6 opacity-50" />
                                <p className="text-xl md:text-2xl font-light italic mb-8 leading-relaxed">
                                    "{testimonials[currentIndex].content}"
                                </p>
                                <div className="flex flex-col items-center gap-2">
                                    <div className="w-16 h-16 rounded-full border-2 border-blue-400 p-1">
                                        <img
                                            src={testimonials[currentIndex].avatar}
                                            alt={testimonials[currentIndex].name}
                                            className="w-full h-full rounded-full object-cover"
                                        />
                                    </div>
                                    <h4 className="font-semibold text-lg">{testimonials[currentIndex].name}</h4>
                                    <span className="text-slate-400 text-sm">{testimonials[currentIndex].role}</span>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation Buttons */}
                    <button
                        onClick={prev}
                        className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                        onClick={next}
                        className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
                    >
                        <ChevronRight className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </section>
    )
}
