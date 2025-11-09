import "./styles.css";
import { useBankAccount } from "./hooks/useBankAccount";
import NumInput from "./components/NumInput";
import Button from "./components/Button";
import Header from "./components/Header";
import AccountDetails from "./components/AccountDetails";

const ZERO = 0;

export default function App() {
  const [{ balance, loan, isActive }, dispatch] = useBankAccount();
  const hasLoan = loan > 0;
  const canRequestLoan = balance >= ZERO && loan === ZERO;
  const canWithdraw = balance > 0;
  const canClose = balance >= ZERO && loan === ZERO;

  return (
    <div className="App">
      <Header />
      {isActive && (
        <>
          <AccountDetails balance={balance} loan={loan} />
          <NumInput
            dispatch={dispatch}
            isDisabled={!isActive}
            type={"deposit"}
            label={"Deposit"}
          />
          <NumInput
            dispatch={dispatch}
            type={"withdraw"}
            isDisabled={!isActive || !canWithdraw}
            label={"Withdraw"}
          />
          <Button
            dispatch={dispatch}
            type={"loan"}
            isDisabled={!isActive || !canRequestLoan}
            label={"Request a loan of 5000"}
          />
          <Button
            dispatch={dispatch}
            type={"pay"}
            isDisabled={!isActive || !hasLoan}
            label={"Pay Loan"}
          />
          <Button
            dispatch={dispatch}
            type={"close"}
            isDisabled={!isActive || !canClose}
            label={"Close Account"}
          />
        </>
      )}
      {!isActive && (
        <>
          <Button
            dispatch={dispatch}
            type={"open"}
            isDisabled={isActive}
            label={"Open Account"}
          />
        </>
      )}
    </div>
  );
}
