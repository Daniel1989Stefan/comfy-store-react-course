// folosit in formularul de filttre pt a pune un checkbox cu free shipping
const FormCheckbox = ({ label, name, defaultValue, size }) => {
  return (
    <div className="form-control items-center">
      <label htmlFor={name} className="label cursor-pointer">
        <span className="label-text capitalize">{label}</span>
        <input
          type="checkbox"
          name={name}
          defaultChecked={defaultValue}
          className={`checkbox check-primary ${size}`}
        />
      </label>
    </div>
  );
};

export default FormCheckbox;
