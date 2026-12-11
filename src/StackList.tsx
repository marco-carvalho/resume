import { Fragment } from "react";

import type { StackItem } from "./types";

interface StackListProps {
  stack: StackItem[];
}

const StackList = ({ stack }: StackListProps) => (
  <div className="text-sm italic text-gray-600">
    {stack.map((item, i) => (
      <Fragment key={i}>
        {i > 0 && ", "}
        {typeof item === "string" ? (
          item
        ) : (
          <>
            {item.name} ({item.substacks.join(", ")})
          </>
        )}
      </Fragment>
    ))}
  </div>
);

export default StackList;
