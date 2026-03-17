import styles from "./Person.module.css";

function Person({ firstname, lastname, isPresent = true, onClickHandler }) {
  return (
    <article className={styles.Person} onClick={onClickHandler}>
      <p>{isPresent ? "present" : "not present"}</p>
      <h2 className={styles.name}>
        {firstname} <span className={styles.lastname}>{lastname}</span>
      </h2>
    </article>
  );
}

export default Person;
