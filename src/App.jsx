import StudentList from "./StudentList";
import Person from "./Person";
import { NotPresentList } from "./NotPresentList";
import { MixedList } from "./MixedList";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      firstname: "Rune",
      lastname: "Panda",
      isPresent: false,
      groupId: null,
    },
    {
      id: 2,
      firstname: "Jane",
      lastname: "Doe",
      isPresent: true,
      groupId: null,
    },
    {
      id: 3,
      firstname: "Ben",
      lastname: "Alm",
      isPresent: true,
      groupId: null,
    },
    {
      id: 4,
      firstname: "jdksj",
      lastname: "Almndms",
      isPresent: true,
      groupId: null,
    },
    {
      id: 5,
      firstname: "jdksj",
      lastname: "Almndms",
      isPresent: true,
      groupId: null,
    },
    {
      id: 6,
      firstname: "jdksj",
      lastname: "Almndms",
      isPresent: true,
      groupId: null,
    },
    {
      id: 7,
      firstname: "jdksj",
      lastname: "Almndms",
      isPresent: true,
      groupId: null,
    },
  ]);



  function togglePresent(studentId) {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === studentId
          ? { ...student, isPresent: !student.isPresent }
          : student,
      ),
    );
  }

  const present = students.filter((student) => student.isPresent);
  const absent = students.filter((student) => !student.isPresent);

  //hämta data från studentlist array
  const fetchData = () => {
    fetch('.src/data/students.json')
    .then ((response) => response.json)//gör om till json
    .then ((json) => { setStudents(json.students)  //lägg in den nya datan i students
    })
    .catch(error => {//kollar om det blivit fel
      conzole.error("fail")
      setError("could not load data")
    })
    // finnaly andvänds för att inte behöva sätta loading i både catching och fetch. körs alltid i slutet, stänger av loading när ovan är klart
    .finally(() => { 
      setLoading(false)
    })
  }
  //useEffect används för att känna av om någonting händer -> gör något
  useEffect(() => {
    setLoading(true)
    fetchData()
  }, [])

  return (
    <>

    <div className="controls">
      <button id="mixButton">
        mix
      </button>
      <button id="resetButton">
        reset
      </button>
    </div>

      <div className="layout-wrapper">
        <div className="left-column">
          <StudentList>
            {present.map((student) => (
              <Person
                key={student.id} {...student} onClickHandler={() => 
                  togglePresent(student.id)}/>
            ))}
          </StudentList>

          <NotPresentList>
            {absent.map((student) => (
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


