export default function ExpenseItem({ item, onDelete }) {
  return (
    <div className="expense-item">
      <span>{item.title}</span>
      <span>₹{item.amount}</span>
      <button onClick={() => onDelete(item.id)}>Delete</button>
    </div>
  );
}
