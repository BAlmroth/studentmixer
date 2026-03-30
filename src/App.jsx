import StudentList from "./StudentList";
import Person from "./Person";
import { NotPresentList } from "./NotPresentList";
import { MixedList } from "./MixedList";
import "./App.css";
import { useStudents } from "./hooks/useStudents";

function App() {
  const {
    present,
    absent,
    groups,
    loading,
    error,
    togglePresent,
    handleMix,
    toggleDarkMode,
  } = useStudents();

  return (
    <>
      <div className="controls">
        <button onClick={handleMix}>Mix</button>
        <button onClick={toggleDarkMode}>Toggle dark mode</button>
        <button id="resetButton">reset</button>
      </div>

      <div className="layout-wrapper">
        <div className="left-column">
          <StudentList>
            {loading && <p>Loading...</p>}
            {error && <p className="error">{error}</p>}
            {!loading &&
              !error &&
              present?.map((student) => (
                <Person
                  key={student.id}
                  {...student}
                  onClickHandler={() => togglePresent(student.id)}
                />
              ))}
          </StudentList>

          <NotPresentList>
            {!loading &&
              !error &&
              absent?.map((student) => (
                <Person
                  key={student.id}
                  {...student}
                  onClickHandler={() => togglePresent(student.id)}
                />
              ))}
          </NotPresentList>
        </div>

        <MixedList bg="darkblue">
          {groups.map((group, index) => (
            <div key={index} className="group">
              {group.map((student) => (
                <Person key={student.id} {...student} />
              ))}
            </div>
          ))}
        </MixedList>
      </div>
    </>
  );
}

export default App;
