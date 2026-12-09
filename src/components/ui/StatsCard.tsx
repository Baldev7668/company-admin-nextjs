
// StatsCard component ke props ka structure define kar rahe hain
type StatsCardProps = {
  title: string;
  value: string | number;
  valueClassName: string;
};

// Reusable StatsCard component
export default function StatsCard({
  title,
  value,
  valueClassName,
}: StatsCardProps) {
  return (
    // Common card design
    <div className="rounded-xl bg-white p-6 shadow transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Card ka title props se aayega */}
      <h2 className="text-sm font-medium text-gray-500">
        {title}
      </h2>

      {/* Card ki value aur color props se aayenge */}
      <p className={`mt-3 text-3xl font-bold ${valueClassName}`}>
        {value}
      </p>

    </div>
  );
}
