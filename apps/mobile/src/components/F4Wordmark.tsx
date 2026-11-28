import type { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";
import { withUniwind } from "uniwind";

const ThemedPath = withUniwind(Path);

export function F4Wordmark(props: {
  readonly height: number;
  readonly color?: ColorValue;
  readonly colorClassName?: string;
}) {
  const aspectRatio = 94 / 56;
  return (
    <Svg
      accessibilityLabel="F4"
      height={props.height}
      width={props.height * aspectRatio}
      viewBox="17 36 94 56"
    >
      <ThemedPath
        d="M17 36H29V92H17ZM17 36H51V48H17ZM17 64H44V76H17ZM99 36H111V92H99ZM58 64H111V76H58ZM70 36H82L70 76H58Z"
        color={props.color}
        colorClassName={props.colorClassName}
        fill="currentColor"
      />
    </Svg>
  );
}
