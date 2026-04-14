/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  Package, 
  ShoppingCart, 
  Smartphone, 
  BarChart3, 
  ChevronRight, 
  Play, 
  Menu, 
  X, 
  Leaf, 
  CheckCircle2, 
  ArrowRight,
  Star,
  Quote
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { cn } from './lib/utils';

// --- Mock Data ---
const chartData = [
  { name: 'Mon', sales: 4000, revenue: 2400 },
  { name: 'Tue', sales: 3000, revenue: 1398 },
  { name: 'Wed', sales: 2000, revenue: 9800 },
  { name: 'Thu', sales: 2780, revenue: 3908 },
  { name: 'Fri', sales: 1890, revenue: 4800 },
  { name: 'Sat', sales: 2390, revenue: 3800 },
  { name: 'Sun', sales: 3490, revenue: 4300 },
];

const features = [
  {
    title: "Sales Tracking",
    description: "Monitor every transaction in real-time. Know exactly what's selling and when.",
    icon: ShoppingCart,
    color: "bg-green-100 text-green-600"
  },
  {
    title: "Revenue Analytics",
    description: "Deep dive into your earnings with beautiful, easy-to-understand charts and reports.",
    icon: BarChart3,
    color: "bg-emerald-100 text-emerald-600"
  },
  {
    title: "Inventory Management",
    description: "Never run out of stock. Track your produce from harvest to sale automatically.",
    icon: Package,
    color: "bg-lime-100 text-lime-600"
  },
  {
    title: "Direct Online Selling",
    description: "Launch your own digital storefront in minutes and reach customers directly.",
    icon: TrendingUp,
    color: "bg-teal-100 text-teal-600"
  },
  {
    title: "Mobile Friendly",
    description: "Manage your entire farm business from the palm of your hand, anywhere on the field.",
    icon: Smartphone,
    color: "bg-olive-100 text-olive-600"
  }
];

const mobileScreenshots = [
  {
    title: "Field Sales",
    description: "Record transactions instantly from anywhere on your farm.",
    image: "https://picsum.photos/seed/mobile1/600/1200"
  },
  {
    title: "Inventory Scan",
    description: "Update stock levels with a simple tap or scan.",
    image: "https://picsum.photos/seed/mobile2/600/1200"
  },
  {
    title: "Revenue Insights",
    description: "Get real-time updates on your daily and weekly earnings.",
    image: "https://picsum.photos/seed/mobile3/600/1200"
  }
];

const pricingPackages = [
  {
    name: "Seedling",
    price: "0",
    description: "Perfect for small hobby farms starting their digital journey.",
    features: [
      "1 Farm Profile",
      "Basic Sales Tracking",
      "Standard Analytics",
      "Up to 50 Orders/mo",
      "Mobile Dashboard"
    ],
    cta: "Start for Free",
    highlighted: false
  },
  {
    name: "Harvest",
    price: "29",
    description: "Advanced tools for growing farms ready to scale operations.",
    features: [
      "3 Farm Profiles",
      "Real-time Inventory",
      "Advanced Revenue Reports",
      "Unlimited Orders",
      "Custom Digital Storefront",
      "Priority Email Support"
    ],
    cta: "Get Started Pro",
    highlighted: true
  },
  {
    name: "Orchard",
    price: "Custom",
    description: "Enterprise-grade solutions for large-scale agricultural businesses.",
    features: [
      "Unlimited Farm Profiles",
      "White-label Storefronts",
      "Dedicated Account Manager",
      "API Access",
      "Custom Integrations",
      "24/7 Phone Support"
    ],
    cta: "Contact Sales",
    highlighted: false
  }
];

const testimonials = [
  {
    name: "Samuel Green",
    farm: "Green Valley Orchards",
    text: "AgroGrow transformed how we sell our apples. We've seen a 40% increase in direct sales since going online.",
    image: "https://picsum.photos/seed/farmer1/100/100"
  },
  {
    name: "Elena Rodriguez",
    farm: "Sun-Kissed Vineyards",
    text: "The inventory tracking is a lifesaver. I no longer spend hours on spreadsheets after a long day in the field.",
    image: "https://picsum.photos/seed/farmer2/100/100"
  },
  {
    name: "David Chen",
    farm: "Heritage Roots Farm",
    text: "Simple, powerful, and built for people like us. The mobile dashboard is incredibly intuitive.",
    image: "https://picsum.photos/seed/farmer3/100/100"
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-farm-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-farm-primary/20">
            <Leaf size={24} fill="currentColor" />
          </div>
          <span className="text-2xl font-display font-bold text-farm-dark tracking-tight">AgroGrow</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Dashboard', 'Mobile App', 'Pricing', 'Testimonials'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className="text-sm font-medium text-gray-600 hover:text-farm-primary transition-colors"
            >
              {item}
            </a>
          ))}
          <button className="bg-farm-primary text-white px-6 py-2.5 rounded-full font-semibold hover:bg-farm-dark transition-all shadow-lg shadow-farm-primary/20 hover:scale-105 active:scale-95">
            Get Started
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gray-700"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden border-t border-gray-100"
          >
            {['Features', 'Dashboard', 'Mobile App', 'Pricing', 'Testimonials'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-lg font-medium text-gray-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="bg-farm-primary text-white px-6 py-3 rounded-xl font-semibold w-full">
              Get Started
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const LeafParticles = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-farm-light/20"
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: -20, 
            rotate: Math.random() * 360,
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{ 
            y: "110vh",
            x: (Math.random() * 100 - 50) + "%",
            rotate: Math.random() * 720
          }}
          transition={{ 
            duration: Math.random() * 10 + 15, 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * 10
          }}
        >
          <Leaf size={Math.random() * 20 + 20} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-b from-green-50/50 to-white">
      <LeafParticles />
      
      {/* Organic Background Shapes */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-farm-light/10 organic-shape blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-earth-yellow/20 organic-shape blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-farm-primary/10 text-farm-dark text-sm font-bold mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-farm-primary animate-ping" />
            Trusted by 5,000+ Farmers Worldwide
          </motion.div>
          
          <h1 className="text-5xl lg:text-7xl font-display font-extrabold text-gray-900 leading-[1.1] mb-6">
            Empower Your Farm. <br />
            <span className="text-farm-primary">Grow Your Business</span> Online.
          </h1>
          
          <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-lg">
            Track sales, manage revenue, and sell directly to customers — all in one place. The digital toolkit built specifically for the modern farmer.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-farm-primary text-white rounded-full font-bold text-lg shadow-xl shadow-farm-primary/30 flex items-center gap-2"
            >
              Get Started Free <ArrowRight size={20} />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-full font-bold text-lg shadow-lg flex items-center gap-2"
            >
              <Play size={20} fill="currentColor" /> Watch Demo
            </motion.button>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img 
                  key={i} 
                  src={`https://picsum.photos/seed/face${i}/100/100`} 
                  className="w-10 h-10 rounded-full border-2 border-white shadow-sm" 
                  alt="User"
                />
              ))}
            </div>
            <div className="text-sm text-gray-500">
              <div className="flex text-yellow-500 mb-0.5">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <span className="font-semibold text-gray-900">4.9/5 rating</span> from our community
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white/50">
            <img 
              src="https://picsum.photos/seed/farming-tech/800/1000" 
              className="w-full aspect-[4/5] object-cover"
              alt="Farmer using technology"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-farm-dark/40 to-transparent" />
          </div>

          {/* Floating Stats Card */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 z-20 glass p-6 rounded-2xl max-w-[200px]"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                <TrendingUp size={20} />
              </div>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Revenue</span>
            </div>
            <div className="text-2xl font-display font-bold text-gray-900">+$12,450</div>
            <div className="text-xs text-green-600 font-semibold flex items-center gap-1 mt-1">
              <TrendingUp size={12} /> +24% this month
            </div>
          </motion.div>

          {/* Floating Inventory Card */}
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-12 -right-6 z-20 glass p-6 rounded-2xl max-w-[180px]"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
                <Package size={20} />
              </div>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Stock</span>
            </div>
            <div className="text-xl font-display font-bold text-gray-900">842 Units</div>
            <div className="w-full bg-gray-100 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-amber-500 h-full w-[85%]" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6"
          >
            Everything you need to <span className="text-farm-primary">thrive digitally</span>
          </motion.h2>
          <p className="text-lg text-gray-600">
            We've built tools that understand the unique challenges of agriculture, making it easier than ever to manage your business.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-nature-bg border border-gray-100 hover:border-farm-primary/30 transition-all group"
            >
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110", feature.color)}>
                <feature.icon size={28} />
              </div>
              <h3 className="text-2xl font-display font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const DashboardPreview = () => {
  const [activeBar, setActiveBar] = useState<number | null>(null);

  return (
    <section id="dashboard" className="py-24 bg-farm-dark text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-farm-light text-sm font-bold mb-6">
              DASHBOARD PREVIEW
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              Powerful insights at <br />
              <span className="text-farm-light">your fingertips</span>
            </h2>
            <p className="text-xl text-green-100/70 mb-10 leading-relaxed">
              Our intuitive dashboard gives you a bird's-eye view of your entire operation. Monitor sales trends, track popular products, and manage your inventory with precision.
            </p>
            
            <div className="space-y-6">
              {[
                "Real-time sales notifications",
                "Automated revenue forecasting",
                "Customizable inventory alerts",
                "One-click export for accounting"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-farm-light/20 flex items-center justify-center text-farm-light">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-lg font-medium text-white/90">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-white rounded-3xl p-8 shadow-2xl text-gray-900 relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold">Weekly Performance</h3>
                  <p className="text-sm text-gray-500">Revenue vs Sales Volume</p>
                </div>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-farm-primary" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                </div>
              </div>

              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4CAF50" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#4CAF50" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#999'}} />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="sales" 
                      stroke="#4CAF50" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorSales)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="p-4 bg-gray-50 rounded-2xl">
                  <div className="text-xs font-bold text-gray-400 uppercase mb-1">Orders</div>
                  <div className="text-xl font-bold">124</div>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl">
                  <div className="text-xs font-bold text-gray-400 uppercase mb-1">Revenue</div>
                  <div className="text-xl font-bold">$8.4k</div>
                </div>
                <div className="p-4 bg-green-50 rounded-2xl">
                  <div className="text-xs font-bold text-green-600 uppercase mb-1">Growth</div>
                  <div className="text-xl font-bold text-green-700">+12%</div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-farm-light/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-amber-400/10 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const MobileShowcase = () => {
  return (
    <section id="mobile-app" className="py-24 bg-nature-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-farm-primary/10 text-farm-primary text-sm font-bold mb-6 uppercase tracking-wider">
              Mobile Experience
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              Your farm in <span className="text-farm-primary">your pocket</span>
            </h2>
            <p className="text-lg text-gray-600">
              Manage your entire agricultural business from the field, the market, or anywhere in between with our powerful mobile app.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {mobileScreenshots.map((shot, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, type: "spring", stiffness: 50 }}
              className="flex flex-col items-center"
            >
              <div className="relative mb-8 group">
                {/* Mobile Frame Mockup */}
                <div className="relative w-[280px] h-[580px] bg-gray-900 rounded-[3rem] border-[8px] border-gray-800 shadow-2xl overflow-hidden">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-2xl z-20" />
                  
                  {/* Screenshot */}
                  <img 
                    src={shot.image} 
                    alt={shot.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                    <p className="text-white text-sm font-medium leading-relaxed">
                      {shot.description}
                    </p>
                  </div>
                </div>
                
                {/* Shadow/Glow */}
                <div className="absolute -inset-4 bg-farm-primary/10 blur-2xl rounded-[4rem] -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">{shot.title}</h3>
              <p className="text-gray-500 text-center max-w-[250px]">{shot.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Simple, <span className="text-farm-primary">transparent pricing</span>
          </h2>
          <p className="text-lg text-gray-600">
            Choose the plan that fits your farm's needs. No hidden fees, just growth.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {pricingPackages.map((pkg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: pkg.highlighted ? 1.05 : 1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -10, 
                scale: pkg.highlighted ? 1.08 : 1.03,
                transition: { duration: 0.2 }
              }}
              transition={{ 
                type: "spring",
                stiffness: 100,
                damping: 15,
                delay: i * 0.1 
              }}
              className={cn(
                "p-8 rounded-[40px] border relative",
                pkg.highlighted 
                  ? "bg-farm-dark text-white border-farm-dark shadow-2xl shadow-farm-dark/20 z-10" 
                  : "bg-nature-bg text-gray-900 border-gray-100 hover:border-farm-primary/30"
              )}
            >
              {pkg.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-farm-primary text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className={cn("text-2xl font-display font-bold mb-2", pkg.highlighted ? "text-farm-light" : "text-gray-900")}>
                  {pkg.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-display font-extrabold">
                    {pkg.price === "Custom" ? "" : "$"}
                    {pkg.price}
                  </span>
                  {pkg.price !== "Custom" && <span className={cn("text-sm opacity-60", pkg.highlighted ? "text-white" : "text-gray-500")}>/mo</span>}
                </div>
                <p className={cn("mt-4 text-sm leading-relaxed", pkg.highlighted ? "text-green-100/70" : "text-gray-500")}>
                  {pkg.description}
                </p>
              </div>

              <div className="space-y-4 mb-10">
                {pkg.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className={pkg.highlighted ? "text-farm-light" : "text-farm-primary"} />
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "w-full py-4 rounded-2xl font-bold transition-all",
                  pkg.highlighted 
                    ? "bg-farm-primary text-white hover:bg-farm-light" 
                    : "bg-white text-gray-900 border-2 border-gray-100 hover:border-farm-primary hover:text-farm-primary"
                )}
              >
                {pkg.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-nature-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-8">
              Hear from the <br />
              <span className="text-farm-primary">farmers who grow</span> with us
            </h2>
            <div className="flex gap-4">
              {testimonials.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "w-12 h-1.5 rounded-full transition-all duration-300",
                    index === i ? "bg-farm-primary w-20" : "bg-gray-200"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="relative h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <div className="bg-white p-10 rounded-[40px] shadow-xl border border-gray-100 relative h-full flex flex-col justify-between">
                  <div className="absolute -top-6 -left-6 w-16 h-16 bg-farm-primary rounded-2xl flex items-center justify-center text-white shadow-lg">
                    <Quote size={32} fill="currentColor" />
                  </div>
                  
                  <p className="text-2xl font-serif italic text-gray-700 leading-relaxed mb-8">
                    "{testimonials[index].text}"
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <img 
                      src={testimonials[index].image} 
                      className="w-16 h-16 rounded-2xl object-cover" 
                      alt={testimonials[index].name}
                    />
                    <div>
                      <h4 className="text-xl font-display font-bold text-gray-900">{testimonials[index].name}</h4>
                      <p className="text-farm-primary font-semibold">{testimonials[index].farm}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24 px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto bg-farm-dark rounded-[60px] p-12 md:p-24 text-center relative overflow-hidden"
      >
        {/* Animated Background Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-farm-light/20 rounded-full"
              animate={{ 
                y: [0, -100, 0],
                x: [0, Math.random() * 40 - 20, 0],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: Math.random() * 3 + 2, 
                repeat: Infinity,
                delay: Math.random() * 5
              }}
              style={{ 
                left: `${Math.random() * 100}%`, 
                bottom: '-10px' 
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 leading-tight">
            Ready to take your farm <br />
            to the <span className="text-farm-light">next level?</span>
          </h2>
          <p className="text-xl text-green-100/70 mb-12 max-w-2xl mx-auto">
            Join thousands of farmers who are already growing their business with AgroGrow. Start your 14-day free trial today.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 bg-farm-primary text-white rounded-full font-bold text-xl shadow-2xl shadow-farm-primary/40 hover:bg-farm-light transition-colors relative group"
          >
            Create Your Free Account
            <motion.div 
              className="absolute inset-0 rounded-full bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-500"
            />
          </motion.button>
          <p className="mt-6 text-sm text-green-100/40">No credit card required. Cancel anytime.</p>
        </div>
      </motion.div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-farm-primary rounded-lg flex items-center justify-center text-white">
                <Leaf size={18} fill="currentColor" />
              </div>
              <span className="text-xl font-display font-bold text-farm-dark tracking-tight">AgroGrow</span>
            </div>
            <p className="text-gray-500 max-w-sm mb-8 leading-relaxed">
              Empowering farmers with the digital tools they need to thrive in the modern economy. From field to phone, we've got you covered.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'Instagram', 'LinkedIn', 'Facebook'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-farm-primary hover:text-white transition-all">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-current rounded-sm opacity-20" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-display font-bold text-gray-900 mb-6">Product</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-farm-primary transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-farm-primary transition-colors">Dashboard</a></li>
              <li><a href="#" className="hover:text-farm-primary transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-farm-primary transition-colors">Updates</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-bold text-gray-900 mb-6">Company</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-farm-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-farm-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-farm-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-farm-primary transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© 2026 AgroGrow Inc. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-gray-600">Terms of Service</a>
            <a href="#" className="hover:text-gray-600">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-farm-primary/30 selection:text-farm-dark">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <DashboardPreview />
        <MobileShowcase />
        <Pricing />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

