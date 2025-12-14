import zabbotImage from "/zabbot-single-logo-white.png";
interface ZabbotLogoProps {
  className?: string;
}

const ZabbotLogo = ({ className = "" }: ZabbotLogoProps) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-button">
        <span className="text-primary-foreground font-serif font-bold text-xl">
          <img src={zabbotImage} alt="Zabbot Logo" className="h-8 w-auto" />
        </span>
      </div>
      <span className="font-serif font-bold text-2xl text-primary">Zabbot</span>
    </div>
  );
};

export default ZabbotLogo;
