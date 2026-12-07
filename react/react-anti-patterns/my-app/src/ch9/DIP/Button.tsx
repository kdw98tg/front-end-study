import InteractionContext, {
  InteractionMeasurement,
} from "./InteractionContext";
import { ButtonProps } from "./types";
import { SyntheticEvent, useCallback, useContext } from "react";

//onClick 이라는 필드 명을 provided 로 바꾸겠다는 뜻.
//왜냐하면 컴포넌트 내부에서도 onClick을 쓰고 있기 때문
export const Button = ({
  onClick: providedOnClick,
  name,
  ...rest
}: ButtonProps) => {
  const interactionContext = useContext<InteractionMeasurement | null>(
    InteractionContext,
  );

  const handleClick = useCallback(
    (e: SyntheticEvent<HTMLButtonElement, Event>) => {
      interactionContext && interactionContext.measure(name, e.timeStamp);
      providedOnClick?.(e);
    },
    [providedOnClick, interactionContext, name],
  );

  return <button onClick={handleClick} {...rest} />;
};
