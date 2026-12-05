import { motion } from 'framer-motion';
import { Layers, MapPinned, MessageCircle, Shield, Wrench } from 'lucide-react';

const features = [
  {
    icon: Layers,
    title: 'Multiple Machinery Repair Services',
    description:
      'Support for power tillers, weeders, stationary oil engines, stone cutting machines, and special-purpose equipment under one roof.',
  },
  {
    icon: Wrench,
    title: 'Workshop Repair Support',
    description:
      'Structured workshop diagnostics, disassembly, part replacement, and mechanical assembly at our Devgad workshop.',
  },
  {
    icon: MapPinned,
    title: 'On-site Service Across Maharashtra',
    description:
      'Field repair coordination for heavy or immobile agricultural and industrial machinery across districts in Maharashtra.',
  },
  {
    icon: Shield,
    title: 'Maintenance Solutions',
    description:
      'Routine inspection, lubrication, alignment, and preventive upkeep designed to reduce unexpected breakdowns during peak work.',
  },
  {
    icon: MessageCircle,
    title: 'Direct Customer Communication',
    description:
      'Clear discussion of the machine issue, repair scope, and service availability directly with the workshop team.',
  },
];

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative border-t border-white/5 bg-[#101214] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#FF9D45] uppercase">
            Practical Reliability
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F5F5] uppercase sm:text-4xl">
            Why Work With <span className="text-[#FF6B1A]">Shri Krupa Repairs</span>
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-xl border border-white/10 bg-[#22272B] p-6 transition-colors hover:border-[#FF6B1A]/45"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#FF6B1A]/35 bg-[#191D20] text-[#FF6B1A]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold tracking-wide text-[#F5F5F5] uppercase">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A8ADB2]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
