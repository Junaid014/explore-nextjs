import Link from "next/link";

const services = [
  { id: "web-development", name: "Web Development" },
  { id: "app-development", name: "App Development" },
  { id: "seo", name: "SEO Optimization" },
  { id: "cloud", name: "Cloud Solutions" },
];

const ServicesPage = () => {
  return (
    <div className="text-center mt-10">
      <h1 className="text-2xl font-bold mb-6">Our Services</h1>
      <ul className="space-y-3">
        {services.map((service) => (
          <li key={service.id}>
            <Link 
              href={`/services/${service.id}`}
              className="text-blue-600 hover:underline"
            >
              {service.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServicesPage;
