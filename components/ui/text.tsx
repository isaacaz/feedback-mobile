import * as React from "react";
import { Text as RNText } from "react-native";

import * as Slot from "../primitives/slot";
import { SlottableTextProps, TextRef } from "../primitives/types";
import { cn } from "~/lib/utils";

const TextClassContext = React.createContext<string | undefined>(undefined);

type FontFamily = "Thin" | "Light" | "Book" | "Medium" | "Bold" | "Black";

type TextProps = SlottableTextProps & {
  fontFamily?: FontFamily;
};

const Text = React.forwardRef<TextRef, TextProps>(
  (
    { className, style, fontFamily = "Book", asChild = false, ...props },
    ref
  ) => {
    const textClass = React.useContext(TextClassContext);
    const Component = asChild ? Slot.Text : RNText;
    return (
      <Component
        className={cn(
          "text-base text-foreground web:select-text",
          textClass,
          className
        )}
        style={[
          style,
          {
            fontFamily: `Gotham-${fontFamily}`,
          },
        ]}
        ref={ref}
        {...props}
      />
    );
  }
);
Text.displayName = "Text";

export { Text, TextClassContext };
