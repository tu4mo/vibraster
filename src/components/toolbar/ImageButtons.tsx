import { FrameIcon, SquareArrowExpand01Icon } from "@hugeicons/core-free-icons";

import { ToolbarButton } from "./ToolbarButton.tsx";
import { ToolbarGroup } from "./ToolbarGroup.tsx";

type Props = {
  hasImage: boolean;
  onImageSize: () => void;
  onCanvasSize: () => void;
};

/** Open the image and canvas size dialogs. */
export function ImageButtons({ hasImage, onImageSize, onCanvasSize }: Props) {
  return (
    <ToolbarGroup label="Image">
      <ToolbarButton
        label="Image size…"
        icon={SquareArrowExpand01Icon}
        onClick={onImageSize}
        disabled={!hasImage}
      />
      <ToolbarButton
        label="Canvas size…"
        icon={FrameIcon}
        onClick={onCanvasSize}
        disabled={!hasImage}
      />
    </ToolbarGroup>
  );
}
