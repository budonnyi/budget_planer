import {z} from "zod";

export const expenseSchema = z.object({
    title: z.string().trim().min(2, {
        error: "At least 2 characters"
    }).max(50, {
        error: "Up yo 50 characters"
    }),
    amount: z.string(),
    category: z.string(),
    date: z.string(),
    paymentMethod: z.string(),
    extras: z.array(z.string()),
    email: z.string(),
    comment: z.string(),
});

export type ExpenseFormValues = z.infer<typeof expenseSchema>;

// console.log(expenseSchema.safeParse({
//     title: "Lunch"
// }));
// console.log(expenseSchema.safeParse({
//     title: "A"
// }));
// console.log(expenseSchema.safeParse({
//     title: 123
// }));