import * as React from "react";
import { View } from "react-native";

import { SlottableViewProps, ViewRef } from "../types";
import { SeparatorRootProps } from "./types";
import * as Slot from "../slot";

const Root = React.forwardRef<ViewRef, SlottableViewProps & SeparatorRootProps>(
  ({ asChild, decorative, orientation = "horizontal", ...props }, ref) => {
    const Component = asChild ? Slot.View : View;
    return (
      <Component
        role={decorative ? "presentation" : "separator"}
        aria-orientation={orientation}
        ref={ref}
        {...props}
      />
    );
  }
);

Root.displayName = "RootSeparator";

export { Root };
