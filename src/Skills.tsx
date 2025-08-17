import type React from "react";

const Skills: React.FC<{ color: string; text: string; emoji: string }> = (
  props
) => {
  return (
    <span style={{ backgroundColor: `${props.color}` }}>
      {props.text} {props.emoji}{" "}
    </span>
  );
};

export default Skills;
