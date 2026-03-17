import StudentList from "./StudentList";
import Person from "./Person";
import { NotPresentList } from "./NotPresentList";
import { MixedList } from "./MixedList";
import "./App.css";
import { useEffect, useState } from "react";
import studentsData from "./data/students.json";

function App() {
  const [students, setStudents] = useState([]);
  const [isTesting, setIsTesting] = useState(false);

  function togglePresent(studentId) {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === studentId
          ? { ...student, isPresent: !student.isPresent }
          : student,
      ),
    );
  }

  const present = students.filter((student) => student?.isPresent);
  const absent = students.filter((student) => !student?.isPresent);


  useEffect(() => {
    setStudents(studentsData);
  }, []);


  return (
    <>
      <div className="controls">
        <button id="mixButton">mix</button>
        <button id="resetButton">reset</button>
      </div>

      <div className="layout-wrapper">
        <div className="left-column">
          <StudentList>
            {present?.map((student) => (
              <Person
                key={student.id}
                {...student}
                onClickHandler={() => togglePresent(student.id)}
              />
            ))}
          </StudentList>

          <NotPresentList>
            {absent?.map((student) => (
              <Person
                key={student.id}
                {...student}
                onClickHandler={() => togglePresent(student.id)}
              />
            ))}
          </NotPresentList>
        </div>

        {/* 5 color prop passed in */}
        <MixedList color="#7b1f1f" />
      </div>
    </>
  );
}

export default App;
