import "./button.scss";

const Button = ({ variant, text }) => {
  return (
    <>
      <button className={`btn btn-${variant}`}>{text}</button>
    </>
  );
};

export default Button;
