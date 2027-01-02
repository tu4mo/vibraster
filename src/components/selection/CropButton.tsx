import { CropIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@mantine/core";

import type { Editor } from "../../editor/Editor.ts";

/** Trim the image to the selection. */
export function CropButton({ editor }: { editor: Editor }) {
  return (
    <Button
      variant="subtle"
      color="gray"
      size="compact-sm"
      leftSection={<HugeiconsIcon icon={CropIcon} size={16} strokeWidth={2} />}
      onClick={() => editor.cropToSelection()}
    >
      Crop
    </Button>
  );
}
