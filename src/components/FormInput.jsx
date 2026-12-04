//folosit in login, register, search item (FormInput.jsx)
const FormInput = ({ label, name, type, defaultValue, size }) => {
  return (
    // <div className="form-control">
    //   <label htmlFor={name} className="label">
    //     <span className="label-text capitalize">{label}</span>
    //   </label>
    //   <input
    //     type={type}
    //     name={name}
    //     defaultValue={defaultValue}
    //     className={`input input-bordered ${size}`}
    //   />
    // </div>
    <div className="form-control flex flex-col">
      <label htmlFor={name} className="label flex justify-start pb-1">
        <span className="label-text text-xs sm:text-sm md:text-base capitalize">
          {label}
        </span>
      </label>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        className={`input input-bordered w-full ${size || ""}`}
      />
    </div>
  );
};

export default FormInput;
