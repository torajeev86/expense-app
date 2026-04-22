import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ items, onDelete }) {
  if (items.length === 0) {
    return <p>No expenses found</p>;
  }

  return (
    <div>
      {items.map((item) => (
        <ExpenseItem key={item.id} item={item} onDelete={onDelete} />
      ))}
    </div>
  );
}
