import { useState, useRef } from "react";

function NumInput({ dispatch, type, isDisabled, label }) {
  const [value, setValue] = useState(0);
  const inputEl = useRef(null);
  function onConfirm() {
    dispatch({ type: type, payload: value });
    setValue(0);
  }

  return (
    <div>
      <p>
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          disabled={isDisabled}
          ref={inputEl}
          onFocus={() => inputEl.current.select()}
          onKeyUp={(e) => {
            if (e.key === "Enter") {
              onConfirm();
            }
          }}
        />
        <button
          onClick={() => {
            onConfirm();
          }}
          disabled={isDisabled}
        >
          {label}
        </button>
      </p>
    </div>
  );
}

export default NumInput;
