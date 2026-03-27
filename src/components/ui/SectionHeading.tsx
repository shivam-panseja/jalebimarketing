interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
}: SectionHeadingProps) {
  return (
    <div className={`scroll-reveal ${centered ? 'text-center' : ''} mb-12`}>
      <div className="inline-block relative">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          {title}
        </h2>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-teal-500 rounded-full"></div>
      </div>
      {subtitle && (
        <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
