const Skeleton = ({ className = "" }) => {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-surface-raised ${className}`}
    />
  );
};

export default Skeleton;
