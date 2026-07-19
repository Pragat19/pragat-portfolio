import PropTypes from 'prop-types';

export default function Hero({ imageUrl, title, subtitle }) {
  return (
    <section className="relative h-64 md:h-96 overflow-hidden rounded-xl shadow-lg">
      {/* Background Image */}
      <img
        src={imageUrl}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-accent/60" />
      {/* Content */}
      <div className="relative flex flex-col items-center justify-center h-full text-center p-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-2">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg md:text-xl text-white/90 drop-shadow-md">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

Hero.propTypes = {
  imageUrl: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
};

Hero.defaultProps = {
  subtitle: null,
};
