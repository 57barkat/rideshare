import "../styles/Separator.css";

interface SeparatorProps {
  sm?: string;  
  md?: string;  
  lg?: string;  
}

const Separator: React.FC<SeparatorProps> = ({ sm = "80%", md = "60%", lg = "40%" }) => {
  return (
    <div
      className="separator-container"
      style={
        {
          "--sm-width": sm,
          "--md-width": md,
          "--lg-width": lg,
        } as React.CSSProperties
      }
    >
      <hr className="separator" />
    </div>
  );
};

export default Separator;
