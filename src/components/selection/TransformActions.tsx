import {
  FlipHorizontalIcon,
  FlipVerticalIcon,
  RotateCcwSquareIcon,
  RotateCwSquareIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { ActionIcon, Group } from "@mantine/core";

import type { Editor } from "../../editor/Editor.ts";
import { Tip } from "../ui/Tip.tsx";

const ICON = { size: 16, strokeWidth: 1.75 };

/** Move tool actions, each turning the selected pixels in place. */
const TRANSFORMS = [
  {
    label: "Flip horizontally",
    icon: FlipHorizontalIcon,
    run: (e: Editor) => e.flipSelection("horizontal"),
  },
  {
    label: "Flip vertically",
    icon: FlipVerticalIcon,
    run: (e: Editor) => e.flipSelection("vertical"),
  },
  {
    label: "Rotate left",
    icon: RotateCcwSquareIcon,
    run: (e: Editor) => e.rotateSelection("counterclockwise"),
  },
  {
    label: "Rotate right",
    icon: RotateCwSquareIcon,
    run: (e: Editor) => e.rotateSelection("clockwise"),
  },
];

/** Flip and rotate buttons for the selected pixels. */
export function TransformActions({ editor }: { editor: Editor }) {
  return (
    <Group gap={2} wrap="nowrap">
      {TRANSFORMS.map(({ label, icon, run }) => (
        <Tip key={label} label={label} position="top">
          <ActionIcon variant="subtle" color="gray" aria-label={label} onClick={() => run(editor)}>
            <HugeiconsIcon icon={icon} {...ICON} />
          </ActionIcon>
        </Tip>
      ))}
    </Group>
  );
}
