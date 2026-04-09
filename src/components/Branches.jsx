import React from "react";
import { motion } from "framer-motion";
import { Cpu, Zap, Settings, Truck, Home, Droplet, FlaskConical, Beaker } from "lucide-react";

const branchDetails = [
    {
        name: "Computer Science",
        icon: <Cpu className="text-blue-500" size={32} />,
        description: "Leading digital innovation and technology awareness in our community.",
        color: "border-blue-500"
    },
    {
        name: "Electronics & Communication",
        icon: <Zap className="text-yellow-500" size={32} />,
        description: "Ensuring effective communication and technical support during outreach.",
        color: "border-yellow-500"
    },
    {
        name: "Electrical & Electronics",
        icon: <Settings className="text-purple-500" size={32} />,
        description: "Powering humanitarian efforts with sustainable energy solutions.",
        color: "border-purple-500"
    },
    {
        name: "Mechanical Engineering",
        icon: <Truck className="text-red-500" size={32} />,
        description: "Managing logistics and infrastructure for large-scale relief operations.",
        color: "border-red-500"
    },
    {
        name: "Civil Engineering",
        icon: <Home className="text-green-500" size={32} />,
        description: "Building safe shelters and improving community infrastructure.",
        color: "border-green-500"
    },
    {
        name: "Automobile Engineering",
        icon: <Truck className="text-orange-500" size={32} />,
        description: "Maintaining mobile health units and ensuring rapid response transport.",
        color: "border-orange-500"
    },
    {
        name: "Chemical Engineering",
        icon: <Droplet className="text-cyan-500" size={32} />,
        description: "Focusing on water sanitation and chemical safety in public health.",
        color: "border-cyan-500"
    },
    {
        name: "Other",
        icon: <FlaskConical className="text-gray-500" size={32} />,
        description: "Diverse skills contributing to a unified humanitarian goal.",
        color: "border-gray-500"
    }
];

export default function Branches() {
    return (
        <section id="branches" className="py-20 bg-[#fffdf5] dark:bg-gray-900 transition-colors">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-extrabold text-[#b8860b] mb-4">Our Disciplinary Branches</h2>
                    <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
                        Every volunteer brings unique expertise from their field of study,
                        working together to serve humanity across all sectors of society.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {branchDetails.map((branch, index) => (
                        <motion.div
                            key={branch.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`bg-white dark:bg-gray-800 p-8 rounded-2xl border-b-4 shadow-sm hover:shadow-xl transition-all ${branch.color}`}
                        >
                            <div className="mb-6 p-4 rounded-xl inline-block bg-gray-50 dark:bg-gray-700/50">
                                {branch.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">{branch.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                {branch.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 p-10 rounded-3xl bg-gradient-to-r from-yellow-600 to-red-700 text-white text-center shadow-2xl overflow-hidden relative">
                    <div className="relative z-10">
                        <h3 className="text-2xl font-bold mb-4">Want to represent your branch?</h3>
                        <p className="mb-8 opacity-90 max-w-xl mx-auto">Join the Youth Red Cross today and apply your skills to real-world humanitarian challenges.</p>
                        <a href="/register" className="inline-block bg-white text-yellow-700 px-8 py-3 rounded-full font-bold hover:bg-yellow-50 transition-colors">
                            Join As Volunteer
                        </a>
                    </div>
                    {/* Subtle background decoration */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full -ml-20 -mb-20 blur-3xl"></div>
                </div>
            </div>
        </section>
    );
}
