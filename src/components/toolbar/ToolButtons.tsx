import { MoveIcon, SquareDashedIcon, ZoomInIcon } from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Stack } from "@mantine/core";

import type { Tool } from "./tool.ts";
import { ToolbarButton } from "./ToolbarButton.tsx";

const TOOLS: { value: Tool; label: string; shortcut: string; icon: IconSvgElement }[] = [
  { value: "select", label: "Rectangle select", shortcut: "M", icon: SquareDashedIcon },
  { value: "move", label: "Move selection", shortcut: "V", icon: MoveIcon },
  { value: "zoom", label: "Zoom (⌥-click to zoom out)", shortcut: "Z", icon: ZoomInIcon },
];

type Props = {
  tool: Tool;
  onToolChange: (tool: Tool) => void;
  /** All tools are disabled without one. */
  hasImage: boolean;
  /** The move tool is disabled without one. */
  hasSelection: boolean;
};

/** One button per tool, as a radio group. */
export function ToolButtons({ tool, onToolChange, hasImage, hasSelection }: Props) {
  return (
    <Stack gap={4} role="radiogroup" aria-label="Tools">
      {TOOLS.map(({ value, label, shortcut, icon }) => (
        <ToolbarButton
          key={value}
          label={label}
          shortcut={shortcut}
          icon={icon}
          checked={tool === value}
          disabled={!hasImage || (value === "move" && !hasSelection)}
          onClick={() => onToolChange(value)}
        />
      ))}
    </Stack>
  );
}
