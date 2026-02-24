import { Container, Row, Col } from "react-bootstrap";
import { useTodos } from "../../hooks/useTodos";
import AddTodo from "../AddTodo/AddTodo";
import TodoList from "../TodoList/TodoList";
import "./App.css";

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100">
      <Container>
        <Row className="justify-content-center">
          <Col lg={10} className="p-0">
            {/* left side */}
            <div className="split-card shadow-lg d-flex flex-column flex-md-row">
              <div className="left-panel p-5 text-center d-flex flex-column justify-content-center">
                <header className="mb-4">
                  <h1 className="display-2 fw-bold text-title">PLAN</h1>
                  <h1 className="display-4 fw-bold text-title">YOUR DAY</h1>
                </header>
                <div className="form-wrapper">
                  <AddTodo onAdd={addTodo} />
                </div>
              </div>

              {/* right side */}
              <div className="right-panel p-5 flex-grow-1">
                <h3 className="right-panel h4 text-white fw-bold  mb-4 pb-2">
                  One task at a time
                </h3>
                <div className="todo-list-container">
                  <TodoList
                    todos={todos}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                  />
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
