function Button({ dispatch, type, isDisabled, label }) {
  return (
    <p>
      <button
        onClick={() => {
          dispatch({ type: type });
        }}
        disabled={isDisabled}
      >
        {label}
      </button>
    </p>
  );
}

export default Button;
