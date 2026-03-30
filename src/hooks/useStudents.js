import { useEffect, useState, useMemo, useRef } from "react";

export function useStudents() {
  const [students, setStudents] = useState([]);
  const [isTesting, setIsTesting] = useState(false);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isDarkMode = useRef(false);

  function toggleDarkMode() {
    isDarkMode.current = !isDarkMode.current;
    document.body.classList.toggle("dark", isDarkMode.current);
  }

  function togglePresent(studentId) {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === studentId
          ? { ...student, isPresent: !student.isPresent }
          : student,
      ),
    );
  }

  const fetchData = () => {
    fetch("./src/data/students.json")
      .then((response) => response.json())
      .then((json) => {
        setStudents(json.students);
      })
      .catch((error) => {
        console.error("Failed to load students:", error);
        setError("Could not load student data. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchData();
  }, []);

  const present = useMemo(
    () => students.filter((student) => student?.isPresent),
    [students],
  );

  const absent = useMemo(
    () => students.filter((student) => !student?.isPresent),
    [students],
  );

  function createPairs(list) {
    const shuffled = [...list].sort(() => Math.random() - 0.5);
    const pairs = [];
    for (let i = 0; i < shuffled.length; i += 2) {
      pairs.push(shuffled.slice(i, i + 2));
    }

    if (pairs.length > 1 && pairs[pairs.length - 1].length === 1) {
      const last = pairs.pop();
      pairs[pairs.length - 1].push(last[0]);
    }

    return pairs;
  }

  function handleMix() {
    const pairs = createPairs(present);
    setStudents((prev) =>
      prev.map((s) =>
        s.isPresent && !s.isMixed ? { ...s, isMixed: true } : s,
      ),
    );
    setGroups(pairs);
  }

  return {
    present,
    absent,
    groups,
    loading,
    error,
    togglePresent,
    handleMix,
    toggleDarkMode,
  };
}
