export default function FeatureCard({ title, description, image }) {
  return (
    <article className="rounded-xl border border-yellow-200 bg-white p-4">
      {image && (
        <div className="overflow-hidden rounded-lg">
          <img src={image} alt={title} className="w-full h-40 object-cover" />
        </div>
      )}
      <div className="mt-4">
        <h3 className="text-lg font-bold text-yellow-900">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-yellow-800">{description}</p>
      </div>
    </article>
  );
}
