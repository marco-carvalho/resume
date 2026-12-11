import { Fragment } from "react";

interface BulletProps {
  text: string;
}

const Bullet = ({ text }: BulletProps) => (
  <li>
    {text.split(" ").map((word, i, words) => (
      <Fragment key={i}>
        {word.includes("-") ? (
          <span className="whitespace-nowrap">{word}</span>
        ) : (
          word
        )}
        {i < words.length - 1 && " "}
      </Fragment>
    ))}
  </li>
);

export default Bullet;
