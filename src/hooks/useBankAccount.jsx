import { useReducer } from "react";

export function useBankAccount() {
  const ZERO = 0;
  const INITIAL_BALANCE = 500;

  const initialState = {
    balance: 0,
    loan: 0,
    isActive: false,
  };

  function reducer(state, action) {
    // Check if the account isn't active and the action type isn't 'open' so the user cannot take any actions without an account
    if (!state.isActive && action.type !== "open") return { ...state };

    // Choose which action takes place based on the action type
    switch (action.type) {
      case "open":
        return { ...initialState, isActive: true, balance: INITIAL_BALANCE };
      case "close": {
        if (state.loan > ZERO || state.balance < ZERO) return { ...state };
        else return { ...initialState };
      }
      case "deposit":
        return { ...state, balance: state.balance + action.payload };
      case "withdraw":
        return {
          ...state,
          balance:
            state.balance >= action.payload
              ? state.balance - action.payload
              : state.balance,
        };
      case "loan":
        if (state.loan > ZERO || state.balance < ZERO) return { ...state };
        else
          return {
            ...state,
            loan: state.loan + 5000,
            balance: state.balance + 5000,
          };
      case "pay":
        return {
          ...state,
          balance: state.balance - state.loan,
          loan: ZERO,
        };

      default:
        throw new Error("Unknown action");
    }
  }

  const [state, dispatch] = useReducer(reducer, initialState);

  return [state, dispatch];
}
