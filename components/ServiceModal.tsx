type Props = {
  service: any;
  onClose: () => void;
};

export default function ServiceModal({ service, onClose }: Props) {
  if (!service) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-slate-900 max-w-lg w-full p-6 rounded-xl">
        <h2 className="text-2xl font-bold mb-3">{service.title}</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          {service.details}
        </p>
        <p className="text-sm text-gray-500">
          <strong>Technologies:</strong> {service.technologies}
        </p>
        <button
          onClick={onClose}
          className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Close
        </button>
      </div>
    </div>
  );
}
