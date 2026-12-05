import { motion } from 'framer-motion';
import { ArrowRight, Settings } from 'lucide-react';
import powerTillerImg from '../assets/images/service-power-tiller.jpg';
import weederImg from '../assets/images/service-weeder.jpg';
import oilEngineImg from '../assets/images/service-oil-engine.png';
import specialMachineImg from '../assets/images/service-special-machine.jpg';
import stoneCutterImg from '../assets/images/service-stone-cutter.jpg';
import maintenanceImg from '../assets/images/service-maintenance.jpg';

export interface ServiceItem {
  id: string;
  title: string;
  machineTypeValue: string;
  description: string;
  image: string;
  alt: string;
}

const services: ServiceItem[] = [
  {
    id: 'power-tiller',
    title: 'Power Tiller Repair',
    machineTypeValue: 'Power Tiller',
    description:
      'Engine diagnostics, gearbox servicing, clutch and belt replacement, and rotary tine assembly repairs for agricultural power tillers.',
    image: powerTillerImg,
    alt: 'Agricultural two-wheel power tiller in workshop repair bay',
  },
  {
    id: 'weeder',
    title: 'Weeder Repair',
    machineTypeValue: 'Weeder',
    description:
      'Carburetor cleaning, ignition troubleshooting, blade shaft alignment, and transmission repair for agricultural power weeders.',
    image: weederImg,
    alt: 'Agricultural power weeder with rotary steel tines',
  },
  {
    id: 'oil-engine',
    title: 'Oil Engine Repair',
    machineTypeValue: 'Oil Engine',
    description:
      'Overhauling, fuel injection servicing, piston and liner replacement, and cooling system checks for stationary diesel oil engines.',
    image: oilEngineImg,
    alt: 'Stationary cast-iron diesel oil engine mounted on a workshop repair stand',
  },
  {
    id: 'special-purpose',
    title: 'Special Purpose Machine Repair',
    machineTypeValue: 'Special-Purpose Machine',
    description:
      'Mechanical fault finding, bearing and shaft replacement, drive alignment, and custom assembly repair for special-purpose machines.',
    image: specialMachineImg,
    alt: 'Special-purpose industrial machine with steel frame, pulleys, and hydraulic lines',
  },
  {
    id: 'stone-cutting',
    title: 'Stone Cutting Machine Repair',
    machineTypeValue: 'Stone Cutting Machine',
    description:
      'Spindle bearing servicing, guide rail alignment, motor and belt drive repairs, and structural checks for stone cutting machinery.',
    image: stoneCutterImg,
    alt: 'Heavy-duty stone cutting machine with circular diamond blade and steel guide rails',
  },
  {
    id: 'machinery-maintenance',
    title: 'Machinery Maintenance',
    machineTypeValue: 'General Machinery Maintenance',
    description:
      'Scheduled servicing, lubrication, fastener torque checks, wear-part inspection, and preventive maintenance to reduce downtime.',
    image: maintenanceImg,
    alt: 'Technician calibrating a heavy steel bearing housing with a torque wrench and dial indicator',
  },
];

interface ServicesProps {
  onSelectService?: (machineType: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const handleEnquire = (machineType: string) => {
    if (onSelectService) {
      onSelectService(machineType);
    }
    const el = document.getElementById('repair-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="relative border-t border-white/5 bg-[#101214] py-16 sm:py-20 lg:py-24"
    >
      <div className="industrial-grid pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-md border border-[#FF6B1A]/30 bg-[#191D20] px-3 py-1 text-xs font-semibold tracking-wider text-[#FF9D45] uppercase">
            <Settings className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Core Capabilities</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#F5F5F5] uppercase sm:text-4xl lg:text-5xl">
            Machinery Repair &amp;{' '}
            <span className="text-[#FF6B1A]">Maintenance Services</span>
          </h2>
          <p className="mt-3 text-base text-[#A8ADB2]">
            Specialized workshop and on-site mechanical support for agricultural
            equipment, stationary engines, and industrial machinery.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#22272B] shadow-lg transition-colors hover:border-[#FF6B1A]/50"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#191D20]">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#22272B] via-transparent to-transparent opacity-80" />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold tracking-wide text-[#F5F5F5] uppercase group-hover:text-[#FF9D45] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#A8ADB2]">
                  {service.description}
                </p>

                <div className="mt-5 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => handleEnquire(service.machineTypeValue)}
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#FF9D45] transition-colors hover:text-[#FF6B1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] rounded-md px-1"
                  >
                    <span>Enquire for {service.machineTypeValue}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
