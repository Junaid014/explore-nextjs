
const serviceDetails = {
  "web-development": "We build responsive and fast websites.",
  "app-development": "We create mobile apps for iOS and Android.",
  "seo": "We optimize websites to rank better on search engines.",
  "cloud": "We provide scalable cloud solutions.",
};

export default function ServiceDetailPage({ params }) {
  const { id } = params;
  const detail = serviceDetails[id] || "Service not found.";

  return (
    <div className="text-center mt-10">
      <h2 className="text-xl font-bold">Service Details</h2>
      <p className="mt-4"><strong>ID:</strong> {id}</p>
      <p className="mt-2">{detail}</p>
    </div>
  );
}
