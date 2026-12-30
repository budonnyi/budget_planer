import { RotateCcw } from "lucide-react";
import {useState} from "react";
import { Notification } from "../Notification/Notification";
import { BudgetSummaryStatCard } from "./BudgetSummaryStatCard/BudgetSummaryStatCard";
import { ResetButton } from "../ResetButton/ResetButton";
import { Modal } from "../Modal/Modal";

import styles from "./BudgetSummary.module.css";

type BudgetSummaryProps = {
  expenses: number;
  onResetExpense: ()=> void;
}

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
});

export function BudgetSummary({expenses = 0, onResetExpense}: BudgetSummaryProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const budget = 1000;
  const remainingBudget = budget - expenses;
  const budgetUsed = (expenses / budget) * 100;

  const toggleModal = ()=> setIsModalOpen(prevState => !prevState);

  const handleResetExpenses = ()=> {
    onResetExpense();
    toggleModal();
  }

  return (
    <section className={styles.summary}>
      <div className={styles.heading}>
        <div className={styles.headingContent}>
          <h2>Budget summary</h2>
        </div>
        {expenses > 0 && <ResetButton onClick={toggleModal} />}
      </div>
      {isModalOpen && (
        <Modal
          title={
            <>
              <RotateCcw
                size={20}
                className={styles.resetIcon}
                aria-hidden="true"
              />
              Reset expenses
            </>
          }
          onClose={toggleModal}
        >
          <p>Are you sure you want to reset all expenses?</p>
          <div className={styles.resetActions}>
            <button
              className={styles.cancelButton}
              onClick={toggleModal}
              type="button"
            >
              Cancel
            </button>
            <button
              className={styles.confirmButton}
              onClick={handleResetExpenses}
              type="button"
            >
              Reset expenses
            </button>
          </div>
        </Modal>
      )}
      <div className={styles.stats}>
        <BudgetSummaryStatCard
          title="Monthly budget"
          value={dollars.format(budget)}
          variant="blue"
        />
        <BudgetSummaryStatCard
          title="Total expenses"
          value={dollars.format(expenses)}
          variant="orange"
        />
        <BudgetSummaryStatCard
          title="Remaining budget"
          value={dollars.format(remainingBudget)}
          variant={remainingBudget >= 0 ? "green" : "red"}
        />
        <BudgetSummaryStatCard
          title="Budget used"
          value={`${budgetUsed}%`}
          variant="purple"
        />
      </div>

      <div className={styles.usage}>
        <div className={styles.usageHeading}>
          <label className={styles.progressLabel} htmlFor="budget-progress">
            Budget usage
          </label>
          <Notification budget={budget} expenses={expenses} />
        </div>
        <progress
          className={styles.progress}
          data-over-budget={remainingBudget < 0}
          id="budget-progress"
          value={expenses}
          max={budget}
        />
      </div>
    </section>
  );
}
