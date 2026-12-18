const Button = ({
  text,
  handler = () => {},
  type = "button",
  className = "",
  bgColor = "",
  textColor = "",
  w = "",
}) => {
  const legacyClasses = [bgColor, textColor, w].filter(Boolean).join(" ");
  const buttonClasses = [legacyClasses || "btn-primary", className].filter(Boolean).join(" ");

  return (
    <button type={type} onClick={handler} className={buttonClasses}>
      {text}
    </button>
  );
};

export default Button;
