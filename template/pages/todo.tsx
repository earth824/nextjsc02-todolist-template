export default async function TodoPage() {
  return (
    <div className="bg-white rounded-2xl px-10 py-8 flex flex-col gap-8">
      <h6>Todo List</h6>
      <div className="flex justify-between items-center gap-8">
        {/* <Search /> */}
        {/* This link redirect to create page */}
        <a className="bg-gray-200 px-3 py-1.5 rounded-md">Create Todo</a>
      </div>
      {/* <TodoList /> */}
    </div>
  );
}
