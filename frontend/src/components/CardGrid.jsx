// Cards ka grid. cols = 2 ya 3 (desktop par). Mobile par hamesha 1 column.
const colClass = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
};

export default function CardGrid({ cols = 3, children, className = "" }) {
  return <div className={`mt-7 grid grid-cols-1 gap-4 lg:gap-[18px] ${colClass[cols]} ${className}`}>{children}</div>;
}
