import { TodoList } from "./components/TodoList/TodoList";
import { TodoForm } from "./components/TodoForm/TodoForm";
import { FilterControls } from "./components/FilterControls/FilterControls";
import { Header } from "./components/Header/Header";

import todosFromServer from "./api/todos.json";
import { useState } from "react";

const getVisibleList = (todoList, query) => {
  const normalizedQuery = query.trim().toLowerCase();

  if(!normalizedQuery) {
    return todoList;
  }

  return todoList.filter(list => list.title.toLowerCase().includes(normalizedQuery));
}

const priorityOrder = {
  High: 1,
  Medium: 2,
  Low: 3,
}

const getSortedList = (list, sortQuery) => {
  const preparedList = [ ...list ];

  if (sortQuery) {
    preparedList.sort((a, b) => {
      switch (sortQuery) {
        case 'Priority': 
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        
        case 'Title':
          return a.title.localeCompare(b.title);
        
        case 'Due Date': 
        return new Date(a.dueDate) - new Date(b.dueDate);;

        default:
           return 0;
      }
    });
  }

  return preparedList;
}
 
export const App = () => {

  const [formState, setFormState] = useState({
    id: 0,
    title: "",
    priority: "High",
    category: "Work",
    completed: false,
    dueDate: "",
  });

  const [todoList, setTodoList] = useState(todosFromServer);
  const [query, setQuery] = useState('');
  const [findCategory, setFindCategory] = useState('All categories')
  let visibleList = getVisibleList (todoList, query)
  
  if (findCategory !== 'All categories') {
    visibleList = visibleList.filter(el => el.category === findCategory);
  }
  const [sortQuery, setSortQuery] = useState('');
  visibleList = getSortedList(visibleList, sortQuery);
  const handleOnSubmit = (e) => {
    e.preventDefault();
    const toDo = {
      ...formState,
      id: (Math.max(...todoList.map(el => el.id)) + 1),
    };
    const copyTodoList = [...todoList, toDo]
    setTodoList(copyTodoList);
  };

  const handleOnChange = (e) => {
    const { name, value } = e.currentTarget;
    setFormState({
      ...formState,
      [name]: value,
    });
  };

  return (
    <div className="App">
      <Header />

      <main className="App__main">
        <div className="App__sidebar">
          <TodoForm
            onChange={handleOnChange}
            form={formState}
            onSubmit={handleOnSubmit}
          />
        </div>

        <div className="App__content">
          <FilterControls 
          query={query} 
          setQuery={setQuery} 
          findCategory={findCategory} 
          setFindCategory={setFindCategory}
          sortQuery={sortQuery}
          setSortQuery={setSortQuery}/>
          <TodoList todos={visibleList} />
        </div>
      </main>
    </div>
  );
};
