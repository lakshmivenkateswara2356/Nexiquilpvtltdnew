export default function Header({ cover }: any) {
  return (
    <div className="relative h-[380px] w-full">
      <img src={cover} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/40" />
    </div>
  );
}