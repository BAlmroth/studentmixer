import styles from "./StudentList.module.css";

function StudentList({ children }) {
  return (
    <div className="studentList">
      <h1 className={styles.heading}>Studentlist</h1>
      <div className={styles.notPresent}>
        {children}
      </div>
    </div>
  );
}

export default StudentList;
