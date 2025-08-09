export const TodoForm = ({ onChange, form, onSubmit}) => (
  <form className="TodoForm" onSubmit={(e) => {onSubmit(e)}}>
    <h2>Add new Todo</h2>
    <input
    value={form.title}
      name="title"
      type="text"
      placeholder="Title"
      onChange={(e) => {
        onChange(e);
      }}
      required
    />
    <select
    value={form.category}
    name="category"
    onChange={(e) => {
      onChange(e)
    }}>
      <option>Work</option>
      <option>Personal</option>
      <option>Study</option>
    </select>
    <select
    value={form.priority}
    name="priority"
    onChange={(e) => {
      onChange(e)
    }}>
      <option>High</option>
      <option>Medium</option>
      <option>Low</option>
    </select>
    <input
    value={form.dueDate}
    type="date"
    name="dueDate"
    onChange={(e) => {
      onChange(e)
    }} 
    required/>
    <button type="submit">Add</button>
  </form>
);
