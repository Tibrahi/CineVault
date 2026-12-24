export const Logo = ({ size = 32, className = '' }) => (
  <img
    src="/favicon.svg"
    alt="CineVault logo"
    width={size}
    height={size}
    className={`shrink-0 rounded-lg ${className}`}
    draggable={false}
  />
);

export const LogoText = () => (
  <div className="flex items-center space-x-2">
    <Logo />
    <span className="text-2xl font-bold text-white">CineVault</span>
  </div>
);
