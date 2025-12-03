//app/meals/components/MealItem.jsx

import Link from "next/link";
import Image from "next/image";
import styles from "./MealItem.module.css";

export default function MealItem({ meal }) {
  return (
    <li className={styles.card}>
      <Link href={`/meals/${meal.id}`}>
        <Image
          src={meal.image}
          alt={meal.title}
          height={300}
          width={500}
          className={styles.image}
        />

        <div className={styles.content}>
          <h2 className={styles.title}>{meal.title}</h2>
          <p className={styles.description}>{meal.description}</p>
        </div>
      </Link>
    </li>
  );
}
