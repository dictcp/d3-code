import type { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";
import { withUniwind } from "uniwind";

const ThemedPath = withUniwind(Path);

export function D3Wordmark(props: {
  readonly height: number;
  readonly color?: ColorValue;
  readonly colorClassName?: string;
}) {
  const aspectRatio = 94.3941 / 56.96;
  return (
    <Svg
      accessibilityLabel="D3"
      height={props.height}
      width={props.height * aspectRatio}
      viewBox="15.5309 37 94.3941 56.96"
    >
      <ThemedPath
        d="M16 37H33C50 37 61 48 61 65.5S50 94 33 94H16ZM28 48V83H33C43 83 49 76 49 65.5S43 48 33 48Z M69 37H94L109 50V61L104 65.5L109 70V81L94 94H69V83H90L98 76V73L94 70H77V60H94L98 57V54L90 48H69Z"
        color={props.color}
        colorClassName={props.colorClassName}
        fill="currentColor"
      />
    </Svg>
  );
}
