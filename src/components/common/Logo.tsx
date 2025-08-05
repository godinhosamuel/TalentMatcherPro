const Logo = ({ inverted = false }: { inverted?: boolean }) => {
  return (
    <div className="flex items-center">
      <img 
        src="/image.png" 
        alt="TalentMatcherPro" 
        className={`h-32 w-auto object-contain ${inverted ? 'filter brightness-0 invert' : ''}`}
      />
    </div>
  );
};

export default Logo;