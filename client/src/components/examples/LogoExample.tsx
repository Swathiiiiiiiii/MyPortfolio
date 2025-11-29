import Logo from '../Logo';

export default function LogoExample() {
  return (
    <div className="flex items-center gap-8 p-8 bg-background">
      <Logo size="sm" />
      <Logo size="md" />
      <Logo size="lg" />
    </div>
  );
}
