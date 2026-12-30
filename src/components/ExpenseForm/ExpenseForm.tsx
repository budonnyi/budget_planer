import { useId, type ChangeEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { Section } from "../Section/Section";

import { expenseSchema } from "./validation";
import type { ExpenseFormValues } from "./validation";

import styles from "./ExpenseForm.module.css";

type ExpenseType = {
  amount: number;
  category: string;
};

type ExpenseFormProps = {
  expenses: number;
  onSubmit: (expense: ExpenseType) => void;
};

export function ExpenseForm({ expenses, onSubmit }: ExpenseFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      title: "",
      amount: "",
      category: "food",
      date: "",
      paymentMethod: "card",
      extras: [],
      email: "",
      comment: "",
    },
  });

  const amountId = useId();

  const handleFormSubmit = (values: ExpenseFormValues) => {
    console.log(values);
    if (typeof values.category !== "string") {
      throw new Error("Category must be selected");
    }

    const amount = Number(values.amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("amount must be positive finite number");
    }
    // onSubmit({ ...values });
    // reset();
    // setAmount("");
  };

  const amount = watch("amount");
  // const [amount, category] = watch(["amount", "category"])
  // const values = watch();
  console.log(errors);

  return (
    <Section title="Add expense">
      <form className={styles.form} onSubmit={handleSubmit(handleFormSubmit)}>
        <div className={styles.field}>
          <label>
            Expense title
            <input
              type="text"
              {...register("title")}
              placeholder="Enter expense title"
            />
          </label>
          {errors.title && (
            <p className={styles.error}>{errors.title.message}</p>
          )}
        </div>

        <div className={styles.fields}>
          <div className={styles.field}>
            <label htmlFor={amountId}>
              Amount ($)
              <input
                {...register("amount")}
                type="number"
                id={amountId}
                placeholder="Amount"
              />
            </label>
          </div>
          <div className={styles.field}>
            <label>
              Category
              <select {...register("category")} defaultValue="food">
                <option value="food">Food</option>
                <option value="transport">Transport</option>
                <option value="entertaiment">Entertaiment</option>
                <option value="other">Other</option>
              </select>
            </label>
          </div>
        </div>

        <div className={styles.field}>
          <label>
            Expense date
            <input type="date" {...register("date")} />
          </label>
        </div>

        <fieldset className={styles.group}>
          <legend>Payment method</legend>
          <div className={styles.paymentOptions}>
            <label className={styles.option}>
              <input type="radio" {...register("paymentMethod")} value="cash" />
              Cash
            </label>
            <label className={styles.option}>
              <input type="radio" {...register("paymentMethod")} value="card" />
              Card
            </label>
            <label className={styles.option}>
              <input
                type="radio"
                {...register("paymentMethod")}
                value="bank-transfer"
              />
              Bank transfer
            </label>
          </div>
        </fieldset>

        <fieldset className={styles.group}>
          <legend>Additional options</legend>
          <div className={styles.extraOptions}>
            <label className={styles.option}>
              <input type="checkbox" {...register("extras")} value="business" />
              Business expense
            </label>
            <label className={styles.option}>
              <input
                type="checkbox"
                {...register("extras")}
                value="reimbursable"
              />
              Reimbursable
            </label>
            <label className={styles.option}>
              <input type="checkbox" {...register("extras")} value="shared" />
              Shared expense
            </label>
          </div>
        </fieldset>

        <div className={styles.field}>
          <label>
            Receipt email
            <input
              type="email"
              {...register("email")}
              placeholder="example@gmail.com"
            />
          </label>
        </div>

        <div className={styles.field}>
          <label>
            Comment
            <textarea
              {...register("comment")}
              rows={3}
              placeholder="Add a comment"
            />
          </label>
        </div>

        <button type="submit">
          <Plus size={18} aria-hidden="true" />
          Add expense
        </button>
        <p className={styles.total}>
          <span>Total after adding expense</span>
          <strong>{expenses + Number(amount)} $</strong>
        </p>
      </form>
    </Section>
  );
}
