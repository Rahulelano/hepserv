import { getServiceBySlug } from '@/data/services';
import ServiceDetail from '@/components/ServiceDetail';

type ServicePageProps = {
  slug: string;
  navigate: (path: string) => void;
};

export default function ServicePage({ slug, navigate }: ServicePageProps) {
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-neutral-800 mb-3">Service Not Found</h1>
          <p className="text-neutral-500 mb-6">The service you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 rounded-xl bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return <ServiceDetail service={service} navigate={navigate} />;
}
